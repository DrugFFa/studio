import { SidebarTrigger } from "@/components/ui/sidebar";
import { Leaf } from "lucide-react";

export function Header() {
  return (
    <header className="flex h-16 items-center gap-4 border-b bg-background px-4 sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex items-center gap-2">
        <Leaf className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold font-headline text-primary">Laravel Leap</h1>
      </div>
    </header>
  );
}
