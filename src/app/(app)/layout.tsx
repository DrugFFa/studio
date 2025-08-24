import { Header } from '@/components/layout/header';
import { SidebarContent } from '@/components/layout/sidebar-content';
import { Sidebar, SidebarProvider, SidebarInset, SidebarRail } from '@/components/ui/sidebar';
import Chatbot from '@/components/chatbot';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background">
        <Sidebar>
          <SidebarContent />
          <SidebarRail />
        </Sidebar>
        <div className="flex flex-col md:pl-[--sidebar-width-icon]">
          <Header />
          <SidebarInset>
            <main className="flex-1 p-4 sm:p-6">{children}</main>
          </SidebarInset>
        </div>
        <Chatbot />
      </div>
    </SidebarProvider>
  );
}
