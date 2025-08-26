'use client';

import { Bot, Cog, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { useChat } from '@/components/chat-provider';
import { SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';

export function SettingsPanel() {
  const { handleSummarize, isSummarizing } = useChat();

  return (
    <>
      <SheetHeader className="mb-6">
        <SheetTitle>Settings</SheetTitle>
        <SheetDescription>
          Customize the AI's behavior and manage your chat.
        </SheetDescription>
      </SheetHeader>
      <div className="flex h-full flex-col">
        <div className="flex-1 space-y-6">
          <div className="space-y-4">
            <h3 className="font-medium">AI Configuration</h3>
            <div className="space-y-2">
              <Label htmlFor="persona">Persona</Label>
              <Select defaultValue="friendly">
                <SelectTrigger id="persona">
                  <SelectValue placeholder="Select a persona" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="friendly">Friendly</SelectItem>
                  <SelectItem value="formal">Formal</SelectItem>
                  <SelectItem value="humorous">Humorous</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="verbosity">Verbosity</Label>
              <Slider
                id="verbosity"
                defaultValue={[5]}
                max={10}
                step={1}
                className="pt-2"
              />
            </div>
          </div>
          <Separator />
          <div className="space-y-4">
            <h3 className="font-medium">Actions</h3>
            <Button
              variant="outline"
              className="w-full"
              onClick={handleSummarize}
              disabled={isSummarizing}
            >
              {isSummarizing ? 'Summarizing...' : 'Summarize Conversation'}
            </Button>
          </div>
        </div>
        <footer className="mt-6">
          <p className="text-center text-xs text-muted-foreground">
            Built with Firebase and Genkit.
          </p>
        </footer>
      </div>
    </>
  );
}
