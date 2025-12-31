import React from 'react';

export type Role = 'user' | 'assistant' | 'Maestro' | 'Researcher' | 'Developer' | string;

export interface Bot {
    id: string;
    name: string;
    description: string;
    role: string; // Agent's role
    backstory: string; // Agent's backstory
    avatar: React.ReactNode;
    tokenLimit: number;
}

export interface Agent {
    id: string;
    role: Role;
    status: 'idle' | 'working' | 'done' | 'error';
    expertise: string;
    avatar: string;
    model: ModelConfig;
    hasPersonalMemory: boolean;
    currentTask: string | null;
}

export interface AgentConfig {
    id: string;
    role: Role;
    expertise: string;
    avatar: string;
    model: ModelConfig;
    hasPersonalMemory: boolean;
}

export interface ModelConfig {
    provider: 'OpenAI' | 'Anthropic' | 'Google' | string;
    modelName: string;
}

export interface ConversationMessage {
    id: string;
    role: Role;
    content: string;
}

export interface UploadedFile {
    id: string;
    fileName: string;
    size: number;
    chunks: string[];
    summary?: string;
}

export interface Task {
    title: string;
    description: string;
    status: 'pending' | 'in progress' | 'completed' | 'failed';
}

export interface Milestone {
    name: string; // Changed from title to name based on `PROJECT_STATE_AND_PLAN.md`
    objective: string;
    deliverables: string[];
    status: 'pending' | 'in progress' | 'completed';
    // tasks: Task[]; // Assuming tasks might be part of Milestone but not explicitly needed here
}

export interface Project {
    id: string;
    title: string;
    milestones: Milestone[];
}

export type AppMode = 'Boardroom' | 'Project' | 'SocialSandbox' | 'Comparison';

export interface ItineraryItem {
    id: string;
    text: string;
    isComplete: boolean;
}

export interface SessionLogEntry {
    id: string;
    role: Role;
    content: string;
    timestamp: number;
}

export interface Tool {
    name: string;
    description: string;
    parameters: {
        properties: {
            [key: string]: {
                type: string;
            }
        }
    }
}

export interface MaestroPromptContext {
    mode: AppMode;
    agent: Agent;
    agents: Agent[];
    userName: string;
    sessionGoal: string;
    maestroMemory?: string;
    agentMemory?: string;
    uploadedFiles?: UploadedFile[]; // Changed from docContext
    currentItineraryItem?: ItineraryItem;
    currentMilestone?: Milestone;
    sandboxScenario?: string;
    lastTurns: SessionLogEntry[];
    dynamicWeights?: {
        milestone: number;
        criticalThinking: number;
        innovation: number;
    };
    tools?: Tool[];
}