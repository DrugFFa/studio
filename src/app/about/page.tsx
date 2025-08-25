import { Navbar } from '@/components/layout/navbar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-1">
        <section className="container mx-auto py-12 md:py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary tracking-tight">
              Tentang Laralie
            </h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground">
              Misi kami adalah membuat pembelajaran framework Laravel menjadi mudah diakses, interaktif, dan menyenangkan bagi semua orang, dari pemula hingga pengembang berpengalaman.
            </p>
          </div>
        </section>

        <section className="bg-muted py-12 md:py-20">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold font-headline mb-4">Kenapa Belajar di Laralie?</h2>
                        <p className="text-muted-foreground mb-6">
                            Laralie dirancang berdasarkan pengalaman belajar kami sendiri. Kami tahu betapa sulitnya menemukan sumber belajar yang tidak hanya lengkap, tetapi juga memotivasi. Oleh karena itu, kami menggabungkan tutorial langkah-demi-langkah yang jelas dengan asisten AI cerdas untuk membantu Anda mengatasi setiap kesulitan.
                        </p>
                         <ul className="space-y-4">
                            <li className="flex items-start gap-4">
                                <div className="bg-primary text-primary-foreground rounded-full p-2 mt-1">
                                    <BookOpen className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">Konten Terstruktur</h3>
                                    <p className="text-muted-foreground text-sm">Materi disusun secara logis dari dasar hingga mahir.</p>
                                </div>
                            </li>
                             <li className="flex items-start gap-4">
                                <div className="bg-primary text-primary-foreground rounded-full p-2 mt-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold">Asisten AI "Aralie"</h3>
                                    <p className="text-muted-foreground text-sm">Tanyakan apa saja tentang Laravel dan dapatkan jawaban instan.</p>
                                </div>
                            </li>
                         </ul>
                    </div>
                    <div>
                         <img 
                            src="https://placehold.co/600x400.png" 
                            alt="Learning Environment" 
                            className="rounded-xl shadow-lg border"
                            data-ai-hint="learning collaboration"
                        />
                    </div>
                </div>
            </div>
        </section>

        <section className="container mx-auto py-12 md:py-20 px-4 text-center">
            <h2 className="text-3xl font-bold font-headline mb-10">Tim Kami</h2>
            <div className="flex flex-wrap justify-center gap-8">
                <div className="flex flex-col items-center">
                    <Avatar className="w-24 h-24 mb-4">
                        <AvatarImage src="https://placehold.co/150x150.png" data-ai-hint="male portrait" />
                        <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <h3 className="font-semibold text-lg">John Doe</h3>
                    <p className="text-muted-foreground">Lead Developer</p>
                </div>
                <div className="flex flex-col items-center">
                    <Avatar className="w-24 h-24 mb-4">
                        <AvatarImage src="https://placehold.co/150x150.png" data-ai-hint="female portrait" />
                        <AvatarFallback>JS</AvatarFallback>
                    </Avatar>
                    <h3 className="font-semibold text-lg">Jane Smith</h3>
                    <p className="text-muted-foreground">AI Specialist</p>
                </div>
            </div>
        </section>
      </main>
      <footer className="py-6 px-4 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Laralie. All rights reserved.</p>
      </footer>
    </div>
  );
}
