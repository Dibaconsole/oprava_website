'use client';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { FORM_ENDPOINT } from '@/src/lib/site';

const ORG_TYPES = ['Private equity firm', 'Portfolio company', 'Enterprise', 'Fund manager', 'Fund-of-funds', 'Institutional investor'] as const;
export type OrgType = typeof ORG_TYPES[number];

const OBJECTIVES = ['Portfolio-wide execution visibility', 'Value creation monitoring', 'Organizational due diligence', 'Transformation readiness', 'Fund manager oversight', 'Security review', 'Other'] as const;
export type Objective = typeof OBJECTIVES[number];

/** Extra question asked for some organization types */
const EXTRA: Partial<Record<OrgType, { label: string; type: 'number' | 'text' }>> = {
  'Private equity firm': { label: 'Number of portfolio companies', type: 'number' },
  'Fund manager': { label: 'Portfolio oversight requirements', type: 'text' },
  'Fund-of-funds': { label: 'Number of fund managers', type: 'number' },
  Enterprise: { label: 'Organization size (employees)', type: 'number' },
};

const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|icloud)\./i;

export type DemoPrefill = { type?: OrgType; objective?: Objective };
type Status = 'idle' | 'sending' | 'sent' | 'error';

const DemoContext = createContext<{ openDemo: (prefill?: DemoPrefill) => void } | undefined>(undefined);

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error('useDemo must be used within a DemoProvider');
  return context;
}

export default function DemoProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [orgType, setOrgType] = useState<OrgType | ''>('');
  const [objective, setObjective] = useState<Objective | ''>('');
  const [emailError, setEmailError] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const extra = orgType ? EXTRA[orgType] : undefined;

  const openDemo = useCallback((prefill: DemoPrefill = {}) => {
    if (prefill.type) setOrgType(prefill.type);
    if (prefill.objective) setObjective(prefill.objective);
    setStatus((s) => (s === 'sending' ? s : 'idle'));
    const dialog = dialogRef.current;
    // showModal() gives focus back to the opener on close
    if (dialog && !dialog.open) dialog.showModal();
    formRef.current?.querySelector<HTMLInputElement>('#f1')?.focus();
  }, []);

  // Links to #demo open the dialog instead of scrolling
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.('a[href="#demo"]')) return;
      e.preventDefault();
      openDemo();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [openDemo]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const email = form.querySelector<HTMLInputElement>('#f3')!;
    const free = FREE_MAIL.test(email.value);
    const emailOk = email.value !== '' && email.validity.valid;
    setEmailError(!emailOk ? 'Enter a valid business email.' : free ? 'Please use your business email.' : '');
    const missing = [...form.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[required]')].find((f) => !f.value.trim());
    if (missing || !emailOk || free) {
      (missing ?? email).focus();
      return;
    }

    const data = Object.fromEntries([...new FormData(form)].filter(([, v]) => v !== ''));
    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
      form.reset();
      setOrgType('');
      setObjective('');
    } catch {
      setStatus('error');
    }
  };

  const value = useMemo(() => ({ openDemo }), [openDemo]);
  const close = () => dialogRef.current?.close();

  return (
    <DemoContext.Provider value={value}>
      {children}
      <dialog ref={dialogRef} aria-labelledby="h-demo" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        <form className="dl" ref={formRef} noValidate onSubmit={submit}>
          <button className="x" type="button" aria-label="Close" onClick={close}>×</button>
          <h3 id="h-demo">Request a demo</h3>
          <p style={{ color: '#4B5563', marginTop: 8 }}>Tell us about your organization and we will tailor the demonstration to it.</p>
          <div className="fg">
            <div><label htmlFor="f1">First name</label><input id="f1" name="firstName" autoComplete="given-name" required /></div>
            <div><label htmlFor="f2">Last name</label><input id="f2" name="lastName" autoComplete="family-name" required /></div>
            <div className="full">
              <label htmlFor="f3">Business email</label>
              <input id="f3" name="email" type="email" autoComplete="email" required aria-invalid={emailError !== ''} aria-describedby="emailerr" />
              <div className="err" id="emailerr" role="alert">{emailError}</div>
            </div>
            <div><label htmlFor="f4">Organization</label><input id="f4" name="organization" autoComplete="organization" required /></div>
            <div><label htmlFor="f5">Job title</label><input id="f5" name="jobTitle" autoComplete="organization-title" required /></div>
            <div>
              <label htmlFor="f6">Organization type</label>
              <select id="f6" name="organizationType" required value={orgType} onChange={(e) => setOrgType(e.target.value as OrgType | '')}>
                <option value="">Select</option>
                {ORG_TYPES.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div><label htmlFor="f7">Country or region</label><input id="f7" name="country" autoComplete="country-name" required /></div>
            {extra && (
              <div className="full" key={orgType}>
                <label htmlFor="f10">{extra.label} (optional)</label>
                <input id="f10" name={extra.label} type={extra.type} {...(extra.type === 'number' && { min: 0, inputMode: 'numeric' as const })} />
              </div>
            )}
            <div className="full">
              <label htmlFor="f8">Primary objective</label>
              <select id="f8" name="objective" required value={objective} onChange={(e) => setObjective(e.target.value as Objective | '')}>
                <option value="">Select</option>
                {OBJECTIVES.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div className="full"><label htmlFor="f9">Message (optional)</label><textarea id="f9" name="message" /></div>
          </div>
          <button className="btn dark" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send request'}
          </button>
          <div aria-live="polite">
            {status === 'sent' && <div className="done"><b>Request sent.</b> The Oprava team will be in touch.</div>}
            {status === 'error' && <div className="done"><b>Your request could not be sent.</b> Please try again in a moment.</div>}
          </div>
        </form>
      </dialog>
    </DemoContext.Provider>
  );
}
