import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/navbar';
import { ArrowRight, BookOpen, Bot, Code } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative flex flex-col items-center justify-center text-center px-4 py-20 md:py-32 min-h-[60vh] overflow-hidden">
           <div 
            className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem] dark:bg-background dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)]">
            <div className="absolute size-full left-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#3e20df33,transparent)]"></div>
          </div>

          <div className="max-w-4xl animate-in fade-in slide-in-from-top-12 duration-1000">
            <h1 className="text-5xl md:text-6xl font-bold font-headline bg-clip-text text-transparent bg-gradient-to-b from-primary to-accent">
              Master Laravel,<br/>The Modern Way.
            </h1>
            <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Welcome to Laralie. Your interactive launchpad to conquer the Laravel framework, from fundamentals to advanced concepts, powered by AI.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg" className="group">
                <Link href="/learn">
                  Start Learning Now <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold font-headline">Why Laralie?</h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                We blend structured content with interactive tools to create the most effective learning experience.
              </p>
            </div>
            <div className="mt-12 grid md:grid-cols-3 gap-8">
              <Card className="text-center transform hover:-translate-y-2 transition-transform duration-300">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                    <BookOpen className="w-8 h-8" />
                  </div>
                  <CardTitle className="font-headline mt-4">Structured Tutorials</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Step-by-step guides covering everything from setup to advanced authentication, using real-world case studies.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center transform hover:-translate-y-2 transition-transform duration-300">
                <CardHeader>
                   <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                    <Code className="w-8 h-8" />
                  </div>
                  <CardTitle className="font-headline mt-4">Interactive Code Blocks</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Don't just read code, interact with it. Copy snippets with a single click to accelerate your hands-on learning.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center transform hover:-translate-y-2 transition-transform duration-300">
                <CardHeader>
                   <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                    <Bot className="w-8 h-8" />
                  </div>
                  <CardTitle className="font-headline mt-4">"Aralie" AI Assistant</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Stuck on a concept? Ask Aralie. Get instant, context-aware answers to your Laravel questions, 24/7.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 md:py-24">
           <div className="container mx-auto px-4 text-center">
             <h2 className="text-4xl font-bold font-headline">Ready to Dive In?</h2>
             <p className="mt-4 text-muted-foreground md:text-lg max-w-2xl mx-auto">
               Your journey to becoming a proficient Laravel developer starts here. All tutorials and tools are free.
             </p>
             <div className="mt-8">
                <Button asChild size="lg" className="group">
                  <Link href="/learn">
                    Explore Tutorials <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
             </div>
           </div>
        </section>

      </main>
      <footer className="py-6 px-4 text-center text-muted-foreground border-t">
        <p>&copy; {new Date().getFullYear()} Laralie. All rights reserved.</p>
      </footer>
    </div>
  );
}
