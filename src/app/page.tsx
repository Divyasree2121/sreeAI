'use client';

import { ChatInterface } from "@/components/chat-interface";
import { ChatProvider, useChat } from "@/components/chat-provider";
import { Skeleton } from "@/components/ui/skeleton";

function ChatWrapper() {
  const { messages } = useChat();

  if (messages.length === 0) {
    return (
      <div className="flex h-screen flex-col">
        <header className="flex h-14 items-center justify-between gap-4 border-b bg-card px-4 md:px-6">
          <div className="flex items-center gap-2">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-6 w-24" />
          </div>
          <Skeleton className="h-8 w-8" />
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

  return <ChatInterface />;
}

export default function Home() {
  return (
    <ChatProvider>
      <ChatWrapper />
    </ChatProvider>
  );
}
