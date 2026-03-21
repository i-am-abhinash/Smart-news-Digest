import os
import networkx as nx
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.cluster import KMeans
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline
import nltk
from nltk.tokenize import sent_tokenize, word_tokenize
from nltk.corpus import stopwords
from nltk.probability import FreqDist
from collections import defaultdict

# Setup NLTK (Download required corpora)
def download_nltk_data():
    try:
        nltk.download('punkt', quiet=True)
        nltk.download('stopwords', quiet=True)
        nltk.download('punkt_tab', quiet=True)
    except Exception as e:
        print(f"Error downloading NLTK data: {e}")

download_nltk_data()

# 1. Summarization using TextRank
def summarize_text(text: str, num_sentences: int = 2) -> str:
    """Summarizes text using TF-IDF sentence ranking (extractive)."""
    if not text or len(text.strip()) < 100:
        return text
        
    sentences = [s.strip() for s in sent_tokenize(text) if len(s.strip()) > 30]
    
    # If the text is relatively short, be even more aggressive and take only 1 sentence
    if len(sentences) <= 4:
        num_sentences = 1
        
    if len(sentences) <= num_sentences:
        return text

    try:
        # Use TF-IDF to find the most 'important' sentences
        vectorizer = TfidfVectorizer(stop_words='english')
        tfidf_matrix = vectorizer.fit_transform(sentences)
        
        # Sum the TF-IDF scores for each sentence
        sentence_scores = np.array(tfidf_matrix.sum(axis=1)).flatten()
        
        # Rank sentences by score and take the top N
        ranked_indices = np.argsort(sentence_scores)[-num_sentences:]
        # Get them back in chronological order
        ranked_indices = sorted(ranked_indices)
        
        summary_sentences = [sentences[i].strip() for i in ranked_indices]
        return " ".join(summary_sentences)
    except Exception as e:
        # Fallback to simple lead-based summary if ranking fails
        return " ".join(sentences[:num_sentences])

# 2. Categorization using Naive Bayes (Upgraded to Medium Level with Background Loading)
from sklearn.datasets import fetch_20newsgroups
import threading

CATEGORIES = ["Technology", "Sports", "Business", "Politics"]

CATEGORY_MAPPING = {
    'comp.sys.ibm.pc.hardware': 'Technology',
    'comp.graphics': 'Technology',
    'rec.sport.baseball': 'Sports',
    'rec.sport.hockey': 'Sports',
    'talk.politics.mideast': 'Politics',
    'talk.politics.misc': 'Politics',
    'misc.forsale': 'Business'
}

categories = list(CATEGORY_MAPPING.keys())

# --- Step A: Immediately train the fallback basic model so the server starts instantly ---
BASIC_CATEGORIES = ["Technology", "Sports", "Business", "Politics"]
BASIC_TRAIN_DATA = [
    ("Apple launches new iPhone with AI features and better battery.", "Technology"),
    ("Manchester United wins the finals against Chelsea.", "Sports"),
    ("Stock market crashes following inflation reports.", "Business"),
    ("President signs new climate change bill.", "Politics")
]
X_train_basic, y_train_basic = zip(*BASIC_TRAIN_DATA)
category_model = make_pipeline(TfidfVectorizer(stop_words='english'), MultinomialNB())
category_model.fit(list(X_train_basic), list(y_train_basic))

# --- Step B: Background thread to download the 14MB dataset and perform medium-level training ---
def load_medium_model():
    global category_model
    try:
        print("Background Thread: Downloading 20newsgroups dataset for medium-level training... This may take a minute.")
        newsgroups_train = fetch_20newsgroups(subset='train', categories=categories, remove=('headers', 'footers', 'quotes'))
        
        X_train_medium = newsgroups_train.data
        y_train_medium = [CATEGORY_MAPPING[newsgroups_train.target_names[t]] for t in newsgroups_train.target]
        
        medium_model = make_pipeline(TfidfVectorizer(stop_words='english', max_features=10000), MultinomialNB())
        medium_model.fit(X_train_medium, y_train_medium)
        
        # Atomically swap the models
        category_model = medium_model
        print(f"Background Thread: Model successfully upgraded and trained on {len(X_train_medium)} documents!")
    except Exception as e:
        print(f"Background Thread: Failed to load dataset, continuing with basic model: {e}")

threading.Thread(target=load_medium_model, daemon=True).start()

def categorize_news(text: str) -> str:
    try:
        predicted = category_model.predict([text])
        return predicted[0]
    except:
        return "News"

# 3. Scope Detection (Rule-based / Keyword-based for simplicity)
LOCAL_KEYWORDS = ["city", "mayor", "county", "local", "town", "community", "district"]
NATIONAL_KEYWORDS = ["president", "senate", "congress", "national", "country", "federal", "government"]
INTERNATIONAL_KEYWORDS = ["global", "world", "international", "foreign", "summit", "un", "overseas"]

def detect_scope(text: str) -> str:
    text_lower = text.lower()
    local_score = sum(1 for w in LOCAL_KEYWORDS if w in text_lower)
    national_score = sum(1 for w in NATIONAL_KEYWORDS if w in text_lower)
    international_score = sum(1 for w in INTERNATIONAL_KEYWORDS if w in text_lower)
    
    if international_score > national_score and international_score > local_score:
        return "International"
    elif national_score > local_score:
        return "National"
    elif local_score > 0:
        return "Local"
    return "National" # Default fallback

# 4. K-Means Clustering (To fulfill the requirement of TF-IDF + K-Means)
def cluster_articles(articles_text: list[str], num_clusters: int = 3):
    if len(articles_text) < num_clusters:
        return [0] * len(articles_text)
        
    vectorizer = TfidfVectorizer(stop_words='english')
    X = vectorizer.fit_transform(articles_text)
    
    kmeans = KMeans(n_clusters=num_clusters, random_state=42, n_init='auto')
    kmeans.fit(X)
    return kmeans.labels_.tolist()
