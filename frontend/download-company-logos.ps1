
$folder = "D:\HireSmart\frontend\public\images\companies"

New-Item -ItemType Directory -Force -Path $folder | Out-Null

$companies = [ordered]@{
    "google"        = "google.com"
    "microsoft"     = "microsoft.com"
    "amazon"        = "amazon.com"
    "infosys"       = "infosys.com"
    "tcs"           = "tcs.com"
    "ibm"           = "ibm.com"
    "accenture"     = "accenture.com"
    "wipro"         = "wipro.com"
    "cognizant"     = "cognizant.com"
    "capgemini"     = "capgemini.com"
    "deloitte"      = "deloitte.com"
    "hcltech"       = "hcltech.com"
    "tech-mahindra" = "techmahindra.com"
    "oracle"        = "oracle.com"
    "adobe"         = "adobe.com"
}

$success = 0
$failed = 0

foreach ($company in $companies.Keys) {

    $domain = $companies[$company]

    $url = "https://www.google.com/s2/favicons?domain=$domain&sz=128"

    $file = Join-Path $folder "$company.png"

    try {

        Write-Host "Downloading $company..." -ForegroundColor Cyan

        Invoke-WebRequest `
            -Uri $url `
            -OutFile $file `
            -TimeoutSec 30 `
            -ErrorAction Stop

        $bytes = [System.IO.File]::ReadAllBytes($file)

        if ($bytes.Length -lt 8 -or
            [System.BitConverter]::ToString($bytes, 0, 8) -ne
            "89-50-4E-47-0D-0A-1A-0A") {

            throw "Invalid PNG image"
        }

        Write-Host "[SUCCESS] $company.png" -ForegroundColor Green

        $success++

    } catch {

        Remove-Item $file -ErrorAction SilentlyContinue

        Write-Host "[FAILED] $company" -ForegroundColor Red

        $failed++

    }

    Start-Sleep -Milliseconds 300
}

Write-Host ""
Write-Host "==============================" -ForegroundColor Magenta
Write-Host "Download Completed"
Write-Host "Successful: $success" -ForegroundColor Green
Write-Host "Failed: $failed" -ForegroundColor Red
Write-Host "Folder: $folder"
Write-Host "==============================" -ForegroundColor Magenta

Invoke-Item $folder
