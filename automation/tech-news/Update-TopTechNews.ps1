<#
.SYNOPSIS
    Update-TopTechNews.ps1 — automated daily technology & AI news editor for AmirMotefaker.ir

.DESCRIPTION
    Each morning this script:
      1. Pulls the latest technology/AI stories from a curated set of trusted RSS/Atom feeds.
      2. Scores every candidate (AI relevance, recency, source weight, title signals).
      3. Drops anything already published (persistent dedupe registry).
      4. Selects the TOP 5 stories of the day.
      5. (Optional, recommended) Rewrites each story into a bilingual editorial card
         (Persian + English title, summary and 3-5 paragraph body) through an
         OpenAI-compatible chat API.
      6. Writes apps/web/content/news/daily/<yyyy-MM-dd>.json — the exact contract
         consumed by the site build pipeline (apps/web/scripts/build-news.mjs).
      7. Optionally commits and pushes, which triggers the production deployment.

.PARAMETER Count
    Number of stories to publish per run. Default: 5.

.PARAMETER OpenAiApiKey
    API key for the OpenAI-compatible endpoint. Falls back to $env:OPENAI_API_KEY.
    When absent, stories are published with a faithful source-language summary and
    an automatic Persian editorial lead-in.

.PARAMETER OpenAiBaseUrl
    OpenAI-compatible base URL (default: https://api.openai.com/v1).

.PARAMETER Model
    Model name for the rewriting step (default: gpt-4o-mini).

.PARAMETER Push
    Commit and push the generated file(s) after writing them.

.PARAMETER Force
    Re-publish even if today's file already exists (still respects the dedupe registry).

.EXAMPLE
    ./Update-TopTechNews.ps1 -Push

.EXAMPLE
    ./Update-TopTechNews.ps1 -Count 5 -Model gpt-4o -OpenAiApiKey $env:OPENAI_API_KEY -Push
#>

[CmdletBinding()]
param(
    [int]$Count = 5,
    [string]$OpenAiApiKey,
    [string]$OpenAiBaseUrl = "https://api.openai.com/v1",
    [string]$Model = "gpt-4o-mini",
    [switch]$Push,
    [switch]$Force
)

$ErrorActionPreference = "Stop"
Set-StrictMode -Version 3.0

# ------------------------------------------------------------- configuration

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$repoRoot = (Resolve-Path (Join-Path $scriptDir ".." "..")).Path
$dailyDir = Join-Path $repoRoot "apps" "web" "content" "news" "daily"
$stateDir = Join-Path $scriptDir "state"
$stateFile = Join-Path $stateDir "published.json"

if (-not $OpenAiApiKey) { $OpenAiApiKey = $env:OPENAI_API_KEY }
if (-not $OpenAiApiKey) { $OpenAiBaseUrl = "" } # guard: no accidental default calls

# Trusted sources, weighted. AI-dedicated feeds score highest.
$feeds = @(
    @{ Url = "https://techcrunch.com/category/artificial-intelligence/feed/"; Weight = 3.0; Name = "TechCrunch AI" }
    @{ Url = "https://venturebeat.com/category/ai/feed/";                   Weight = 3.0; Name = "VentureBeat AI" }
    @{ Url = "https://www.technologyreview.com/feed/";                      Weight = 2.6; Name = "MIT Technology Review" }
    @{ Url = "https://techcrunch.com/feed/";                                Weight = 2.2; Name = "TechCrunch" }
    @{ Url = "https://www.theverge.com/rss/index.xml";                     Weight = 2.2; Name = "The Verge" }
    @{ Url = "https://feeds.arstechnica.com/arstechnica/index";            Weight = 2.0; Name = "Ars Technica" }
)

# Scoring keywords (case-insensitive, matched against title + summary).
$strongKeywords = @(
    "artificial intelligence", " ai ", "gpt", "openai", "anthropic", "claude",
    "gemini", "llm", "large language model", "machine learning", "deep learning",
    "neural network", "generative ai", "agent", "agentic", "copilot"
)
$mediumKeywords = @(
    "nvidia", "gpu", "chip", "processor", "semiconductor", "robot", "robotics",
    "quantum", "self-driving", "autonomous", "startup", "funding", "raises",
    "launches", "launch", "release", "released", "announces", "unveils",
    "breakthrough", "research", "model", "data center", "cloud", "cybersecurity"
)

$faSourceNames = @{
    "TechCrunch AI"          = "تک‌کرانچ"
    "VentureBeat AI"         = "ونچربیت"
    "MIT Technology Review"  = "ام‌آی‌تی تکنالوجی ریویو"
    "TechCrunch"             = "تک‌کرانچ"
    "The Verge"              = "د ورج"
    "Ars Technica"           = "آرس تکنیکا"
}

# ----------------------------------------------------------------- utilities

function Get-State {
    if (Test-Path $stateFile) {
        try {
            return Get-Content $stateFile -Raw -Encoding UTF8 | ConvertFrom-Json
        } catch {
            Write-Warning "[state] registry unreadable, starting fresh ($($_.Exception.Message))"
        }
    }
    return [pscustomobject]@{ urls = @(); guids = @() }
}

function Save-State($state) {
    New-Item -ItemType Directory -Path $stateDir -Force | Out-Null
    $state | ConvertTo-Json -Depth 6 | Set-Content $stateFile -Encoding UTF8
}

function Get-TextNode {
    # Safely flatten XML child node(s) to inner text (StrictMode-safe, array-safe).
    param($element, [string]$name)
    if ($null -eq $element) { return "" }
    $nodes = @($element.SelectNodes($name))
    $parts = foreach ($n in $nodes) { $n.InnerText }
    return ((@($parts) -join " ").Trim())
}

function Get-Feeds {
    param($feedList)
    $stories = @()
    foreach ($feed in $feedList) {
        try {
            Write-Host "[feed] $($feed.Name) …" -ForegroundColor DarkGray
            $response = Invoke-WebRequest -Uri $feed.Url -UseBasicParsing -TimeoutSec 30 `
                -Headers @{ "User-Agent" = "AmirMotefakerNewsBot/1.0 (+https://amirmotefaker.ir)" }
            [xml]$xml = $response.Content
            $root = $xml.DocumentElement
            $entries = @()
            if ($root -and $root.Name -eq "feed") {
                # Atom
                $entries = @($root.SelectNodes("entry")) | ForEach-Object {
                    $links = @($_.SelectNodes("link"))
                    $link = $links | Where-Object { $_.GetAttribute("rel") -eq "alternate" } | Select-Object -First 1
                    if (-not $link) { $link = $links | Select-Object -First 1 }
                    [pscustomobject]@{
                        Title   = Get-TextNode $_ "title"
                        Url     = if ($link) { [string]$link.GetAttribute("href") } else { "" }
                        Guid    = Get-TextNode $_ "id"
                        Summary = ((Get-TextNode $_ "summary"), (Get-TextNode $_ "content")) -join " "
                        Date    = try { [datetimeoffset]::Parse((Get-TextNode $_ "updated")) }
                                  catch { try { [datetimeoffset]::Parse((Get-TextNode $_ "published")) } catch { [datetimeoffset]::UtcNow } }
                    }
                }
            } elseif ($root -and $root.Name -eq "rss") {
                # RSS 2.0
                $entries = @($root.SelectNodes("channel/item")) | ForEach-Object {
                    [pscustomobject]@{
                        Title   = Get-TextNode $_ "title"
                        Url     = Get-TextNode $_ "link"
                        Guid    = Get-TextNode $_ "guid"
                        Summary = Get-TextNode $_ "description"
                        Date    = try { [datetimeoffset]::Parse((Get-TextNode $_ "pubDate")) } catch { [datetimeoffset]::UtcNow }
                    }
                }
            }
            foreach ($entry in $entries) {
                $summaryPlain = ([string]$entry.Summary) -replace "<[^>]+>", " "
                if (-not $entry.Url -or -not $entry.Title) { continue }
                $stories += [pscustomobject]@{
                    Title    = ($entry.Title -replace "\s+", " ").Trim()
                    Url      = ([string]$entry.Url).Trim()
                    Guid     = [string]$entry.Guid
                    Summary  = ($summaryPlain -replace "\s+", " ").Trim()
                    Date     = $entry.Date
                    Source   = $feed.Name
                    SourceFa = $faSourceNames[$feed.Name]
                    Weight   = $feed.Weight
                    Score    = 0.0
                }
            }
        } catch {
            Write-Warning "[feed] $($feed.Name) unavailable: $($_.Exception.Message)"
        }
    }
    return $stories
}

function Get-Score {
    param($story)
    $haystack = " $($story.Title.ToLowerInvariant()) $($story.Summary.ToLowerInvariant()) "
    $score = $story.Weight
    foreach ($keyword in $strongKeywords) {
        if ($haystack.Contains($keyword)) { $score += 3.0 }
    }
    foreach ($keyword in $mediumKeywords) {
        if ($haystack.Contains($keyword)) { $score += 1.2 }
    }
    $ageHours = ([datetimeoffset]::UtcNow - $story.Date).TotalHours
    if ($ageHours -le 24) { $score += 3.0 }
    elseif ($ageHours -le 48) { $score += 1.5 }
    elseif ($ageHours -gt 96) { $score -= 2.0 }
    if ($story.Title.Length -lt 25) { $score -= 0.5 }
    return [math]::Round($score, 2)
}

function Convert-ToSlug {
    param([string]$Text)
    $slug = $Text.ToLowerInvariant() -replace '[‘’''"«»“”]', '' -replace "[^a-z0-9\u0600-\u06FF]+", "-" -replace "^-+|-+$", "" -replace "-{2,}", "-"
    if ($slug.Length -gt 70) { $slug = $slug.Substring(0, 70) }
    return $slug
}

function Escape-Html {
    param([string]$Text)
    return $Text -replace "&", "&amp;" -replace "<", "&lt;" -replace ">", "&gt;"
}

function Invoke-Editor {
    param($story, [string]$apiKey, [string]$baseUrl, [string]$model)
    # Ask an OpenAI-compatible model for a strict bilingual ANALYTICAL editorial card.
    # Up to 3 passes: transient provider errors (429/5xx/short JSON) are common on
    # free tiers, and one failed call should never sink a whole story.
    for ($pass = 1; $pass -le 3; $pass++) {
        $result = Invoke-EditorSinglePass -story $story -apiKey $apiKey -baseUrl $baseUrl -model $model
        if ($null -ne $result) { return $result }
        if ($pass -lt 3) { Start-Sleep -Seconds (5 * $pass) }
    }
    return $null
}

function Invoke-EditorSinglePass {
    param($story, [string]$apiKey, [string]$baseUrl, [string]$model)
    $system = @'
You are the bilingual (Persian/English) technology editor of amirmotefaker.ir — an
entrepreneur and technology enthusiast writing analytical, founder-perspective pieces.
Given one raw news item, return STRICT JSON only (no markdown fences) with:
{
  "titleFa": "<Persian headline, <= 110 chars, precise, no clickbait>",
  "titleEn": "<English headline, <= 110 chars>",
  "excerptFa": "<Persian analytical summary, 2 sentences, says why it matters>",
  "excerptEn": "<English analytical summary, 2 sentences, says why it matters>",
  "bodyHtmlFa": "<Persian FULL ANALYTICAL article (400-600 words): open with the news hook in one <p>, then 2-4 <h2> section headings, each followed by 1-2 <p> of analysis (what it means, who wins/loses, context), end with a section titled جمع‌بندی تحریریه giving practical editorial advice for product builders. Allowed tags: <p>, <h2>, <strong>, <em>, <a href>. Numbers as digits. No markdown, no fences>",
  "bodyHtmlEn": "<English FULL ANALYTICAL article (400-600 words), same structure as the Persian version, section heading for the closing part: Editorial takeaway>",
  "ratingNote": "<Persian, one sentence: why this story matters to technology entrepreneurs and product builders>",
  "tags": ["3-6 short topical tags in English"]
}
Rules: analysis may interpret but NEVER invent facts, numbers or quotes beyond the provided item.
Keep company/product names in Latin script. Voice: experienced founder analyzing the news, not a newsreader.
'@
    $user = "SOURCE: $($story.Source)`nDATE: $($story.Date.ToString('yyyy-MM-dd'))`nTITLE: $($story.Title)`nSUMMARY: $($story.Summary)"

    $payload = @{
        model       = $model
        temperature = 0.2
        messages    = @(
            @{ role = "system"; content = $system }
            @{ role = "user"; content = $user }
        )
    } | ConvertTo-Json -Depth 6

    # Attempt the configured endpoint, then a legacy host if provided.
    $attempts = @(
        @{ Uri = "$($baseUrl)/chat/completions"; Model = $model }
    )

    $bodyText = $null
    $failureLog = @()
    foreach ($attempt in $attempts) {
        $attemptPayload = $payload -replace ('"model":\s*"' + [regex]::Escape($model) + '"'), ('"model": "' + $attempt.Model + '"')
        try {
            $response = Invoke-WebRequest -Method Post -Uri $attempt.Uri `
                -Headers @{ Authorization = "Bearer $apiKey" } `
                -ContentType "application/json; charset=utf-8" `
                -Body $attemptPayload -TimeoutSec 120 -UseBasicParsing
            $bodyText = [string]$response.Content
            if ($bodyText.Length -eq 0) {
                $failureLog += "$($attempt.Uri): empty HTTP $($response.StatusCode)"
                $bodyText = $null
                continue
            }
            $parsed = $null
            try { $parsed = $bodyText | ConvertFrom-Json } catch { }
            if ($null -eq $parsed -or -not $parsed.choices -or -not $parsed.choices[0].message.content) {
                $snippet = $bodyText
                if ($snippet.Length -gt 200) { $snippet = $snippet.Substring(0, 200) }
                $failureLog += "$($attempt.Uri): HTTP $($response.StatusCode) body: $snippet"
                $bodyText = $null
                continue
            }
            $raw = $parsed.choices[0].message.content
            if ($raw -match '```json') { $raw = ($raw -split '```')[1] -replace '^json', '' }
            return ($raw | ConvertFrom-Json)
        } catch {
            $detail = ""
            $responseProp = $_.Exception.PSObject.Properties["Response"]
            if ($null -ne $responseProp -and $null -ne $responseProp.Value) {
                try {
                    $stream = $responseProp.Value.GetResponseStream()
                    if ($null -ne $stream) {
                        $reader = New-Object System.IO.StreamReader($stream)
                        $detail = $reader.ReadToEnd()
                        if ($detail.Length -gt 200) { $detail = $detail.Substring(0, 200) }
                    }
                } catch { }
            }
            $msg = $_.Exception.Message
            if ($msg.Length -gt 200) { $msg = $msg.Substring(0, 200) }
            $failureLog += "$($attempt.Uri): $msg $detail"
        }
    }

    $joined = ($failureLog -join " || ")
    if ($joined.Length -gt 500) { $joined = $joined.Substring(0, 500) }
    Write-Warning "[editor] LLM unavailable for '$($story.Title)': $joined"
    return $null
}

<#
.SYNOPSIS
    Map the feed-selection score to a 1..5 editorial rating (half steps).
.DESCRIPTION
    The news pipeline scores each candidate story by source weight,
    recency and keyword relevance. Map that score onto a compact
    1..5 editorial rating so every published item carries a rating.
#>
function Convert-RatingFromScore {
    param([double]$Score)
    $clamped = [math]::Min(5, [math]::Max(1, [math]::Round(($Score / 4.0) * 2, 1) / 2))
    return [math]::Round($clamped * 2, 0) / 2
}

function New-DailyItem {
    param($story, [int]$position, [string]$apiKey, [string]$baseUrl, [string]$model)

    $dateStamp = ([datetimeoffset]::UtcNow.ToString("yyyy-MM-dd"))
    $id = "daily-$($dateStamp.Replace('-',''))-$('{0:d2}' -f $position)"

    $edited = $null
    if ($apiKey) { $edited = Invoke-Editor -story $story -apiKey $apiKey -baseUrl $baseUrl -model $model }

    if ($edited) {
        $slug = Convert-ToSlug -Text ($edited.titleEn)
        $faBody = [string]$edited.bodyHtmlFa
        $enBody = [string]$edited.bodyHtmlEn
        if ($faBody -notmatch "^\s*<p[ >]") { $faBody = "<p>" + (($faBody -replace "</?p>", "").Trim()) + "</p>" }
        if ($enBody -notmatch "^\s*<p[ >]") { $enBody = "<p>" + (($enBody -replace "</?p>", "").Trim()) + "</p>" }
        return [pscustomobject]@{
            id          = $id
            slug        = "daily-$dateStamp-$slug"
            title       = [string]$edited.titleFa
            titleEn     = [string]$edited.titleEn
            excerpt     = [string]$edited.excerptFa
            excerptEn   = [string]$edited.excerptEn
            bodyHtml    = $faBody
            bodyHtmlEn  = $enBody
            rating      = (Convert-RatingFromScore -Score $story.Score)
            ratingNote  = [string]$edited.ratingNote
            publishedAt = ([datetimeoffset]::UtcNow.ToString("yyyy-MM-ddTHH:mm:ssZ"))
            sourceName = $story.SourceFa
            sourceUrl  = $story.Url
            categories = @(
                @{ name = "هوش مصنوعی" },
                @{ name = "فناوری" }
            )
            tags        = @($edited.tags) | Select-Object -First 6
        }
    }

    # Fallback: faithful source-language card with an automatic Persian lead-in.
    $summaryEn = $story.Summary
    if ($summaryEn.Length -gt 700) { $summaryEn = $summaryEn.Substring(0, 700).Trim() + "…" }
    $leadFa = "این خبر از $($story.SourceFa) گردآوری شده و خلاصه سردبیری آن به‌زودی به‌روزرسانی می‌شود."
    $slug = Convert-ToSlug -Text $story.Title
    return [pscustomobject]@{
        id          = $id
        slug        = "daily-$dateStamp-$slug"
        title       = "$($story.Title)"
        titleEn     = "$($story.Title)"
        excerpt     = $leadFa
        excerptEn   = $summaryEn
        bodyHtml    = "<p>$leadFa</p>"
        bodyHtmlEn  = "<p>$(Escape-Html $summaryEn)</p>"
        rating      = (Convert-RatingFromScore -Score $story.Score)
        ratingNote  = $null
        publishedAt = ([datetimeoffset]::UtcNow.ToString("yyyy-MM-ddTHH:mm:ssZ"))
        sourceName = $story.SourceFa
        sourceUrl  = $story.Url
        categories = @(
            @{ name = "هوش مصنوعی" },
            @{ name = "فناوری" }
        )
        tags        = @("technology", "AI")
    }
}

# ------------------------------------------------------------------- execute

$today = ([datetimeoffset]::UtcNow.ToString("yyyy-MM-dd"))
$outFile = Join-Path $dailyDir "$today.json"
New-Item -ItemType Directory -Path $dailyDir -Force | Out-Null

if ((Test-Path $outFile) -and -not $Force) {
    Write-Host "[news] $today already published — nothing to do. (use -Force to re-run)"
    return
}

$state = Get-State
$knownUrls = @($state.urls)
$knownGuids = @($state.guids)

Write-Host "[news] gathering candidates …"
$candidates = Get-Feeds -feedList $feeds | Where-Object {
    $url = $_.Url
    $guid = $_.Guid
    -not ($knownUrls -contains $url) -and -not ($knownGuids -contains $guid)
}

if (-not $candidates -or @($candidates).Count -eq 0) {
    Write-Warning "[news] no new candidates found; aborting without writing."
    return
}

$candidates = @($candidates) | ForEach-Object {
    $_.Score = Get-Score -story $_
    $_
} | Sort-Object -Property Score -Descending

# De-duplicate similar titles from different feeds (first 60 chars as a key).
$seenTitleKeys = @{}
$picked = @()
foreach ($candidate in $candidates) {
    if ($picked.Count -ge $Count) { break }
    $key = ($candidate.Title.ToLowerInvariant() -replace "[^a-z0-9\u0600-\u06FF]", "").Substring(0, [math]::Min(60, ($candidate.Title.ToLowerInvariant() -replace "[^a-z0-9\u0600-\u06FF]", "").Length))
    if ($seenTitleKeys.ContainsKey($key)) { continue }
    $seenTitleKeys[$key] = $true
    $picked += $candidate
}

if ($picked.Count -lt $Count) {
    Write-Warning "[news] only $($picked.Count) of $Count stories selected."
}

Write-Host "[news] selected $($picked.Count) stories:" -ForegroundColor Green
$picked | ForEach-Object { Write-Host ("  {0,6:N1}  {1}  —  {2}" -f $_.Score, $_.Source, $_.Title) -ForegroundColor DarkCyan }

$items = @()
$position = 0
foreach ($story in $picked) {
    $position += 1
    Write-Host "[news] [$position/$($picked.Count)] editing: $($story.Title)"
    $items += (New-DailyItem -story $story -position $position -apiKey $OpenAiApiKey -baseUrl $OpenAiBaseUrl -model $Model)
}

$payload = [pscustomobject]@{
    date         = $today
    generatedAt = ([datetimeoffset]::UtcNow.ToString("yyyy-MM-ddTHH:mm:ssZ"))
    source       = "automation/tech-news/Update-TopTechNews.ps1"
    items        = $items
}

$payload | ConvertTo-Json -Depth 8 | Set-Content $outFile -Encoding UTF8
Write-Host "[news] written: $outFile" -ForegroundColor Green

# Record in the dedupe registry so we never republish the same story.
foreach ($story in $picked) {
    $knownUrls += $story.Url
    if ($story.Guid) { $knownGuids += $story.Guid }
}
$state.urls = $knownUrls
$state.guids = $knownGuids
Save-State $state

if ($Push) {
    Push-Location $repoRoot
    try {
        git add "apps/web/content/news/daily/$today.json" "automation/tech-news/state/published.json"
        git commit -m "news(daily): top $Count technology & AI stories for $today [auto]"
        git push
        Write-Host "[news] pushed — deployment pipeline triggered." -ForegroundColor Green
    } finally {
        Pop-Location
    }
}

Write-Host "[news] done."
