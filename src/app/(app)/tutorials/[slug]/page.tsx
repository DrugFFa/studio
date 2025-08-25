import { tutorials } from '@/lib/tutorials';
import TutorialContent from '@/components/tutorial-content';
import { notFound } from 'next/navigation';

export const dynamic = 'force-static';
export const dynamicParams = true;

export async function generateStaticParams() {
  return tutorials.map((tutorial) => ({
    slug: tutorial.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const tutorial = tutorials.find((t) => t.slug === params.slug);

  if (!tutorial) {
    return {
      title: 'Tutorial Not Found'
    }
  }

  return {
    title: `${tutorial.title} | Laralie`,
    description: tutorial.description,
  }
}

export default function TutorialPage({ params }: { params: { slug: string } }) {
  const tutorial = tutorials.find((t) => t.slug === params.slug);

  if (!tutorial) {
    notFound();
  }

  return <TutorialContent tutorial={tutorial} />;
}
