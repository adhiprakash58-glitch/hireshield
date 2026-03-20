'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Building2, 
  MapPin, 
  DollarSign, 
  FileText, 
  ListChecks,
  AlertCircle,
  Loader2,
  Shield
} from 'lucide-react';

interface JobFormData {
  jobTitle: string;
  company: string;
  location: string;
  salary: string;
  description: string;
  requirements: string;
}

export default function AnalyzePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<JobFormData>({
    jobTitle: '',
    company: '',
    location: '',
    salary: '',
    description: '',
    requirements: '',
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        router.push(`/?page=result&id=${result.id}`);
      } else {
        setError(result.error || 'Analysis failed. Please try again.');
      }
    } catch (err) {
      console.error('Analysis failed:', err);
      setError('Network error — could not reach the server. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = formData.jobTitle && formData.description;

  return (
    <div className="min-h-[calc(100vh-10rem)] py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-10">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Search className="h-4 w-4 mr-2 text-primary" />
            Job Analysis
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Analyze a Job Posting
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Paste the job details below and our AI will analyze it for potential scam indicators. 
            The more information you provide, the more accurate our analysis will be.
          </p>
        </div>

        {/* Form Card */}
        <Card className="shadow-lg border-border/50">
          <CardHeader className="border-b bg-muted/30">
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Job Posting Details
            </CardTitle>
            <CardDescription>
              Enter the job posting information you want to analyze
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Info Row */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="jobTitle" className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-primary" />
                    Job Title *
                  </Label>
                  <Input
                    id="jobTitle"
                    name="jobTitle"
                    placeholder="e.g., Senior Software Engineer"
                    value={formData.jobTitle}
                    onChange={handleInputChange}
                    className="border-border/50 focus:border-primary"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company" className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-primary" />
                    Company Name
                  </Label>
                  <Input
                    id="company"
                    name="company"
                    placeholder="e.g., Acme Corporation"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="border-border/50 focus:border-primary"
                  />
                </div>
              </div>

              {/* Location & Salary Row */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="location" className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    Location
                  </Label>
                  <Input
                    id="location"
                    name="location"
                    placeholder="e.g., Remote, New York, NY"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="border-border/50 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="salary" className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-primary" />
                    Salary Range
                  </Label>
                  <Input
                    id="salary"
                    name="salary"
                    placeholder="e.g., $80,000 - $120,000 per year"
                    value={formData.salary}
                    onChange={handleInputChange}
                    className="border-border/50 focus:border-primary"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description" className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-primary" />
                  Job Description *
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Paste the full job description here..."
                  value={formData.description}
                  onChange={handleInputChange}
                  className="min-h-[150px] border-border/50 focus:border-primary"
                  required
                />
              </div>

              {/* Requirements */}
              <div className="space-y-2">
                <Label htmlFor="requirements" className="flex items-center gap-2">
                  <ListChecks className="h-4 w-4 text-primary" />
                  Requirements / Qualifications
                </Label>
                <Textarea
                  id="requirements"
                  name="requirements"
                  placeholder="Paste the job requirements and qualifications..."
                  value={formData.requirements}
                  onChange={handleInputChange}
                  className="min-h-[100px] border-border/50 focus:border-primary"
                />
              </div>

              {/* Warning Notice */}
              <div className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-950/20 rounded-lg border border-amber-200 dark:border-amber-800">
                <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium text-amber-800 dark:text-amber-200">
                    Privacy Notice
                  </p>
                  <p className="text-amber-700 dark:text-amber-300 mt-1">
                    Your data is processed securely and is not stored permanently. 
                    Analysis results are saved for your history but can be deleted at any time.
                  </p>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-300 dark:border-red-800">
                  <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-medium text-red-800 dark:text-red-300">Analysis Error</p>
                    <p className="text-red-700 dark:text-red-400 mt-1">{error}</p>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={!isFormValid || isLoading}
                className="w-full h-12 text-base gap-2 bg-primary hover:bg-primary/90"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Search className="h-5 w-5" />
                    Analyze Job Posting
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Tips Section */}
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          <Card className="border-border/50 bg-card">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground text-sm">Include Full Description</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    More text means better analysis accuracy
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <DollarSign className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground text-sm">Add Salary Info</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    Unrealistic salaries are a common scam indicator
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Building2 className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground text-sm">Company Research</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    Cross-reference with official company sources
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
