import { Navbar } from '@/components/layout/navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-1">
        <section className="container mx-auto py-12 md:py-20 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary tracking-tight">
              Hubungi Kami
            </h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground">
              Punya pertanyaan, masukan, atau hanya ingin menyapa? Kami akan senang mendengar dari Anda.
            </p>
          </div>

          <Card className="max-w-2xl mx-auto mt-12">
            <CardHeader>
              <CardTitle>Kirim Pesan</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">Nama Depan</Label>
                    <Input id="first-name" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Nama Belakang</Label>
                    <Input id="last-name" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Pesan Anda</Label>
                  <Textarea id="message" placeholder="Tulis pesan Anda di sini..." />
                </div>
                <Button type="submit" className="w-full">Kirim</Button>
              </form>
            </CardContent>
          </Card>
        </section>
      </main>
      <footer className="py-6 px-4 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Laralie. All rights reserved.</p>
      </footer>
    </div>
  );
}
