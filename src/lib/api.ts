import { getApiKey, getApiUrl } from './config.js';
import type {
  SkillInfo,
  CreditsResponse,
  RunTaskRequest,
  RunTaskResponse,
  TaskDetail,
} from '../types.js';

function buildHeaders(): Record<string, string> {
  const key = getApiKey();
  // API keys (sk_*) go via X-Api-Key header; JWT tokens via Authorization
  if (key.startsWith('sk_')) {
    return {
      'Content-Type': 'application/json',
      'X-Api-Key': key,
    };
  }
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${key}`,
  };
}

// Workers returns { success, data } or { success, error }
async function handleResponse<T>(res: Response): Promise<T> {
  const body = await res.json() as Record<string, unknown>;

  if (!res.ok) {
    const errMsg = (body.error as string) ?? `HTTP ${res.status}: ${res.statusText}`;
    throw new Error(errMsg);
  }

  // Unwrap { success, data } envelope
  if ('data' in body) {
    return body.data as T;
  }
  return body as T;
}

export async function listSkills(): Promise<SkillInfo[]> {
  const url = `${getApiUrl()}/api/skills`;
  const res = await fetch(url, { headers: buildHeaders() });
  return handleResponse<SkillInfo[]>(res);
}

export async function runSkill(request: RunTaskRequest): Promise<RunTaskResponse> {
  const url = `${getApiUrl()}/api/skills/run`;
  const res = await fetch(url, {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(request),
  });
  return handleResponse<RunTaskResponse>(res);
}

export async function getTask(taskId: string): Promise<TaskDetail> {
  const url = `${getApiUrl()}/api/tasks/${taskId}`;
  const res = await fetch(url, { headers: buildHeaders() });
  return handleResponse<TaskDetail>(res);
}

export async function getCredits(): Promise<CreditsResponse> {
  const url = `${getApiUrl()}/api/billing/credits`;
  const res = await fetch(url, { headers: buildHeaders() });
  return handleResponse<CreditsResponse>(res);
}
