import React from 'react';
import { BotCard } from './BotCard';
import { PlusIcon } from '../icons/index';
import { Bot } from '../types';

export const BotLineup: React.FC<{
    selectedBots: Set<string>;
    onSelectBot: (id: string) => void;
    bots: Bot[];
    onUpdateTokenLimit: (id: string, limit: number) => void;
}> = ({ selectedBots, onSelectBot, bots, onUpdateTokenLimit }) => {
    return (
        <>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-cyan-400">Assemble Your Council</h2>
            </div>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-3 mb-4 bg-cyan-600/20 text-cyan-300 hover:bg-cyan-500/30 font-bold rounded-lg shadow-md transform hover:scale-105 transition-all duration-300">
                <PlusIcon />
                Create New Bot
            </button>
            <div className="grid grid-cols-2 gap-4 flex-grow overflow-y-auto pr-1">
                {bots.map(bot => (
                    <BotCard 
                        key={bot.id} 
                        bot={bot}
                        isSelected={selectedBots.has(bot.id)}
                        onSelect={onSelectBot}
                        onUpdateTokenLimit={onUpdateTokenLimit}
                    />
                ))}
            </div>
        </>
    );
};