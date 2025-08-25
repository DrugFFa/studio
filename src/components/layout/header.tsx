import { SidebarTrigger } from "@/components/ui/sidebar";
import { BookOpen } from "lucide-react";

export function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b bg-background px-4 sm:px-6 z-10">
      <SidebarTrigger />
      <div className="flex items-center gap-2 md:hidden">
        <BookOpen className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold font-headline text-primary">Laralie</h1>
      </div>
    </header>
  );
}
