import React, { useState } from 'react';
import { playClickSound } from '../utils/audio';
import { Bot } from '../types';
import { SettingsIcon } from '../icons/index';

// --- COMPONENT ---
export const BotCard: React.FC<{ bot: Bot; isSelected: boolean; onSelect: (id: string) => void; onUpdateTokenLimit: (id: string, limit: number) => void; }> = ({ bot, isSelected, onSelect, onUpdateTokenLimit }) => {
    const [isAnimating, setIsAnimating] = useState(false);

    const handleClick = () => {
        onSelect(bot.id);
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 200);
    };

    const handleSettingsClick = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent selecting the bot when clicking settings
        playClickSound();
        // TODO: Open settings modal for this bot
        console.log(`Open settings for bot: ${bot.name}`);
    };

    return (
        <div
            onClick={handleClick}
            onMouseDown={playClickSound}
            className={`
                relative p-2 border-2 rounded-xl cursor-pointer transition-all duration-200 ease-in-out
                bg-gray-800/50 hover:bg-gray-700/60
                transform hover:-translate-y-1
                ${isSelected ? 'border-cyan-400 shadow-lg shadow-cyan-500/20' : 'border-gray-700 hover:border-gray-500'}
                ${isAnimating ? 'scale-105' : 'scale-100'}
            `}
            role="button"
            aria-pressed={isSelected}
            tabIndex={0}
        >
            <button
                onClick={handleSettingsClick}
                className="absolute top-1 right-1 p-1 rounded-full text-gray-400 hover:bg-gray-700 hover:text-cyan-400 transition-colors"
                aria-label={`Settings for ${bot.name}`}
            >
                <SettingsIcon />
            </button>
            <div className="flex items-center gap-2">
                {bot.avatar}
                <div>
                    <h3 className="font-semibold text-white text-sm">{bot.name}</h3>
                    <p className="text-xs text-gray-400">{bot.description}</p>
                    {/* Display Role and Backstory */}
                    <p className="text-xs text-gray-400 mt-1">
                        <span className="font-semibold">Role:</span> {bot.role}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                        <span className="font-semibold">Backstory:</span> {bot.backstory}
                    </p>
                </div>
            </div>
             {isSelected && (
                <div className="mt-2 space-y-1" onClick={(e) => e.stopPropagation()}>
                    {/* Token limit slider will be moved to settings */}
                </div>
            )}
        </div>
    );
};