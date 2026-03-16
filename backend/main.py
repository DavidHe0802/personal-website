"""
FastAPI backend: serves the React app (static) and the Digital Twin chat API (SSE).
Run with: uvicorn backend.main:app --reload --host 0.0.0.0 --port 8080
"""
import os
import asyncio
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

app = FastAPI(title="David Runyu He — Portfolio API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Optional: proxy to external agent (set AGENT_API_URL in env)
AGENT_API_URL = os.environ.get("AGENT_API_URL", "").rstrip("/")
try:
    _base = Path(__file__).resolve().parent.parent
except NameError:
    _base = Path.cwd()
STATIC_DIR = _base / "dist"


class ChatRequest(BaseModel):
    message: str


async def stream_from_external(url: str, message: str):
    """Stream SSE from external agent API."""
    import httpx
    async with httpx.AsyncClient(timeout=60.0) as client:
        async with client.stream(
            "POST",
            url,
            json={"message": message},
            headers={"Accept": "text/event-stream"},
        ) as response:
            async for chunk in response.aiter_text():
                yield chunk


async def mock_sse_stream(message: str):
    """Mock SSE stream when no AGENT_API_URL is set."""
    yield f"data: Received: {message!r}. Connect an external agent by setting AGENT_API_URL.\n\n"
    await asyncio.sleep(0.5)
    yield "data: [DONE]\n\n"


@app.post("/api/chat")
async def chat_sse(request: ChatRequest):
    """Stream chat response via SSE. Proxies to AGENT_API_URL if set."""
    if AGENT_API_URL:
        url = f"{AGENT_API_URL}/chat" if not AGENT_API_URL.endswith("/chat") else AGENT_API_URL
        return StreamingResponse(
            stream_from_external(url, request.message),
            media_type="text/event-stream",
            headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
        )
    return StreamingResponse(
        mock_sse_stream(request.message),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


# Serve React static build when present (production)
if STATIC_DIR.is_dir():
    app.mount("/assets", StaticFiles(directory=STATIC_DIR / "assets"), name="assets")

    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        file_path = STATIC_DIR / full_path
        if file_path.is_file():
            return FileResponse(file_path)
        return FileResponse(STATIC_DIR / "index.html")
else:
    @app.get("/")
    def root():
        return {"message": "API only. Run the React dev server (npm run dev) for the UI."}
