import { Header } from '@/components/layout/header';
import { SidebarContent } from '@/components/layout/sidebar-content';
import { Sidebar, SidebarProvider, SidebarInset, SidebarRail } from '@/components/ui/sidebar';
import Chatbot from '@/components/chatbot';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen">
        <Sidebar variant="sidebar" collapsible="icon">
          <SidebarContent />
          <SidebarRail />
        </Sidebar>
        <SidebarInset>
            <Header />
            <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
        </SidebarInset>
        <Chatbot />
      </div>
    </SidebarProvider>
  );
}
