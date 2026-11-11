import { createContext, useContext } from 'react';

export type ContactModalContextValue = {
  open: () => void;
  close: () => void;
  isOpen: boolean;
};

export const ContactModalContext = createContext<ContactModalContextValue | null>(null);

export function useContactModal() {
  const ctx = useContext(ContactModalContext);
  if (!ctx) throw new Error('useContactModal must be used within a ContactModalProvider');
  return ctx;
}
