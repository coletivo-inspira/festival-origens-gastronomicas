import { Link } from 'react-router-dom';
import { ArrowRight, Bell, Megaphone, Store, Users } from 'lucide-react';
import Layout from '../App';
import ContactForm from '../components/ContactForm';
import FormPage from '../components/FormPage';
import { cn } from '../lib/cn';
import { ui } from '../lib/ui';

const BecomeExhibitor = () => (
  <Layout>
    <FormPage
      kicker="Para marcas e cozinhas"
      title="Seja expositor ou patrocinador"
      intro="Leve sua cozinha ou marca para um festival com dezenas de estações gastronômicas. Conte sobre você e a organização entra em contato."
      perks={[
        { icon: Users, text: 'Público de famílias, quase sempre com entrada gratuita' },
        { icon: Store, text: 'Estações gastronômicas, bares e feira de produtores' },
        { icon: Megaphone, text: 'Patrocínio e divulgação para marcas' },
      ]}
      aside={
        <Link to="/avise-me/" className={cn(ui.card, 'group flex items-center gap-4 p-4 transition hover:-translate-y-0.5')}>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-kraft text-ink"><Bell size={20} /></span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-lg uppercase leading-none">Só quer visitar?</span>
            <span className="mt-1 block text-sm text-ink/70">Cadastre-se para saber da próxima edição.</span>
          </span>
          <ArrowRight size={19} className="shrink-0 text-tomato transition group-hover:translate-x-1" />
        </Link>
      }
    >
      <ContactForm
        consent="contact"
        kind="expositor"
        fields={[
          { name: 'nome', label: 'Seu nome', required: true, autoComplete: 'name' },
          { name: 'empresa', label: 'Empresa / marca', required: true, autoComplete: 'organization' },
          { name: 'email', label: 'E-mail', type: 'email', required: true, autoComplete: 'email' },
          { name: 'telefone', label: 'WhatsApp / telefone', type: 'tel', autoComplete: 'tel', placeholder: '(31) 99999-9999' },
          { name: 'interesse', label: 'Interesse (expositor, patrocínio, imprensa…)' },
          { name: 'mensagem', label: 'Mensagem', textarea: true },
        ]}
        submitLabel="Enviar interesse"
        successMessage="Recebemos seu contato. Em breve a organização responde."
        fallbackMessage="Olá! Tenho interesse em ser expositor/patrocinador do Festival Origens Gastronômicas."
      />
    </FormPage>
  </Layout>
);

export default BecomeExhibitor;
