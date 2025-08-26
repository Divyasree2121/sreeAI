'use client';

import { useState } from 'react';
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
import { getIcon } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

export function SettingsPanel() {
  const { handleSummarize, isSummarizing, setIcon } = useChat();
  const { toast } = useToast();
  const [isGeneratingIcon, setIsGeneratingIcon] = useState(false);

  const handleGenerateIcon = async () => {
    setIsGeneratingIcon(true);
    const result = await getIcon();
    if (result.success && result.dataUri) {
        setIcon(result.dataUri);
        toast({
            title: 'Icon Generated!',
            description: 'The new icon has been applied.',
          });
    } else {
      toast({
        variant: 'destructive',
        title: 'Icon generation failed.',
        description: result.error,
      });
    }
    setIsGeneratingIcon(false);
  };

  return (
    <div className="space-y-6">
       <div className="space-y-1">
          <h3 className="font-medium">Settings</h3>
          <p className="text-sm text-muted-foreground">
            Customize the AI's behavior and manage your chat.
          </p>
        </div>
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
            <Button
              variant="outline"
              className="w-full"
              onClick={handleGenerateIcon}
              disabled={isGeneratingIcon}
            >
              {isGeneratingIcon ? 'Generating...' : 'Regenerate Chatbot Icon'}
            </Button>
          </div>
        </div>
        <footer className="mt-6">
          <p className="text-center text-xs text-muted-foreground">
            Built with Firebase and Genkit.
          </p>
        </footer>
      </div>
    </div>
  );
}
