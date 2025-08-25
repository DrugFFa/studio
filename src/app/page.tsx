import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/navbar';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center text-center p-4">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold font-headline text-primary tracking-tight">
            Selamat Datang di Laralie
          </h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Platform interaktif untuk menguasai framework Laravel, mulai dari dasar hingga konsep tingkat lanjut. Belajar dengan studi kasus nyata dan dapatkan bantuan dari asisten AI.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/learn">Mulai Belajar Sekarang</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/about">Tentang Kami</Link>
            </Button>
          </div>
        </div>
        <div className="mt-16 w-full max-w-5xl">
            <img 
                src="https://placehold.co/1200x600.png" 
                alt="Laralie Dashboard" 
                className="rounded-xl shadow-2xl border"
                data-ai-hint="dashboard screenshot"
            />
        </div>
      </main>
      <footer className="py-6 px-4 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Laralie. All rights reserved.</p>
      </footer>
    </div>
  );
}
