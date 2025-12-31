
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useWindowSize } from './src/hooks/useWindowSize';
import { playClickSound } from './src/utils/audio';
import {
    PragmatistIcon, AnalystIcon, DevilsAdvocateIcon, CreativeIcon, MaestroIcon, UserIcon, ScrollDownIcon, SettingsIcon
} from './src/icons/index';
import { AuthScreen, User } from './src/screens/AuthScreen';
import { ApiKeySetupScreen } from './src/screens/ApiKeySetupScreen';
import { Panel } from './src/components/Panel';
import { LeftPanel } from './src/components/LeftPanel';
import { RightPanel } from './src/components/RightPanel';
import { ChatMessage, Message, Avatar } from './ChatMessage';
import { ChatControls, ConversationMode } from './src/components/ChatControls';
import { ChatInput } from './src/components/ChatInput';
import { useConversation } from './src/hooks/useConversation';
import { Bot } from './src/types';
import { Boardroom } from './src/components/Boardroom'; // Import Boardroom component
import { Project } from './src/types/project'; // Import Project type
import { ProjectMode } from './src/components/ProjectMode'; // Import ProjectMode component
import { ProjectList } from './src/components/ProjectList'; // Import ProjectList component


// NOTE: In a real application, user data and session tokens would be handled
// by a secure backend and not stored directly in localStorage.
// This is for demonstration purposes only.

// --- TYPE DEFINITIONS ---
// Core types are now in hooks/useConversation.ts


// --- CUSTOM HOOKS ---




// --- REUSABLE UI COMPONENTS ---

const MaestroBackground = () => (
    <div className="fixed inset-0 z-0 flex items-center justify-center overflow-hidden bg-gray-900" aria-hidden="true">
        <div className="relative w-[80vmin] h-[80vmin] animate-pulse-glow">
            <div className="absolute inset-0 bg-cyan-400/30 rounded-full blur-3xl"></div>
            <div className="absolute inset-10 bg-cyan-400/40 rounded-full blur-3xl"></div>
        </div>
    </div>
);

const WelcomeMessage: React.FC<{ user: User; isVisible: boolean }> = ({ user, isVisible }) => {
    const displayName = user.email.split('@')[0];
    return (
        <div className={`
            absolute inset-0 z-50 flex items-center justify-center
            transition-opacity duration-500 ease-in-out
            ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
        `}>
            <h1 className="text-4xl font-bold text-white drop-shadow-lg">
                Welcome, {displayName}
            </h1>
        </div>
    );
};

const NavArrow: React.FC<{ direction: 'left' | 'right'; onClick: () => void; isVisible: boolean }> = ({ direction, onClick, isVisible }) => (
    <button 
      onClick={onClick} 
      className={`
        absolute top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/20 text-cyan-400
        hover:bg-cyan-400/20 transition-all duration-300
        ${direction === 'left' ? 'left-2' : 'right-2'}
        ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
      `}
      aria-label={direction === 'left' ? 'Previous panel' : 'Next panel'}
    >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {direction === 'left' ? 
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /> : 
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />}
        </svg>
    </button>
);


// --- DATA & STATE ---

const initialBots: Bot[] = [
    { id: 'pragmatist', name: 'The Pragmatist', description: "Efficient and grounded, using cost-effective models.", role: "Efficiency Expert", backstory: "Specializes in optimizing workflows and resource allocation, always seeking the most practical solutions.", avatar: <Avatar icon={<PragmatistIcon />} />, tokenLimit: 300 },
    { id: 'analyst', name: 'The Analyst', description: "Data-driven and logical.", role: "Data Scientist", backstory: "Transforms raw data into actionable insights, identifying patterns and trends to inform decisions.", avatar: <Avatar icon={<AnalystIcon />} />, tokenLimit: 300 },
    { id: 'devils-advocate', name: "The Devil's Advocate", description: "Critical and contrarian.", role: "Critical Thinker", backstory: "Challenges assumptions and uncovers potential flaws, ensuring robustness and considering all angles.", avatar: <Avatar icon={<DevilsAdvocateIcon />} />, tokenLimit: 300 },
    { id: 'creative', name: 'The Creative', description: "Imaginative and unconventional.", role: "Innovator", backstory: "Generates novel ideas and explores unconventional approaches, fostering out-of-the-box thinking.", avatar: <Avatar icon={<CreativeIcon />} />, tokenLimit: 300 },
];

const speakerDetails: { [key: string]: { name: string; avatar: React.ReactNode; color: string; } } = {
    'user': { name: 'You', avatar: <Avatar icon={<UserIcon />} />, color: 'text-white' },
    'maestro': { name: 'Maestro', avatar: <Avatar icon={<MaestroIcon />} />, color: 'text-cyan-400' },
    ...Object.fromEntries(initialBots.map(bot => [bot.id, { name: bot.name, avatar: bot.avatar, color: 'text-cyan-300' }]))
};


// --- MAIN LAYOUT COMPONENTS ---

const CenterPanel: React.FC<{ user: User; selectedBots: Set<string>, bots: Bot[], geminiApiKey: string, onOpenSettings: () => void, onPromoteToProject?: (goal: string) => void }> = ({ user, selectedBots, bots, geminiApiKey, onOpenSettings, onPromoteToProject }) => {
    const {
        messages,
        isThinking,
        autoScroll,
        setAutoScroll,
        showScrollButton,
        chatContainerRef,
        handleSendMessage,
    } = useConversation(geminiApiKey);

    useEffect(() => {
        const container = chatContainerRef.current;
        if (!container) return;
        
        const handleScroll = () => {
            if (!container) return;
            const { scrollTop, scrollHeight, clientHeight } = container;
            const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;
            
            if (isNearBottom && !autoScroll) {
                setAutoScroll(true);
            } else if (!isNearBottom && autoScroll) {
                setAutoScroll(false);
            }
        };

        if (autoScroll) {
            container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
        }

        container.addEventListener('scroll', handleScroll, { passive: true });
        return () => container.removeEventListener('scroll', handleScroll);
    }, [messages, autoScroll, setAutoScroll, chatContainerRef]);


    const selectedBotNames = useMemo(() => {
        return bots
            .filter(bot => selectedBots.has(bot.id))
            .map(bot => bot.name)
            .join(', ');
    }, [bots, selectedBots]);


    return (
        <div className="w-full flex-shrink-0 lg:w-auto lg:flex-[2] z-20">
            <Panel className="p-0">
                <div className="p-6 pb-2 relative"> {/* Added relative for absolute positioning of settings button */}
                    {selectedBotNames && (
                        <div className="text-sm text-gray-400 mb-2 fade-right-mask">
                            Council: <span className="font-medium text-cyan-300">{selectedBotNames}</span>
                        </div>
                    )}
                    <div className="fade-right-mask">
                        <ChatControls
                            currentMode={"auto"}
                            onSetMode={() => {}}
                            autoScroll={autoScroll}
                            onSetAutoScroll={setAutoScroll}
                            disabled={true}
                        />
                    </div>
                    <div className="absolute top-4 right-4 flex gap-2">
                        <button
                            onClick={() => {
                                setShowProjectList(!showProjectList);
                                setShowProjectCreation(false); // Hide project creation if showing project list
                                setShowProjectView(false); // Hide project view if showing project list
                            }}
                            className="p-2 rounded-full text-gray-400 hover:bg-gray-700 hover:text-cyan-400 transition-colors"
                            aria-label={showProjectList ? "Show Chat" : "Show My Projects"}
                        >
                            {showProjectList ? 'Chat' : 'My Projects'}
                        </button>
                        <button
                            onClick={onOpenSettings} // New prop for opening settings
                            className="p-2 rounded-full text-gray-400 hover:bg-gray-700 hover:text-cyan-400 transition-colors"
                            aria-label="System Settings"
                        >
                            <SettingsIcon />
                        </button>
                    </div>
                </div>
                <div className="relative flex-1 overflow-hidden">
                     <div 
                        ref={chatContainerRef} 
                        className="absolute inset-0 overflow-y-auto p-6 pt-0 space-y-6 chat-mask"
                    >
                        {messages.map((msg, i) => {
                            const details = speakerDetails[msg.speakerId] || { name: 'Unknown', avatar: <div />, color: 'text-gray-400' };
                            return (
                                <ChatMessage 
                                    key={msg.id} 
                                    message={msg}
                                    details={details}
                                    isStreaming={isThinking && i === messages.length - 1}
                                    onPromoteToProject={onPromoteToProject} // Pass down the prop
                                />
                            );
                        })}
                    </div>
                     {!autoScroll && showScrollButton && (
                        <button
                            onClick={() => {
                                setAutoScroll(true);
                            }}
                            className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 p-2 rounded-full bg-cyan-600/80 hover:bg-cyan-500/80 backdrop-blur-sm text-white transition-all transform hover:scale-110 active:scale-95 animate-fadeIn-fast"
                            aria-label="Scroll to bottom"
                        >
                            <ScrollDownIcon />
                        </button>
                    )}
                </div>
                <ChatInput
                    onSendMessage={(text) => handleSendMessage(text, bots, selectedBots)}
                    onPassTurn={() => {}}
                    onContinueTurn={() => {}}
                    onToggleAutoMode={() => {}}
                    conversationMode={"auto"}
                    isManualTurnPaused={false}
                    isAutoRunning={false}
                    disabled={isThinking}
                />
            </Panel>
        </div>
    );
};

const MainLayout: React.FC<{ user: User; onLogout: () => void; isConfigured: boolean; onConfigure: () => void; geminiApiKey: string; }> = ({ user, onLogout, isConfigured, onConfigure, geminiApiKey }) => {
    const [showWelcome, setShowWelcome] = useState(false);
    const [isUnfolded, setIsUnfolded] = useState(false);
    const [isFadingIn, setIsFadingIn] = useState(false);
    const [activePanel, setActivePanel] = useState(1); // 0: Left, 1: Center, 2: Right
    const previousPanel = useRef(1);
    const isMobile = useWindowSize();
    const [showApiKeySetup, setShowApiKeySetup] = useState(false);
    
    // Project Mode States
    const [showProjectCreation, setShowProjectCreation] = useState(false);
    const [projectGoal, setProjectGoal] = useState<string | null>(null);
    const [showProjectView, setShowProjectView] = useState(false); // New state for project view
    const [currentProject, setCurrentProject] = useState<Project | null>(null); // New state for current project

    const handlePromoteToProject = (goal: string) => {
        setProjectGoal(goal);
        setShowProjectCreation(true);
    };

    const handleProjectCreationComplete = (projectData?: Project) => { // Updated to accept projectData
        setShowProjectCreation(false);
        setProjectGoal(null);
        if (projectData) {
            setCurrentProject(projectData);
            setShowProjectView(true);
        }
    };

    const handleExitProjectView = () => { // New handler to exit project view
        setShowProjectView(false);
        setCurrentProject(null);
    };

    const handleUpdateCurrentProject = (updatedProject: Project) => {
        setCurrentProject(updatedProject);
    };


    
    const [bots, setBots] = useState<Bot[]>(initialBots);
    const [selectedBots, setSelectedBots] = useState<Set<string>>(new Set(['pragmatist']));
    
    const handleUpdateBotTokenLimit = (id: string, limit: number) => {
        setBots(currentBots =>
            currentBots.map(bot =>
                bot.id === id ? { ...bot, tokenLimit: limit } : bot
            )
        );
    };

    const handleSelectBot = (id: string) => {
        setSelectedBots(prev => {
            const newSelection = new Set(prev);
            if (newSelection.has(id)) {
                if (newSelection.size > 1) {
                    newSelection.delete(id);
                }
            } else {
                newSelection.add(id);
            }
            return newSelection;
        });
    };

    // Sound effect on mobile panel change
    useEffect(() => {
        if (isMobile && previousPanel.current !== activePanel) {
            playClickSound();
        }
        previousPanel.current = activePanel;
    }, [activePanel, isMobile]);

    // Animation sequence controller
    useEffect(() => {
        const fadeInTimer = setTimeout(() => setIsFadingIn(true), 100);
        const welcomeTimer = setTimeout(() => setShowWelcome(true), 300);
        const unfoldTimer = setTimeout(() => {
            setShowWelcome(false);
            setIsUnfolded(true);
        }, 1800);

        return () => {
            clearTimeout(fadeInTimer);
            clearTimeout(welcomeTimer);
            clearTimeout(unfoldTimer);
        };
    }, []);

    // Show API Key setup after unfold animation for first-time users
    useEffect(() => {
        if (isUnfolded && !isConfigured) {
            const timer = setTimeout(() => setShowApiKeySetup(true), 500); // Delay for visual smoothness
            return () => clearTimeout(timer);
        }
    }, [isUnfolded, isConfigured]);

    // Sound effects for desktop unfold animation
    const leftSoundPlayed = useRef(false);
    const rightSoundPlayed = useRef(false);
    useEffect(() => { // Reset sound flags on re-mount
        leftSoundPlayed.current = false;
        rightSoundPlayed.current = false;
    }, []);

    const handleLeftAnimationEnd = () => {
        if (isUnfolded && !leftSoundPlayed.current) {
            playClickSound();
            leftSoundPlayed.current = true;
        }
    };
    const handleRightAnimationEnd = () => {
        if (isUnfolded && !rightSoundPlayed.current) {
            playClickSound();
            rightSoundPlayed.current = true;
        }
    };

    // Swipe handlers for mobile
    const touchStartX = useRef(0);
    const handleTouchStart = (e: React.TouchEvent) => { 
        touchStartX.current = e.targetTouches[0].clientX; 
    };
    const handleTouchEnd = (e: React.TouchEvent) => {
        const touchEndX = e.changedTouches[0].clientX;
        const delta = touchStartX.current - touchEndX;
        const threshold = 100; // Increased threshold for less sensitivity
        const screenWidth = window.innerWidth;
        const swipeZoneWidth = screenWidth * 0.2; // 20% of screen width from edges

        // Only trigger swipe if touch started near the edges
        const isNearLeftEdge = touchStartX.current < swipeZoneWidth;
        const isNearRightEdge = touchStartX.current > screenWidth - swipeZoneWidth;

        if (isNearLeftEdge && delta > threshold) { // Swipe left from left edge
            setActivePanel(p => Math.min(p + 1, 2));
        } else if (isNearRightEdge && delta < -threshold) { // Swipe right from right edge
            setActivePanel(p => Math.max(p - 1, 0));
        }
    };

    return (
        <main className={`relative z-10 min-h-screen p-6 transition-opacity duration-500 ${isFadingIn ? 'opacity-100' : 'opacity-0'}`}>
            <WelcomeMessage user={user} isVisible={showWelcome} />
            <div className={`
                relative h-full min-h-[calc(100vh-2rem)]
                transition-opacity duration-500 
                ${showWelcome ? 'opacity-0' : 'opacity-100'}
            `}>
                {isMobile ? (
                    <div className="relative h-full w-full" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
                        <NavArrow direction="left" onClick={() => setActivePanel(p => Math.max(p - 1, 0))} isVisible={activePanel > 0} />
                        <div className="overflow-hidden h-full">
                            <div className="flex h-full transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${activePanel * 100}%)`, width: '300%' }}>
                                <div className="w-full h-full flex-shrink-0"><LeftPanel isUnfolded={true} onAnimationEnd={()=>{}} selectedBots={selectedBots} onSelectBot={handleSelectBot} bots={bots} onUpdateTokenLimit={handleUpdateBotTokenLimit} /></div>
                                {showProjectView && currentProject ? (
                                    <div className="w-full h-full flex-shrink-0">
                                        <ProjectMode
                                            project={currentProject}
                                            onExit={handleExitProjectView}
                                            geminiApiKey={geminiApiKey}
                                            onUpdateProject={handleUpdateCurrentProject}
                                        />
                                    </div>
                                ) : showProjectCreation && projectGoal ? (
                                    <div className="w-full h-full flex-shrink-0">
                                        <Boardroom
                                            geminiApiKey={geminiApiKey}
                                            initialGoal={projectGoal}
                                            onProjectCreated={handleProjectCreationComplete}
                                            onCancel={handleProjectCreationComplete}
                                        />
                                    </div>
                                ) : showProjectList ? (
                                    <div className="w-full h-full flex-shrink-0">
                                        <ProjectList
                                            onProjectSelect={handleProjectSelect}
                                            geminiApiKey={geminiApiKey}
                                        />
                                    </div>
                                ) : (
                                    <div className="w-full h-full flex-shrink-0"><CenterPanel user={user} selectedBots={selectedBots} bots={bots} geminiApiKey={geminiApiKey} onOpenSettings={() => { console.log("Opening API Key Setup from CenterPanel"); setShowApiKeySetup(true); }} onPromoteToProject={handlePromoteToProject} /></div>
                                )}
                                <div className="w-full h-full flex-shrink-0"><RightPanel user={user} onLogout={onLogout} isUnfolded={true} onAnimationEnd={()=>{}} /></div>
                            </div>
                        </div>
                        <NavArrow direction="right" onClick={() => setActivePanel(p => Math.min(p + 1, 2))} isVisible={activePanel < 2} />
                    </div>
                ) : (
                    <div className="flex flex-row items-stretch justify-center h-full gap-6">
                        <LeftPanel isUnfolded={isUnfolded} onAnimationEnd={handleLeftAnimationEnd} selectedBots={selectedBots} onSelectBot={handleSelectBot} bots={bots} onUpdateTokenLimit={handleUpdateBotTokenLimit} />
                        {showProjectView && currentProject ? (
                            <div className="w-full flex-shrink-0 lg:w-auto lg:flex-[2] z-20">
                                <ProjectMode
                                    project={currentProject}
                                    onExit={handleExitProjectView}
                                    geminiApiKey={geminiApiKey}
                                    onUpdateProject={handleUpdateCurrentProject}
                                />
                            </div>
                        ) : showProjectCreation && projectGoal ? (
                             <div className="w-full flex-shrink-0 lg:w-auto lg:flex-[2] z-20">
                                <Boardroom
                                    geminiApiKey={geminiApiKey}
                                    initialGoal={projectGoal}
                                    onProjectCreated={handleProjectCreationComplete}
                                    onCancel={handleProjectCreationComplete}
                                />
                             </div>
                        ) : showProjectList ? (
                            <div className="w-full flex-shrink-0 lg:w-auto lg:flex-[2] z-20">
                                <ProjectList
                                    onProjectSelect={handleProjectSelect}
                                    geminiApiKey={geminiApiKey}
                                />
                            </div>
                        ) : (
                            <CenterPanel user={user} selectedBots={selectedBots} bots={bots} geminiApiKey={geminiApiKey} onOpenSettings={() => { console.log("Opening API Key Setup from CenterPanel"); setShowApiKeySetup(true); }} onPromoteToProject={handlePromoteToProject} />
                        )}
                        <RightPanel user={user} onLogout={onLogout} isUnfolded={isUnfolded} onAnimationEnd={handleRightAnimationEnd} />
                    </div>
                )}
            </div>
            {showApiKeySetup && <ApiKeySetupScreen onComplete={() => {
                onConfigure();
                setShowApiKeySetup(false);
             }} />}
        </main>
    );
};


// --- SCREEN COMPONENTS ---




// --- APP CONTAINER ---

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('aiPanelUser') || sessionStorage.getItem('aiPanelUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [isConfigured, setIsConfigured] = useState(() => !!localStorage.getItem('aiPanelApiKeysConfigured'));
  const [geminiApiKey, setGeminiApiKey] = useState(() => localStorage.getItem('ai_gemini_key') || '');

  const handleLogin = (loggedInUser: User, remember: boolean) => {
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem('aiPanelUser', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
  };
  
  const handleConfigure = () => {
      localStorage.setItem('aiPanelApiKeysConfigured', 'true');
      setIsConfigured(true);
      setGeminiApiKey(localStorage.getItem('ai_gemini_key') || ''); // Update geminiApiKey state
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('aiPanelUser');
    sessionStorage.removeItem('aiPanelUser');
    localStorage.removeItem('ai_gemini_key'); // Clear Gemini API key on logout
    // Clear Google session if applicable
    if (window.google && window.google.accounts && window.google.accounts.id) {
        window.google.accounts.id.disableAutoSelect();
    }
  };

  return (
    <div className="font-sans text-white">
      <MaestroBackground />
      {user ? <MainLayout user={user} onLogout={handleLogout} isConfigured={isConfigured} onConfigure={handleConfigure} geminiApiKey={geminiApiKey} /> : <AuthScreen onLogin={handleLogin} />}
    </div>
  );
};

export default App;
