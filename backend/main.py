from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
import os

from services.news_service import fetch_and_process_news
from services.nlp_pipeline import summarize_text, categorize_news, CATEGORIES
from services.audio_service import generate_audio
from config import NEWS_API_KEY

app = FastAPI(title="Smart News Digest API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SummarizeRequest(BaseModel):
    text: str
    num_sentences: int = 3

@app.get("/news")
def get_news():
    try:
        news = fetch_and_process_news(api_key=NEWS_API_KEY)
        return {"articles": news}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/summarize")
def summarize(req: SummarizeRequest):
    summary = summarize_text(req.text, req.num_sentences)
    return {"summary": summary}

@app.get("/categories")
def get_categories():
    return {"categories": CATEGORIES}

@app.get("/audio")
def get_audio(id: str, text: str = ""):
    if not id:
        raise HTTPException(status_code=400, detail="Article ID is required")
        
    filepath = generate_audio(id, text)
    if not filepath or not os.path.exists(filepath):
        raise HTTPException(status_code=500, detail="Failed to generate audio")
        
    return FileResponse(filepath, media_type="audio/mpeg", filename=f"{id}.mp3")

