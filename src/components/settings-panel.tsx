'use client';

import { Bot, Cog, Zap } from 'lucide-react';
import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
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

export function SettingsPanel() {
  const { handleSummarize, isSummarizing } = useChat();

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Bot className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold">AIAssist</h1>
        </div>
      </SidebarHeader>
      <SidebarContent className="flex-1 overflow-y-auto">
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2">
            <Cog className="size-4" />
            Settings
          </SidebarGroupLabel>
          <div className="space-y-4 p-2">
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
        </SidebarGroup>
        <Separator />
        <SidebarGroup>
           <SidebarGroupLabel className="flex items-center gap-2">
            <Zap className="size-4" />
            Actions
          </SidebarGroupLabel>
          <div className="p-2">
            <Button
              variant="outline"
              className="w-full"
              onClick={handleSummarize}
              disabled={isSummarizing}
            >
              {isSummarizing ? 'Summarizing...' : 'Summarize Conversation'}
            </Button>
          </div>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <p className="p-4 text-center text-xs text-muted-foreground">
          Built with Firebase and Genkit.
        </p>
      </SidebarFooter>
    </div>
  );
}
