import { tutorials } from '@/lib/tutorials';
import TutorialContent from '@/components/tutorial-content';

export default function HomePage() {
  const firstTutorial = tutorials[0];
  
  return <TutorialContent tutorial={firstTutorial} />;
}
