# Ensure venv exists and install deps. Then run backend and frontend in two terminals.
# Terminal 1: .\.venv\Scripts\Activate.ps1; uvicorn backend.main:app --reload --host 0.0.0.0 --port 8080
# Terminal 2: npm run dev

$root = Split-Path -Parent $PSScriptRoot
Set-Location $root
$venv = Join-Path $root ".venv"
if (-not (Test-Path $venv)) {
    Write-Host "Creating .venv..."
    python -m venv .venv
}
& (Join-Path $venv "Scripts" "Activate.ps1")
pip install -q -r requirements.txt
Write-Host "Backend deps ready. In another terminal run: npm run dev"
Write-Host "Starting backend..."
uvicorn backend.main:app --reload --host 0.0.0.0 --port 8080
