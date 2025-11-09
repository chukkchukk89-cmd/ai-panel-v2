
import React, { useState, useEffect } from 'react';
import { Spinner, EyeIcon, ChevronIcon } from '../icons/index';

export const ApiKeySection: React.FC<{
    title: string;
    icon: React.ReactNode;
    description: React.ReactNode;
    link: string;
    apiKey: string;
    setApiKey: (key: string) => void;
    validationRegex: RegExp;
    initialOpen?: boolean;
    apiError?: string | null;
    isLoading?: boolean;
}> = ({ title, icon, description, link, apiKey, setApiKey, validationRegex, initialOpen = false, apiError, isLoading }) => {
    const [isOpen, setIsOpen] = useState(initialOpen);
    const [isKeyVisible, setIsKeyVisible] = useState(false);
    const [validationStatus, setValidationStatus] = useState<'idle' | 'valid' | 'invalid'>('idle');

    useEffect(() => {
        if (!apiKey) {
            setValidationStatus('idle');
            return;
        }
        const isValid = validationRegex.test(apiKey);
        setValidationStatus(isValid ? 'valid' : 'invalid');
    }, [apiKey, validationRegex]);

    const getBorderClass = () => {
        if (apiError) return 'border-red-500/80 focus:ring-red-500';
        switch (validationStatus) {
            case 'valid': return 'border-green-500/80 focus:ring-green-500';
            case 'invalid': return 'border-red-500/80 focus:ring-red-500';
            default: return 'border-gray-600 focus:ring-cyan-500';
        }
    };

    return (
        <div className="border border-gray-700/50 rounded-lg overflow-hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-4 bg-gray-800/50 hover:bg-gray-700/50 transition-colors"
                aria-expanded={isOpen}
            >
                <div className="flex items-center gap-4">
                    {icon}
                    <h3 className="text-lg font-semibold text-white">{title}</h3>
                </div>
                <ChevronIcon isOpen={isOpen} />
            </button>
            {isOpen && (
                <div className="p-4 bg-gray-900/30 space-y-2">
                    <p className="text-gray-400 text-sm mb-2">{description}</p>
                    <div className="relative">
                        <input
                            type={isKeyVisible ? 'text' : 'password'}
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            placeholder={`Enter your ${title} API Key`}
                            className={`w-full pl-3 pr-20 py-2 bg-gray-700/50 border rounded-md text-white focus:outline-none focus:ring-2 transition-colors ${getBorderClass()}`}
                            aria-label={`${title} API Key`}
                            disabled={isLoading}
                        />
                         <div className="absolute inset-y-0 right-0 flex items-center">
                            {isLoading && (
                                <div className="px-3">
                                    <Spinner />
                                </div>
                            )}
                            <button
                                onClick={() => setIsKeyVisible(!isKeyVisible)}
                                className="px-3 h-full flex items-center text-gray-400 hover:text-cyan-400"
                                aria-label={isKeyVisible ? 'Hide API Key' : 'Show API Key'}
                            >
                                <EyeIcon isOpen={isKeyVisible} />
                            </button>
                        </div>
                    </div>
                     {apiError ? (
                        <p role="alert" className="text-red-400 text-xs mt-1">{apiError}</p>
                     ) : validationStatus === 'invalid' && (
                        <p role="alert" className="text-red-400 text-xs mt-1">
                            This doesn't look like a valid {title} key. Please check the format.
                        </p>
                    )}
                    <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-cyan-400 hover:text-cyan-300 hover:underline inline-block pt-2"
                    >
                        Get your {title} API Key &rarr;
                    </a>
                </div>
            )}
        </div>
    );
};
