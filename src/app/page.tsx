
'use client';

import { useState } from 'react';
import { ChatInterface } from "@/components/chat-interface";
import { ChatProvider, useChat } from "@/components/chat-provider";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import { Button } from '@/components/ui/button';
import { MessageCircle, X } from 'lucide-react';

function App() {
  const { isLoading, icon } = useChat();
  const [isChatOpen, setIsChatOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="relative flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          {icon ? (
            <Image
              src={icon}
              alt="Sree is waking up"
              width={96}
              height={96}
              className="rounded-full"
            />
          ) : (
            <Skeleton className="h-24 w-24 rounded-full" />
          )}
          <p className="text-muted-foreground">Sree is waking up...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-background">
      {isChatOpen && (
        <div className="fixed bottom-24 right-4 z-10 sm:right-8">
            <ChatInterface onClose={() => setIsChatOpen(false)} />
        </div>
      )}
       <Button
        onClick={() => setIsChatOpen(p => !p)}
        className="fixed bottom-4 right-4 h-16 w-16 rounded-full shadow-2xl sm:bottom-8 sm:right-8"
        size="icon"
      >
        {isChatOpen ? <X className="h-8 w-8" /> : (
            icon ? (
                <Image src={icon} alt="Sree" fill className="rounded-full object-cover" />
            ) : (
                <MessageCircle className="h-8 w-8" />
            )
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
