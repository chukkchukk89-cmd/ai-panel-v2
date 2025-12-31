import os
import hashlib
import json
import uuid # Import uuid module
from typing import List
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from crews import boardroom_crew, project_planning_crew # Import project_planning_crew

app = FastAPI()

# --- Caching Configuration ---
CACHE_DIR = os.path.join(os.path.dirname(__file__), ".cache")
if not os.path.exists(CACHE_DIR):
    os.makedirs(CACHE_DIR)

# --- Configuration ---
BASE_DIR = os.path.dirname(__file__)

# --- Project Persistence Configuration ---
PROJECTS_DIR = os.path.join(BASE_DIR, "projects")
if not os.path.exists(PROJECTS_DIR):
    os.makedirs(PROJECTS_DIR)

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

# Define a Pydantic model for the Project structure, matching the crewAI output
# This is a simplified version; a more detailed model would be in a separate file
class Task(BaseModel):
    title: str
    description: str
    status: str

class Milestone(BaseModel):
    title: str
    description: str
    tasks: List[Task]

class Project(BaseModel):
    id: str # Added project ID for persistence
    title: str
    milestones: List[Milestone]
    status: str = "planning" # New: Overall project status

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
    inputs = {'goal': request.goal}
    try:
        raw_plan = project_planning_crew.kickoff(inputs=inputs)
        project_plan_data = json.loads(raw_plan) # Raw output from crew

        # Assign a unique ID to the project
        project_id = str(uuid.uuid4())
        project_plan_data['id'] = project_id # Add ID to the project data

        # Create a Project Pydantic model for validation
        project = Project(**project_plan_data)

        # Save the project to persistence
        project_file_path = os.path.join(PROJECTS_DIR, f"{project.id}.json")
        with open(project_file_path, 'w') as f:
            json.dump(project.dict(), f, indent=2) # Use .dict() for Pydantic model

        return {"project": project.dict(), "source": "live"}
    except json.JSONDecodeError:
        raise HTTPException(status_code=500, detail="Failed to parse project plan from AI output. Ensure AI output is valid JSON.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Project creation failed: {str(e)}")


@app.get("/api/projects", response_model=List[Project])
def get_all_projects():
    projects = []
    for filename in os.listdir(PROJECTS_DIR):
        if filename.endswith(".json"):
            file_path = os.path.join(PROJECTS_DIR, filename)
            with open(file_path, 'r') as f:
                try:
                    project_data = json.load(f)
                    projects.append(Project(**project_data))
                except json.JSONDecodeError:
                    print(f"Warning: Could not decode JSON from {filename}")
                except Exception as e:
                    print(f"Warning: Could not load project {filename}: {e}")
    return projects

@app.get("/api/projects/{project_id}", response_model=Project)
def get_project_by_id(project_id: str):
    project_file_path = os.path.join(PROJECTS_DIR, f"{project_id}.json")
    if not os.path.exists(project_file_path):
        raise HTTPException(status_code=404, detail="Project not found")
    
    with open(project_file_path, 'r') as f:
        try:
            project_data = json.load(f)
            return Project(**project_data)
        except json.JSONDecodeError:
            raise HTTPException(status_code=500, detail="Could not decode project JSON")
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Error loading project: {e}")

@app.post("/api/projects/{project_id}/start", response_model=Project)
def start_project_execution(project_id: str):
    project_file_path = os.path.join(PROJECTS_DIR, f"{project_id}.json")
    if not os.path.exists(project_file_path):
        raise HTTPException(status_code=404, detail="Project not found")

    with open(project_file_path, 'r') as f:
        project_data = json.load(f)
    
    project = Project(**project_data)

    if project.status == "in progress":
        raise HTTPException(status_code=400, detail="Project is already in progress")

    project.status = "in progress"
    for milestone in project.milestones:
        for task in milestone.tasks:
            if task.status != "completed": # Only set to pending if not already completed
                task.status = "pending"
    
    with open(project_file_path, 'w') as f:
        json.dump(project.dict(), f, indent=2)
    
    return project

@app.get("/")
def read_root():
    return {"Hello": "World"}