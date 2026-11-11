import { ReactNode } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export default function Page({ children }: { children: ReactNode }) {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="bg-keo-black min-h-screen">
      <Nav />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
