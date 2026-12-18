# Build + verify + render one clinic.   .\make.ps1 <clinic-folder-name> [-Video]
param([Parameter(Mandatory=$true)][string]$Clinic, [switch]$Video)
$ErrorActionPreference = "Stop"
node tools/build.js "clinics/$Clinic/data.json"; if ($LASTEXITCODE) { exit 1 }
node tools/verify.js "clinics/$Clinic/out/index.html"; if ($LASTEXITCODE) { exit 1 }
if ($Video) { node tools/render.js "clinics/$Clinic/out/index.html" --video } else { node tools/render.js "clinics/$Clinic/out/index.html" }
Write-Host "Done -> clinics/$Clinic/out/" -ForegroundColor Green
