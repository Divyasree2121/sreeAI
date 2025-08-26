import { ChatInterface } from "@/components/chat-interface";
import { ChatProvider } from "@/components/chat-provider";
import { SettingsPanel } from "@/components/settings-panel";
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";

export default function Home() {
  return (
    <ChatProvider>
      <SidebarProvider>
        <Sidebar>
          <SettingsPanel />
        </Sidebar>
        <SidebarInset>
          <ChatInterface />
        </SidebarInset>
      </SidebarProvider>
    </ChatProvider>
  );
}
