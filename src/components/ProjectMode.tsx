
import React, { useState } from 'react';
import { BookOpenIcon, PlayIcon } from './Icons'; // Import PlayIcon for the button
import { Project, Milestone, Task } from '../types/project'; // Import Project, Milestone, Task types

interface ProjectModeProps {
  project: Project;
  onExit: () => void;
  geminiApiKey: string; // Keep geminiApiKey for potential future agent interaction
  onUpdateProject: (project: Project) => void; // New prop to update project in parent
}

export const ProjectMode: React.FC<ProjectModeProps> = ({ project, onExit, geminiApiKey, onUpdateProject }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStartExecution = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(import.meta.env.VITE_API_BASE_URL + `/api/projects/${project.id}/start`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ api_key: geminiApiKey }), // Pass API key to backend
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to start project execution.');
      }

      const updatedProject: Project = await response.json();
      onUpdateProject(updatedProject); // Update project in parent state

    } catch (err: any) {
      console.error("Error starting project execution:", err);
      setError(err.message || 'An unexpected error occurred during project execution.');
    } finally {
      setIsLoading(false);
    }
  };

  const isProjectInProgress = project.status === 'in progress';

  return (
    <div className="h-full bg-gray-800/50 border border-gray-700 rounded-2xl p-4 flex flex-col gap-4">
      <div className="flex-shrink-0">
        <h2 className="text-xl font-bold text-white text-center">{project.title}</h2>
        <p className="text-sm text-gray-400 text-center mt-1">Project Goal: {project.title}</p> {/* Using title as goal for now */}
        <p className="text-sm text-gray-400 text-center mt-1">
          Status: <span className={`font-semibold ${isProjectInProgress ? 'text-yellow-400' : 'text-green-400'}`}>{project.status.toUpperCase()}</span>
        </p>
        {error && (
            <div className="mt-2 text-red-400 text-sm text-center">{error}</div>
        )}
      </div>

      <div className="flex-grow overflow-y-auto space-y-4 pr-2">
        <h3 className="text-lg font-semibold text-white">Milestones</h3>
        {project.milestones.length === 0 ? (
          <p className="text-gray-500">No milestones defined for this project.</p>
        ) : (
          project.milestones.map((milestone: Milestone, milestoneIndex: number) => (
            <div key={milestoneIndex} className="bg-gray-700/50 p-3 rounded-lg shadow-md">
              <h4 className="text-md font-bold text-white">{milestone.title}</h4>
              <p className="text-sm text-gray-300 mt-1">{milestone.description}</p>
              
              {milestone.tasks && milestone.tasks.length > 0 && (
                <div className="mt-3">
                  <h5 className="text-sm font-semibold text-gray-200">Tasks:</h5>
                  <ul className="list-disc list-inside text-sm text-gray-400">
                    {milestone.tasks.map((task: Task, taskIndex: number) => (
                      <li key={taskIndex} className="flex items-center">
                        <span className={`inline-block w-2 h-2 rounded-full mr-2 ${
                            task.status === 'completed' ? 'bg-green-500' :
                            task.status === 'in progress' ? 'bg-yellow-500' : 'bg-gray-500'
                        }`}></span>
                        {task.title} (<span className="capitalize">{task.status}</span>)
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <div className="flex-shrink-0 mt-4 flex justify-center gap-4"> {/* Added gap for multiple buttons */}
        {!isProjectInProgress && (
            <button
                onClick={handleStartExecution}
                disabled={isLoading}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors flex items-center gap-2 disabled:bg-gray-600 disabled:cursor-not-allowed"
            >
                {isLoading ? (
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                ) : (
                    <PlayIcon className="w-5 h-5" />
                )}
                <span>{isLoading ? 'Starting...' : 'Start Execution'}</span>
            </button>
        )}
        <button
          onClick={onExit}
          className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-md transition-colors"
        >
          Back to Chat
        </button>
      </div>
    </div>
  );
};
