
'use client';

import { useState, useEffect } from 'react';
import { ChatInterface } from "@/components/chat-interface";
import { ChatProvider, useChat } from "@/components/chat-provider";
import { Button } from '@/components/ui/button';
import { Heart, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

function WakeUpScreen({ onFinished }: { onFinished: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinished();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onFinished]);

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <Heart className="mx-auto h-16 w-16 animate-pulse text-primary" />
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
          Sree is waking up...
        </h1>
      </motion.div>
    </div>
  );
}


function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isWakingUp, setIsWakingUp] = useState(true);
  const { isLoading } = useChat();

  if (isWakingUp || isLoading) {
    return <WakeUpScreen onFinished={() => setIsWakingUp(false)} />;
  }

  return (
    <div className="h-screen w-full bg-background">
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed bottom-24 right-4 z-10 sm:right-8"
          >
            <ChatInterface onClose={() => setIsChatOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
       <Button
        onClick={() => setIsChatOpen(p => !p)}
        className="fixed bottom-4 right-4 h-16 w-16 rounded-full shadow-2xl sm:bottom-8 sm:right-8"
        size="icon"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={isChatOpen ? 'x' : 'heart'}
            initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.5, rotate: 45 }}
            transition={{ duration: 0.2 }}
          >
            {isChatOpen ? <X className="h-8 w-8" /> : (
                <Heart className="h-8 w-8" />
            )}
          </motion.div>
        </AnimatePresence>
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
