
'use client';

import { useState } from 'react';
import { ChatInterface } from "@/components/chat-interface";
import { ChatProvider, useChat } from "@/components/chat-provider";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

function App() {
  const { isLoading, icon } = useChat();
  const [isChatOpen, setIsChatOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="relative flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="h-24 w-24 rounded-full" />
          <p className="text-muted-foreground">Sree is waking up...</p>
        </div>
      </div>
    );
  }

  if (isChatOpen) {
    return <ChatInterface onClose={() => setIsChatOpen(false)} />;
  }

  return (
    <div className="h-screen w-full bg-background">
       <Button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-8 right-8 h-16 w-16 rounded-full shadow-2xl"
        size="icon"
      >
        {icon ? (
            <Image src={icon} alt="Sree" fill className="rounded-full object-cover" />
        ) : (
            <MessageCircle className="h-8 w-8" />
        )}
      </Button>
    </div>
  );
}

export default function Home() {
  return (
    <ChatProvider>
      <App />
    </ChatProvider>
  );
}
