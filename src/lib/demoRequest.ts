/** Demo request form: options and checks shared by the dialog and the API route. */

export const ORG_TYPES = ['Private equity firm', 'Portfolio company', 'Enterprise', 'Fund manager', 'Fund-of-funds', 'Institutional investor'] as const;
export type OrgType = typeof ORG_TYPES[number];

export const OBJECTIVES = ['Portfolio-wide execution visibility', 'Value creation monitoring', 'Organizational due diligence', 'Transformation readiness', 'Fund manager oversight', 'Security review', 'Other'] as const;
export type Objective = typeof OBJECTIVES[number];

/** Extra question asked for some organization types */
export const EXTRA: Partial<Record<OrgType, { label: string; type: 'number' | 'text' }>> = {
  'Private equity firm': { label: 'Number of portfolio companies', type: 'number' },
  'Fund manager': { label: 'Portfolio oversight requirements', type: 'text' },
  'Fund-of-funds': { label: 'Number of fund managers', type: 'number' },
  Enterprise: { label: 'Organization size (employees)', type: 'number' },
};

export const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|icloud)\./i;

/** Hidden field: people leave it empty, bots fill it in. */
export const HONEYPOT = 'website';

const EMAIL = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;
const MAX_FIELD = 200;
const MAX_MESSAGE = 5000;

export type DemoRequest = {
  firstName: string; lastName: string; email: string; organization: string; jobTitle: string;
  organizationType: OrgType; country: string; objective: Objective; extra: string; message: string;
};

/** Returns the cleaned request, or null when it could not have come from the form. */
export function parseDemoRequest(body: unknown): DemoRequest | null {
  if (typeof body !== 'object' || body === null) return null;
  const raw = body as Record<string, unknown>;
  // Single-line fields: control characters would allow header injection
  const line = (k: string) => (typeof raw[k] === 'string' ? raw[k].replace(/[\u0000-\u001f\u007f]+/g, ' ').trim() : '');

  const request = {
    firstName: line('firstName'), lastName: line('lastName'), email: line('email'),
    organization: line('organization'), jobTitle: line('jobTitle'), country: line('country'), extra: line('extra'),
    organizationType: line('organizationType') as OrgType,
    objective: line('objective') as Objective,
    message: typeof raw.message === 'string' ? raw.message.trim() : '',
  };
  const { message, extra, ...required } = request;
  if (Object.values(required).some((v) => !v || v.length > MAX_FIELD)) return null;
  if (extra.length > MAX_FIELD || message.length > MAX_MESSAGE) return null;
  if (!EMAIL.test(request.email) || FREE_MAIL.test(request.email)) return null;
  if (!ORG_TYPES.includes(request.organizationType) || !OBJECTIVES.includes(request.objective)) return null;
  return request;
}
