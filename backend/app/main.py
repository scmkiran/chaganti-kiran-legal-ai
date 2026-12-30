import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Chaganti Kiran Legal AI API",
    version="0.1.0",
    description=(
        "Local-first development API for an Indian legal practice workspace. "
        "Not a substitute for professional legal research or advocate review."
    ),
)

# Development-only local frontend origin. Tighten this list before deployment.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in os.getenv("FRONTEND_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",") if origin.strip()],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok", "app": "Chaganti Kiran Legal AI", "version": "0.1.0"}


@app.get("/")
def root() -> dict[str, str]:
    return {
        "message": "Chaganti Kiran Legal AI API",
        "docs": "/docs",
        "health": "/health",
    }
