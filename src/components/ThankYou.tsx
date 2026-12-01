import { useEffect } from 'react';
import { CheckCircle, Download, ArrowLeft, Phone } from 'lucide-react';

const primaryButton =
  'inline-flex items-center justify-center gap-2 rounded-full bg-coral-strong px-6 py-3 font-inter font-semibold text-white shadow-sm shadow-coral/20 transition-[background-color,box-shadow,transform] duration-150 hover:bg-[#BF2229] hover:shadow-md active:scale-[0.96]';
const secondaryButton =
  'inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-inter font-semibold text-navy ring-1 ring-inset ring-navy/20 transition-[background-color,box-shadow,transform] duration-150 hover:bg-gray-50 hover:ring-navy/40 active:scale-[0.96]';

function ThankYou() {
  useEffect(() => {
    document.title = 'Merci pour votre demande – AD Formation';
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);
    return () => robots.remove();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="border-b border-black/5 bg-white">
        <div className="max-w-7xl mx-auto flex h-16 items-center px-6">
          <a href="/" className="flex items-center gap-3 rounded-lg">
            <img src="/Logo AD.png" alt="" className="h-10 w-10 rounded-lg object-cover outline outline-1 -outline-offset-1 outline-black/10" />
            <span className="font-poppins text-lg font-semibold text-navy">AD Formation</span>
          </a>
        </div>
      </header>

      <main className="relative flex flex-1 items-center overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-coral/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 left-[-10%] h-[28rem] w-[28rem] rounded-full bg-navy/5 blur-3xl" />
        <div className="relative mx-auto w-full max-w-2xl px-6 py-20 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-coral-soft">
            <CheckCircle className="h-8 w-8 text-coral-strong" aria-hidden="true" />
          </span>
          <h1 className="mt-8 font-poppins text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Merci, votre demande a bien été envoyée
          </h1>
          <p className="mt-6 font-inter text-lg leading-relaxed text-gray-700">
            Anne Delaigue a bien reçu votre message et reviendra vers vous dans les meilleurs délais pour définir ensemble la formation la plus adaptée.
          </p>
          <p className="mt-4 font-inter text-base leading-relaxed text-gray-600">
            En attendant, vous pouvez consulter le catalogue complet des formations.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="/" className={primaryButton}>
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              Retour à l'accueil
            </a>
            <a href="/Catalogue AD Formation.pdf" download className={secondaryButton}>
              <Download className="h-5 w-5" aria-hidden="true" />
              Télécharger le catalogue (PDF)
            </a>
          </div>
          <p className="mt-10 inline-flex flex-wrap items-center justify-center gap-2 font-inter text-sm text-gray-600">
            <Phone className="h-4 w-4 text-coral-strong" aria-hidden="true" />
            Une question urgente ?
            <a href="tel:+33631643660" className="font-semibold text-navy underline decoration-1 underline-offset-4 hover:text-coral-strong">
              06 31 64 36 60
            </a>
          </p>
        </div>
      </main>

      <footer className="bg-navy py-6 text-center font-inter text-sm text-white/70">
        © {new Date().getFullYear()} AD Formation · Anne Delaigue
      </footer>
    </div>
  );
}

export default ThankYou;
