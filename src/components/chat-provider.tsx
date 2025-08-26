
'use client';

import type { Message } from '@/lib/types';
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { getChatSummary } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

type ChatContextType = {
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  isGenerating: boolean;
  setIsGenerating: React.Dispatch<React.SetStateAction<boolean>>;
  handleSummarize: () => Promise<void>;
  isSummarizing: boolean;
  summary: string;
  setSummary: React.Dispatch<React.SetStateAction<string>>;
  isLoading: boolean;
};

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(true);


  useEffect(() => {
    const initialMessage: Message = {
      id: '1',
      role: 'assistant',
      content: "👋 Hello! I’m Sree, your personal AI assistant. I’m here to support you with your projects, coding, or even just to chat. How’s your day going?",
    };
    
    // Simulate loading and then set the initial message
    const timer = setTimeout(() => {
      setMessages([initialMessage]);
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleSummarize = async () => {
    setIsSummarizing(true);
    const result = await getChatSummary(messages);
    if (result.success && result.summary) {
      setSummary(result.summary);
    } else {
      toast({
        variant: 'destructive',
        title: 'Summarization failed.',
        description: result.error,
      });
    }
    setIsSummarizing(false);
  };
  
  const value = {
    messages,
    setMessages,
    isGenerating,
    setIsGenerating,
    handleSummarize,
    isSummarizing,
    summary,
    setSummary,
    isLoading,
  };
  
  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};
