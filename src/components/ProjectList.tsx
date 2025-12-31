import React, { useEffect, useState } from 'react';
import { Project } from '../types/project';
import { Panel } from './Panel';

interface ProjectListProps {
  onProjectSelect: (project: Project) => void;
  geminiApiKey: string; // Needed for API calls if authentication is implemented
}

export const ProjectList: React.FC<ProjectListProps> = ({ onProjectSelect, geminiApiKey }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
            const fetchProjects = async () => {
              setIsLoading(true);
              setError(null);
              try {
                const response = await fetch(import.meta.env.VITE_API_BASE_URL + '/api/projects');
                if (!response.ok) {
                  throw new Error('Failed to fetch projects');
                }        const data: Project[] = await response.json();
        setProjects(data);
      } catch (err: any) {
        console.error("Error fetching projects:", err);
        setError(err.message || 'An unexpected error occurred while fetching projects.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (isLoading) {
    return (
      <Panel>
        <div className="flex justify-center items-center h-full text-white">Loading Projects...</div>
      </Panel>
    );
  }

  if (error) {
    return (
      <Panel>
        <div className="flex justify-center items-center h-full text-red-400">Error: {error}</div>
      </Panel>
    );
  }

  return (
    <Panel>
      <h2 className="text-xl font-bold text-white mb-4">My Projects</h2>
      {projects.length === 0 ? (
        <p className="text-gray-400">No projects found. Create one from the chat!</p>
      ) : (
        <div className="space-y-3">
          {projects.map(project => (
            <div
              key={project.id}
              className="p-3 bg-gray-700/50 rounded-lg cursor-pointer hover:bg-gray-600/70 transition-colors"
              onClick={() => onProjectSelect(project)}
            >
              <h3 className="font-semibold text-white">{project.title}</h3>
              <p className="text-sm text-gray-400">{project.milestones.length} Milestones</p>
            </div>
          ))}
        </div>
      )}
    </Panel>
  );
};