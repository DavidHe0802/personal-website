#!/usr/bin/env bash
# Run backend (uvicorn) and frontend (Vite) for local dev.
# Usage: from project root: ./scripts/run-dev.sh
# Or run in two terminals:
#   Terminal 1: source .venv/bin/activate && uvicorn backend.main:app --reload --host 0.0.0.0 --port 8080
#   Terminal 2: npm run dev

set -e
cd "$(dirname "$0")/.."
VENV=".venv"
if [[ ! -d "$VENV" ]]; then
  echo "Creating venv at .venv..."
  python3 -m venv .venv
  source .venv/bin/activate
  pip install -r requirements.txt
else
  source .venv/bin/activate
fi
echo "Starting backend on http://127.0.0.1:8080"
uvicorn backend.main:app --reload --host 0.0.0.0 --port 8080 &
sleep 2
echo "Starting frontend on http://localhost:3000 (proxies /api to backend)"
npm run dev
