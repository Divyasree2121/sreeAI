'use client';

import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowUp, Bot, Heart } from 'lucide-react';

import type { Message } from '@/lib/types';
import { getAiResponse } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { useChat } from '@/components/chat-provider';

import { ScrollArea } from './ui/scroll-area';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { ChatMessage } from './chat-message';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import { SettingsPanel } from './settings-panel';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import Image from 'next/image';
import { Skeleton } from './ui/skeleton';

const formSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty.'),
});

export function ChatInterface() {
  const { toast } = useToast();
  const { 
    messages, 
    setMessages, 
    isGenerating, 
    setIsGenerating,
    summary,
    setSummary,
    icon,
    isLoading,
  } = useChat();

  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: '',
    },
  });

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  };

  useEffect(() => {
    setTimeout(scrollToBottom, 100);
  }, [messages, isGenerating]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (isGenerating) return;

    const userInput = values.message;
    form.reset();
    
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: userInput,
    };
    
    const currentMessages = [...messages, userMessage];
    setMessages(currentMessages);
    setIsGenerating(true);

    const result = await getAiResponse(userInput, messages);
    
    setIsGenerating(false);

    if (result.success && result.response) {
      const aiMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: result.response,
      };
      setMessages((prev) => [...prev, aiMessage]);
    } else {
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description: result.error,
      });
      setMessages((prev) => prev.slice(0, -1));
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-screen flex-col">
        <header className="flex h-14 items-center justify-between gap-4 border-b bg-card px-4 md:px-6">
          <div className="flex items-center gap-2">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-6 w-24" />
          </div>
          <Skeleton className="h-8 w-8 rounded-full" />
        </header>
        <div className="flex-1 p-4 md:p-6">
          <div className="flex items-start gap-4">
            <Skeleton className="h-9 w-9 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[200px]" />
            </div>
          </div>
        </div>
        <div className="border-t bg-card/80 p-4 backdrop-blur-sm">
          <div className="relative mx-auto max-w-3xl">
            <Skeleton className="h-[44px] w-full rounded-full" />
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <>
      <div className="flex h-screen flex-col">
        <header className="flex h-14 items-center justify-between gap-4 border-b bg-card px-4 md:px-6">
            <div className="flex items-center gap-2">
              {icon ? (
                <Image
                  src={icon}
                  alt="Chatbot Icon"
                  width={32}
                  height={32}
                  className="rounded-full"
                />
              ) : (
                <Bot className="h-6 w-6 text-primary" />
              )}
              <h2 className="text-lg font-semibold">AIAssist</h2>
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Heart className="h-6 w-6" />
                  <span className="sr-only">Settings</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[300px] sm:w-[400px]" align="end">
                <SettingsPanel />
              </PopoverContent>
            </Popover>
        </header>
        <ScrollArea className="flex-1" ref={scrollAreaRef}>
          <div className="space-y-6 p-4 md:p-6">
            {messages.map((message) => (
                <ChatMessage
                key={message.id}
                message={message}
              />
            ))}
            {isGenerating && (
                <ChatMessage
                message={{ id: 'loading', role: 'assistant', content: '' }}
                isLoading={true}
                />
            )}
          </div>
        </ScrollArea>
        <div className="border-t bg-card/80 p-4 backdrop-blur-sm">
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="relative mx-auto max-w-3xl"
          >
            <Textarea
              placeholder="Type your message here..."
              className="min-h-[44px] resize-none rounded-full border-2 border-input bg-background px-5 py-3 pr-16 shadow-sm"
              {...form.register('message')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  form.handleSubmit(onSubmit)();
                }
              }}
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-3 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full"
              disabled={isGenerating || !form.formState.isDirty || !form.formState.isValid}
            >
              <ArrowUp className="h-5 w-5" />
            </Button>
          </form>
        </div>
      </div>
      <AlertDialog open={!!summary} onOpenChange={() => setSummary('')}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Conversation Summary</AlertDialogTitle>
            <AlertDialogDescription className="max-h-[60vh] overflow-y-auto whitespace-pre-wrap">
              {summary}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>Close</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
