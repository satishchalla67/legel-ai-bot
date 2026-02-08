from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework import status
from .serializers import LegalDocumentSerializer
from .utils import index_pdf_to_qdrant
from langchain_openai import ChatOpenAI
from langchain_qdrant import QdrantVectorStore
from langchain_openai import OpenAIEmbeddings
from rest_framework.views import APIView
from rest_framework.response import Response

class DocumentUploadView(APIView):
    parser_classes = (MultiPartParser, FormParser)

    def post(self, request, *args, **kwargs):
        serializer = LegalDocumentSerializer(data=request.data)
        if serializer.is_valid():
            instance = serializer.save()
            
            # --- The "Engine" starts here ---
            try:
                index_pdf_to_qdrant(instance.pdf_file.path, instance.id)
                return Response({"message": "Indexed successfully!"}, status=201)
            except Exception as e:
                return Response({"error": str(e)}, status=500)
        
        return Response(serializer.errors, status=400)
    
    


class ChatView(APIView):
    def post(self, request):
        user_query = request.data.get('query')
        
        # 1. Connect to your existing Qdrant collection
        vector_store = QdrantVectorStore.from_existing_collection(
            embedding=OpenAIEmbeddings(),
            collection_name="legal_docs",
            url="http://localhost:6333",
        )

        # 2. Search for the top 3 most relevant chunks
        docs = vector_store.similarity_search(user_query, k=3)
        context = "\n".join([d.page_content for d in docs])

        # 3. Ask OpenAI using that context
        llm = ChatOpenAI(model="gpt-4o")
        prompt = f"Context: {context}\n\nQuestion: {user_query}\nAnswer based only on the context:"
        
        response = llm.invoke(prompt)

        return Response({"answer": response.content})   