'use client';
import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import ContactModal from '../ui/ContactModal';

type ContactContextValue = {
  openContact: (prefillMessage?: string) => void;
};

const ContactContext = createContext<ContactContextValue | undefined>(undefined);

export function useContact() {
  const context = useContext(ContactContext);
  if (!context) {
    throw new Error('useContact must be used within a ContactProvider');
  }
  return context;
}

export default function ContactProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [prefillMessage, setPrefillMessage] = useState('');

  const closeContact = useCallback(() => setOpen(false), []);

  const openContact = useCallback((message?: string) => {
    document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setPrefillMessage(message ?? '');
    setTimeout(() => setOpen(true), 350);
  }, []);

  const contextValue = useMemo(() => ({ openContact }), [openContact]);

  return (
    <ContactContext.Provider value={contextValue}>
      {children}
      {open && <ContactModal initialMessage={prefillMessage} onClose={closeContact} />}
    </ContactContext.Provider>
  );
}
