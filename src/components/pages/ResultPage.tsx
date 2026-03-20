'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  ArrowLeft, 
  Share2, 
  Download,
  Clock,
  Building2,
  MapPin,
  DollarSign,
  XCircle,
  AlertCircle,
  Loader2,
  History
} from 'lucide-react';

interface AnalysisResult {
  id: string;
  jobTitle: string;
  company: string | null;
  location: string | null;
  salary: string | null;
  result: 'REAL' | 'FAKE';
  confidence: number;
  riskScore: number;
  redFlags: string[];
  greenFlags: string[];
  analysisDetails: string;
  createdAt: string;
}

export default function ResultPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get('id');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchAnalysisResult(id);
    }
  }, [id]);

  const fetchAnalysisResult = async (analysisId: string) => {
    try {
      const response = await fetch(`/api/analyze?id=${analysisId}`);
      const data = await response.json();
      if (data.success) {
        setResult(data.result);
      }
    } catch (error) {
      console.error('Failed to fetch result:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-10rem)] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading analysis results...</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-[calc(100vh-10rem)] flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardContent className="pt-6 text-center">
            <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Result Not Found</h2>
            <p className="text-muted-foreground mb-4">
              The analysis result you're looking for doesn't exist or has been deleted.
            </p>
            <Link href="/?page=analyze">
              <Button className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Analyze Another Job
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isFake = result.result === 'FAKE';
  const confidencePercent = Math.round(result.confidence * 100);
  const riskPercent = result.riskScore;

  return (
    <div className="min-h-[calc(100vh-10rem)] py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Back Button */}
        <Link href="/?page=analyze">
          <Button variant="ghost" className="mb-6 gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Analyze Another Job
          </Button>
        </Link>

        {/* Main Result Card */}
        <Card className={`border-2 ${isFake ? 'border-red-500/50 bg-red-50/50 dark:bg-red-950/10' : 'border-green-500/50 bg-green-50/50 dark:bg-green-950/10'} shadow-lg mb-6`}>
          <CardHeader className="text-center pb-2">
            <div className={`h-20 w-20 rounded-full mx-auto mb-4 flex items-center justify-center ${isFake ? 'bg-red-100 dark:bg-red-900/30' : 'bg-green-100 dark:bg-green-900/30'}`}>
              {isFake ? (
                <AlertTriangle className="h-10 w-10 text-red-600" />
              ) : (
                <CheckCircle className="h-10 w-10 text-green-600" />
              )}
            </div>
            <Badge 
              variant={isFake ? 'destructive' : 'default'}
              className={`mx-auto mb-4 px-4 py-1 text-base ${!isFake && 'bg-green-600 hover:bg-green-700'}`}
            >
              {isFake ? 'POTENTIAL SCAM DETECTED' : 'LIKELY LEGITIMATE'}
            </Badge>
            <CardTitle className="text-2xl md:text-3xl">
              {result.jobTitle}
            </CardTitle>
            {result.company && (
              <CardDescription className="text-lg flex items-center justify-center gap-2 mt-2">
                <Building2 className="h-4 w-4" />
                {result.company}
              </CardDescription>
            )}
          </CardHeader>
          <CardContent className="pt-4">
            {/* Meta Info */}
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground mb-6">
              {result.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {result.location}
                </span>
              )}
              {result.salary && (
                <span className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4" />
                  {result.salary}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                Analyzed {new Date(result.createdAt).toLocaleDateString()}
              </span>
            </div>

            {/* Confidence & Risk Scores */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Confidence Level</span>
                  <span className={`font-bold ${isFake ? 'text-red-600' : 'text-green-600'}`}>
                    {confidencePercent}%
                  </span>
                </div>
                <Progress 
                  value={confidencePercent} 
                  className={`h-3 ${isFake ? '[&>div]:bg-red-500' : '[&>div]:bg-green-500'}`}
                />
                <p className="text-xs text-muted-foreground">
                  Our AI's confidence in this classification
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Risk Score</span>
                  <span className={`font-bold ${riskPercent > 60 ? 'text-red-600' : riskPercent > 30 ? 'text-amber-600' : 'text-green-600'}`}>
                    {riskPercent}/100
                  </span>
                </div>
                <Progress 
                  value={riskPercent}
                  className={`h-3 ${riskPercent > 60 ? '[&>div]:bg-red-500' : riskPercent > 30 ? '[&>div]:bg-amber-500' : '[&>div]:bg-green-500'}`}
                />
                <p className="text-xs text-muted-foreground">
                  Higher score = higher risk of being fake
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Flags Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Red Flags */}
          <Card className="border-red-200 dark:border-red-900/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 text-red-700 dark:text-red-400">
                <XCircle className="h-5 w-5" />
                Red Flags ({result.redFlags.length})
              </CardTitle>
              <CardDescription>
                Suspicious elements detected in this job posting
              </CardDescription>
            </CardHeader>
            <CardContent>
              {result.redFlags.length > 0 ? (
                <ul className="space-y-2">
                  {result.redFlags.map((flag, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                      <span>{flag}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No significant red flags detected.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Green Flags */}
          <Card className="border-green-200 dark:border-green-900/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 text-green-700 dark:text-green-400">
                <CheckCircle className="h-5 w-5" />
                Green Flags ({result.greenFlags.length})
              </CardTitle>
              <CardDescription>
                Positive indicators suggesting legitimacy
              </CardDescription>
            </CardHeader>
            <CardContent>
              {result.greenFlags.length > 0 ? (
                <ul className="space-y-2">
                  {result.greenFlags.map((flag, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{flag}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No significant positive indicators found.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Detailed Analysis */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Detailed Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {result.analysisDetails}
            </p>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/?page=history">
            <Button variant="outline" className="w-full sm:w-auto gap-2">
              <History className="h-4 w-4" />
              View History
            </Button>
          </Link>
          <Link href="/?page=analyze">
            <Button className="w-full sm:w-auto gap-2 bg-primary hover:bg-primary/90">
              <ArrowLeft className="h-4 w-4" />
              Analyze Another Job
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
