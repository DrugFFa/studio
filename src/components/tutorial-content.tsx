import type { Tutorial } from '@/lib/tutorials';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CodeBlock from '@/components/code-block';

interface TutorialContentProps {
  tutorial: Tutorial;
}

export default function TutorialContent({ tutorial }: TutorialContentProps) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-4xl font-bold font-headline text-primary">{tutorial.title}</h1>
        <p className="text-lg text-muted-foreground mt-2">{tutorial.description}</p>
      </header>
      <div className="space-y-6">
        {tutorial.steps.map((step, index) => (
          <Card key={index} className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="font-headline text-xl">Step {index + 1}: {step.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-base leading-relaxed">{step.content}</p>
              <CodeBlock code={step.code} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
