
'use client';

import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowUp, Heart, X } from 'lucide-react';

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
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';

const formSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty.'),
});

interface ChatInterfaceProps {
  onClose: () => void;
  className?: string;
}

export function ChatInterface({ onClose, className }: ChatInterfaceProps) {
  const { toast } = useToast();
  const { 
    messages, 
    setMessages, 
    isGenerating, 
    setIsGenerating,
    summary,
    setSummary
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
  
  return (
    <>
      <Card className={cn("w-[calc(100vw-32px)] sm:w-[440px] h-[70vh] flex flex-col shadow-2xl rounded-xl", className)}>
        <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border-2 border-primary/20">
                <AvatarFallback className="bg-primary/20">
                  <Heart className="h-6 w-6 text-primary" />
                </AvatarFallback>
              </Avatar>
              <div className='flex flex-col'>
                <h2 className="text-lg font-semibold">Sree</h2>
                <p className='text-xs text-muted-foreground'>Your Personal AI Assistant</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
              <X className="h-5 w-5" />
            </Button>
        </CardHeader>
        <ScrollArea className="flex-1" ref={scrollAreaRef}>
          <CardContent className='py-0'>
            <div className="space-y-4">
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
          </CardContent>
        </ScrollArea>
        <CardFooter>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="relative w-full"
          >
            <Textarea
              placeholder="Type your message..."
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
        </CardFooter>
      </Card>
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
