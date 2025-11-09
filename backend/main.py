from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from crews import boardroom_crew

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

class ChatRequest(BaseModel):
    topic: str
    api_key: str

@app.post("/api/chat")
def chat(request: ChatRequest):
    # Here you would typically use the api_key to authenticate
    # For now, we'll just pass the topic to the crew
    
    inputs = {'topic': request.topic}
    result = boardroom_crew.kickoff(inputs=inputs)
    
    return {"response": result}

@app.get("/")
def read_root():
    return {"Hello": "World"}