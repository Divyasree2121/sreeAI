
'use client';

import type { Message } from '@/lib/types';
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { getChatSummary, getIcon } from '@/app/actions';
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
  icon: string | null;
  setIcon: React.Dispatch<React.SetStateAction<string | null>>;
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
  const [icon, setIcon] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);


  useEffect(() => {
    const fetchIcon = async () => {
      const result = await getIcon();
      if (result.success && result.dataUri) {
        setIcon(result.dataUri);
      } else {
        console.error("Failed to fetch icon on load.", result.error);
      }
      setTimeout(() => {
        setMessages([
          {
            id: '1',
            role: 'assistant',
            content: "👋 Hello! I’m Sree, your personal AI assistant. I’m here to support you with your projects, coding, or even just to chat. How’s your day going?",
          },
        ]);
        setIsLoading(false);
      }, 500);
    };
    fetchIcon();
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
    icon,
    setIcon,
    isLoading,
  };
  
  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};
