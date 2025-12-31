import { useState, useRef, useCallback } from 'react';
import { Message } from '../ChatMessage';
import { Bot } from '../types';

export const useConversation = (apiKey: string) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isThinking, setIsThinking] = useState(false);
    const chatContainerRef = useRef<HTMLDivElement>(null);
    const [autoScroll, setAutoScroll] = useState(true);
    const [showScrollButton, setShowScrollButton] = useState(false);

    const handleSendMessage = useCallback(async (text: string, bots: Bot[], selectedBots: Set<string>) => {
        if (!text.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            speakerId: 'user',
            text: text,
        };

        setMessages(prev => [...prev, userMessage]);
        setIsThinking(true);

        // Client-side cache check
        const cachedResponse = localStorage.getItem(text);
        if (cachedResponse) {
            const cachedData = JSON.parse(cachedResponse);
            const botMessage: Message = {
                id: (Date.now() + 1).toString(),
                speakerId: 'maestro',
                text: cachedData.response + " (cached)",
            };
            setMessages(prev => [...prev, botMessage]);
            setIsThinking(false);
            return;
        }

        try {
            const response = await fetch(import.meta.env.VITE_API_BASE_URL + '/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    topic: text,
                    api_key: apiKey
                }),
            });

            if (!response.ok) {
                let errorDetail = 'Unknown error';
                try {
                    const errorJson = await response.json();
                    errorDetail = errorJson.detail || JSON.stringify(errorJson);
                } catch (jsonError) {
                    // response was not JSON, use status text
                    errorDetail = response.statusText;
                }
                throw new Error(`Backend error (${response.status}): ${errorDetail}`);
            }

            const data = await response.json();

            // Save to client-side cache
            localStorage.setItem(text, JSON.stringify(data));

            const botMessage: Message = {
                id: (Date.now() + 1).toString(),
                speakerId: 'maestro', // Or determine speaker from response
                text: data.response,
            };
            setMessages(prev => [...prev, botMessage]);

        } catch (error: any) { // Catch any error thrown, including the custom Error above
            console.error("Error fetching from backend:", error);
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                speakerId: 'maestro',
                text: `Error: ${error.message}`, // Display the specific error message
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsThinking(false);
        }
    }, [apiKey]);

    return {
        messages,
        isThinking,
        chatContainerRef,
        autoScroll,
        setAutoScroll,
        showScrollButton,
        setShowScrollButton,
        handleSendMessage,
    };
};