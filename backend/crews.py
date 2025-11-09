import os
from crewai import Agent, Task, Crew, Process
from langchain_groq import ChatGroq
from langchain_google_genai import ChatGoogleGenerativeAI
from dotenv import load_dotenv

load_dotenv()

# Initialize the LLMs
# Make sure to have GROQ_API_KEY and GEMINI_API_KEY in your .env file
groq_llm = ChatGroq(temperature=0, model_name="mixtral-8x7b-32768")
gemini_llm = ChatGoogleGenerativeAI(model="gemini-pro", temperature=0.2)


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

if __name__ == "__main__":
    topic = "The future of AI in education"
    result = boardroom_crew.kickoff(inputs={'topic': topic})
    print(result)
