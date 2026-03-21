import os
from dotenv import load_dotenv

load_dotenv()

# We will use NewsAPI if a key is provided, else fallback to some mock data or free API
NEWS_API_KEY = os.getenv("NEWS_API_KEY", "")

# Directory to save audio files
AUDIO_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "audio_cache")
if not os.path.exists(AUDIO_DIR):
    os.makedirs(AUDIO_DIR)
