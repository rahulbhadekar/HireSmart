$ErrorActionPreference = "Stop"

$folder = Join-Path $PSScriptRoot "public\images\companies"

New-Item -ItemType Directory -Force -Path $folder | Out-Null

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$logos = [ordered]@{

    "google" = "Google 2026 logo.svg"

    "microsoft" = "Microsoft logo (2012).svg"

    "amazon" = "Amazon 2024.svg"

    "infosys" = "Infosys logo.svg"

    "tcs" = "Tcs-logo-1.svg"

    "ibm" = "IBM logo.svg"

    "accenture" = "Accenture logo.svg"

    "wipro" = "Wipro new logo.svg"

    "cognizant" = "Cognizant's logo.svg"

    "capgemini" = "Capgemini 201x logo.svg"

    "deloitte" = "Logo of Deloitte.svg"

    "hcltech" = "HCLTech-new-logo.svg"

    "tech-mahindra" = "Tech Mahindra New Logo.svg"

    "oracle" = "Oracle logo.svg"

    "adobe" = "Adobe Corporate logo.svg"
}

$success = 0
$failed = @()
$total = $logos.Count

Write-Host ""
Write-Host "HireSmart Full Company Logo Setup" -ForegroundColor Magenta
Write-Host "================================="

foreach ($company in $logos.Keys) {

    $filename = $logos[$company]

    $encoded = [Uri]::EscapeDataString(
        $filename.Replace(" ", "_")
    )

    $target = Join-Path $folder "$company.svg"

    $temp = "$target.tmp"

    $urls = @(
        "https://commons.wikimedia.org/wiki/Special:FilePath/$encoded"
    )

    # Generate direct Wikimedia upload URL
    $normalized = $filename.Replace(" ", "_")

    $md5 = [System.Security.Cryptography.MD5]::Create()

    $hash = [BitConverter]::ToString(
        $md5.ComputeHash(
            [Text.Encoding]::UTF8.GetBytes($normalized)
        )
    ).Replace("-", "").ToLower()

    $md5.Dispose()

    $directUrl = "https://upload.wikimedia.org/wikipedia/commons/$($hash.Substring(0,1))/$($hash.Substring(0,2))/$encoded"

    $urls = @($directUrl) + $urls

    $downloaded = $false

    Write-Host ""
    Write-Host "Downloading $company..." -ForegroundColor Cyan

    foreach ($url in $urls) {

        try {

            Invoke-WebRequest `
                -Uri $url `
                -OutFile $temp `
                -UseBasicParsing `
                -UserAgent "HireSmartLogoSetup/1.0" `
                -MaximumRedirection 10 `
                -TimeoutSec 60 `
                -ErrorAction Stop

            # Validate SVG
            $xmlSettings = New-Object System.Xml.XmlReaderSettings
            $xmlSettings.DtdProcessing = [System.Xml.DtdProcessing]::Ignore
            $xmlSettings.XmlResolver = $null

            $reader = [System.Xml.XmlReader]::Create(
                $temp,
                $xmlSettings
            )

            try {
                $svg = New-Object System.Xml.XmlDocument
                $svg.XmlResolver = $null
                $svg.Load($reader)
            }
            finally {
                $reader.Dispose()
            }

            if ($svg.DocumentElement.LocalName -ne "svg") {
                throw "Downloaded file is not a valid SVG"
            }

            if ($svg.SelectNodes("//*[local-name()='script' or local-name()='foreignObject']").Count -gt 0) {
                throw "Unexpected active SVG content"
            }

            # Save only after successful validation
            Move-Item -Path $temp -Destination $target -Force

            Write-Host "[SUCCESS] $company.svg" -ForegroundColor Green

            $downloaded = $true
            $success++

            break

        }
        catch {

            Remove-Item $temp -ErrorAction SilentlyContinue

            Write-Host "Download attempt failed." -ForegroundColor Yellow

            Write-Host $_.Exception.Message

            Start-Sleep -Seconds 3
        }
    }

    if (-not $downloaded) {

        $failed += $company

        Write-Host "[FAILED] $company" -ForegroundColor Red
    }

    Start-Sleep -Seconds 2
}

Write-Host ""
Write-Host "=================================" -ForegroundColor Magenta
Write-Host "DOWNLOAD SUMMARY"
Write-Host "Total companies: $total"
Write-Host "Successful: $success" -ForegroundColor Green
Write-Host "Failed: $($failed.Count)" -ForegroundColor Red

if ($failed.Count -gt 0) {

    Write-Host ""
    Write-Host "Failed companies:" -ForegroundColor Yellow

    $failed | ForEach-Object {
        Write-Host "- $_"
    }
}

Write-Host ""
Write-Host "Folder: $folder"
Write-Host "================================="

Invoke-Item $folder