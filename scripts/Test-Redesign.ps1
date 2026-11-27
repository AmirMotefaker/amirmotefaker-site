<#
.SYNOPSIS
    Test-Redesign.ps1 — full local quality gate for the v14 redesign + news v2 pipeline.

.DESCRIPTION
    Runs the exact same gates CI runs, plus a production-server smoke test:
      1. npm ci (optional, -SkipInstall to reuse node_modules)
      2. lint (eslint, zero warnings)
      3. build (news bundle + route verification + Next.js static generation)
      4. smoke test on a real next start server:
         - /fa and /en render the new homepage (H1, news section, metrics)
         - /fa/news lists the archive with items (NOT 0 — regression check for the Workers fs bug)
         - /fa/news/page/2 paginates
         - a sample article page returns 200 with content
         - feed.xml contains items (was empty in production)
         - llms.txt contains the news section
         - sitemap.xml contains article URLs

.EXAMPLE
    pwsh ./scripts/Test-Redesign.ps1
#>
[CmdletBinding()]
param(
    [switch]$SkipInstall
)

$ErrorActionPreference = "Stop"
$repoRoot = (Resolve-Path (Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path) "..")).Path
$web = Join-Path $repoRoot "apps" "web"

function Step($name, [scriptblock]$action) {
    Write-Host "`n▸ $name" -ForegroundColor Cyan
    & $action
    if ($LASTEXITCODE -ne 0 -and $null -ne $LASTEXITCODE) { throw "Step failed: $name (exit $LASTEXITCODE)" }
}

Step "Install dependencies" {
    if ($SkipInstall) { Write-Host "  skipped."; return }
    Push-Location $web
    try { npm ci } finally { Pop-Location }
}

Step "Lint" {
    Push-Location $web
    try { npm run lint } finally { Pop-Location }
}

Step "Build (news bundle + static generation)" {
    Push-Location $web
    try { npm run build } finally { Pop-Location }
}

Write-Host "`n▸ Starting production server for smoke test…" -ForegroundColor Cyan
$server = Start-Process -FilePath "npm" -ArgumentList "run", "start" -WorkingDirectory $web `
    -PassThru -NoNewWindow -RedirectStandardOutput "$web\.next-server.log" -RedirectStandardError "$web\.next-server.err.log"
try {
    # Wait for readiness
    $ready = $false
    for ($i = 0; $i -lt 60; $i++) {
        Start-Sleep -Seconds 1
        try {
            Invoke-WebRequest -Uri "http://localhost:3000/fa" -UseBasicParsing -TimeoutSec 2 | Out-Null
            $ready = $true
            break
        } catch { <# retry #> }
    }
    if (-not $ready) {
        Get-Content "$web\.next-server.err.log" -ErrorAction SilentlyContinue | Select-Object -Last 30
        throw "Server did not become ready within 60 seconds."
    }

    function Check($label, $condition) {
        if ($condition) { Write-Host "  PASS  $label" -ForegroundColor Green }
        else { Write-Host "  FAIL  $label" -ForegroundColor Red; $script:failed = $true }
    }

    $script:failed = $false

    $faHome = (Invoke-WebRequest -Uri "http://localhost:3000/fa" -UseBasicParsing).Content
    Check "fa homepage renders H1" ($faHome -match "<h1")
    Check "fa homepage links to products" ($faHome -match "/fa/products")
    Check "fa homepage shows newsroom section" ($faHome -match "/fa/news")

    $enHome = (Invoke-WebRequest -Uri "http://localhost:3000/en" -UseBasicParsing).Content
    Check "en homepage renders H1" ($enHome -match "<h1")

    $news = (Invoke-WebRequest -Uri "http://localhost:3000/fa/news" -UseBasicParsing).Content
    Check "fa/news contains articles (archive not empty)" ($news -match 'href="[^"]*/fa/news/[^"]+"')
    Check "fa/news exposes search index" ($news -match "search-index")

    $page2 = Invoke-WebRequest -Uri "http://localhost:3000/fa/news/page/2" -UseBasicParsing
    Check "fa/news/page/2 returns 200" ($page2.StatusCode -eq 200)

    # Pull a real article slug from the search index.
    $searchIndex = (Invoke-WebRequest -Uri "http://localhost:3000/fa/news/search-index.json" -UseBasicParsing).Content | ConvertFrom-Json
    Check "search index has items" (@($searchIndex).Count -gt 0)

    $sampleSlug = $searchIndex[0].slug
    $article = (Invoke-WebRequest -Uri "http://localhost:3000/fa/news/$sampleSlug" -UseBasicParsing).Content
    Check "sample article '$sampleSlug' returns content" ($article -match "<h1")
    Check "article embeds NewsArticle JSON-LD" ($article -match "NewsArticle")
    Check "article embeds BreadcrumbList" ($article -match "BreadcrumbList")

    $feed = (Invoke-WebRequest -Uri "http://localhost:3000/feed.xml" -UseBasicParsing).Content
    Check "feed.xml contains items" ($feed -match "<item>")
    $llms = (Invoke-WebRequest -Uri "http://localhost:3000/llms.txt" -UseBasicParsing).Content
    Check "llms.txt contains news section" ($llms -match "Technology News")
    $sitemap = (Invoke-WebRequest -Uri "http://localhost:3000/sitemap.xml" -UseBasicParsing).Content
    Check "sitemap contains article URLs" (@([regex]::Matches($sitemap, "/fa/news/")).Count -gt 100)

    if ($script:failed) { throw "Smoke test FAILED — see the FAIL lines above." }
    Write-Host "`nALL CHECKS PASSED ✔" -ForegroundColor Green
} finally {
    if ($server -and -not $server.HasExited) {
        Stop-Process -Id $server.Id -Force -ErrorAction SilentlyContinue
        Write-Host "`n▸ Server stopped." -ForegroundColor DarkGray
    }
}
