$folders = @(
    "src/assets/images",
    "src/assets/logos",
    "src/assets/icons",
    "src/components/common",
    "src/components/ui",
    "src/components/jobs",
    "src/components/resume",
    "src/components/dashboard",
    "src/pages/public",
    "src/pages/auth",
    "src/pages/candidate",
    "src/pages/recruiter",
    "src/pages/admin",
    "src/pages/errors",
    "src/layouts",
    "src/services",
    "src/context",
    "src/hooks",
    "src/routes",
    "src/utils",
    "src/constants"
)

foreach ($folder in $folders) {
    New-Item -ItemType Directory -Path (Join-Path $PSScriptRoot $folder) -Force | Out-Null
}

Write-Host "All HireSmart folders created successfully!" -ForegroundColor Green