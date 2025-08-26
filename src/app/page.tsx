'use client';

import { ChatInterface } from "@/components/chat-interface";
import { ChatProvider } from "@/components/chat-provider";

export default function Home() {
  return (
    <ChatProvider>
      <ChatInterface />
    </ChatProvider>
  );
}
