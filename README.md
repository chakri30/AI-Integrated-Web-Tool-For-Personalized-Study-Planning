# AI-Integrated Web Tool for Personalized Study Planning

This project provides an **AI-powered study planner** that parses syllabus PDFs, detects subjects & class levels, extracts topics, and generates **personalized quizzes** using **OpenAI GPT + HuggingFace models**.

It is structured into three services:

- **Frontend** → React-based UI (runs on `npm run dev`)
- **Backend** → Node.js Express API (runs on `npm run dev`)
- **Parser-Service** → Python Flask service for **PDF parsing & quiz generation**

---

## 🚀 Features

- Parse syllabus **PDFs** into topics, units, chapters, and subtopics
- Auto-detect **subject** and **class level** (XI, XII, etc.)
- Generate **embeddings** for each topic for future AI retrieval
- AI-powered **quiz generation** with OpenAI GPT
- API endpoints for:
  - `/parse` → Upload PDF and extract syllabus details
  - `/generate_quiz` → Generate MCQ quiz for a topic

---

## 📂 Project Structure
AI-Integrated-Web-Tool-for-Personalized-Study-Planning_August_2025/
│
├── frontend/ # React frontend
│ ├── package.json
│ └── src/
│
├── backend/ # Node.js backend
│ ├── package.json
│ └── src/
│
├── parser-service/ # Python Flask service
│ ├── app.py # Main Flask server
│ ├── requirements.txt
│ └── ...
│
└── README.md

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/AI-Integrated-Web-Tool-for-Personalized-Study-Planning_August_2025.git
cd AI-Integrated-Web-Tool-for-Personalized-Study-Planning_August_2025
```

2️⃣ Frontend Setup (React)

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on http://localhost:3000

3️⃣ Backend Setup (Node.js Express)

```bash
cd backend
npm install
npm run dev
```
Backend API will run on http://localhost:5000

4️⃣ Parser Service Setup (Python Flask)
```bash 
cd parser-service
python3 -m venv venv
source venv/bin/activate   # On macOS/Linux
venv\Scripts\activate      # On Windows

pip install -r requirements.txt
```

requirements.txt contains below things (add this file in the folder)
flask==2.3.3
pymupdf==1.23.8
spacy==3.7.2
sentence-transformers==2.2.2
transformers==4.35.2
openai==1.3.9
torch==2.1.1
numpy==1.24.3
python-dotenv==1.0.0

⚠️ You also need to download SpaCy model:

🔑 Environment Variables
Create a .env file in the parser-service directory:

OPENAI_API_KEY=your_openai_api_key_here
