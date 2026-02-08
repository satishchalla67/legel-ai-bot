Project Overview
This is a Full-Stack RAG (Retrieval-Augmented Generation) application. It allows users to upload legal PDFs, indexes them into a Qdrant vector database using OpenAI embeddings, and provides a chat interface to query the document content.

📂 Project Structure
Plaintext
legal-ai-project/
├── backend/            # Django Project
│   ├── core/           # Project Settings
│   ├── documents/      # PDF Processing & Chat Logic
│   ├── media/          # Temporary PDF storage
│   └── manage.py
├── frontend/           # React Project
│   ├── src/            # Components (FileUpload, ChatBox)
│   └── package.json
└── docker-compose.yml  # Qdrant Database Configuration
🛠️ Prerequisites
Python 3.10+

Node.js & npm

Docker (for Qdrant)

OpenAI API Key

🚀 Getting Started
1. Vector Database (Qdrant)
Run Qdrant using Docker. Create a docker-compose.yml in the root folder:

YAML
services:
  qdrant:
    image: qdrant/qdrant
    ports:
      - "6333:6333"
      - "6334:6334"
    volumes:
      - ./qdrant_storage:/qdrant/storage
Command: docker compose up -d

2. Backend Setup (Django)
Navigate to the backend folder:

Bash
# Create and activate virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install django djangorestframework django-cors-headers langchain-openai langchain-qdrant pypdf qdrant-client

# Set Environment Variable
# Windows: set OPENAI_API_KEY=your_key_here
# Mac/Linux: export OPENAI_API_KEY='your_key_here'

# Run Migrations and Start Server
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
The backend will run at http://127.0.0.1:8000.

3. Frontend Setup (React)
Navigate to the frontend folder:

Bash
# Install dependencies
npm install axios

# Start the development server
npm start
The frontend will run at http://localhost:3000.

📝 Key API Endpoints
POST /api/upload/: Accepts a PDF file, chunks it, and stores vectors in Qdrant.

POST /api/chat/: Accepts a JSON query and returns an AI-generated answer based on the PDF context.

⚙️ Technologies Used
Frontend: React.js, Axios

Backend: Django, Django REST Framework

Orchestration: LangChain

LLM: OpenAI (GPT-4o)

Vector DB: Qdrant

Processing: PyPDF, RecursiveCharacterTextSplitter

⚠️ Important Notes
Ensure CORS_ALLOW_ALL_ORIGINS = True is set in Django settings.py to allow the React frontend to communicate with the API.

Make sure your Docker Desktop is running before starting the backend, otherwise the indexing function will fail.