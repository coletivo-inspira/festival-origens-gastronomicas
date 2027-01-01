import { Link } from 'react-router-dom';
import Layout from '../App';
import { ui } from '../lib/ui';

const NotFound = () => (
  <Layout>
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-16 text-center">
      <p className="font-display text-9xl text-tomato">404</p>
      <h1 className="mt-2 text-4xl">Essa página esfriou</h1>
      <p className="mt-3 text-ink/70">O endereço mudou ou não existe mais.</p>
      <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
        <Link to="/" className={ui.btnPrimary}>Voltar ao início</Link>
        <Link to="/edicoes/" className={ui.btnOutline}>Ver edições</Link>
      </div>
    </section>
  </Layout>
);

export default NotFound;
