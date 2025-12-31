import os
import hashlib
import json
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from crews import boardroom_crew, project_planning_crew # Import project_planning_crew

app = FastAPI()

# --- Caching Configuration ---
CACHE_DIR = os.path.join(os.path.dirname(__file__), ".cache")
if not os.path.exists(CACHE_DIR):
    os.makedirs(CACHE_DIR)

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

class CreateProjectRequest(BaseModel): # New Pydantic model for project creation
    goal: str
    api_key: str

@app.post("/api/chat")
def chat(request: ChatRequest):
    # Generate a cache key from the request topic
    topic_hash = hashlib.md5(request.topic.encode('utf-8')).hexdigest()
    cache_file_path = os.path.join(CACHE_DIR, f"{topic_hash}.json")

    # Check if a cached response exists
    if os.path.exists(cache_file_path):
        with open(cache_file_path, 'r') as f:
            cached_result = json.load(f)
        return {"response": cached_result, "source": "cache"}

    # If not cached, run the crew
    # Here you would typically use the api_key to authenticate
    # For now, we'll just pass the topic to the crew
    inputs = {'topic': request.topic}
    result = boardroom_crew.kickoff(inputs=inputs)
    
    # Save the new result to the cache
    with open(cache_file_path, 'w') as f:
        json.dump(result, f)

    return {"response": result, "source": "live"}

@app.post("/api/create-project") # New endpoint for project creation
def create_project(request: CreateProjectRequest):
    # Generate a cache key from the project goal
    goal_hash = hashlib.md5(request.goal.encode('utf-8')).hexdigest()
    cache_file_path = os.path.join(CACHE_DIR, f"project_{goal_hash}.json")

    # Check if a cached project exists
    if os.path.exists(cache_file_path):
        with open(cache_file_path, 'r') as f:
            cached_project = json.load(f)
        return {"project": cached_project, "source": "cache"}

    inputs = {'goal': request.goal}
    try:
        raw_plan = project_planning_crew.kickoff(inputs=inputs)
        # Assuming raw_plan is a JSON string, parse it
        project_plan = json.loads(raw_plan)

        # Save the new project to the cache
        with open(cache_file_path, 'w') as f:
            json.dump(project_plan, f)

        return {"project": project_plan, "source": "live"}
    except json.JSONDecodeError:
        raise HTTPException(status_code=500, detail="Failed to parse project plan from AI output.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Project creation failed: {str(e)}")


@app.get("/")
def read_root():
    return {"Hello": "World"}