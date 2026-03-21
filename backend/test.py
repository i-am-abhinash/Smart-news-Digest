import time
import sys
import logging

logging.basicConfig(level=logging.INFO)

print("Starting to load module...")
start = time.time()
try:
    from services import news_service
    print(f"Module imported in {time.time() - start:.2f}s")
except Exception as e:
    print(f"Module import failed: {e}")
    sys.exit(1)

print("Starting to fetch and process news...")
start = time.time()
try:
    news = news_service.fetch_and_process_news()
    print(f"Successfully processed {len(news)} articles in {time.time() - start:.2f}s")
except Exception as e:
    print(f"Failed to fetch and process news: {e}")

sys.exit(0)
