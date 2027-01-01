import { Link } from 'react-router-dom';
import { Bell, MessageCircleQuestion, Store } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import Layout from '../App';
import Faq from '../components/Faq';
import { contacts } from '../data/site';
import { cn } from '../lib/cn';
import { ui } from '../lib/ui';

const Help = ({ className }: { className?: string }) => (
  <div className={cn('rounded-3xl bg-night p-6 text-cream md:p-7', className)}>
    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mustard text-ink"><MessageCircleQuestion size={21} /></span>
    <p className="mt-4 font-display text-[1.8rem] uppercase leading-[0.95]">Não achou sua resposta?</p>
    <p className="mt-2 text-[15px] leading-relaxed text-cream/75">Mande uma mensagem para o festival no Instagram. A organização responde por lá.</p>
    <div className="mt-5 flex flex-col gap-2.5">
      <a href={contacts.instagram} target="_blank" rel="noopener noreferrer" className={cn(ui.btnPrimary, 'justify-center')}><FaInstagram size={18} /> Falar no Instagram</a>
      <Link to="/avise-me/" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-bold text-cream ring-1 ring-cream/30 transition hover:bg-cream/10"><Bell size={17} /> Quero ser avisado</Link>
      <Link to="/seja-expositor/" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-bold text-cream ring-1 ring-cream/30 transition hover:bg-cream/10"><Store size={17} /> Sou expositor</Link>
    </div>
  </div>
);

const FaqPage = () => (
  <Layout>
    <section className="bg-paper pb-16 pt-24 md:pb-24 md:pt-32">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-tomato">Dúvidas</p>
        <h1 className="mt-3 text-[clamp(2.4rem,9vw,4.4rem)] leading-[0.95]">Perguntas frequentes</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/75 md:text-lg">Entrada, ingressos, atrações, crianças, próximas edições e como expor: o que mais perguntam sobre o festival.</p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
          <Faq />
          <aside className="lg:sticky lg:top-24 lg:self-start"><Help /></aside>
        </div>
      </div>
    </section>
  </Layout>
);

export default FaqPage;
