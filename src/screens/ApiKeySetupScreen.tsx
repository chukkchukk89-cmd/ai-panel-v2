
import React, { useState, useEffect } from 'react';
import { ApiKeySection } from '../components/ApiKeySection';
import { Spinner, ClaudeIcon, OpenAIIcon, GroqIcon, GeminiIcon } from '../icons/index'; // Import GeminiIcon
import { playClickSound } from '../utils/audio';

export const ApiKeySetupScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [claudeKey, setClaudeKey] = useState(localStorage.getItem('ai_claude_key') || '');
    const [openaiKey, setOpenaiKey] = useState(localStorage.getItem('ai_openai_key') || '');
    const [groqKey, setGroqKey] = useState(localStorage.getItem('ai_groq_key') || '');
    const [geminiKey, setGeminiKey] = useState(localStorage.getItem('ai_gemini_key') || ''); // Add Gemini key state
    
    const [isChecking, setIsChecking] = useState(false);
    const [apiErrors, setApiErrors] = useState<{ [key: string]: string | null }>({});

    // Mock API validation. In a real app, this would be an actual API call.
    // To test, enter a key containing "invalid" or "network-error".
    const validateApiKey = (service: string, key: string): Promise<{ success: boolean; message?: string }> => {
        return new Promise(resolve => {
            setTimeout(() => {
                if (!key) {
                    resolve({ success: true }); // Don't validate empty keys
                    return;
                }
                 if (key.toLowerCase().includes('network-error')) {
                    resolve({ success: false, message: 'Network error. Could not verify the key.' });
                } else if (key.toLowerCase().includes('invalid')) {
                    resolve({ success: false, message: `This ${service} key appears to be invalid or expired.` });
                } else {
                    resolve({ success: true });
                }
            }, 800); // Simulate network latency
        });
    };

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const handleSave = async () => {
        playClickSound();
        setIsChecking(true);
        setApiErrors({});
        let hasError = false;

        const services = {
            claude: claudeKey,
            openai: openaiKey,
            groq: groqKey,
            gemini: geminiKey, // Include Gemini key
        };

        const newErrors: { [key: string]: string | null } = {};

        for (const [name, key] of Object.entries(services)) {
            if (key) {
                const result = await validateApiKey(name.charAt(0).toUpperCase() + name.slice(1), key);
                if (!result.success) {
                    newErrors[name] = result.message || 'An unknown error occurred.';
                    hasError = true;
                }
            }
        }
        
        if (hasError) {
            setApiErrors(newErrors);
            setIsChecking(false);
            return;
        }

        if (claudeKey) localStorage.setItem('ai_claude_key', claudeKey);
        if (openaiKey) localStorage.setItem('ai_openai_key', openaiKey);
        if (groqKey) localStorage.setItem('ai_groq_key', groqKey);
        if (geminiKey) localStorage.setItem('ai_gemini_key', geminiKey); // Store Gemini key
        onComplete();
        // No need to set isChecking to false here as the component will unmount.
    };

    const handleSkip = () => {
        playClickSound();
        onComplete();
    };

    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className={`w-full max-w-2xl bg-gray-900/80 border border-gray-700/50 rounded-2xl shadow-2xl p-8 transform transition-all duration-300 ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'} max-h-screen overflow-y-auto`}>
                <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-cyan-400">Maestro's Guidance</h2>
                    <p className="text-gray-300 mt-2">To unlock my full potential, let's connect to the sources of intelligence. Please provide your API keys below. Gemini is configured automatically.</p>
                </div>

                <div className="space-y-4 mb-8">
                    <ApiKeySection
                        title="Gemini" // New Gemini section
                        icon={<GeminiIcon />}
                        description="Google's most capable AI model. A free tier is available for developers."
                        link="https://aistudio.google.com/app/apikey"
                        apiKey={geminiKey}
                        setApiKey={(k) => { setGeminiKey(k); setApiErrors(p => ({ ...p, gemini: null })); }}
                        validationRegex={/^AIza[0-9A-Za-z-_]{35}$/} // Example regex for Gemini API key
                        initialOpen={true}
                        isLoading={isChecking}
                        apiError={apiErrors.gemini}
                    />
                    <ApiKeySection
                        title="Claude"
                        icon={<ClaudeIcon />}
                        description="Claude, by Anthropic, excels at thoughtful dialogue and content generation. Their free tier is generous for initial exploration."
                        link="https://console.anthropic.com/dashboard"
                        apiKey={claudeKey}
                        setApiKey={(k) => { setClaudeKey(k); setApiErrors(p => ({ ...p, claude: null })); }}
                        validationRegex={/^sk-ant-api03-.+$/}
                        isLoading={isChecking}
                        apiError={apiErrors.claude}
                    />
                    <ApiKeySection
                        title="OpenAI"
                        icon={<OpenAIIcon />}
                        description="Access the powerful GPT models from OpenAI, a leader in AI research. A free credit is often available for new accounts."
                        link="https://platform.openai.com/api-keys"
                        apiKey={openaiKey}
                        setApiKey={(k) => { setOpenaiKey(k); setApiErrors(p => ({ ...p, openai: null })); }}
                        validationRegex={/^sk-.+$/}
                        isLoading={isChecking}
                        apiError={apiErrors.openai}
                    />
                    <ApiKeySection
                        title="Groq"
                        icon={<GroqIcon />}
                        description="Experience incredible speed with Groq's LPU Inference Engine. They offer a free tier to experience real-time AI."
                        link="https://console.groq.com/keys"
                        apiKey={groqKey}
                        setApiKey={(k) => { setGroqKey(k); setApiErrors(p => ({ ...p, groq: null })); }}
                        validationRegex={/^gsk_.+$/}
                        isLoading={isChecking}
                        apiError={apiErrors.groq}
                    />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    <button
                        onClick={handleSkip}
                        disabled={isChecking}
                        className="w-full px-4 py-3 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Skip for Now
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={isChecking}
                        className="w-full flex justify-center items-center px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-full shadow-lg shadow-cyan-500/20 hover:shadow-xl hover:shadow-cyan-500/40 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isChecking ? (
                            <>
                                <Spinner />
                                <span className="ml-2">Verifying...</span>
                            </>
                        ) : (
                            'Save & Continue'
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};
