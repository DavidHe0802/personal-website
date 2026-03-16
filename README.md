# David (Runyu He) — Personal Portfolio

React frontend + **Python (FastAPI)** backend. **Modern Neo-Zen** aesthetic. Digital Twin chat streams via SSE. **Build and run with Docker—no Node or npm on your machine.**

## Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Framer Motion  
- **Backend:** Python 3, FastAPI, uvicorn  
- **Build & run:** Docker (multi-stage: Node builds React -> Python serves app + API)

---

## Build and run with Docker (recommended)

No need to install Node, npm, or Python locally. Docker builds the React app and runs the app with uvicorn.

**One-time build and run:**

```bash
docker compose up --build
```

Or with plain Docker:

```bash
docker build -t david-portfolio .
docker run -p 8080:8080 david-portfolio
```

Open **http://localhost:8080**.

**Point the Digital Twin chat at your agent API:**

```bash
docker run -p 8080:8080 -e AGENT_API_URL=https://your-agent.azurewebsites.net david-portfolio
```

Or with Compose, set `AGENT_API_URL` in a `.env` file or:

```bash
AGENT_API_URL=https://your-agent.azurewebsites.net docker compose up
```

---

## Digital Twin chat

- The UI calls **`/api/chat`**; the backend proxies to an external agent when `AGENT_API_URL` is set, otherwise returns a short mock.
- If the agent stream contains **`<WAITING_MASTER_AGENT>`**, the UI shows "Consulting David's schedule..." and hides the tag.

---

## Optional: run locally (with Node + Python)

If you want to develop without Docker:

1. **Backend (Python venv):**  
   `python -m venv .venv` -> activate -> `pip install -r requirements.txt` -> `uvicorn backend.main:app --reload --host 0.0.0.0 --port 8080`
2. **Frontend (Node):**  
   `npm install` -> `npm run dev`  
   Open http://localhost:3000 (Vite proxies `/api` to the backend).

Or use the convenience script:

```powershell
# Windows
.\scripts\run-dev.ps1
```

```bash
# Linux/macOS
./scripts/run-dev.sh
```

---

## Project structure

```
backend/main.py     # FastAPI app, /api/chat SSE, serves static from dist/
src/                # React app (built inside Docker)
requirements.txt    # Python deps
Dockerfile          # Builds React, then runs uvicorn
docker-compose.yml  # One-command up
```
