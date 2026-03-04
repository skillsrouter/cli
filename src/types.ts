export interface Config {
  apiKey?: string;
  apiUrl?: string;
}

export interface SkillInfo {
  id: string;
  name: string;
  category: string;
  credits: number;
}

export interface RunTaskRequest {
  skill_id: string;
  input: Record<string, unknown>;
}

export interface RunTaskResponse {
  task_id: string;
  status: TaskStatus;
  credits_used: number;
}

export interface TaskDetail {
  id: string;
  skill_id: string;
  status: TaskStatus;
  input: Record<string, unknown>;
  output: Record<string, unknown> | null;
  credits_used: number;
  error: string | null;
  created_at: string;
  updated_at: string;
}

export type TaskStatus = 'pending' | 'running' | 'completed' | 'failed';

export interface CreditsResponse {
  balance: number;
  history: Array<{
    id: string;
    amount: number;
    type: string;
    description: string | null;
    created_at: string;
  }>;
}
