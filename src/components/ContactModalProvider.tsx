import { useState, useCallback, useEffect, ReactNode } from 'react';
import { ContactModalContext } from '@/context/ContactModalContext';

export default function ContactModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [isOpen]);

  return (
    <ContactModalContext.Provider value={{ open, close, isOpen }}>
      {children}
    </ContactModalContext.Provider>
  );
}
