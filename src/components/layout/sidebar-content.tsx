'use client';

import { useState, useMemo } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { tutorials } from '@/lib/tutorials';
import { SidebarHeader, SidebarInput, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BookOpen } from 'lucide-react';

export function SidebarContent() {
  const pathname = usePathname();
  const [search, setSearch] = useState('');
  const { state, toggleSidebar } = useSidebar();

  const filteredTutorials = useMemo(() => {
    if (!search) return tutorials;
    return tutorials.filter(t => 
      t.title.toLowerCase().includes(search.toLowerCase()) || 
      t.shortTitle.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const isActive = (slug: string) => {
    if (pathname === '/learn' && slug === 'setup-laravel') {
      return true;
    }
    return pathname === `/learn/tutorials/${slug}`;
  }
  
  return (
    <>
      <SidebarHeader className="border-b border-sidebar-border h-16">
        <div className="flex items-center gap-2 overflow-hidden">
           <Link href="/" className="flex items-center gap-2 group whitespace-nowrap">
             <BookOpen className="h-8 w-8 text-primary-foreground group-hover:animate-pulse" />
             <h1 className="text-xl font-bold font-headline text-primary-foreground transition-opacity duration-300" style={{ opacity: state === 'expanded' ? 1 : 0 }}>
               Laralie
             </h1>
           </Link>
        </div>
        <SidebarTrigger className="hidden md:flex" onClick={toggleSidebar}/>
      </SidebarHeader>
      <div className="p-2" style={{ opacity: state === 'expanded' ? 1 : 0, transition: 'opacity 0.3s' }}>
        <SidebarInput 
          placeholder="Search tutorials..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <ScrollArea className="flex-1">
        <SidebarMenu className="p-2">
          {filteredTutorials.map((tutorial) => (
            <SidebarMenuItem key={tutorial.slug}>
              <Link href={`/learn/tutorials/${tutorial.slug}`} className="w-full">
                <SidebarMenuButton 
                  asChild
                  isActive={isActive(tutorial.slug)}
                  className="w-full justify-start"
                  tooltip={tutorial.title}
                >
                  <div>
                    <BookOpen className="h-4 w-4" />
                    <span className="truncate transition-opacity duration-300" style={{ opacity: state === 'expanded' ? 1 : 0 }}>{tutorial.shortTitle}</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </ScrollArea>
    </>
  );
}
