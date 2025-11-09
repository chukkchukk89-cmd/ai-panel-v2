import React, { useRef, useEffect } from 'react';
import { Panel } from './Panel';
import { BotLineup } from './BotLineup';
import { Bot } from '../types';

export const LeftPanel: React.FC<{ 
    isUnfolded: boolean; 
    onAnimationEnd: () => void; 
    selectedBots: Set<string>; 
    onSelectBot: (id: string) => void; 
    bots: Bot[];
    onUpdateTokenLimit: (id: string, limit: number) => void;
}> = ({ isUnfolded, onAnimationEnd, selectedBots, onSelectBot, bots, onUpdateTokenLimit }) => {
    const panelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const node = panelRef.current;
        if (node) {
            const handleTransitionEnd = (event: TransitionEvent) => {
                if (event.propertyName === 'transform' || event.propertyName === 'opacity') {
                    onAnimationEnd();
                }
            };
            node.addEventListener('transitionend', handleTransitionEnd);
            return () => {
                node.removeEventListener('transitionend', handleTransitionEnd);
            };
        }
    }, [onAnimationEnd]);

    return (
        <div ref={panelRef} className={`
            w-full flex-shrink-0 lg:w-auto lg:flex-1 z-10 overflow-hidden
            transition-all duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1.5)] delay-500
            ${isUnfolded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[calc(50%+0.5rem)]'}
        `}>
            <Panel>
                <div style={{ maskImage: 'linear-gradient(to right, black 80%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to right, black 80%, transparent 100%)' }}>
                    <BotLineup 
                        selectedBots={selectedBots} 
                        onSelectBot={onSelectBot} 
                        bots={bots} 
                        onUpdateTokenLimit={onUpdateTokenLimit}
                    />
                </div>
            </Panel>
        </div>
    );
};