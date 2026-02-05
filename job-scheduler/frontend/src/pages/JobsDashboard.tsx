import { useState, useMemo } from 'react';
import { useJobs, useRunJob } from '../hooks/useJobs';
import JobsTable from '../components/jobs/JobsTable';
import JobsFilters from '../components/jobs/JobsFilters';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Skeleton } from '../components/ui/skeleton';
import { AlertCircle } from 'lucide-react';

interface JobsDashboardProps {
  onViewJob: (jobId: bigint) => void;
  filterState: { status: string; priority: string };
  onFilterChange: (filters: { status: string; priority: string }) => void;
}

export default function JobsDashboard({ onViewJob, filterState, onFilterChange }: JobsDashboardProps) {
  const { data: jobs, isLoading, error, refetch } = useJobs();
  const runJobMutation = useRunJob();

  const filteredJobs = useMemo(() => {
    if (!jobs) return [];

    return jobs.filter((job) => {
      const statusMatch = filterState.status === 'all' || job.status === filterState.status;
      const priorityMatch = filterState.priority === 'all' || job.priority === filterState.priority;
      return statusMatch && priorityMatch;
    });
  }, [jobs, filterState]);

  const handleRunJob = async (jobId: bigint) => {
    await runJobMutation.mutateAsync(jobId);
  };

  if (error) {
    return (
      <Card className="border-destructive">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <AlertCircle className="h-5 w-5" />
            Error Loading Jobs
          </CardTitle>
          <CardDescription>Failed to load jobs. Please try again.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Jobs Dashboard</h2>
        <p className="text-muted-foreground mt-1">Manage and monitor your automation tasks</p>
      </div>

      <JobsFilters filters={filterState} onFiltersChange={onFilterChange} />

      <Card>
        <CardHeader>
          <CardTitle>All Jobs</CardTitle>
          <CardDescription>
            {isLoading ? 'Loading...' : `${filteredJobs.length} job${filteredJobs.length !== 1 ? 's' : ''} found`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : (
            <JobsTable jobs={filteredJobs} onViewJob={onViewJob} onRunJob={handleRunJob} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
