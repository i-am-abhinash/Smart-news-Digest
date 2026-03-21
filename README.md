#  Smart News Digest System

##  Overview
Smart News Digest is an AI-powered application that extracts news from online sources, summarizes it into concise content, and delivers it in categorized formats. The system reduces information overload and improves accessibility by providing both text and audio-based news summaries.

##  Problem Statement
Users are overwhelmed by large volumes of news and lack time to read full articles. This system provides quick, summarized, and categorized news updates for efficient consumption.

##  Key Features
- Extracts news from online sources or APIs  
- Summarizes long articles into short content  
- Category-based filtering (Technology, Politics, etc.)  
- Audio output using text-to-speech  
- Fast and lightweight processing  

##  Project Structure
Smart-news-Digest/
│── backend/        # Core logic (news fetching, summarization)
│── frontend/       # User interface
│── audio_cache/    # Generated audio files
│── .vscode/        # Editor settings
│── README.md

##  Tech Stack
- Programming Language: Python  
- Backend: NLP, APIs, Data Processing  
- Frontend: React js
- Libraries: Requests, BeautifulSoup, Transformers, Text-to-Speech  

##  How It Works
1. Fetch news from online sources or APIs  
2. Clean and preprocess the content  
3. Apply NLP-based summarization  
4. Categorize news into domains  
5. Convert summarized text into audio  
6. Display results through UI  

##  System Details
- News Source: (update this)  
- Summarization Method: (update this)  
- Output:
  - Text Summary  
  - Audio Summary  

##  How to Run
git clone https://github.com/i-am-abhinash/Smart-news-Digest.git  
cd Smart-news-Digest  
pip install -r requirements.txt  
Run the server first :uvicorn main:app --reload --port 8012
run the npm run dev

##  Future Improvements
- Real-time news updates  
- Web/mobile deployment  
- Personalized recommendations  
- Multi-language support  

##  Author
Gowri Abhinash  
GitHub: https://github.com/i-am-abhinash  
LinkedIn: https://www.linkedin.com/in/gowri-abhinash-modugumudi-a7a1aa2b1  
