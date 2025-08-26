'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { getIcon } from '@/app/actions';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function IconPage() {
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
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold tracking-tighter">
            Chatbot Icon
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center gap-6 p-6">
          <div className="relative h-64 w-64">
            {isLoading ? (
              <Skeleton className="h-full w-full rounded-full" />
            ) : icon ? (
              <Image
                src={icon}
                alt="Chatbot Icon"
                layout="fill"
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
