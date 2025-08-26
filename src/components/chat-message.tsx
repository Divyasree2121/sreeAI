import { Bot, User } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { Message } from '@/lib/types';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from './ui/skeleton';
import { useChat } from './chat-provider';

interface ChatMessageProps {
  message: Message;
  isLoading?: boolean;
}

export function ChatMessage({ message, isLoading = false }: ChatMessageProps) {
  const { icon } = useChat();
  const isUser = message.role === 'user';

  return (
    <div
      className={cn(
        'flex items-start gap-4 animate-in fade-in',
        isUser && 'justify-end'
      )}
    >
      {!isUser && (
        <Avatar className="h-9 w-9 border border-primary/20">
          {icon ? (
            <Image src={icon} alt="Chatbot icon" width={36} height={36} className="rounded-full" />
          ) : (
            <AvatarFallback className="bg-primary/20">
              <Bot className="h-5 w-5 text-primary" />
            </AvatarFallback>
          )}
        </Avatar>
      )}

      <div
        className={cn(
          'max-w-[75%] space-y-2 rounded-lg p-3 shadow-sm',
          isUser
            ? 'rounded-br-none bg-primary text-primary-foreground'
            : 'rounded-bl-none bg-card'
        )}
      >
        {isLoading ? (
          <div className="space-y-2">
             <Skeleton className="h-4 w-[250px] bg-muted-foreground/20" />
             <Skeleton className="h-4 w-[200px] bg-muted-foreground/20" />
          </div>
        ) : (
          <p className="whitespace-pre-wrap text-sm">{message.content}</p>
        )}
      </div>

      {isUser && (
        <Avatar className="h-9 w-9">
          <AvatarFallback>
            <User className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
