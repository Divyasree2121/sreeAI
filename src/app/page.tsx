
'use client';

import { ChatInterface } from "@/components/chat-interface";
import { ChatProvider, useChat } from "@/components/chat-provider";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";

function ChatWrapper() {
  const { isLoading, icon } = useChat();

  if (isLoading && !icon) {
    return (
      <div className="relative flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="h-24 w-24 rounded-full" />
          <p className="text-muted-foreground">AIAssist is waking up...</p>
        </div>
      </div>
    );
  }

  if (isLoading && icon) {
    return (
        <div className="relative flex h-screen w-full items-center justify-center bg-background">
            <div className="flex flex-col items-center gap-4">
                <Image
                    src={icon}
                    alt="Chatbot Icon"
                    width={96}
                    height={96}
                    className="h-24 w-24 rounded-full"
                />
                <p className="text-muted-foreground">AIAssist is waking up...</p>
            </div>
        </div>
    );
  }
  
  if (!icon) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="h-24 w-24 rounded-full" />
          <p className="text-muted-foreground">Failed to load. Please refresh.</p>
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
