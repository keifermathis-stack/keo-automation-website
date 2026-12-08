import { ReactNode } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export default function Page({ children }: { children: ReactNode }) {
  return (
    <div className="bg-keo-surface min-h-screen">
      <Nav />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
