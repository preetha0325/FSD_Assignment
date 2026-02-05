import { useJob } from '../hooks/useJobs';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Skeleton } from '../components/ui/skeleton';
import { ArrowLeft, Calendar, Clock, AlertCircle } from 'lucide-react';
import { formatTimestamp, formatPriority, formatStatus } from '../lib/formatters';

interface JobDetailProps {
  jobId: bigint;
  onBack: () => void;
}

export default function JobDetail({ jobId, onBack }: JobDetailProps) {
  const { data: job, isLoading, error } = useJob(jobId);

  const formatPayload = (payload: string) => {
    try {
      const parsed = JSON.parse(payload);
      return JSON.stringify(parsed, null, 2);
    } catch {
      return payload;
    }
  };

  if (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <Button onClick={onBack} variant="ghost" className="mb-6 gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>
        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-5 w-5" />
              Error Loading Job
            </CardTitle>
            <CardDescription>Failed to load job details. Please try again.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  if (isLoading || !job) {
    return (
      <div className="max-w-4xl mx-auto">
        <Button onClick={onBack} variant="ghost" className="mb-6 gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-48 mt-2" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-32 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Button onClick={onBack} variant="ghost" className="mb-6 gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Button>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="text-2xl">{job.taskName}</CardTitle>
                <CardDescription>Job ID: {job.id.toString()}</CardDescription>
              </div>
              <div className="flex gap-2">
                <Badge variant={formatPriority(job.priority).variant}>
                  {formatPriority(job.priority).label}
                </Badge>
                <Badge variant={formatStatus(job.status).variant}>
                  {formatStatus(job.status).label}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Created At
                </div>
                <p className="text-sm font-medium">{formatTimestamp(job.createdAt)}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  Updated At
                </div>
                <p className="text-sm font-medium">{formatTimestamp(job.updatedAt)}</p>
              </div>
              {job.completedAt && (
                <div className="space-y-1 md:col-span-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    Completed At
                  </div>
                  <p className="text-sm font-medium">{formatTimestamp(job.completedAt)}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payload</CardTitle>
            <CardDescription>Job configuration and data</CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm font-mono">
              {formatPayload(job.payload)}
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
