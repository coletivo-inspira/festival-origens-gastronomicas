import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import WhatsAppButton from './components/WhatsAppButton';
import BottomNav from './components/BottomNav';
import CookieBanner from './components/CookieBanner';
import type { ReactNode } from 'react';

/** Layout compartilhado: navbar, conteúdo e rodapé. */
const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-paper font-sans text-ink">
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">Ir para o conteúdo</a>
    <Navbar />
    <main id="conteudo">{children}</main>
    <Footer />
    <ScrollToTopButton />
    <WhatsAppButton />
    <BottomNav />
    <CookieBanner />
  </div>
);

export default Layout;
