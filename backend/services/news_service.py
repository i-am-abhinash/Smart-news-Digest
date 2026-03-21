import os
import requests
import xml.etree.ElementTree as ET
import re
import html
from bs4 import BeautifulSoup
from typing import List, Dict, Any
from .nlp_pipeline import summarize_text, categorize_news, detect_scope, cluster_articles

def clean_html(raw_html):
    if not raw_html: return ""
    # Unescape HTML entities like &nbsp; or &amp;
    decoded = html.unescape(raw_html)
    # Replace non-breaking spaces with regular spaces to prevent word joining
    normalized = decoded.replace('\xa0', ' ')
    # Strip HTML tags
    cleanr = re.compile('<.*?>')
    cleaned = re.sub(cleanr, '', normalized)
    # Strip persistent tracking/legal fluff
    cleaned = cleaned.replace("View Full coverage on Google News", "")
    cleaned = cleaned.replace("Google News", "")
    # Remove multiple spaces/newlines
    cleaned = " ".join(cleaned.split())
    return cleaned.strip()

def fetch_full_article(url: str) -> str:
    """Scrapes the actual article URL for paragraphs."""
    if not url: return ""
    try:
        headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}
        # Shorter timeout 3s to prevent frontend hangs
        response = requests.get(url, headers=headers, timeout=3, allow_redirects=True)
        
        # Proxy piercer: If Google intercepts the link, find the actual anchor pointing to the publisher
        if "google.com" in response.url or "news.google" in url:
            soup = BeautifulSoup(response.content, 'html.parser')
            a_tags = soup.find_all('a', href=True)
            for a in a_tags:
                href = a['href']
                if href.startswith('http') and 'google.com' not in href:
                    # Proceed to the REAL final publisher website!
                    response = requests.get(href, headers=headers, timeout=3, allow_redirects=True)
                    break

        if response.status_code == 200:
            soup = BeautifulSoup(response.content, 'html.parser')
            paragraphs = soup.find_all('p')
            # Limit paragraphs to prevent huge 5-minute parsing lockups on massive websites
            text = ' '.join([p.get_text().strip() for p in paragraphs if len(p.get_text().strip()) > 20][:15])
            if len(text) > 150:
                return text
    except Exception:
        pass
    return ""

# Fallback sample news if API key is not provided or fails
SAMPLE_ARTICLES = [
    {
        "title": "New AI models show unprecedented reasoning capabilities",
        "content": "Artificial intelligence researchers have unveiled new models that can reason through complex problems much like human experts. These models, trained on vast datasets of logical puzzles, show significant improvements in mathematics and coding tasks. Experts believe this marks a turning point in AI development, bringing us closer to artificial general intelligence.",
        "source": "TechCrunch",
        "urlToImage": "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
        "url": "https://news.google.com",
        "category": "Technology",
        "publishedAt": "2026-03-21T10:00:00Z"
    },
    {
        "title": "Global markets rally as inflation drops slightly",
        "content": "Stock markets around the world saw significant gains today following reports of a slight decrease in global inflation rates. Investors are optimistic that central banks might hold off on further interest rate hikes. The tech sector led the rally, with major companies seeing their stock prices surge by over 3%.",
        "source": "Bloomberg",
        "urlToImage": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop",
        "url": "https://news.google.com",
        "category": "Business",
        "publishedAt": "2026-03-21T09:30:00Z"
    },
    {
        "title": "Local marathon raises record funds for charity",
        "content": "The annual city marathon concluded this weekend with a record-breaking turnout. Over 10,000 runners participated, raising more than $2 million for local community charities. The mayor praised the event's organizers for their incredible effort and dedication to improving the local community.",
        "source": "Local News Post",
        "urlToImage": "",
        "url": "https://news.google.com",
        "category": "Local",
        "publishedAt": "2026-03-21T08:15:00Z"
    },
    {
        "title": "Tennis finals conclude in dramatic five-set match",
        "content": "The grand slam tennis tournament ended with a thrilling five-set final match lasting over four hours. The crowd was on the edge of their seats as both players exchanged grueling rallies. Ultimately, the defending champion managed to secure the victory, cementing their place in tennis history.",
        "source": "ESPN",
        "urlToImage": "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop",
        "url": "https://news.google.com",
        "category": "Sports",
        "publishedAt": "2026-03-20T18:00:00Z"
    },
    {
        "title": "International climate summit addresses carbon emissions",
        "content": "World leaders gathered today at the international climate summit in Geneva to discuss new strategies for reducing global carbon emissions. The summit concluded with several countries pledging to accelerate their transition to renewable energy sources by 2030. Environmental activists urged participating nations to turn these promises into immediate action.",
        "source": "Reuters",
        "urlToImage": "https://images.unsplash.com/photo-1569163139394-de4e4f43e4e3?w=600&h=400&fit=crop",
        "category": "World",
        "publishedAt": "2026-03-20T14:45:00Z"
    }
]

def fetch_and_process_news(api_key: str = None) -> List[Dict[str, Any]]:
    # 1. Fetch from explicitly defined topics using Google Aggregators for maximum source diversity
    raw_articles = []
    feeds = {
        "Technology": "https://news.google.com/news/rss/headlines/section/topic/TECHNOLOGY?hl=en-US&gl=US&ceid=US:en",
        "Sports": "https://news.google.com/news/rss/headlines/section/topic/SPORTS?hl=en-US&gl=US&ceid=US:en",
        "Business": "https://news.google.com/news/rss/headlines/section/topic/BUSINESS?hl=en-US&gl=US&ceid=US:en",
        "World": "https://news.google.com/news/rss/headlines/section/topic/WORLD?hl=en-US&gl=US&ceid=US:en"
    }
    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}
    
    for category_label, feed_url in feeds.items():
        try:
            response = requests.get(feed_url, headers=headers, timeout=10)
            if response.status_code == 200:
                root = ET.fromstring(response.content)
                # Keep top 2 articles per category for speed (total 8)
                for item in root.findall('.//item')[:2]:
                    title = item.find('title')
                    link = item.find('link')
                    desc = item.find('description')
                    pub_date = item.find('pubDate')
                    
                    raw_articles.append({
                        "title": title.text if title is not None else "No Title",
                        "url": link.text if link is not None else "",
                        "description": clean_html(desc.text) if desc is not None else "",
                        "source": {"name": "News Outlet"},
                        "publishedAt": pub_date.text if pub_date is not None else "2026-03-21T00:00:00Z",
                        "feed_category": category_label
                    })
        except Exception as e:
            print(f"Failed to fetch {category_label} from {feed_url}: {e}")
    
    if not raw_articles:
        raw_articles = SAMPLE_ARTICLES
        
    # 2. Process
    processed_news = []
    contents_for_clustering = []
    
    # Filter and format
    for i, item in enumerate(raw_articles): 
        # Scrape the full massive article using BS4!
        url = item.get("url", "")
        scraped_text = fetch_full_article(url)
        
        # If scraper fails or blocks, fallback to building a robust description snippet so Read More never disables
        if not scraped_text or len(scraped_text) < 100:
            desc = item.get("content") or item.get("description") or item.get("title") or ""
            scraped_text = f"{item.get('title', '')}. {desc} \n\nClick the Source Link above to read the full unmodified article on the publisher's website."
            
        text_for_nlp = scraped_text
        
        # Summarize massive content down to 2 clean AI sentences for the card overlay
        summary = summarize_text(text_for_nlp, num_sentences=2)
        
        # Explicit Category adoption entirely eliminates the ML "Politics" mis-categorization bias
        category = item.get("feed_category") or item.get("category") or categorize_news(text_for_nlp[:200])
        scope = detect_scope(text_for_nlp)
        
        article_id = f"article_{i}"
        
        news_item = {
            "id": article_id,
            "title": item.get("title", "No Title"),
            "summary": summary if summary else item.get("title", ""),
            "content": scraped_text,
            "source": item.get("source", {}).get("name") if isinstance(item.get("source"), dict) else item.get("source", "Unknown"),
            "date": item.get("publishedAt", "").split("T")[0],
            "category": category,
            "scope": scope,
            "imageUrl": item.get("urlToImage"),
            "cluster": 0, # Default placeholder
            "url": url
        }
        processed_news.append(news_item)
        contents_for_clustering.append(summary)
        
    # 3. K-Means clustering (grouping similar news) -> optional step just to satisfy constraint
    if len(processed_news) >= 3:
        try:
            labels = cluster_articles(contents_for_clustering, num_clusters=min(3, len(processed_news)))
            for idx, label in enumerate(labels):
                processed_news[idx]["cluster"] = label
        except Exception as e:
            print(f"Skipping clustering: {e}")
            
    return processed_news
