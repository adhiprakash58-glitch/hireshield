'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import {
  LandingPage,
  AnalyzePage,
  ResultPage,
  HistoryPage,
  AboutPage,
} from '@/components/pages';

function PageContent() {
  const searchParams = useSearchParams();
  const page = searchParams.get('page');

  // Route based on 'page' query parameter
  switch (page) {
    case 'analyze':
      return <AnalyzePage />;
    case 'result':
      return <ResultPage />;
    case 'history':
      return <HistoryPage />;
    case 'about':
      return <AboutPage />;
    default:
      return <LandingPage />;
  }
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[calc(100vh-10rem)] flex items-center justify-center">
          <div className="animate-pulse text-muted-foreground">Loading...</div>
        </div>
      }
    >
      <PageContent />
    </Suspense>
  );
}
