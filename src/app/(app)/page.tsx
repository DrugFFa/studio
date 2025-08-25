import { redirect } from 'next/navigation';

export default function AppHomePage() {
  // This page is now handled by the redirect in next.config.js
  // but we can keep this as a fallback.
  redirect('/learn/tutorials/setup-laravel');
}
