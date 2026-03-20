'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { 
  Shield, 
  Brain, 
  Database, 
  Lock, 
  Search, 
  ArrowRight,
  Cpu,
  Zap,
  Target,
  CheckCircle
} from 'lucide-react';

const techStack = [
  {
    icon: Brain,
    title: 'Machine Learning',
    description: 'Logistic Regression model trained on thousands of verified job postings to identify scam patterns.',
  },
  {
    icon: Database,
    title: 'TF-IDF Vectorization',
    description: 'Text analysis using Term Frequency-Inverse Document Frequency for accurate pattern recognition.',
  },
  {
    icon: Cpu,
    title: 'Natural Language Processing',
    description: 'Advanced NLP techniques to understand context and identify suspicious language patterns.',
  },
  {
    icon: Zap,
    title: 'Real-time Analysis',
    description: 'Fast processing powered by modern infrastructure for instant results.',
  },
];

const faqs = [
  {
    question: 'How accurate is HireShield?',
    answer: 'Our AI model achieves approximately 94% accuracy in detecting fake job postings. However, we recommend using HireShield as one tool in your job search safety toolkit, not as the sole determinant. Always do additional research on companies and job postings before sharing personal information.',
  },
  {
    question: 'What types of scams can HireShield detect?',
    answer: 'HireShield can identify various types of job scams including: advance fee fraud, work-from-home scams, pyramid schemes disguised as jobs, phishing attempts, identity theft attempts, fake recruitment agency postings, and jobs with unrealistic salary promises.',
  },
  {
    question: 'Is my data safe and private?',
    answer: 'Absolutely. We take privacy seriously. Your job posting data is processed securely and is not shared with third parties. Analysis results are stored in your history for your convenience but can be deleted at any time. We do not store personal information unless you provide it voluntarily.',
  },
  {
    question: 'What should I do if a job is flagged as suspicious?',
    answer: 'If HireShield flags a job as suspicious, we recommend: 1) Research the company independently, 2) Check if the job is posted on the company\'s official website, 3) Look for reviews on Glassdoor or similar platforms, 4) Be cautious about sharing personal information, 5) Never pay money for job applications or equipment.',
  },
  {
    question: 'Can I use HireShield for free?',
    answer: 'Yes! HireShield offers free job analysis with basic features. You can analyze unlimited job postings and view your analysis history at no cost. Premium features may be available for users who need more advanced analysis capabilities.',
  },
  {
    question: 'How does the AI analysis work?',
    answer: 'Our AI analyzes multiple factors including: language patterns typical of scams, salary claims compared to market rates, contact method legitimacy, company information verification, job requirements reasonableness, and many more indicators. The model was trained on verified real and fake job postings.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-[calc(100vh-10rem)] py-12 px-4">
      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Shield className="h-4 w-4 mr-2 text-primary" />
            About HireShield
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Protecting Job Seekers with AI
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            HireShield leverages advanced machine learning and natural language processing 
            to help job seekers identify potentially fraudulent job postings.
          </p>
        </div>

        {/* Mission Section */}
        <Card className="mb-12 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
          <CardContent className="pt-8 pb-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="h-24 w-24 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Target className="h-12 w-12 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-3">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Every year, millions of job seekers fall victim to employment scams, losing money, 
                  personal information, and valuable time. HireShield was created with a simple mission: 
                  to empower job seekers with AI-powered tools that help them make informed decisions 
                  about job opportunities. We believe everyone deserves a safe job search experience.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Technology Section */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">Our Technology</h2>
            <p className="text-muted-foreground">
              Built with proven machine learning techniques
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {techStack.map((tech) => (
              <Card key={tech.title} className="border-border/50">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <tech.icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{tech.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">
                    {tech.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <Card className="mb-12 border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5 text-primary" />
              How Analysis Works
            </CardTitle>
            <CardDescription>
              Understanding the detection process
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="font-medium text-foreground">Text Extraction & Preprocessing</h3>
                <p className="text-sm text-muted-foreground">
                  Job posting text is cleaned, normalized, and prepared for analysis.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="font-medium text-foreground">Feature Extraction (TF-IDF)</h3>
                <p className="text-sm text-muted-foreground">
                  Important words and patterns are identified and converted into numerical features.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="font-medium text-foreground">ML Classification</h3>
                <p className="text-sm text-muted-foreground">
                  Our trained Logistic Regression model predicts whether the job is legitimate or potentially fake.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0">
                4
              </div>
              <div>
                <h3 className="font-medium text-foreground">Result Generation</h3>
                <p className="text-sm text-muted-foreground">
                  Detailed analysis with confidence scores, red flags, and recommendations is generated.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* FAQ Section */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">
              Common questions about HireShield
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Card className="bg-primary text-primary-foreground border-0">
            <CardContent className="py-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                Ready to Protect Your Job Search?
              </h2>
              <p className="text-primary-foreground/80 mb-6 max-w-xl mx-auto">
                Start analyzing job postings for free and stay safe from scams.
              </p>
              <Link href="/?page=analyze">
                <Button size="lg" variant="secondary" className="gap-2 bg-background text-foreground hover:bg-background/90">
                  <Search className="h-5 w-5" />
                  Start Free Analysis
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
