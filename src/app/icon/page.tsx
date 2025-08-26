'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { getIcon } from '@/app/actions';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { SettingsPanel } from '@/components/settings-panel';
import { ChatProvider } from '@/components/chat-provider';

function IconPageContent() {
  const [icon, setIcon] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchIcon = async () => {
      setIsLoading(true);
      const result = await getIcon();
      if (result.success && result.dataUri) {
        setIcon(result.dataUri);
      } else {
        console.error('Failed to fetch icon.');
      }
      setIsLoading(false);
    };
    fetchIcon();
  }, []);

  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="relative">
          <CardTitle className="text-center text-2xl font-bold tracking-tighter">
            Chatbot Icon
          </CardTitle>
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
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center gap-6 p-6">
          <div className="relative h-64 w-64">
            {isLoading ? (
              <Skeleton className="h-full w-full rounded-full" />
            ) : icon ? (
              <Image
                src={icon}
                alt="Chatbot Icon"
                fill
                className="rounded-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-full bg-muted">
                <p className="text-muted-foreground">Icon not available</p>
              </div>
            )}
          </div>
          <Button asChild className="w-full max-w-xs">
            <Link href="/">Back to Chat</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}


export default function IconPage() {
  return (
    <ChatProvider>
      <IconPageContent />
    </ChatProvider>
  )
}
