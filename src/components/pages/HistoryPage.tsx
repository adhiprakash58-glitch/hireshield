'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  History as HistoryIcon, 
  Search, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Building2,
  MapPin,
  ArrowRight,
  Trash2,
  Loader2
} from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface AnalysisRecord {
  id: string;
  jobTitle: string;
  company: string | null;
  location: string | null;
  result: 'REAL' | 'FAKE';
  confidence: number;
  riskScore: number;
  createdAt: string;
}

export default function HistoryPage() {
  const [records, setRecords] = useState<AnalysisRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await fetch('/api/history');
      const data = await response.json();
      if (data.success) {
        setRecords(data.records);
      }
    } catch (error) {
      console.error('Failed to fetch history:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeleting(id);
    try {
      const response = await fetch(`/api/history?id=${id}`, { method: 'DELETE' });
      const data = await response.json();
      if (data.success) {
        setRecords((prev) => prev.filter((r) => r.id !== id));
      }
    } catch (error) {
      console.error('Failed to delete record:', error);
    } finally {
      setDeleting(null);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-[calc(100vh-10rem)] py-12 px-4">
      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center mb-10">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <HistoryIcon className="h-4 w-4 mr-2 text-primary" />
            Analysis History
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Your Analysis Records
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            View and manage your previous job posting analyses. Click on any record to see the full results.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto mb-4" />
            <p className="text-muted-foreground">Loading your history...</p>
          </div>
        ) : records.length === 0 ? (
          /* Empty State */
          <Card className="border-dashed">
            <CardContent className="py-16 text-center">
              <div className="h-16 w-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No Analysis History</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                You haven't analyzed any job postings yet. Start now to protect yourself from potential scams.
              </p>
              <Link href="/?page=analyze">
                <Button className="gap-2 bg-primary hover:bg-primary/90">
                  <Search className="h-4 w-4" />
                  Analyze Your First Job
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          /* Records List */
          <div className="space-y-4">
            {/* Stats Summary */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <Card className="bg-card border-border/50">
                <CardContent className="pt-4 pb-4 text-center">
                  <div className="text-2xl font-bold text-foreground">{records.length}</div>
                  <div className="text-xs text-muted-foreground">Total Analyses</div>
                </CardContent>
              </Card>
              <Card className="bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/50">
                <CardContent className="pt-4 pb-4 text-center">
                  <div className="text-2xl font-bold text-red-600">
                    {records.filter((r) => r.result === 'FAKE').length}
                  </div>
                  <div className="text-xs text-red-600/80">Potential Scams</div>
                </CardContent>
              </Card>
              <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900/50">
                <CardContent className="pt-4 pb-4 text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {records.filter((r) => r.result === 'REAL').length}
                  </div>
                  <div className="text-xs text-green-600/80">Likely Legitimate</div>
                </CardContent>
              </Card>
            </div>

            {/* Record Cards */}
            {records.map((record) => (
              <Card key={record.id} className="card-hover border-border/50 bg-card">
                <CardContent className="p-4 md:p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      {/* Status Icon */}
                      <div className={`h-12 w-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                        record.result === 'FAKE' 
                          ? 'bg-red-100 dark:bg-red-900/30' 
                          : 'bg-green-100 dark:bg-green-900/30'
                      }`}>
                        {record.result === 'FAKE' ? (
                          <AlertTriangle className="h-6 w-6 text-red-600" />
                        ) : (
                          <CheckCircle className="h-6 w-6 text-green-600" />
                        )}
                      </div>

                      {/* Details */}
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-foreground">{record.jobTitle}</h3>
                          <Badge 
                            variant={record.result === 'FAKE' ? 'destructive' : 'default'}
                            className={!record.result ? 'bg-green-600 hover:bg-green-700' : ''}
                          >
                            {record.result === 'FAKE' ? 'Potential Scam' : 'Likely Legit'}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                          {record.company && (
                            <span className="flex items-center gap-1">
                              <Building2 className="h-3 w-3" />
                              {record.company}
                            </span>
                          )}
                          {record.location && (
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {record.location}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {formatDate(record.createdAt)}
                          </span>
                        </div>

                        {/* Scores */}
                        <div className="flex gap-4 mt-2">
                          <span className="text-xs text-muted-foreground">
                            Confidence: <span className="font-medium text-foreground">{Math.round(record.confidence * 100)}%</span>
                          </span>
                          <span className="text-xs text-muted-foreground">
                            Risk Score: <span className={`font-medium ${record.riskScore > 60 ? 'text-red-600' : record.riskScore > 30 ? 'text-amber-600' : 'text-green-600'}`}>{record.riskScore}/100</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 md:flex-shrink-0">
                      <Link href={`/?page=result&id=${record.id}`}>
                        <Button variant="outline" size="sm" className="gap-2">
                          View Details
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                      
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            disabled={deleting === record.id}
                          >
                            {deleting === record.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Trash2 className="h-4 w-4" />
                            )}
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Analysis Record?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This will permanently delete this analysis record from your history.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(record.id)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Analyze More CTA */}
        {records.length > 0 && (
          <div className="text-center mt-8">
            <Link href="/?page=analyze">
              <Button className="gap-2 bg-primary hover:bg-primary/90">
                <Search className="h-4 w-4" />
                Analyze Another Job
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
