import React, { useState, useEffect, useRef } from 'react';
import { InterjectIcon, HoldIcon, PassIcon, ContinueIcon, SendIcon } from '../icons/index';
import { playClickSound } from '../utils/audio';
import { ConversationMode } from './ChatControls';

export const ChatInput: React.FC<{
    onSendMessage: (text: string) => void;
    onPassTurn: () => void;
    onContinueTurn: () => void;
    onToggleAutoMode: () => void;
    conversationMode: ConversationMode;
    isManualTurnPaused: boolean;
    isAutoRunning: boolean;
    disabled?: boolean;
}> = ({ onSendMessage, onPassTurn, onContinueTurn, onToggleAutoMode, conversationMode, isManualTurnPaused, isAutoRunning, disabled = false }) => {
    const [text, setText] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        const el = textareaRef.current;
        if (el && !isManualTurnPaused) {
            el.style.height = 'auto';
            el.style.height = `${el.scrollHeight}px`;
        }
    }, [text, isManualTurnPaused]);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isManualTurnPaused) {
            onContinueTurn();
            return;
        }
        if (text.trim() && !disabled) {
            onSendMessage(text.trim());
            setText('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    const getPlaceholderText = () => {
        if (disabled) return "Awaiting the council...";
        if (isManualTurnPaused) return "Council is paused. Press Continue to proceed.";
        if (isAutoRunning) return "Automatic mode is active. Press Hold to pause.";
        return "Issue your directive...";
    };

    return (
        <div className="p-3 border-t border-gray-700/50">
            <form onSubmit={handleSubmit} className="flex items-end gap-3">
                <button
                    type="button"
                    className="p-2 rounded-full text-gray-400 hover:bg-gray-700 hover:text-cyan-400 transition-colors disabled:opacity-50"
                    aria-label="Interject"
                    onClick={() => playClickSound()}
                    disabled={disabled}
                >
                    <InterjectIcon />
                </button>
                <button
                    type="button"
                    className={`p-2 rounded-full text-gray-400 hover:bg-gray-700  transition-colors disabled:opacity-50 ${isAutoRunning ? 'text-cyan-400' : 'hover:text-cyan-400'}`}
                    aria-label={isAutoRunning ? "Pause automatic mode" : "Hold conversation"}
                    onClick={onToggleAutoMode}
                    disabled={disabled && !isAutoRunning}
                >
                    <HoldIcon isActive={isAutoRunning} />
                </button>

                <div className="flex-1 flex items-end bg-gray-800/60 border border-gray-700 rounded-full py-2 pl-4 pr-2">
                    <textarea
                        ref={textareaRef}
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={getPlaceholderText()}
                        rows={1}
                        className="flex-1 w-full bg-transparent text-gray-200 resize-none outline-none focus:ring-0 disabled:cursor-not-allowed"
                        style={{ maxHeight: '150px' }}
                        disabled={disabled || isManualTurnPaused || isAutoRunning}
                    />
                     {conversationMode === 'SEMI_AUTOMATIC' && (
                        <button
                            type="button"
                            onClick={onPassTurn}
                            className="p-2 rounded-full text-gray-400 hover:bg-gray-700 hover:text-cyan-400 transition-colors disabled:opacity-50"
                            aria-label="Pass turn"
                            disabled={disabled || isAutoRunning || isManualTurnPaused}
                        >
                            <PassIcon />
                        </button>
                    )}
                    <button
                        type="submit"
                        className="p-2 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white disabled:bg-gray-600 disabled:cursor-not-allowed transition-all transform hover:scale-110 active:scale-95"
                        disabled={disabled || (isManualTurnPaused ? false : !text.trim() && !isAutoRunning)}
                        aria-label={isManualTurnPaused ? "Continue turn" : "Send message"}
                    >
                        {isManualTurnPaused ? <ContinueIcon /> : <SendIcon />}
                    </button>
                </div>
            </form>
        </div>
    );
};