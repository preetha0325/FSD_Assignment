import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Job, JobStatus } from '../../backend';
import { Play, Loader2, CheckCircle2 } from 'lucide-react';

interface RunJobButtonProps {
  job: Job;
  onRunJob: (jobId: bigint) => Promise<void>;
}

export default function RunJobButton({ job, onRunJob }: RunJobButtonProps) {
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    setIsRunning(job.status === JobStatus.running);
  }, [job.status]);

  const handleClick = async () => {
    if (isRunning || job.status === JobStatus.completed) return;

    setIsRunning(true);
    try {
      await onRunJob(job.id);
    } catch (error) {
      console.error('Failed to run job:', error);
    } finally {
      // Keep running state until the job status updates
      setTimeout(() => {
        if (job.status !== JobStatus.running) {
          setIsRunning(false);
        }
      }, 500);
    }
  };

  if (job.status === JobStatus.completed) {
    return (
      <Button variant="ghost" size="sm" disabled className="gap-1 text-chart-2">
        <CheckCircle2 className="h-4 w-4" />
        Completed
      </Button>
    );
  }

  if (isRunning || job.status === JobStatus.running) {
    return (
      <Button variant="ghost" size="sm" disabled className="gap-1">
        <Loader2 className="h-4 w-4 animate-spin" />
        Running
      </Button>
    );
  }

  return (
    <Button variant="default" size="sm" onClick={handleClick} className="gap-1">
      <Play className="h-4 w-4" />
      Run
    </Button>
  );
}
