import React, { useState } from 'react';
import LegalModal from './components/LegalModal';
import { 
  CheckCircle, 
  Download, 
  Mail, 
  Phone, 
  MapPin, 
  Star,
  Users,
  Award,
  TrendingUp,
  Home,
  Scale,
  ChevronLeft,
  ChevronRight,
  Linkedin,
  ShieldCheck,
  KeyRound,
  Clock,
  ChevronDown
} from 'lucide-react';

type Module = { name: string; duration: string; description?: string };
type Rubrique = { icon: React.ReactNode; title: string; note?: string; modules: Module[] };

function App() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [showExpandedBio, setShowExpandedBio] = useState(false);
  const [showExpandedMethodology, setShowExpandedMethodology] = useState(false);
  const [showLegalModal, setShowLegalModal] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'legal' | 'privacy' | 'cgv'>('legal');
  const [openModule, setOpenModule] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const testimonials = [
    {
      name: "Caroline Baert",
      role: "Architecte d'intérieur",
      content: "Anne est une excellente formatrice. Elle a su captiver son public d'étudiants en reconversion professionnelle avec un contenu de cours très intéressant et une méthodologie pédagogique particulièrement adaptée.",
      rating: 5
    },
    {
      name: "Amélie Gréard",
      role: "Directrice Adjointe - Suptertiaire Paris",
      content: "Je recommande vivement Anne pour son expertise. Sa passion pour enseigner et sa capacité à transmettre des connaissances de manière claire et engageante en font une formatrice remarquable ! C'est toujours un plaisir de travailler avec toi Anne :) ",
      rating: 5
    },
   {
      name: "Yoni Nathanaël Engerran",
      role: "Marketing Expert; strategies, training & coaching",
      content: "J'ai eu la chance de pouvoir travailler avec Anne au sein du parcours Immobilier de l'ESG - Paris. Remarquable enseignante, devouée pour ses etudiants, Anne a montré de grandes qualités pédagogiques et une rigueur de travail sans précédent. C'est un plaisir de travailler avec elle. Je recommande très fortement.",
      rating: 5
    },
    {
      name: "Marjorie Girardot",
      role: "Responsable pédagogique",
      content: "J'ai eu le plaisir de travailler avec Anne sur une formation mêlant des notions de droit, d'immobilier et de communication. Sa réactivité, ses connaissances, sa pédagogie et sa disponibilité ont plus que facilité le projet. Ce fut un plaisir de mener à bien ce projet à ses côtés.",
      rating: 5
    },
     {
      name: "Juliana Dantas",
      role: "Directrice Générale Adjointe de Suptertiaire Immobilier",
      content: "C'est un réel bonheur de compter Anne parmi nos formateurs. Elle réussi à mettre son expertise au service de nos étudiants avec bienveillance, pédagogie et rigueur!",
      rating: 5
    }
  ];

  const formations: Rubrique[] = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-coral-strong" aria-hidden="true" />,
      title: "Formations réglementaires et conformité pour les professionnels de l'immobilier",
      note: "Ces quatre modules peuvent être suivis indépendamment ou dans le cadre d'un parcours global de 14 heures.",
      modules: [
        { name: "Déontologie et bonnes pratiques professionnelles", duration: "3 h", description: "Obligations déontologiques, loyauté, transparence, responsabilité et devoir de conseil." },
        { name: "Lutte contre les discriminations", duration: "3 h", description: "Cadre légal, prévention des discriminations dans la location et la transaction, bonnes pratiques professionnelles." },
        { name: "Lutte contre le blanchiment et obligations TRACFIN", duration: "4 h", description: "Obligations de vigilance, identification des clients, détection des opérations suspectes et procédures de signalement." },
        { name: "Protection du consommateur immobilier", duration: "4 h", description: "Information précontractuelle, publicité immobilière, démarchage, droit de rétractation et médiation." }
      ]
    },
    {
      icon: <Scale className="w-6 h-6 text-coral-strong" aria-hidden="true" />,
      title: "Expertise juridique appliquée à la transaction immobilière",
      modules: [
        { name: "Propriété, usufruit et démembrement", duration: "3 h 30" },
        { name: "Couple, régimes matrimoniaux et vente immobilière", duration: "3 h 30" },
        { name: "Successions, indivision et vente immobilière", duration: "3 h 30" },
        { name: "Majeurs protégés et transactions immobilières", duration: "3 h 30" },
        { name: "Actualité juridique immobilière", duration: "3 h 30" }
      ]
    },
    {
      icon: <Home className="w-6 h-6 text-coral-strong" aria-hidden="true" />,
      title: "Transaction vente",
      modules: [
        { name: "Prospection et développement d'un portefeuille clients", duration: "7 h", description: "Maîtriser les techniques de prospection immobilière, identifier de nouvelles opportunités commerciales et développer durablement son portefeuille de vendeurs et d'acquéreurs." },
        { name: "Découverte vendeur et acquéreur", duration: "3 h 30", description: "Conduire efficacement les entretiens de découverte, identifier les motivations et les besoins des clients et adapter son accompagnement à leur projet immobilier." },
        { name: "Mandats de vente : réglementation et rédaction", duration: "7 h", description: "Comprendre les différents types de mandats, maîtriser les mentions obligatoires et les clauses essentielles, et sécuriser leur rédaction conformément à la réglementation applicable." },
        { name: "Techniques de négociation immobilière", duration: "7 h", description: "Développer ses compétences en négociation commerciale, maîtriser le traitement des objections, conduire les échanges entre vendeurs et acquéreurs et favoriser la conclusion des transactions." },
        { name: "Offres d'achat et compromis de vente", duration: "7 h", description: "Maîtriser les étapes de la négociation et de la contractualisation, comprendre les engagements des parties et sécuriser la rédaction des offres d'achat et des avant-contrats." },
        { name: "Diagnostics et documents obligatoires (loi ALUR)", duration: "3 h 30", description: "Identifier les diagnostics techniques et les documents nécessaires à la vente, comprendre les obligations d'information du vendeur et anticiper les risques juridiques." },
        { name: "Transaction immobilière dans le neuf et l'ancien", duration: "7 h", description: "Identifier les spécificités juridiques et commerciales des transactions immobilières dans le neuf et dans l'ancien afin d'adapter son conseil et son accompagnement." },
        { name: "Fondamentaux de la promotion immobilière", duration: "7 h", description: "Comprendre les principales étapes d'une opération de promotion immobilière, ses acteurs, son environnement juridique et ses modalités de commercialisation." }
      ]
    },
    {
      icon: <KeyRound className="w-6 h-6 text-coral-strong" aria-hidden="true" />,
      title: "Transaction location et gestion",
      modules: [
        { name: "Les différents baux : d'habitation, civil et mixte", duration: "7 h", description: "Identifier les différents contrats de location, comprendre leurs régimes juridiques respectifs et maîtriser les principales règles relatives à leur rédaction, leur exécution et leur résiliation." },
        { name: "Mandat de location : réglementation et rédaction", duration: "3 h 30", description: "Maîtriser les obligations du mandataire, les mentions obligatoires du mandat de location et les règles relatives aux honoraires afin de sécuriser la relation contractuelle avec le bailleur." },
        { name: "Encadrement des loyers", duration: "3 h 30", description: "Comprendre les différents dispositifs d'encadrement des loyers, identifier leurs champs d'application et maîtriser les règles de fixation et de révision des loyers." },
        { name: "Mise en location : obligations du bailleur et du professionnel", duration: "7 h", description: "Maîtriser les différentes étapes de la mise en location, de la sélection des candidats à la signature du bail, en intégrant les obligations d'information, les diagnostics, les garanties locatives et la prévention des risques juridiques." },
        { name: "Fondamentaux de la gestion locative", duration: "7 h", description: "Comprendre les missions du gestionnaire immobilier, maîtriser les principales obligations liées au suivi des baux, à la gestion des loyers et des charges, aux relations locatives et aux incidents de paiement." }
      ]
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const openLegalModal = (type: 'legal' | 'privacy' | 'cgv') => {
    setLegalModalType(type);
    setShowLegalModal(true);
  };

  const primaryButton =
    'inline-flex items-center justify-center gap-2 rounded-full bg-coral-strong px-6 py-3 font-inter font-semibold text-white shadow-sm shadow-coral/20 transition-[background-color,box-shadow,transform] duration-150 hover:bg-[#BF2229] hover:shadow-md active:scale-[0.96]';
  const secondaryButton =
    'inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-inter font-semibold text-navy ring-1 ring-inset ring-navy/20 transition-[background-color,box-shadow,transform] duration-150 hover:bg-gray-50 hover:ring-navy/40 active:scale-[0.96]';
  const eyebrow =
    'inline-flex items-center gap-2 rounded-full bg-coral-soft px-4 py-1.5 font-inter text-sm font-semibold text-coral-strong ring-1 ring-inset ring-coral/20';
  const sectionTitle = 'font-poppins text-3xl lg:text-4xl font-bold tracking-tight text-navy';
  const card = 'rounded-3xl bg-white ring-1 ring-black/5 shadow-[0_1px_2px_rgba(20,38,83,0.04),0_8px_24px_-12px_rgba(20,38,83,0.12)]';
  const inputClass =
    'w-full rounded-xl border border-gray-300 bg-white px-4 py-3 font-inter text-base text-gray-800 placeholder-gray-500 transition-[border-color,box-shadow] duration-150 hover:border-gray-400 focus:border-coral-strong focus:outline-none focus:ring-4 focus:ring-coral/15';

  return (
    <div className="min-h-screen bg-white">
      {/* En-tête */}
      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between gap-6 px-6">
          <a href="#accueil" className="flex items-center gap-3 rounded-lg">
            <img src="/Logo AD.png" alt="" className="h-10 w-10 rounded-lg object-cover outline outline-1 -outline-offset-1 outline-black/10" />
            <span className="sr-only font-poppins text-lg font-semibold text-navy sm:not-sr-only">AD Formation</span>
          </a>
          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-1 font-inter text-sm font-medium text-gray-600">
              {[
                ['#formations', 'Formations'],
                ['#qualiopi', 'Qualiopi'],
                ['#methodologie', 'Méthodologie'],
                ['#temoignages', 'Témoignages'],
                ['#contact', 'Contact'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="rounded-full px-3 py-2 transition-colors duration-150 hover:bg-gray-100 hover:text-navy">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href="#contact" className={`${primaryButton} whitespace-nowrap px-5 py-2.5 text-sm`}>
            Demander un devis
          </a>
        </div>
      </header>

      <main>
        {/* Accueil */}
        <section id="accueil" className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-coral/10 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 left-[-10%] h-[28rem] w-[28rem] rounded-full bg-navy/5 blur-3xl" />
          <div className="relative max-w-7xl mx-auto grid items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24">
            <div className="lg:col-span-7">
              <p className={eyebrow}>
                <Award className="h-4 w-4" aria-hidden="true" />
                Organisme de formation certifié Qualiopi
              </p>
              <h1 className="mt-6 font-poppins text-4xl font-bold leading-[1.1] tracking-tight text-navy sm:text-5xl">
                Formations juridiques et immobilières certifiées
              </h1>
              <p className="mt-6 max-w-2xl font-inter text-lg leading-relaxed text-gray-700">
                Transmettre la rigueur juridique et la passion de l'immobilier aux professionnels d'aujourd'hui et de demain.
              </p>
              <div className="mt-6 max-w-2xl space-y-3 font-inter text-base leading-relaxed text-gray-600">
                <p>
                  AD Formation accompagne les professionnels de l'immobilier dans leurs obligations de formation continue et propose des parcours de formation initiale adaptés aux nouveaux entrants, sous réserve des évolutions réglementaires à venir.
                </p>
                <p>
                  AD Formation est à vos côtés dans la maîtrise des différentes étapes de la transaction vente, de la transaction location et de la gestion locative, de la prospection à la conclusion de la transaction.
                </p>
                <p>
                  Les formations associent techniques commerciales, connaissances juridiques et mises en situation concrètes.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#contact" className={primaryButton}>
                  Demander un devis
                </a>
                <a href="/Catalogue AD Formation.pdf" download className={secondaryButton}>
                  <Download className="h-5 w-5" aria-hidden="true" />
                  Télécharger le catalogue (PDF)
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className={`${card} p-6 sm:p-8`}>
                <img
                  src="/Logo AD.png"
                  alt="Logo AD Formation"
                  className="mx-auto h-40 w-40 rounded-2xl object-cover outline outline-1 -outline-offset-1 outline-black/10"
                />
                <ul className="mt-8 divide-y divide-gray-100">
                  <li className="flex items-center gap-4 py-4">
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-coral-soft">
                      <Users className="h-5 w-5 text-coral-strong" aria-hidden="true" />
                    </span>
                    <span className="font-inter text-gray-700">
                      <strong className="font-poppins text-xl font-bold text-navy">+800</strong> apprenants formés
                    </span>
                  </li>
                  <li className="flex items-center gap-4 py-4">
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-coral-soft">
                      <Award className="h-5 w-5 text-coral-strong" aria-hidden="true" />
                    </span>
                    <span className="font-inter text-gray-700">Certification Qualiopi n° QUA008379</span>
                  </li>
                  <li className="flex items-center gap-4 py-4">
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-coral-soft">
                      <Clock className="h-5 w-5 text-coral-strong" aria-hidden="true" />
                    </span>
                    <span className="font-inter text-gray-700">En présentiel ou à distance, en journée ou demi-journée</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* À propos */}
        <section id="a-propos" className="bg-coral-soft py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">
              <div className="flex-shrink-0">
                <img
                  src="/photo Anne Delaigue.jpg"
                  alt="Portrait d'Anne Delaigue, formatrice indépendante en immobilier"
                  className="h-56 w-56 rounded-full object-cover shadow-lg ring-8 ring-white lg:h-72 lg:w-72"
                />
              </div>
              <div className="flex-1">
                <h2 className={sectionTitle}>Anne Delaigue, formatrice indépendante</h2>
                <p className="mt-6 font-inter text-lg leading-relaxed text-gray-700">
                  Ancienne avocate devenue responsable d'agence immobilière, j'accompagne depuis plus de 4 ans des étudiants et des professionnels en reconversion vers l'excellence immobilière. Ma double expertise juridique et opérationnelle me permet d'offrir une formation complète, alliant théorie rigoureuse et pratique terrain.
                </p>
                <button
                  type="button"
                  onClick={() => setShowExpandedBio(!showExpandedBio)}
                  aria-expanded={showExpandedBio}
                  className="mt-3 inline-flex items-center gap-1 rounded-md font-inter font-semibold text-coral-strong underline decoration-1 underline-offset-4 transition-colors duration-150 hover:text-[#BF2229]"
                >
                  {showExpandedBio ? 'Réduire' : 'En savoir plus sur mon parcours'}
                  <ChevronDown className={`h-4 w-4 transition-transform duration-150 ${showExpandedBio ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {showExpandedBio && (
                  <div className="mt-6 space-y-4 rounded-2xl border-l-4 border-coral bg-white p-6 font-inter text-base leading-relaxed text-gray-700">
                    <p>
                      Mon parcours professionnel m'a menée du barreau aux agences immobilières, me donnant une vision unique du secteur. Après plusieurs années d'exercice en tant qu'avocate, j'ai choisi de devenir responsable d'agence immobilière en région parisienne.
                    </p>
                    <p>
                      Cette transition m'a permis de comprendre les défis quotidiens des professionnels de l'immobilier et d'identifier les lacunes de formation les plus critiques. C'est cette expérience concrète qui nourrit aujourd'hui mes formations, rendant chaque session pertinente et applicable immédiatement.
                    </p>
                    <p>
                      Je crois fermement que la culture du droit immobilier s'acquiert en ancrant des réflexes professionnels. Mon objectif est de garantir aux apprenants un niveau de compétences et de professionnalisme à la hauteur des exigences du métier.
                    </p>
                    <p>
                      Ma pédagogie s'appuie sur des méthodes actives : études de cas réels, jeux de rôle, simulations d'entretiens clients... Le but étant de créer un environnement d'apprentissage stimulant où chaque participant développe sa confiance professionnelle tout en maîtrisant les aspects techniques et juridiques indispensables.
                    </p>
                  </div>
                )}
                <ul className="mt-8 flex flex-wrap gap-3">
                  {['Double expertise Avocat / Immobilier', "+4 ans d'enseignement", 'Méthodes actives & ludopédagogie'].map((item) => (
                    <li key={item} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-inter text-sm font-medium text-navy ring-1 ring-black/5">
                      <CheckCircle className="h-4 w-4 text-coral-strong" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Formations */}
        <section id="formations" className="bg-gray-50 py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className={sectionTitle}>Nos formations</h2>
              <p className="mt-4 font-inter text-lg text-gray-600">
                Quatre domaines de formation pour les professionnels de l'immobilier.
              </p>
            </div>
            <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
              {formations.map((formation, index) => (
                <div key={index} className={`${card} flex flex-col p-5 sm:p-8`}>
                  <div className="mb-6 flex items-center gap-4 lg:min-h-[4.5rem]">
                    <span className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl ${index === 0 || index === 3 ? 'bg-coral-soft' : 'bg-navy/5'}`}>
                      {formation.icon}
                    </span>
                    <h3 className="font-poppins text-lg font-semibold leading-snug text-navy sm:text-xl">
                      {formation.title}
                    </h3>
                  </div>
                  <ul className="divide-y divide-gray-100 border-y border-gray-100">
                    {formation.modules.map((module, moduleIndex) => {
                      const key = `${index}-${moduleIndex}`;
                      const isOpen = openModule === key;
                      const header = (
                        <>
                          <CheckCircle className="h-5 w-5 flex-shrink-0 text-coral-strong" aria-hidden="true" />
                          <span className="flex-1 font-inter text-[15px] font-semibold text-gray-800 sm:text-base">{module.name}</span>
                          <span className="w-14 flex-shrink-0 whitespace-nowrap rounded-full bg-gray-100 py-1 text-center font-inter text-xs font-semibold tabular-nums text-navy sm:w-16">
                            {module.duration}
                          </span>
                          <span className="w-5 flex-shrink-0" aria-hidden="true">
                            {module.description && (
                              <ChevronDown className={`h-5 w-5 text-gray-500 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`} />
                            )}
                          </span>
                        </>
                      );
                      return (
                        <li key={moduleIndex}>
                          {module.description ? (
                            <button
                              type="button"
                              onClick={() => setOpenModule(isOpen ? null : key)}
                              aria-expanded={isOpen}
                              className="flex w-full items-center gap-2 rounded-lg py-3 text-left transition-colors duration-150 hover:bg-gray-50 sm:gap-3"
                            >
                              {header}
                            </button>
                          ) : (
                            <div className="flex items-center gap-2 py-3 sm:gap-3">{header}</div>
                          )}
                          {module.description && isOpen && (
                            <p className="pb-4 pl-7 pr-2 font-inter text-sm leading-relaxed text-gray-600 sm:pl-8 sm:pr-6">
                              {module.description}
                            </p>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  {formation.note && (
                    <p className="mt-auto pt-6 font-inter text-sm font-medium text-navy">
                      {formation.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-6 text-center font-inter text-sm text-gray-600">
              Ouvrez une formation pour en afficher le détail.
            </p>
            <div className="mx-auto mt-12 max-w-3xl rounded-2xl bg-white p-6 ring-1 ring-black/5 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-coral-soft">
                  <Clock className="h-5 w-5 text-coral-strong" aria-hidden="true" />
                </span>
                <div className="space-y-2 font-inter leading-relaxed text-gray-600">
                  <p>
                    <strong className="text-navy">Formations sur mesure</strong>, en présentiel ou à distance, organisées en journée ou demi-journée. Devis personnalisé sur demande.
                  </p>
                  <p>
                    Sessions organisées principalement en intra-entreprise, selon les disponibilités, avec un délai de programmation généralement de quatre semaines. Des sessions inter-entreprises peuvent également être proposées sur demande.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8 text-center">
              <a href="/Catalogue AD Formation.pdf" download className={secondaryButton}>
                <Download className="h-5 w-5" aria-hidden="true" />
                Télécharger le catalogue complet (PDF)
              </a>
            </div>
          </div>
        </section>

        {/* Certification */}
        <section id="qualiopi" className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col items-center gap-10 rounded-3xl bg-gray-50 p-8 ring-1 ring-black/5 lg:flex-row lg:gap-16 lg:p-12">
              <div className="flex-shrink-0 rounded-2xl bg-white p-6 ring-1 ring-black/5">
                <img
                  src="/LogoQualiopi-150dpi-AvecMarianne.png"
                  alt="Logo Qualiopi, processus certifié, République française"
                  className="h-28 w-auto lg:h-32"
                />
              </div>
              <div className="flex-1">
                <h2 className={sectionTitle}>Organisme certifié Qualiopi</h2>
                <p className="mt-4 font-inter text-lg text-gray-700">
                  <strong className="text-navy">Certification n° QUA008379</strong> – actions de formation
                </p>
                <p className="mt-4 font-inter leading-relaxed text-gray-600">
                  Notre organisme respecte les exigences qualité du référentiel national Qualiopi et répond aux obligations de formation continue (loi ALUR) prises en compte pour le <strong className="text-navy">renouvellement des cartes professionnelles T, G et S</strong>.
                </p>
                <div className="mt-8">
                  <a href="/nouveau Qualiopi AD.pdf" download className={secondaryButton}>
                    <Download className="h-5 w-5" aria-hidden="true" />
                    Télécharger le certificat Qualiopi
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Méthodologie & valeurs */}
        <section id="methodologie" className="bg-gray-50 py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className={sectionTitle}>Méthodologie & valeurs</h2>
                <div className="mt-6 space-y-4 font-inter text-lg leading-relaxed text-gray-600">
                  <p>
                    Nos formations privilégient les méthodes actives et la pédagogie inductive, plaçant les apprenants au cœur de l'expérience. Chaque session combine théorie juridique solide et cas pratiques issus du terrain immobilier.
                  </p>
                  <p>
                    L'interactivité, les jeux de rôles et les études de cas réels permettent une assimilation durable des connaissances et développent la confiance professionnelle.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowExpandedMethodology(!showExpandedMethodology)}
                  aria-expanded={showExpandedMethodology}
                  className="mt-3 inline-flex items-center gap-1 rounded-md font-inter font-semibold text-coral-strong underline decoration-1 underline-offset-4 transition-colors duration-150 hover:text-[#BF2229]"
                >
                  {showExpandedMethodology ? 'Réduire' : 'En savoir plus sur notre approche'}
                  <ChevronDown className={`h-4 w-4 transition-transform duration-150 ${showExpandedMethodology ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {showExpandedMethodology && (
                  <div className="mt-6 rounded-2xl border-l-4 border-coral bg-white p-6">
                    <h3 className="font-poppins font-semibold text-navy">Notre approche pédagogique en détail</h3>
                    <dl className="mt-4 space-y-4 font-inter text-sm leading-relaxed text-gray-600">
                      {[
                        ['🎯 Méthodes actives', "Fini les cours magistraux ! Nos formations privilégient l'apprentissage par l'action : simulations de négociations, rédaction collaborative de mandats, analyse de jurisprudences récentes."],
                        ['🎭 Jeux de rôles professionnels', 'Mise en situation réelle avec des scénarios inspirés de cas vécus : entretiens clients difficiles, gestion de conflits locatifs, négociations complexes.'],
                        ['📚 Études de cas authentiques', "Analyse d'affaires réelles anonymisées, décryptage de décisions de justice récentes, étude de contrats types et de leurs pièges juridiques."],
                        ['🤝 Accompagnement personnalisé', 'Suivi post-formation et feedback à J+90.'],
                      ].map(([term, desc]) => (
                        <div key={term}>
                          <dt className="font-semibold text-navy">{term}</dt>
                          <dd className="mt-1">{desc}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className={`${card} p-8 text-center`}>
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-coral-soft">
                    <Users className="h-7 w-7 text-coral-strong" aria-hidden="true" />
                  </span>
                  <p className="mt-5 font-poppins text-4xl font-bold tabular-nums text-navy">+800</p>
                  <p className="mt-1 font-inter text-gray-600">Apprenants formés</p>
                </div>
                <div className={`${card} p-8 text-center`}>
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-coral-soft">
                    <Award className="h-7 w-7 text-coral-strong" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-poppins text-lg font-semibold text-navy">Certification Qualiopi</h3>
                  <p className="mt-2 font-inter text-sm text-gray-600">
                    Organisme certifié pour la qualité de ses actions de formation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Témoignages */}
        <section id="temoignages" className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className={`${sectionTitle} text-center`}>Témoignages</h2>
            <div className="relative mx-auto mt-14 max-w-4xl">
              <figure className="rounded-3xl bg-gray-50 px-6 py-10 ring-1 ring-black/5 sm:px-16 lg:py-14" aria-live="polite">
                <div className="flex items-center justify-center gap-1" aria-label={`Note : ${testimonials[currentTestimonial].rating} sur 5`} role="img">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current text-coral" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-6 flex min-h-[8rem] items-center justify-center text-center font-inter text-lg leading-relaxed text-gray-700">
                  <p>« {testimonials[currentTestimonial].content.trim()} »</p>
                </blockquote>
                <figcaption className="mt-6 text-center font-inter">
                  <span className="block font-semibold text-navy">{testimonials[currentTestimonial].name}</span>
                  <span className="block text-sm text-gray-600">{testimonials[currentTestimonial].role}</span>
                </figcaption>
              </figure>
              <div className="mt-6 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={prevTestimonial}
                  aria-label="Témoignage précédent"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy ring-1 ring-black/10 transition-[background-color,transform] duration-150 hover:bg-gray-50 active:scale-[0.96]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <div className="flex items-center">
                  {testimonials.map((t, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setCurrentTestimonial(index)}
                      aria-label={`Afficher le témoignage de ${t.name}`}
                      aria-current={index === currentTestimonial}
                      className="flex h-8 w-6 items-center justify-center"
                    >
                      <span className={`block h-2.5 rounded-full transition-[width,background-color] duration-150 ${index === currentTestimonial ? 'w-5 bg-coral-strong' : 'w-2.5 bg-gray-300'}`} />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={nextTestimonial}
                  aria-label="Témoignage suivant"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy ring-1 ring-black/10 transition-[background-color,transform] duration-150 hover:bg-gray-50 active:scale-[0.96]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Contact & devis */}
        <section id="contact" className="bg-gray-50 py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className={eyebrow}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contactez-nous
              </p>
              <h2 className={`${sectionTitle} mt-5`}>Contact & devis</h2>
            </div>
            <div className="mt-14 grid items-start gap-8 lg:grid-cols-5">
              <form
                id="contactForm"
                action="https://formsubmit.co/adformation.conseil.audit@gmail.com"
                method="POST"
                className={`${card} min-w-0 space-y-6 p-6 sm:p-8 lg:col-span-3`}
              >
                <input type="hidden" name="_subject" value="Nouvelle demande de contact - AD Formation" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_next" value="https://adformation.pro" />
                <h3 className="font-poppins text-xl font-semibold text-navy">
                  Définissons ensemble la solution la plus adaptée à votre situation
                </h3>
                <div>
                  <label htmlFor="name" className="mb-2 block font-inter text-sm font-semibold text-gray-800">
                    Nom complet <span className="text-coral-strong" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={inputClass}
                    placeholder="Prénom Nom"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block font-inter text-sm font-semibold text-gray-800">
                    Email <span className="text-coral-strong" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={inputClass}
                    placeholder="nom@exemple.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block font-inter text-sm font-semibold text-gray-800">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`${inputClass} resize-y`}
                    placeholder="Décrivez vos besoins de formation..."
                  />
                </div>
                <div className="flex items-start gap-3 rounded-2xl bg-coral-soft p-4">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-coral-strong" aria-hidden="true" />
                  <div className="font-inter text-sm">
                    <p className="font-semibold text-gray-800">Réponse garantie sous 72h</p>
                    <p className="mt-1 text-gray-600">Devis personnalisé • Conseils gratuits • Sans engagement</p>
                  </div>
                </div>
                <button type="submit" className={`${primaryButton} w-full py-4`}>
                  <Mail className="h-5 w-5" aria-hidden="true" />
                  Envoyer ma demande
                </button>
              </form>

              <div className={`${card} min-w-0 p-6 sm:p-8 lg:col-span-2`}>
                <h3 className="font-poppins text-xl font-semibold text-navy">Coordonnées</h3>
                <ul className="mt-6 space-y-2">
                  <li>
                    <a href="mailto:adformation.conseil.audit@gmail.com" className="flex items-center gap-4 rounded-2xl p-3 transition-colors duration-150 hover:bg-gray-50">
                      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-coral-soft">
                        <Mail className="h-5 w-5 text-coral-strong" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-inter text-sm text-gray-600">Email</span>
                        <span className="block break-words font-inter text-[15px] font-medium text-gray-800">adformation.conseil.audit<wbr />@gmail.com</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="tel:+33631643660" className="flex items-center gap-4 rounded-2xl p-3 transition-colors duration-150 hover:bg-gray-50">
                      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-coral-soft">
                        <Phone className="h-5 w-5 text-coral-strong" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block font-inter text-sm text-gray-600">Téléphone</span>
                        <span className="block font-inter font-medium tabular-nums text-gray-800">06 31 64 36 60</span>
                      </span>
                    </a>
                  </li>
                  <li className="flex items-center gap-4 p-3">
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-coral-soft">
                      <MapPin className="h-5 w-5 text-coral-strong" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-inter text-sm text-gray-600">Localisation</span>
                      <span className="block font-inter font-medium text-gray-800">Région parisienne</span>
                    </span>
                  </li>
                </ul>
                <div className="mt-6 rounded-2xl bg-gray-50 p-5">
                  <p className="flex items-center gap-2 font-inter font-semibold text-navy">
                    <TrendingUp className="h-5 w-5 text-coral-strong" aria-hidden="true" />
                    Pourquoi nous choisir ?
                  </p>
                  <ul className="mt-3 space-y-2 font-inter text-sm text-gray-700">
                    {['Expertise juridique reconnue', 'Certification Qualiopi', 'Pédagogie personnalisée'].map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 flex-shrink-0 text-coral-strong" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-navy py-10">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-inter text-sm text-gray-300">
            <li>
              <button type="button" onClick={() => openLegalModal('legal')} className="rounded py-1 transition-colors duration-150 hover:text-white focus-visible:outline-white">
                Mentions légales
              </button>
            </li>
            <li>
              <button type="button" onClick={() => openLegalModal('privacy')} className="rounded py-1 transition-colors duration-150 hover:text-white focus-visible:outline-white">
                Politique de confidentialité
              </button>
            </li>
            <li>
              <button type="button" onClick={() => openLegalModal('cgv')} className="rounded py-1 transition-colors duration-150 hover:text-white focus-visible:outline-white">
                CGV
              </button>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/anne-delaigue-502095270"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded py-1 transition-colors duration-150 hover:text-white focus-visible:outline-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
            </li>
          </ul>
          <p className="font-inter text-sm text-gray-300">Copyright © {new Date().getFullYear()} AD Formation</p>
        </div>
      </footer>

      <LegalModal isOpen={showLegalModal} onClose={() => setShowLegalModal(false)} type={legalModalType} />
    </div>
  );
}

export default App;
