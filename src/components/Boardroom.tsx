import React from 'react';
import { SparklesIcon, EditIcon, FileIcon } from './Icons';
import { Project } from '../types/project'; // Import Project type

interface BoardroomProps {
  geminiApiKey: string;
  initialGoal: string;
  onProjectCreated: (project: Project) => void;
  onCancel: () => void;
}

export const Boardroom: React.FC<BoardroomProps> = ({
  geminiApiKey,
  initialGoal,
  onProjectCreated,
  onCancel,
}) => {
  const [goal, setGoal] = React.useState(initialGoal);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleGenerateItinerary = async () => {
    if (!goal.trim()) {
      setError("Project goal cannot be empty.");
      return;
    }
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(import.meta.env.VITE_API_BASE_URL + '/api/create-project', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          goal: goal,
          api_key: geminiApiKey, // Pass the API key to the backend
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to create project.');
      }

      const data = await response.json();
      onProjectCreated(data.project); // Pass the created project back to MainLayout

    } catch (err: any) {
      console.error("Error creating project:", err);
      setError(err.message || 'An unexpected error occurred during project creation.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full bg-gray-800/50 border border-gray-700 rounded-2xl p-4 flex flex-col gap-4">
      <div className="flex-shrink-0">
        <h2 className="text-xl font-bold text-white text-center">Define Project Goal</h2>
        <div className="relative mt-2">
          <textarea
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="Define the project goal for the agent swarm..."
            rows={3}
            className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-3 pr-40 text-gray-200 resize-none focus:ring-2 focus:ring-purple-500 focus:outline-none"
            disabled={isLoading}
          />
          <button
            onClick={handleGenerateItinerary}
            disabled={isLoading || !goal.trim()}
            className="absolute top-1/2 right-3 -translate-y-1/2 flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-3 rounded-md transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <SparklesIcon className="w-5 h-5" />
            )}
            <span>{isLoading ? 'Generating...' : 'Generate Plan'}</span>
          </button>
        </div>
        {error && (
            <div className="mt-2 text-red-400 text-sm text-center">{error}</div>
        )}
      </div>

      <div className="flex-grow flex items-center justify-center">
        {!isLoading && !error && (
            <p className="text-gray-400 text-sm text-center">
                Define your project goal above and click "Generate Plan" to get started.
            </p>
        )}
      </div>

      <div className="flex-shrink-0 mt-4 flex justify-center">
        <button
          onClick={onCancel}
          className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-md transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};