import os
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings
from langchain_qdrant import QdrantVectorStore
from dotenv import load_dotenv

load_dotenv()

def index_pdf_to_qdrant(file_path, document_id):
    # 1. Load the PDF
    loader = PyPDFLoader(file_path)
    pages = loader.load()

    # 2. Chunk it (Recursive is best for legal docs to keep sentences together)
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000, 
        chunk_overlap=100
    )
    chunks = text_splitter.split_documents(pages)

    # 3. Add Metadata (So you can find chunks for THIS specific document later)
    for chunk in chunks:
        chunk.metadata["document_id"] = document_id

    # 4. Embed and Store in Qdrant
    embeddings = OpenAIEmbeddings() # Ensure OPENAI_API_KEY is in your environment
    
    QdrantVectorStore.from_documents(
        chunks,
        embeddings,
        url="http://localhost:6333", # Your Docker Qdrant address
        collection_name="legal_docs",
    )