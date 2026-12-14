$ErrorActionPreference = "Stop"

if (-not (git rev-parse --is-inside-work-tree 2>$null)) {
    throw "Git repository not found. Run this script from your web1_development repository folder."
}

$branch = (git branch --show-current).Trim()
if ([string]::IsNullOrWhiteSpace($branch)) {
    throw "Could not detect the current Git branch."
}

$remote = git remote get-url origin 2>$null
if (-not $remote) {
    throw "The origin remote is not configured. Check git remote -v first."
}

$folder = Join-Path $PSScriptRoot "javascript_45"
if (-not (Test-Path $folder)) {
    throw "javascript_45 folder not found next to this script."
}

$files = Get-ChildItem -Path $folder -Filter "*.js" | Sort-Object Name
if ($files.Count -ne 45) {
    throw "Expected 45 JavaScript files, found $($files.Count)."
}

foreach ($file in $files) {
    Write-Host "`nProcessing $($file.Name)" -ForegroundColor Cyan
    git add -- $file.FullName
    git commit -m "Add JavaScript example: $($file.BaseName)"
    if ($LASTEXITCODE -ne 0) {
        throw "Commit failed for $($file.Name). Fix the issue and rerun after checking git status."
    }
    git push origin $branch
    if ($LASTEXITCODE -ne 0) {
        throw "Push failed for $($file.Name). Check your internet/login, then inspect git status and git log before continuing."
    }
}
Write-Host "`nFinished: 45 separate commits have been pushed." -ForegroundColor Green
