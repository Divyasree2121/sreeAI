'use client';

import { ChatInterface } from "@/components/chat-interface";
import { ChatProvider, useChat } from "@/components/chat-provider";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SettingsPanel } from "@/components/settings-panel";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import Image from "next/image";

function ChatWrapper() {
  const { isLoading, icon } = useChat();

  if (isLoading) {
    return (
      <div className="relative flex h-screen w-full items-center justify-center bg-background">
        <div className="absolute right-4 top-4">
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
          </div>
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="h-24 w-24 rounded-full" />
          <p className="text-muted-foreground">AIAssist is waking up...</p>
        </div>
      </div>
    );
  }
  
  if (!icon) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="absolute right-4 top-4">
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
          </div>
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
