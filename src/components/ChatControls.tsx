import React from 'react';
import { AutoScrollOnIcon, AutoScrollOffIcon } from '../icons/index';

// Type definition for conversation mode, needed by this component
export type ConversationMode = 'AUTOMATIC' | 'SEMI_AUTOMATIC' | 'MANUAL';

interface ChatControlsProps {
    currentMode: ConversationMode;
    onSetMode: (mode: ConversationMode) => void;
    autoScroll: boolean;
    onSetAutoScroll: (enabled: boolean) => void;
    disabled: boolean;
}

export const ChatControls: React.FC<ChatControlsProps> = ({ currentMode, onSetMode, autoScroll, onSetAutoScroll, disabled }) => {
    const modes: { id: ConversationMode; label: string }[] = [
        { id: 'SEMI_AUTOMATIC', label: 'Semi-Auto' },
        { id: 'MANUAL', label: 'Manual' },
        { id: 'AUTOMATIC', label: 'Auto' },
    ];

    return (
        <div className="flex justify-between items-center p-1 bg-gray-800/50 rounded-full mb-4 mx-auto">
            <div className="flex">
                {modes.map(mode => (
                    <button
                        key={mode.id}
                        onClick={() => onSetMode(mode.id)}
                        disabled={disabled}
                        className={`
                            px-4 py-1.5 text-sm font-semibold rounded-full transition-colors duration-200
                            focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-gray-900
                            ${currentMode === mode.id
                                ? 'bg-cyan-600 text-white shadow'
                                : 'text-gray-300 hover:bg-gray-700/50'
                            }
                            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
                        `}
                    >
                        {mode.label}
                    </button>
                ))}
            </div>
            <div className="w-px h-5 bg-gray-600 mx-2"></div>
            <button
                onClick={() => onSetAutoScroll(!autoScroll)}
                disabled={disabled}
                className={`
                    p-2 rounded-full transition-colors duration-200
                    focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-gray-900
                    ${autoScroll ? 'text-cyan-400' : 'text-gray-400 hover:bg-gray-700/50'}
                    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
                `}
                aria-label={autoScroll ? "Disable auto-scroll" : "Enable auto-scroll"}
            >
                {autoScroll ? <AutoScrollOnIcon /> : <AutoScrollOffIcon />}
            </button>
        </div>
    );
};