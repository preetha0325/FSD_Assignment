import { useState } from 'react';
import { useCreateJob } from '../hooks/useJobs';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { JobPriority } from '../backend';
import { Loader2, CheckCircle2 } from 'lucide-react';

interface CreateJobProps {
  onJobCreated: () => void;
}

export default function CreateJob({ onJobCreated }: CreateJobProps) {
  const [taskName, setTaskName] = useState('');
  const [payload, setPayload] = useState('');
  const [priority, setPriority] = useState<JobPriority>(JobPriority.medium);
  const [payloadError, setPayloadError] = useState('');

  const createJobMutation = useCreateJob();

  const validateJSON = (value: string): boolean => {
    if (!value.trim()) {
      setPayloadError('Payload is required');
      return false;
    }
    try {
      JSON.parse(value);
      setPayloadError('');
      return true;
    } catch (e) {
      setPayloadError('Invalid JSON format');
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!taskName.trim()) {
      return;
    }

    if (!validateJSON(payload)) {
      return;
    }

    try {
      await createJobMutation.mutateAsync({
        taskName: taskName.trim(),
        payload: payload.trim(),
        priority,
      });
      
      // Reset form
      setTaskName('');
      setPayload('');
      setPriority(JobPriority.medium);
      setPayloadError('');
      
      // Navigate back to dashboard after a brief delay
      setTimeout(() => {
        onJobCreated();
      }, 1000);
    } catch (error) {
      console.error('Failed to create job:', error);
    }
  };

  const isFormValid = taskName.trim() && payload.trim() && !payloadError;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Create New Job</h2>
        <p className="text-muted-foreground mt-1">Schedule a new automation task</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Job Details</CardTitle>
          <CardDescription>Enter the task information and configuration</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="taskName">Task Name</Label>
              <Input
                id="taskName"
                placeholder="e.g., Send weekly report email"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
                required
                disabled={createJobMutation.isPending}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="payload">Payload (JSON)</Label>
              <Textarea
                id="payload"
                placeholder='{"email": "user@example.com", "subject": "Weekly Report"}'
                value={payload}
                onChange={(e) => {
                  setPayload(e.target.value);
                  if (e.target.value.trim()) {
                    validateJSON(e.target.value);
                  } else {
                    setPayloadError('');
                  }
                }}
                onBlur={() => {
                  if (payload.trim()) {
                    validateJSON(payload);
                  }
                }}
                className="font-mono text-sm min-h-[150px]"
                required
                disabled={createJobMutation.isPending}
              />
              {payloadError && <p className="text-sm text-destructive">{payloadError}</p>}
              {!payloadError && payload.trim() && (
                <p className="text-sm text-chart-2 flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" />
                  Valid JSON
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select
                value={priority}
                onValueChange={(value) => setPriority(value as JobPriority)}
                disabled={createJobMutation.isPending}
              >
                <SelectTrigger id="priority">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={JobPriority.low}>Low</SelectItem>
                  <SelectItem value={JobPriority.medium}>Medium</SelectItem>
                  <SelectItem value={JobPriority.high}>High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                disabled={!isFormValid || createJobMutation.isPending}
                className="flex-1"
              >
                {createJobMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : createJobMutation.isSuccess ? (
                  <>
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                    Created!
                  </>
                ) : (
                  'Create Job'
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
