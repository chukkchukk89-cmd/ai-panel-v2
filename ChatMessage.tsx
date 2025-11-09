import React from 'react';

// Type definition for a message
export interface Message {
    id: number;
    speakerId: string;
    text: string;
}

// Reusable Avatar component
export const Avatar: React.FC<{ icon: React.ReactNode }> = ({ icon }) => (
    <div className="w-8 h-8 flex-shrink-0 bg-gray-700/60 rounded-full p-1.5">
        {icon}
    </div>
);

// Props for the ChatMessage component
interface ChatMessageProps {
    message: Message;
    details: { name: string; avatar: React.ReactNode; color: string; };
    isStreaming?: boolean;
}

// The ChatMessage component itself
export const ChatMessage: React.FC<ChatMessageProps> = ({ message, details, isStreaming = false }) => {
    const isUser = message.speakerId === 'user';

    return (
        <div className="flex items-start gap-4 animate-fadeIn-normal">
            {details.avatar}
            <div className="flex-1">
                <p className={`font-bold ${details.color}`}>{details.name}</p>
                <div className={`mt-1 p-3 rounded-lg ${isUser ? 'bg-cyan-900/40' : 'bg-gray-800/60'}`}>
                    <p className="text-gray-200 whitespace-pre-wrap">
                        {message.text}
                        {isStreaming && <span className="inline-block w-2 h-4 bg-cyan-400 ml-1 animate-pulse" />}
                    </p>
                </div>
            </div>
        </div>
    );
};
