import { ResumeRequest, ResumeResponse } from '../types/resume';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api';

const handleResponse = async (response: Response) => {
  if (response.ok) {
    return response.json();
  }

  const errorBody = await response
    .json()
    .catch(() => ({ message: 'Unexpected server error.' }));
  const errorMessage = errorBody?.message ?? 'Request failed.';
  throw new Error(errorMessage);
};

export const generateResume = async (payload: ResumeRequest): Promise<ResumeResponse> => {
  const response = await fetch(`${API_BASE_URL}/generate-resume`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  return handleResponse(response);
};

export const fetchResumeLink = async (
  userId: string
): Promise<{ downloadUrl: string }> => {
  const response = await fetch(`${API_BASE_URL}/resume/${userId}`);

  return handleResponse(response);
};
