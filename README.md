# Smart News Digest

<p align="center">
  <img src="./docs/readme-hero.svg" width="100%" alt="Smart News Digest — News intelligence, summarization &amp; audio" />
</p>

<p align="center">
  <a href="#overview">Overview</a> &nbsp;·&nbsp; <a href="#key-features">Key Features</a> &nbsp;·&nbsp; <a href="#system-architecture">System Architecture</a> &nbsp;·&nbsp; <a href="#frontend-capabilities">Frontend Capabilities</a> &nbsp;·&nbsp; <a href="#project-structure">Project Structure</a> &nbsp;·&nbsp; <a href="#technology-stack">Technology Stack</a>
</p>

<div align="center">


### AI-Powered News Summarization & Intelligent Content Delivery

<p>
A full-stack news intelligence platform that collects online news,
processes and categorizes articles, generates concise summaries,
and provides both text and audio-based consumption.
</p>

<br>

<a href="https://github.com/i-am-abhinash/Smart-news-Digest">
  <img src="https://img.shields.io/badge/GitHub-Smart--news--Digest-181717?style=for-the-badge&logo=github" alt="GitHub">
</a>

<img src="https://img.shields.io/badge/Python-3.x-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python">

<img src="https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI">

<img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">

<img src="https://img.shields.io/badge/TypeScript-Frontend-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">

<img src="https://img.shields.io/badge/Vite-Build%20Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">

<br><br>

<img src="https://img.shields.io/badge/NLP-Summarization-8B5CF6?style=flat-square" alt="NLP">

<img src="https://img.shields.io/badge/News-Classification-0EA5E9?style=flat-square" alt="News Classification">

<img src="https://img.shields.io/badge/Text--to--Speech-Audio-F59E0B?style=flat-square" alt="Text to Speech">

<img src="https://img.shields.io/badge/Full--Stack-Application-16A34A?style=flat-square" alt="Full Stack">

</div>

---

## Contents

- [Overview](#overview)
- [The Problem](#the-problem)
- [The Solution](#the-solution)
- [Key Features](#key-features)
- [System Architecture](#system-architecture)
- [Processing Pipeline](#processing-pipeline)
- [Backend API](#backend-api)
- [NLP Layer](#nlp-layer)
- [Audio Delivery](#audio-delivery)
- [Frontend](#frontend)
- [Frontend Capabilities](#frontend-capabilities)
- [Project Structure](#project-structure)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Backend Setup](#backend-setup)
- [Frontend Setup](#frontend-setup)
- [Development Architecture](#development-architecture)
- [Development Scripts](#development-scripts)
- [Security](#security)
- [Current Status](#current-status)
- [Roadmap](#roadmap)
- [Future Vision](#future-vision)
- [Design Principles](#design-principles)
- [Why Smart News Digest?](#why-smart-news-digest)
- [Author](#author)

## Overview

**Smart News Digest** is a full-stack application designed to reduce the
amount of time users spend consuming large volumes of online news.

Instead of requiring users to read complete articles one by one, the system
creates a pipeline for:

```text
News Sources
     |
     v
Article Collection
     |
     v
Content Processing
     |
     v
NLP Summarization
     |
     v
News Categorization
     |
     v
Text + Audio Output
     |
     v
Web Application
```

The project combines a **FastAPI backend** with a modern **React +
TypeScript frontend**.

---

## The Problem

The modern news ecosystem produces an enormous amount of information every
day.

Users often face:

- 📰 Too many articles
- ⏱️ Limited time
- 📚 Long-form content
- 🔀 News spread across multiple sources
- 🎯 Difficulty finding relevant topics
- 🔊 Limited accessibility for text-only consumption

The problem is therefore not simply:

> **"How do we collect news?"**

It is:

> **"How do we transform a large amount of news into information that can be consumed quickly and conveniently?"**

Smart News Digest approaches this through **collection, summarization,
categorization, and multi-format delivery**.

---

## The Solution

The system converts raw news into a more digestible format.

<div align="center">

```text
+----------------------+
|    Online News       |
|       Sources        |
+----------+-----------+
           |
           v
+----------------------+
|    News Fetching     |
+----------+-----------+
           |
           v
+----------------------+
| Content Processing   |
+----------+-----------+
           |
           v
+----------------------+
| NLP Summarization    |
+----------+-----------+
           |
           v
+----------------------+
| News Categorization  |
+----------+-----------+
           |
      +----+----+
      |         |
      v         v
   Text       Audio
 Summary     Summary
      |         |
      +----+----+
           |
           v
+----------------------+
|    Web Interface     |
+----------------------+
```

</div>

---

## Key Features

<table>
<tr>

<td width="50%" valign="top">

### News Aggregation

The backend can fetch and process news from configured online news sources
through an API-based news service.

</td>

<td width="50%" valign="top">

### NLP Summarization

Long-form news content can be transformed into concise summaries through
the NLP processing pipeline.

The backend exposes a dedicated summarization API.

</td>

</tr>

<tr>

<td width="50%" valign="top">

### News Categorization

News can be organized into predefined categories, making it easier to focus
on specific domains and topics.

</td>

<td width="50%" valign="top">

### Audio News

Summarized content can be converted into audio and served as an MP3 response,
allowing users to consume news without continuously reading the screen.

</td>

</tr>

<tr>

<td width="50%" valign="top">

### FastAPI Backend

A dedicated FastAPI service exposes endpoints for:

- News retrieval
- Summarization
- Categories
- Audio generation

</td>

<td width="50%" valign="top">

### Modern Web Frontend

The frontend uses:

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- React Query
- Recharts
- Framer Motion

</td>

</tr>
</table>

---

## System Architecture

<div align="center">

```text
                         SMART NEWS DIGEST
                                 |
                 +---------------+---------------+
                 |                               |
                 v                               v
        +------------------+            +------------------+
        |     FRONTEND     |            |     BACKEND      |
        |                  |            |                  |
        | React            |            | FastAPI          |
        | TypeScript       |            | Python           |
        | Vite             |            | NLP Pipeline     |
        | Tailwind CSS     |            | News Services    |
        | React Query      |            | Audio Services   |
        +--------+---------+            +---------+--------+
                 |                                |
                 |                                |
                 +---------------+----------------+
                                 |
                                 v
                       +--------------------+
                       |   News Processing  |
                       +---------+----------+
                                 |
                 +---------------+---------------+
                 |               |               |
                 v               v               v
              Fetching      Summarization   Categorization
                 |               |               |
                 +---------------+---------------+
                                 |
                                 v
                       +--------------------+
                       |   Output Layer     |
                       |                    |
                       | Text + Audio       |
                       +--------------------+
```

</div>

---

## Processing Pipeline

The backend is organized around separate services for different processing
responsibilities.

```text
                    NEWS API
                       |
                       v
              +----------------+
              | news_service   |
              +-------+--------+
                      |
                      v
              +----------------+
              | Content        |
              | Processing     |
              +-------+--------+
                      |
          +-----------+-----------+
          |                       |
          v                       v
+-------------------+    +-------------------+
| nlp_pipeline      |    | Categorization    |
|                   |    |                   |
| Summarization     |    | News Categories   |
+---------+---------+    +---------+---------+
          |                        |
          +------------+-----------+
                       |
                       v
              +----------------+
              | Audio Service  |
              +-------+--------+
                      |
                      v
                 Audio File
```

The backend contains dedicated `news_service.py`, `nlp_pipeline.py`, and
`audio_service.py` modules, reflecting this separation of concerns.


---

## Backend API

The FastAPI backend currently exposes the following core endpoints.


| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/news` | Fetch and process news |
| `POST` | `/summarize` | Generate a summary from supplied text |
| `GET` | `/categories` | Return supported news categories |
| `GET` | `/audio` | Generate and return article audio |

---

### `GET /news`

Fetches news through the configured news service and returns processed
articles.

```http
GET /news
```

Response structure:

```json
{
  "articles": []
}
```

---

### `POST /summarize`

Accepts text and an optional sentence count.

Example request:

```json
{
  "text": "Article content goes here...",
  "num_sentences": 3
}
```

Example response:

```json
{
  "summary": "Concise article summary..."
}
```

The current API defines a `SummarizeRequest` model with `text` and
`num_sentences`, defaulting to three sentences. 

---

### `GET /categories`

Returns the categories configured by the NLP pipeline.

```http
GET /categories
```

Example response:

```json
{
  "categories": []
}
```

---

### `GET /audio`

Generates audio for a supplied article identifier and text.

```http
GET /audio?id=article-id&text=article-text
```

The generated response is served as an MP3 file. 

---

## NLP Layer

The NLP subsystem is responsible for transforming article content into a
more digestible form.

Its current service structure includes:

```text
                 Article
                    |
                    v
          +-------------------+
          | Content Processing|
          +---------+---------+
                    |
                    v
          +-------------------+
          | NLP Pipeline      |
          +---------+---------+
                    |
          +---------+---------+
          |                   |
          v                   v
    Summarization       Categorization
          |                   |
          +---------+---------+
                    |
                    v
              Processed News
```

The repository includes a dedicated `nlp_pipeline.py` module with
summarization and categorization functionality. 

---

## Audio Delivery

Smart News Digest supports audio-based consumption of processed news.

```text
Article
   |
   v
Summary
   |
   v
Text-to-Speech
   |
   v
Audio File
   |
   v
MP3 Response
```

Generated audio is handled through the dedicated backend audio service and
served by the `/audio` endpoint. 

---

## Frontend

The frontend is a modern React application written in TypeScript.

The project uses **Vite** as its development/build tool and includes
Tailwind CSS, React Router, React Query, Recharts, Framer Motion, and a
large set of Radix UI components. 

### Frontend stack

```text
React
  |
  +-- TypeScript
  |
  +-- Vite
  |
  +-- Tailwind CSS
  |
  +-- React Router
  |
  +-- React Query
  |
  +-- Recharts
  |
  +-- Framer Motion
  |
  +-- Radix UI
```

---

## Frontend Capabilities

The frontend dependency stack provides a foundation for a rich news
experience including:

- 📰 News presentation
- 🏷️ Category navigation
- 📊 Data visualization
- 🔄 API state management
- 🎞️ Motion-based UI
- 🧭 Client-side routing
- 📱 Responsive interface components
- 🔔 Notifications
- 🧩 Accessible UI primitives

The repository also contains a dedicated `supabase` directory, indicating
that Supabase-related integration is part of the frontend project structure.


---

## Project Structure

```text
Smart-news-Digest/
│
├── backend/
│   │
│   ├── main.py
│   │   └── FastAPI application
│   │
│   ├── config.py
│   │   ├── Configuration
│   │   └── News API configuration
│   │
│   ├── requirements.txt
│   │
│   ├── test.py
│   │
│   └── services/
│       ├── news_service.py
│       │   └── News retrieval and processing
│       │
│       ├── nlp_pipeline.py
│       │   └── Summarization and categorization
│       │
│       └── audio_service.py
│           └── Audio generation
│
├── frontend/
│   │
│   ├── src/
│   │   └── React application
│   │
│   ├── public/
│   │   └── Public assets
│   │
│   ├── supabase/
│   │   └── Supabase-related project files
│   │
│   ├── package.json
│   ├── vite.config.*
│   ├── tailwind.config.ts
│   ├── tsconfig.*
│   └── index.html
│
├── audio_cache/
│   └── Generated audio cache
│
├── .vscode/
│   └── Development configuration
│
└── README.md
```

The repository's current `phase-1` structure contains separate backend,
frontend, and audio-cache areas. 

---

## Technology Stack

<table>
<tr>
<th>Layer</th>
<th>Technology</th>
</tr>

<tr>
<td><b>Backend Language</b></td>
<td>Python</td>
</tr>

<tr>
<td><b>Backend Framework</b></td>
<td>FastAPI</td>
</tr>

<tr>
<td><b>API Validation</b></td>
<td>Pydantic</td>
</tr>

<tr>
<td><b>Frontend</b></td>
<td>React + TypeScript</td>
</tr>

<tr>
<td><b>Frontend Tooling</b></td>
<td>Vite</td>
</tr>

<tr>
<td><b>Styling</b></td>
<td>Tailwind CSS</td>
</tr>

<tr>
<td><b>UI Components</b></td>
<td>Radix UI</td>
</tr>

<tr>
<td><b>Data Fetching</b></td>
<td>TanStack React Query</td>
</tr>

<tr>
<td><b>Routing</b></td>
<td>React Router</td>
</tr>

<tr>
<td><b>Charts</b></td>
<td>Recharts</td>
</tr>

<tr>
<td><b>Animation</b></td>
<td>Framer Motion</td>
</tr>

<tr>
<td><b>NLP</b></td>
<td>Summarization & Text Processing Pipeline</td>
</tr>

<tr>
<td><b>Audio</b></td>
<td>Text-to-Speech</td>
</tr>

<tr>
<td><b>Backend Networking</b></td>
<td>Requests / API Integration</td>
</tr>

<tr>
<td><b>Data Extraction</b></td>
<td>BeautifulSoup</td>
</tr>

<tr>
<td><b>Backend Environment</b></td>
<td>Uvicorn</td>
</tr>

<tr>
<td><b>Optional Backend Storage / Services</b></td>
<td>Supabase integration on frontend side</td>
</tr>

</table>

The frontend dependencies and backend structure were taken directly from the
current repository rather than inferred from the old README.  

---

## Getting Started

### Prerequisites

Make sure you have:

- Python 3.x
- Node.js
- npm
- A configured news API key
- Git

---

### 1. Clone the repository

```bash
git clone https://github.com/i-am-abhinash/Smart-news-Digest.git
cd Smart-news-Digest
```

---

## Backend Setup

### 2. Enter the backend directory

```bash
cd backend
```

### 3. Install Python dependencies

```bash
pip install -r requirements.txt
```

The backend has its own `requirements.txt`, rather than the root-level
dependency file referenced by the old README. 

### 4. Configure the News API

Configure the required API key through the backend configuration/environment
setup.

> ⚠️ Never commit real API keys or other secrets to GitHub.

### 5. Start the FastAPI server

```bash
uvicorn main:app --reload --port 8012
```

The FastAPI application is defined in `backend/main.py`. 

---

## Frontend Setup

Open a second terminal.

```bash
cd frontend
```

Install the frontend dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend's `package.json` defines Vite development, build, lint, preview,
and test scripts. 

---

## Development Architecture

When running locally:

```text
+-----------------------------+
|       React Frontend        |
|                             |
|       Vite Dev Server       |
+--------------+--------------+
               |
               | HTTP API
               v
+-----------------------------+
|       FastAPI Backend       |
|                             |
|  /news                      |
|  /summarize                 |
|  /categories                |
|  /audio                     |
+--------------+--------------+
               |
       +-------+-------+
       |       |       |
       v       v       v
     News     NLP    Audio
   Service  Pipeline Service
```

---

## Development Scripts

The frontend currently provides:

```bash
npm run dev
```

Start the Vite development server.

```bash
npm run build
```

Create a production build.

```bash
npm run lint
```

Run ESLint.

```bash
npm run test
```

Run the Vitest test suite.

```bash
npm run preview
```

Preview the production build locally.

These scripts are defined directly in the current frontend `package.json`.


---

## Security

Because Smart News Digest consumes external APIs and contains environment
configuration, keep secrets outside source control.

### Never commit:

```text
API keys
Access tokens
Passwords
Private credentials
Production environment variables
```

Use environment variables or local configuration files instead.

The frontend repository currently contains a `.env` file in its tracked
structure, so this should be reviewed carefully before presenting the
repository publicly. 

> **Important:** If that `.env` contains real credentials, rotate those
> credentials and remove them from Git history before treating the repository
> as production-ready.

---

## Current Status

<div align="center">

### Phase 1 — Active Development

</div>

The current repository is structured as a full-stack application with:

- ✅ FastAPI backend
- ✅ React frontend
- ✅ TypeScript
- ✅ Vite development environment
- ✅ News retrieval service
- ✅ NLP summarization pipeline
- ✅ News categorization
- ✅ Audio generation service
- ✅ REST API endpoints
- ✅ Frontend/backend separation
- ✅ Frontend testing configuration
- ✅ Supabase-related frontend structure

The repository itself identifies the current branch as `phase-1`, so this
README intentionally presents it as a developing application rather than
claiming a finished production platform. 

---

## Roadmap

### News Intelligence

- [ ] Expand news-source coverage
- [ ] Improve source reliability scoring
- [ ] Duplicate article detection
- [ ] Better topic classification
- [ ] Trending-topic detection

### NLP

- [ ] More advanced summarization
- [ ] Adjustable summary length
- [ ] Key-point extraction
- [ ] Named-entity extraction
- [ ] Sentiment analysis
- [ ] Improved category classification

### Personalization

- [ ] User-selected interests
- [ ] Personalized news feeds
- [ ] Reading history
- [ ] Recommendation engine
- [ ] Topic preferences

### Accessibility

- [ ] Improved text-to-speech controls
- [ ] Multiple voice options
- [ ] Multi-language support
- [ ] Better accessibility controls

### Platform

- [ ] Production deployment
- [ ] Authentication
- [ ] User profiles
- [ ] Cloud-based audio caching
- [ ] Mobile-friendly optimization
- [ ] Performance monitoring

---

## Future Vision

The long-term goal is to evolve Smart News Digest from a simple news
summarization application into an **intelligent information-delivery
platform**.

```text
                 RAW INFORMATION
                        |
                        v
               +----------------+
               |     Collect    |
               +-------+--------+
                       |
                       v
               +----------------+
               |    Understand  |
               +-------+--------+
                       |
                       v
               +----------------+
               |    Summarize   |
               +-------+--------+
                       |
                       v
               +----------------+
               |   Categorize   |
               +-------+--------+
                       |
                       v
               +----------------+
               |  Personalize   |
               +-------+--------+
                       |
              +--------+--------+
              |                 |
              v                 v
           Read             Listen
              |                 |
              +--------+--------+
                       |
                       v
              INFORMED USER
```

The objective is to reduce **information overload** without removing the
user's ability to explore the original information.

---

## Design Principles

### 1. Summarize, Don't Overload

Users should be able to understand the essential information quickly.

### 2. Categorize, Don't Confuse

News should be organized into meaningful topics.

### 3. Support Multiple Consumption Modes

Information should be available through both:

**Text + Audio**

### 4. Separate Responsibilities

News fetching, NLP processing, audio generation, and frontend presentation
are separated into different application layers.

### 5. Build Toward Personalization

The architecture leaves room for future user preferences and personalized
news experiences.

---

## Why Smart News Digest?

The project is built around a simple transformation:

<div align="center">

### **Too Much Information → Relevant Information → Digestible Information**

</div>

Instead of asking users to process an entire news ecosystem themselves,
Smart News Digest provides a pipeline for turning raw articles into concise,
categorized, and accessible content.

---

## Author

<div align="center">

### Gowri Abhinash

**AI/ML Engineering Student & Software Developer**

<br>

<a href="https://github.com/i-am-abhinash">
  <img src="https://img.shields.io/badge/GitHub-i--am--abhinash-181717?style=for-the-badge&logo=github" alt="GitHub">
</a>

<a href="https://www.linkedin.com/in/gowri-abhinash-modugumudi-a7a1aa2b">
  <img src="https://img.shields.io/badge/LinkedIn-Gowri%20Abhinash-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
</a>

</div>

---

<div align="center">

### Smart News Digest

**Collect · Understand · Summarize · Categorize · Deliver**

<br>

⭐ Explore the repository and follow the project's development.

</div>
