import os
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Literal, Optional

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from groq import (
    APIConnectionError,
    APIStatusError,
    AuthenticationError,
    Groq,
    RateLimitError,
)
from pydantic import BaseModel, Field

from database import get_all_watches, get_watch_by_id, init_db

ENV_PATH = Path(__file__).resolve().parent / ".env"
load_dotenv(dotenv_path=ENV_PATH)


@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="Royal Timecraft API",
    description="Backend REST API for Royal Timecraft AI-powered watch shopping assistant.",
    version="1.0.0",
    lifespan=lifespan,
)

# Open CORS for local VS Code development; restrict allow_origins before deploying publicly.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


class ChatHistoryItem(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(..., max_length=1500)


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=1000)
    history: list[ChatHistoryItem] = Field(default_factory=list)


def get_groq_config() -> tuple[str, str]:
    api_key = os.getenv("GROQ_API_KEY", "").strip()
    model_id = os.getenv("GROQ_MODEL", "").strip()

    if not api_key or api_key == "your_existing_groq_api_key":
        raise HTTPException(
            status_code=503,
            detail="GROQ_API_KEY is missing or still set to the placeholder in backend/.env.",
        )

    if not model_id or model_id == "your_supported_model_id":
        raise HTTPException(
            status_code=503,
            detail="GROQ_MODEL is missing or still set to the placeholder in backend/.env. Set it to a supported model ID from console.groq.com.",
        )

    return api_key, model_id


def build_catalog_prompt(watches: list[dict]) -> str:
    lines = []
    for watch in watches:
        lines.append(
            f"- {watch['name']} | Category: {watch['category']} | "
            f"Price: ₹{watch['price']:,.0f} | Details: {watch['description']}"
        )
    return "\n".join(lines)


@app.get("/")
def root():
    api_key = os.getenv("GROQ_API_KEY", "").strip()
    model_id = os.getenv("GROQ_MODEL", "").strip()
    ai_ready = bool(
        api_key
        and api_key != "your_existing_groq_api_key"
        and model_id
        and model_id != "your_supported_model_id"
    )
    return {
        "status": "online",
        "service": "Royal Timecraft API",
        "database": "sqlite connected",
        "ai_configured": ai_ready,
    }


@app.get("/watches")
def list_watches(
    category: Optional[str] = Query(default=None),
    search: Optional[str] = Query(default=None),
    max_price: Optional[float] = Query(default=None, ge=0),
):
    return get_all_watches(category=category, search=search, max_price=max_price)


@app.get("/watches/{watch_id}")
def watch_detail(watch_id: int):
    watch = get_watch_by_id(watch_id)
    if not watch:
        raise HTTPException(status_code=404, detail="Watch not found.")
    return watch


@app.post("/chat")
def chat_with_assistant(payload: ChatRequest):
    user_message = payload.message.strip()
    if not user_message:
        raise HTTPException(status_code=400, detail="Please enter a message.")

    api_key, model_id = get_groq_config()
    watches = get_all_watches()
    catalog_text = build_catalog_prompt(watches)

    system_prompt = (
        "You are the Royal Timecraft AI Watch Assistant, a knowledgeable and friendly "
        "concierge for an online luxury and everyday watch store in India.\n"
        "Use the live store catalog below when making recommendations. Always quote exact "
        "product names and INR (₹) prices from this list. Do not invent fake store products.\n"
        "You may also answer general horology questions clearly (e.g., analog vs digital, "
        "automatic vs quartz, gifting tips, office wear styling).\n"
        "Keep answers concise, easy to scan with short bullet points when listing watches, "
        "and mention the user's budget fit.\n\n"
        f"CURRENT STORE CATALOG:\n{catalog_text}"
    )

    messages: list[dict] = [{"role": "system", "content": system_prompt}]
    for item in payload.history[-6:]:
        cleaned = item.content.strip()
        if cleaned:
            messages.append({"role": item.role, "content": cleaned})
    messages.append({"role": "user", "content": user_message})

    try:
        client = Groq(api_key=api_key)
        completion = client.chat.completions.create(
            model=model_id,
            messages=messages,
            temperature=0.6,
            max_tokens=450,
        )
        reply_text = (completion.choices[0].message.content or "").strip()
        if not reply_text:
            reply_text = "I could not generate a response right now. Please try asking again."
        return {"reply": reply_text, "model": model_id}

    except AuthenticationError:
        raise HTTPException(
            status_code=401,
            detail="Invalid Groq API key. Please check GROQ_API_KEY in backend/.env.",
        )
    except RateLimitError:
        raise HTTPException(
            status_code=429,
            detail="Groq API rate limit reached. Please wait a moment and try again.",
        )
    except APIConnectionError:
        raise HTTPException(
            status_code=503,
            detail="Could not reach the Groq API. Please check your internet connection.",
        )
    except APIStatusError as exc:
        raise HTTPException(
            status_code=getattr(exc, "status_code", 502),
            detail=f"Groq API error. Verify that GROQ_MODEL ('{model_id}') is active on your account.",
        )
    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unexpected server error while processing your request.",
        )