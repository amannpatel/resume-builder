import { ResumeRequest, ResumeResponse } from '../types/resume';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api';

const formatFieldLabel = (label: string): string =>
  label
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .replace(/^\w|\s\w/g, (char) => char.toUpperCase())
    .trim();

const collectErrorMessages = (errorBody: Record<string, unknown>): string[] => {
  const details = errorBody?.details as
    | {
        formErrors?: string[];
        fieldErrors?: Record<string, string[]>;
      }
    | undefined;

  if (!details) {
    return [];
  }

  const fromForm = (details.formErrors ?? []).filter(Boolean);
  const fromFields = Object.entries(details.fieldErrors ?? {}).flatMap(([field, messages]) =>
    (messages ?? []).filter(Boolean).map((message) => `${formatFieldLabel(field)}: ${message}`)
  );

  return [...fromForm, ...fromFields];
};

const handleResponse = async (response: Response) => {
  if (response.ok) {
    return response.json();
  }

  const errorBody = (await response
    .json()
    .catch(() => ({ message: 'Unexpected server error.' }))) as Record<string, unknown>;
  const detailMessages = collectErrorMessages(errorBody);
  const fallbackMessage = typeof errorBody.message === 'string' ? (errorBody.message as string) : 'Request failed.';
  const errorMessage = detailMessages.length
    ? detailMessages.join(' ')
    : fallbackMessage;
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
