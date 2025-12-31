import os
from crewai import Agent, Task, Crew, Process
from langchain_groq import ChatGroq
from langchain_google_genai import ChatGoogleGenerativeAI
from dotenv import load_dotenv

load_dotenv()

# Initialize the LLMs
# Make sure to have GROQ_API_KEY and GEMINI_API_KEY in your .env file
groq_llm = ChatGroq(temperature=0, model_name="mixtral-8x7b-32768", max_tokens=300)
gemini_llm = ChatGoogleGenerativeAI(model="gemini-pro", temperature=0.2, max_output_tokens=300)


# Define the agents
specialist = Agent(
    role='Specialist',
    goal='Provide deep, specialized knowledge on a given topic.',
    backstory='You are a world-renowned expert in your field, with decades of experience and a deep understanding of the subject matter.',
    verbose=True,
    allow_delegation=False,
    llm=gemini_llm
)

generalist = Agent(
    role='Generalist',
    goal='Provide a broad, high-level overview of the topic, connecting it to other fields.',
    backstory='You are a polymath with a wide range of knowledge, able to see the big picture and make connections between disparate ideas.',
    verbose=True,
    allow_delegation=False,
    llm=gemini_llm
)

critic = Agent(
    role='Critic',
    goal='Identify flaws, inconsistencies, and unstated assumptions in the outputs of the other agents.',
    backstory="You are a 'Red Team' expert, trained to find weaknesses in arguments and proposals. Your job is to ensure the final output is robust and well-vetted.",
    verbose=True,
    allow_delegation=False,
    llm=groq_llm
)

# Define the tasks
task1 = Task(
    description='Analyze the topic: {topic}',
    agent=specialist,
    expected_output='A detailed analysis of the topic, including key concepts, theories, and findings.'
)

task2 = Task(
    description='Provide a high-level overview of the topic: {topic}',
    agent=generalist,
    expected_output='A broad overview of the topic, connecting it to other relevant fields and ideas.'
)

task3 = Task(
    description='Critique the analyses of the Specialist and Generalist.',
    agent=critic,
    expected_output='A critical review of the other agents\' outputs, identifying any flaws, inconsistencies, or unstated assumptions.'
)


# Define the crew
boardroom_crew = Crew(
    agents=[specialist, generalist, critic],
    tasks=[task1, task2, task3],
    process=Process.sequential,
    verbose=2
)

# --- Project Planning Crew ---

# Define agents for project planning
project_manager = Agent(
    role='Project Manager',
    goal='Break down a high-level goal into actionable milestones and oversee the planning process.',
    backstory='You are an experienced project manager, skilled at defining scope, identifying key phases, and structuring projects for success.',
    verbose=True,
    allow_delegation=False,
    llm=gemini_llm # Using Gemini for strategic planning
)

task_creator = Agent(
    role='Task Creator',
    goal='Generate detailed, specific tasks for each milestone in a project plan.',
    backstory='You are a meticulous task planner, able to identify all necessary steps, resources, and dependencies for successful execution.',
    verbose=True,
    allow_delegation=False,
    llm=gemini_llm # Using Gemini for task detailing
)

plan_evaluator = Agent(
    role='Plan Evaluator',
    goal='Critique the generated project plan for completeness, feasibility, and potential risks, ensuring it meets the initial goal.',
    backstory="You are a critical reviewer, specialized in identifying gaps, inconsistencies, and potential roadblocks in project plans.",
    verbose=True,
    allow_delegation=False,
    llm=groq_llm # Using Groq for quick evaluation
)

# Define tasks for project planning
plan_project_task = Task(
    description=(
        'Given the goal: "{goal}", break it down into 3-5 high-level milestones. '
        'Each milestone should have a title and a brief description.'
    ),
    agent=project_manager,
    expected_output='A JSON array of milestones, each with a "title" and "description" key.'
)

create_milestone_tasks = Task(
    description=(
        'For each of the following milestones: {milestones}, '
        'generate 3-5 concrete, actionable tasks. '
        'Each task should have a "title", "description", and a "status" (e.g., "pending", "in progress", "completed").'
    ),
    agent=task_creator,
    context=[plan_project_task], # Context from the previous task
    expected_output='A JSON object where keys are milestone titles and values are arrays of tasks. Each task is a JSON object with "title", "description", and "status" keys.'
)

evaluate_and_format_plan = Task(
    description=(
        'Given the initial goal: "{goal}", the generated milestones: {milestones}, '
        'and the detailed tasks: {tasks}, '
        'review the entire plan for coherence, completeness, and feasibility. '
        'Then, format the entire project plan as a single JSON string. '
        'The JSON should have the following structure: '
        '{'
        '  "title": "Project Title based on goal",'
        '  "milestones": ['
        '    {'
        '      "title": "Milestone Title",'
        '      "description": "Milestone Description",'
        '      "tasks": ['
        '        {"title": "Task Title", "description": "Task Description", "status": "pending"},'
        '        ...'
        '      ]'
        '    },'
        '    ...'
        '  ]'
        '}'
    ),
    agent=plan_evaluator,
    context=[create_milestone_tasks], # Context from previous task
    expected_output='A single JSON string representing the complete project plan as described.'
)

# Define the project planning crew
project_planning_crew = Crew(
    agents=[project_manager, task_creator, plan_evaluator],
    tasks=[plan_project_task, create_milestone_tasks, evaluate_and_format_plan],
    process=Process.sequential,
    verbose=2
)

if __name__ == "__main__":
    topic = "The future of AI in education"
    result = boardroom_crew.kickoff(inputs={'topic': topic})
    print(result)
