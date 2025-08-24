'use client';

import { useState, useMemo } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { tutorials } from '@/lib/tutorials';
import { SidebarHeader, SidebarInput, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Leaf } from 'lucide-react';

export function SidebarContent() {
  const pathname = usePathname();
  const [search, setSearch] = useState('');

  const filteredTutorials = useMemo(() => {
    if (!search) return tutorials;
    return tutorials.filter(t => 
      t.title.toLowerCase().includes(search.toLowerCase()) || 
      t.description.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2">
           <Link href="/" className="flex items-center gap-2 group">
             <Leaf className="h-8 w-8 text-primary-foreground group-hover:animate-pulse" />
             <h1 className="text-xl font-bold font-headline text-primary-foreground">
               Laravel Leap
             </h1>
           </Link>
        </div>
        <SidebarInput 
          placeholder="Search tutorials..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </SidebarHeader>
      <ScrollArea className="flex-1">
        <SidebarMenu className="p-2">
          {filteredTutorials.map((tutorial) => (
            <SidebarMenuItem key={tutorial.slug}>
              <Link href={`/tutorials/${tutorial.slug}`} className="w-full" legacyBehavior>
                <SidebarMenuButton 
                  isActive={pathname === `/tutorials/${tutorial.slug}` || (pathname === '/' && tutorial.slug === 'setup-laravel')}
                  className="w-full justify-start"
                >
                  {tutorial.title}
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </ScrollArea>
    </>
  );
}
