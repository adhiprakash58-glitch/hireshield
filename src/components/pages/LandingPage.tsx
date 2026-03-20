'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  Search, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  ArrowRight,
  Sparkles,
  Lock,
  Zap,
  BarChart3,
  FileSearch,
  Target
} from 'lucide-react';

const features = [
  {
    icon: Search,
    title: 'Deep Analysis',
    description: 'Our AI analyzes job postings for patterns commonly found in fraudulent listings, including salary discrepancies, vague descriptions, and suspicious contact methods.',
  },
  {
    icon: Shield,
    title: 'Scam Protection',
    description: 'Get protected against phishing attempts, identity theft, and financial fraud by identifying fake job postings before you apply.',
  },
  {
    icon: Zap,
    title: 'Instant Results',
    description: 'Receive detailed analysis results in seconds with confidence scores and specific red flags to watch out for.',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    description: 'Your job search data is never stored or shared. All analysis is performed securely with complete privacy.',
  },
  {
    icon: BarChart3,
    title: 'Detailed Reports',
    description: 'Get comprehensive reports with risk scores, suspicious elements, and recommendations for safer job hunting.',
  },
  {
    icon: Target,
    title: 'High Accuracy',
    description: 'Our machine learning model achieves 94% accuracy in detecting fake job postings based on thousands of verified samples.',
  },
];

const stats = [
  { value: '10K+', label: 'Jobs Analyzed' },
  { value: '94%', label: 'Accuracy Rate' },
  { value: '500+', label: 'Scams Detected' },
  { value: '24/7', label: 'Available' },
];

const howItWorks = [
  {
    step: 1,
    title: 'Paste Job Details',
    description: 'Copy and paste the job posting you want to analyze into our secure form.',
    icon: FileSearch,
  },
  {
    step: 2,
    title: 'AI Analysis',
    description: 'Our AI examines multiple factors including text patterns, salary claims, and company legitimacy.',
    icon: Sparkles,
  },
  {
    step: 3,
    title: 'Get Results',
    description: 'Receive instant feedback with risk scores, red flags, and actionable recommendations.',
    icon: CheckCircle,
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden hero-gradient py-20 md:py-28">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium">
              <Sparkles className="h-4 w-4 mr-2 text-primary" />
              AI-Powered Job Scam Detection
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
              Don't Let Fake Jobs{' '}
              <span className="text-primary">Steal Your Dreams</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
              HireShield uses advanced AI to analyze job postings and protect you from scams, 
              phishing attempts, and fraudulent opportunities. Stay safe in your job search.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/?page=analyze">
                <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 h-12 text-base shadow-lg">
                  <Search className="h-5 w-5" />
                  Analyze a Job Now
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/?page=about">
                <Button size="lg" variant="outline" className="gap-2 px-8 h-12 text-base border-primary/20 hover:bg-primary/5">
                  Learn How It Works
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Features</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose HireShield?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive job analysis platform provides multiple layers of protection 
              for job seekers in today's digital landscape.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="card-hover border-border/50 bg-card">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Process</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to protect yourself from job scams
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {howItWorks.map((item) => (
              <div key={item.step} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mb-6 shadow-lg">
                    {item.step}
                  </div>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
                  </p>
                </div>
                {item.step < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-border -translate-x-8" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Protect Your Job Search?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Start analyzing job postings today and avoid falling victim to scams. 
            It's free, fast, and could save you from a costly mistake.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/?page=analyze">
              <Button size="lg" variant="secondary" className="gap-2 bg-background text-foreground hover:bg-background/90 px-8 h-12">
                <Search className="h-5 w-5" />
                Start Free Analysis
              </Button>
            </Link>
            <Link href="/?page=history">
              <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 h-12">
                <Clock className="h-5 w-5" />
                View History
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
