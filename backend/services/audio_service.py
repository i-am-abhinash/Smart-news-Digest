import os
from gtts import gTTS
from config import AUDIO_DIR

def generate_audio(article_id: str, text: str) -> str:
    """
    Generates an audio file from text using gTTS.
    Saves it in the AUDIO_DIR with the article_id as the filename.
    Returns the file path.
    """
    if not text:
        text = "No summary available to read."
        
    filename = f"{article_id}.mp3"
    filepath = os.path.join(AUDIO_DIR, filename)
    
    # Check if audio already exists to avoid unnecessary regeneration
    if os.path.exists(filepath):
        return filepath
        
    try:
        tts = gTTS(text=text, lang='en', slow=False)
        tts.save(filepath)
        return filepath
    except Exception as e:
        print(f"Error generating audio: {e}")
        return ""
