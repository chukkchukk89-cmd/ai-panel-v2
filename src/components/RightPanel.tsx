import React, { useRef, useEffect } from 'react';
import { Panel } from './Panel';
import { User } from '../screens/AuthScreen';

export const RightPanel: React.FC<{ onLogout: () => void; user: User; isUnfolded: boolean; onAnimationEnd: () => void; }> = ({ onLogout, user, isUnfolded, onAnimationEnd }) => {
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
            transition-all duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1.5)] delay-700
            ${isUnfolded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[calc(50%+0.5rem)]'}
        `}>
            <Panel className="min-h-[150px]">
                <h2 className="text-xl font-bold text-cyan-400 mb-4">Profile</h2>
                <div className="space-y-4 fade-left-mask">
                    <p className="text-gray-400">Manage your account details.</p>
                    <div>
                        <label htmlFor="name" className="block text-gray-400 text-sm font-bold mb-2">Display Name</label>
                        <input
                            type="text"
                            id="name"
                            defaultValue={user.email.split('@')[0]}
                            className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                    </div>
                    <button
                        onClick={onLogout}
                        className="w-full px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-full shadow-lg shadow-red-500/20 transform hover:scale-105 transition-all duration-300 text-lg"
                    >
                        Logout
                    </button>
                </div>
            </Panel>
        </div>
    );
};