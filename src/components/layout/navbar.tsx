'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/learn', label: 'Content' },
  { href: '/contact', label: 'Contact' },
  { href: '/about', label: 'About Us' },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled ? 'border-b bg-background/80 backdrop-blur-lg' : 'border-b border-transparent'
      )}
    >
      <div className="container flex h-16 items-center justify-center">
        <div className="mr-auto hidden md:flex">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="font-headline">Laralie</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'transition-colors hover:text-primary',
                isActive(link.href) ? 'text-primary font-semibold' : 'text-muted-foreground'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end md:ml-auto">
          <div className="md:hidden mr-auto">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg">
                <BookOpen className="h-6 w-6 text-primary" />
                <span className="font-headline">Laralie</span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Button asChild className="hidden md:flex">
              <Link href="/learn">Get Started</Link>
            </Button>
            <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0">
                  <div className="p-4">
                      <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-8" onClick={() => setIsOpen(false)}>
                          <BookOpen className="h-6 w-6 text-primary" />
                          <span className="font-headline">Laralie</span>
                      </Link>
                      <nav className="grid gap-4">
                      {navLinks.map((link) => (
                          <Link
                              key={link.href}
                              href={link.href}
                              onClick={() => setIsOpen(false)}
                              className={cn(
                                  'flex items-center py-2 text-lg font-medium transition-colors hover:text-primary',
                                   isActive(link.href) ? 'text-primary' : 'text-muted-foreground'
                              )}
                          >
                              {link.label}
                          </Link>
                      ))}
                      </nav>
                  </div>
              </SheetContent>
            </Sheet>
          </div>
          </div>
        </div>
      </div>
    </header>
  );
}
