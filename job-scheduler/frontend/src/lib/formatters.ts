import { JobPriority, JobStatus } from '../backend';

export function formatTimestamp(timestamp: bigint): string {
  const date = new Date(Number(timestamp) / 1_000_000);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatPriority(priority: JobPriority): { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' } {
  switch (priority) {
    case JobPriority.high:
      return { label: 'High', variant: 'destructive' };
    case JobPriority.medium:
      return { label: 'Medium', variant: 'default' };
    case JobPriority.low:
      return { label: 'Low', variant: 'secondary' };
    default:
      return { label: 'Unknown', variant: 'outline' };
  }
}

export function formatStatus(status: JobStatus): { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' } {
  switch (status) {
    case JobStatus.pending:
      return { label: 'Pending', variant: 'secondary' };
    case JobStatus.running:
      return { label: 'Running', variant: 'default' };
    case JobStatus.completed:
      return { label: 'Completed', variant: 'outline' };
    case JobStatus.deleted:
      return { label: 'Deleted', variant: 'destructive' };
    default:
      return { label: 'Unknown', variant: 'outline' };
  }
}
