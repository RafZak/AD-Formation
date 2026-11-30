import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'legal' | 'privacy' | 'cgv';
}

const LegalModal: React.FC<LegalModalProps> = ({ isOpen, onClose, type }) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const root = document.getElementById('root');
    root?.setAttribute('inert', '');
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      root?.removeAttribute('inert');
      document.body.style.overflow = '';
      previous?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const legalContent = (
    <div className="space-y-6">
      
      <div className="space-y-4">
        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Éditeur du site</h3>
          <p className="font-inter text-gray-700">
            <strong>AD Formation</strong><br />
            Anne Delaigue<br />
            Formatrice indépendante<br />
            Email : adformation.conseil.audit@gmail.com<br />
            15, villa Jacques et Jacqueline 94210 LA VARENNE SAINT HILAIRE<br />
            Téléphone : 06 31 64 36 60
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Statut juridique</h3>
          <p className="font-inter text-gray-700">
            Entreprise individuelle<br />
            RCS 488994872<br />
            Numéro NDA 11941223094<br />
            Organisme de formation certifié Qualiopi<br />
            Certification n° QUA008379 - actions de formation
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Hébergement</h3>
          <p className="font-inter text-gray-700">
            Ce site est hébergé par Netlify, Inc.<br />
            2325 3rd Street, Suite 296<br />
            San Francisco, CA 94107, États-Unis
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Propriété intellectuelle</h3>
          <p className="font-inter text-gray-700">
            Tous les contenus présents sur ce site (textes, images, vidéos) sont protégés par le droit d’auteur. Toute reproduction ou diffusion sans autorisation préalable est interdite.
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Responsabilité</h3>
          <p className="font-inter text-gray-700">
            Les informations contenues sur ce site sont aussi précises que possible et le site remis à jour à différentes périodes de l'année, mais peut toutefois contenir des inexactitudes ou des omissions. Si vous constatez une lacune, erreur ou ce qui parait être un dysfonctionnement, merci de bien vouloir le signaler par email.
            Aucune responsabilité ne saurait être engagée pour des actions ou décisions prises par les utilisateurs et les apprenants sur la base des informations fournies sur ce site.

Bien que tous les efforts soient faits pour garantir la précision et la pertinence des informations fournies, l’auteur du site ne saurait être tenu responsable des conséquences directes ou indirectes liées à l’utilisation des informations données ou informations figurant sur ce site. Les utilisateurs et apprenants sont invités à consulter un professionnel agréé pour tout litige ou démarche juridique nécessitant un acte officiel.
          </p>
        </div>
      </div>
       <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Activité du site</h3>
          <p className="font-inter text-gray-700">
            Les services proposés sur ce site sont destinés à fournir des informations générales et pédagogiques sur des formations proposées à destination du public visé. L’objectif est d’accompagner les professionnels en leur offrant un accompagnement sur mesure.
          </p>
        </div>
      <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Protection des données personnelles</h3>
          <p className="font-inter text-gray-700">
            Les données collectées via ce site (formulaires de contact, paiements) sont traitées conformément à la réglementation en vigueur (RGPD). Consultez notre politique de confidentialité pour plus d’informations.
          </p>
        </div>
    </div>
    
  );

  const privacyContent = (
    <div className="space-y-6">
      
      <div className="space-y-4">
         <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Responsable du traitement des données</h3>
          <p className="font-inter text-gray-700">
           Le responsable du traitement des données personnelles collectées sur ce site est :
          </p>
          <ul className="list-disc list-inside font-inter text-gray-700 mt-2 space-y-1">
            <li>Nom : Anne DELAIGUE</li>
            <li>Email : adformation.conseil.audit@gmail.com</li>
            <li>N° SIRET : 488994872</li>
          </ul>
        </div>
        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Collecte des données personnelles</h3>
          <p className="font-inter text-gray-700">
            Nous collectons uniquement les données personnelles que vous nous fournissez volontairement via notre formulaire de contact :
          </p>
          <ul className="list-disc list-inside font-inter text-gray-700 mt-2 space-y-1">
            <li>Nom complet</li>
            <li>Adresse email</li>
            <li>Message (optionnel)</li>
          </ul>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Finalité du traitement</h3>
          <p className="font-inter text-gray-700">
            Vos données personnelles sont utilisées exclusivement pour :
          </p>
          <ul className="list-disc list-inside font-inter text-gray-700 mt-2 space-y-1">
            <li>Répondre à vos demandes de renseignements</li>
            <li>Établir des devis personnalisés</li>
            <li>Vous contacter concernant nos formations</li>
          </ul>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Base légale</h3>
          <p className="font-inter text-gray-700">
            Le traitement de vos données personnelles est basé sur votre consentement libre et éclairé, donné lors de la soumission du formulaire de contact.
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Conservation des données</h3>
          <p className="font-inter text-gray-700">
            Vos données personnelles sont conservées pendant une durée de 3 ans maximum à compter de notre dernier contact, sauf obligation légale contraire.
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Vos droits</h3>
          <p className="font-inter text-gray-700">
            Conformément au RGPD, vous disposez des droits suivants :
          </p>
          <ul className="list-disc list-inside font-inter text-gray-700 mt-2 space-y-1">
            <li>Droit d'accès à vos données personnelles</li>
            <li>Droit de rectification</li>
            <li>Droit à l'effacement</li>
            <li>Droit à la limitation du traitement</li>
            <li>Droit à la portabilité des données</li>
            <li>Droit d'opposition</li>
          </ul>
          <p className="font-inter text-gray-700 mt-2">
            Pour exercer ces droits, contactez-nous à : adformation.conseil.audit@gmail.com
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Sécurité</h3>
          <p className="font-inter text-gray-700">
            Nous mettons en œuvre toutes les mesures techniques et organisationnelles appropriées pour protéger vos données personnelles contre la destruction, la perte, l'altération, la divulgation ou l'accès non autorisés.
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Cookies</h3>
          <p className="font-inter text-gray-700">
            Ce site n'utilise pas de cookies de suivi ou de cookies publicitaires. Seuls les cookies techniques nécessaires au bon fonctionnement du site peuvent être utilisés.
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Contact</h3>
          <p className="font-inter text-gray-700">
            Pour toute question concernant cette politique de confidentialité, vous pouvez nous contacter à :<br />
            <strong>Email :</strong> adformation.conseil.audit@gmail.com<br />
            <strong>Téléphone :</strong> 06 31 64 36 60
          </p>
        </div>
      </div>
    </div>
  );

  const cgvContent = (
    <div className="space-y-6">
      
      <div className="space-y-4">
        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Identité du vendeur</h3>
          <p className="font-inter text-gray-700">
            Nom : Anne DELAIGUE<br />
            SIRET : 488994872<br />
            Email : adformation.conseil.audit@gmail.com<br />
            Adresse : 15, Villa Jacques et Jacqueline – 94210 LA VARENNE SAINT HILAIRE<br />
            Téléphone : 06.31.64.36.60
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Public concerné</h3>
          <p className="font-inter text-gray-700">
            Les présentes conditions générales de vente s'appliquent uniquement aux clients professionnels, à l'exclusion de tout consommateur ou non-professionnel au sens du Code de la consommation.
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Objet</h3>
          <p className="font-inter text-gray-700">
            Les présentes CGV définissent les conditions applicables à la vente de prestations de formation professionnelle dispensées par le formateur.
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Modalités de commande</h3>
          <p className="font-inter text-gray-700">
            Toute prestation fait l'objet d'un devis. La commande devient ferme à réception d'un devis accepté par écrit (signature manuscrite ou validation par email), accompagné, le cas échéant, du paiement exigé à la commande.
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Prix et conditions de règlement</h3>
          <p className="font-inter text-gray-700">
            Les prix sont indiqués en euros. Le règlement intervient selon les modalités prévues au devis (acompte, échelonnement, solde...). En cas de retard de paiement, des pénalités sont exigibles sans rappel, conformément à l'article L441-10 du Code de commerce.
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Déroulement des formations</h3>
          <p className="font-inter text-gray-700">
            Les formations sont réalisées selon les modalités prévues au devis (en présentiel, à distance, dates, durée...). Le formateur se réserve le droit de modifier les contenus pour s'adapter au niveau des participants ou à l'actualité juridique.
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Propriété intellectuelle</h3>
          <p className="font-inter text-gray-700">
            Les supports pédagogiques fournis pendant les formations sont la propriété exclusive du formateur. Toute reproduction, diffusion ou exploitation sans autorisation préalable écrite est interdite.
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Responsabilité</h3>
          <p className="font-inter text-gray-700">
            Le formateur ne saurait être tenu pour responsable des conséquences d'une mauvaise utilisation des contenus dispensés. Sa responsabilité est en tout état de cause limitée au montant de la prestation concernée.
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Annulation / Report</h3>
          <p className="font-inter text-gray-700">
          Toute annulation à l'initiative d'un client doit être notifiée par écrit à l’organisme de
formation ; des frais s’appliquent (voir convention de formation).
          </p>
        </div>

        <div>
          <h3 className="font-poppins text-lg font-semibold text-navy mb-2">Protection des données personnelles</h3>
          <p className="font-inter text-gray-700">
            <strong>Responsable du traitement des données personnelles :</strong><br />
            Nom : Anne DELAIGUE<br />
            Email : adformation.conseil.audit@gmail.com<br />
            SIRET : 488994872
          </p>
          <p className="font-inter text-gray-700 mt-2">
            <strong>Collecte des données :</strong> Les données personnelles collectées sont strictement nécessaires à la gestion administrative et commerciale des formations. Aucune donnée n'est cédée à des tiers.
          </p>
        </div>
      </div>
    </div>
  );

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/40 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5"
      >
        <div className="flex items-center justify-between gap-4 border-b border-gray-100 px-6 py-4">
          <h2 id="legal-modal-title" className="font-poppins text-xl font-semibold text-navy">
            {type === 'legal' ? 'Mentions légales' : type === 'privacy' ? 'Politique de confidentialité' : 'Conditions générales de vente'}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition-colors duration-150 hover:bg-gray-100"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain p-6">
          {type === 'legal' ? legalContent : type === 'privacy' ? privacyContent : cgvContent}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default LegalModal;