import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Music, Store, UtensilsCrossed } from 'lucide-react';
import Layout from '../App';
import ContactForm from '../components/ContactForm';
import FormPage from '../components/FormPage';
import { cn } from '../lib/cn';
import { ui } from '../lib/ui';

/** Cadastro do público para receber novidades. Separado do formulário de expositor: dados e consentimento diferentes (LGPD). */
const NotifyPage = () => (
  <Layout>
    <FormPage
      kicker="Próxima edição"
      title="Quero ser avisado"
      intro="Deixe seu contato e você fica sabendo primeiro quando o festival anunciar a próxima edição. Sem spam."
      perks={[
        { icon: CalendarDays, text: 'Data e local assim que forem anunciados' },
        { icon: UtensilsCrossed, text: 'Expositores e cardápios da edição' },
        { icon: Music, text: 'Shows, atrações e novidades' },
      ]}
      aside={
        <Link to="/seja-expositor/" className={cn(ui.card, 'group flex items-center gap-4 p-4 transition hover:-translate-y-0.5')}>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-kraft text-ink"><Store size={20} /></span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-lg uppercase leading-none">É expositor ou marca?</span>
            <span className="mt-1 block text-sm text-ink/70">Use o cadastro de expositores.</span>
          </span>
          <ArrowRight size={19} className="shrink-0 text-tomato transition group-hover:translate-x-1" />
        </Link>
      }
    >
      <ContactForm consent="newsletter" kind="lista-de-espera"
        fields={[
          { name: 'nome', label: 'Seu nome', required: true, autoComplete: 'name' },
          { name: 'email', label: 'E-mail', type: 'email', required: true, autoComplete: 'email' },
          { name: 'telefone', label: 'WhatsApp / telefone', type: 'tel', autoComplete: 'tel', placeholder: '(31) 99999-9999' },
        ]}
        submitLabel="Quero ser avisado" successMessage="Pronto! Você receberá as novidades do festival."
        fallbackMessage="Olá! Quero ser avisado sobre as próximas edições do Festival Origens Gastronômicas." />
    </FormPage>
  </Layout>
);

export default NotifyPage;
