import { Header } from '@/components/layout/header';
import { SidebarContent } from '@/components/layout/sidebar-content';
import { Sidebar, SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import Chatbot from '@/components/chatbot';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background">
        <Sidebar>
          <SidebarContent />
        </Sidebar>
        <SidebarInset className='flex flex-col'>
          <Header/>
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            {children}
          </main>
        </SidebarInset>
        <Chatbot />
      </div>
    </SidebarProvider>
  );
}
