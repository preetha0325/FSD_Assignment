import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Job, JobPriority } from '../backend';

const JOBS_QUERY_KEY = 'jobs';

export function useJobs() {
  const { actor, isFetching } = useActor();

  return useQuery<Job[]>({
    queryKey: [JOBS_QUERY_KEY],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getJobs();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 2000, // Poll every 2 seconds to catch status updates
  });
}

export function useJob(jobId: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Job>({
    queryKey: [JOBS_QUERY_KEY, jobId.toString()],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getJob(jobId);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 2000,
  });
}

export function useCreateJob() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { taskName: string; payload: string; priority: JobPriority }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createJob(params.taskName, params.payload, params.priority);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [JOBS_QUERY_KEY] });
    },
  });
}

export function useRunJob() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (jobId: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      
      // Start the job
      const runningJob = await actor.runJob(jobId);
      
      // Wait 3 seconds and complete it
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Complete the job
      return actor.completeJob(jobId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [JOBS_QUERY_KEY] });
    },
  });
}
