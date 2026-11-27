<#
.SYNOPSIS
    Publish-Redesign.ps1 — run the quality gate, then commit and push the v14 redesign.

.DESCRIPTION
    The safe path to production:
      1. Run Test-Redesign.ps1 (install + lint + build + smoke test). Add -SkipSmoke
         to skip the local server checks if you already validated them.
      2. Create a release branch (redesign/v14) and commit all changes.
      3. Push the branch and open a PR, or push directly to main with -ToMain.

    NOTE: this script never deploys to Cloudflare by itself — the existing
    pipeline (OpenNext preview → release gate) stays the single production path.

.EXAMPLE
    pwsh ./scripts/Publish-Redesign.ps1

.EXAMPLE
    pwsh ./scripts/Publish-Redesign.ps1 -ToMain -Message "feat: news v2 + v14 design"
#>
[CmdletBinding()]
param(
    [string]$Branch = "redesign/v14",
    [string]$Message = "feat: news v2 static architecture + v14 design system + daily news automation",
    [switch]$SkipSmoke,
    [switch]$ToMain
)

$ErrorActionPreference = "Stop"
$repoRoot = (Resolve-Path (Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path) "..")).Path

Push-Location $repoRoot
try {
    if (Get-Command git -ErrorAction SilentlyContinue) {
        if (-not (git rev-parse --is-inside-work-tree 2>$null)) { throw "Not inside a git work tree: $repoRoot" }
    } else {
        throw "git is not available on PATH."
    }

    if (-not $SkipSmoke) {
        & (Join-Path $repoRoot "scripts" "Test-Redesign.ps1")
    }

    git add -A
    $status = git status --porcelain
    if (-not $status) {
        Write-Host "Nothing to commit — working tree clean." -ForegroundColor Yellow
        return
    }

    if ($ToMain) {
        git checkout main
        git pull --rebase origin main
    } else {
        git switch -c $Branch
    }

    git commit -m $Message
    git push -u origin ($(if ($ToMain) { "main" } else { $Branch }))

    if ($ToMain) {
        Write-Host "`nPushed to main — the existing deploy pipeline is now running." -ForegroundColor Green
    } else {
        Write-Host "`nBranch '$Branch' pushed. Open the PR at:" -ForegroundColor Green
        Write-Host "  https://github.com/AmirMotefaker/amirmotefaker-site/compare/main...$Branch"
    }
} finally {
    Pop-Location
}
