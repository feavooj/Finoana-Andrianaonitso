import React from 'react';

export type ComplianceTopic = 'froid' | 'ambiant' | 'kbis' | 'paiement';

interface ComplianceModalProps {
  topic: ComplianceTopic | null;
  onClose: () => void;
  onSelectTopic: (topic: ComplianceTopic) => void;
  onOpenCatalog: () => void;
}

const TOPIC_CONTENT: Record<
  ComplianceTopic,
  {
    title: string;
    subtitle: string;
    icon: string;
    points: string[];
    metric: string;
  }
> = {
  froid: {
    title: 'Traçabilité & Chaîne du froid',
    subtitle: 'Contrôle continu de -18°C à +4°C jusqu’au quai de réception.',
    icon: 'ac_unit',
    metric: '100 % des lots frais horodatés par sonde certifiée',
    points: [
      'Relevé de température obligatoire au départ de la chambre froide fournisseur et au chargement transporteur.',
      'Vérification automatisée des dates limites de consommation (DLC) et agréments sanitaires CE avant mise en ligne.',
      'Archivage des courbes thermiques directement rattaché au bon de livraison numérique.',
    ],
  },
  ambiant: {
    title: 'Transport ambiant & Sec',
    subtitle: 'Flux optimisés pour palettes complètes et panachées (1 à 33 palettes).',
    icon: 'inventory_2',
    metric: 'Expédition moyenne constatée sous 48 h ouvrées',
    points: [
      'Stockage contrôlé en entrepôt sec avec suivi d’hygrométrie et DLUO garantie à la commande.',
      'Choix entre tarif départ producteur (enlèvement par votre transporteur) ou franco de port livré quai.',
      'Contrats d’approvisionnement récurrents ou achats spot avec grilles dégressives automatiques.',
    ],
  },
  kbis: {
    title: 'Vérification KBIS & SIRET sous 24 h',
    subtitle: 'Une place de marché strictement réservée aux acteurs professionnels.',
    icon: 'verified_user',
    metric: '1 420+ fournisseurs et acheteurs contrôlés',
    points: [
      'Contrôle systématique du numéro SIRET, extrait KBIS de moins de 3 mois et numéro de TVA intracommunautaire.',
      'Vérification de solvabilité acheteur et des agréments sanitaires ou certifications (AB, AOP, IFS, BRCGS) côté fournisseur.',
      'Zéro intermédiaire non déclaré : vous contractez directement avec l’opérateur identifié.',
    ],
  },
  paiement: {
    title: 'Paiement sécurisé & Séquestre bancaire',
    subtitle: 'Facturation unifiée à 30 jours fin de mois et encaissements garantis.',
    icon: 'payments',
    metric: 'Séquestre bancaire activé dès validation de commande',
    points: [
      'Les fonds sont cantonnés sur compte séquestre partenaire dès confirmation du bon de commande.',
      'Le virement fournisseur est déclenché automatiquement après signature du bon de livraison conforme.',
      'Centralisation comptable : une seule interface pour vos factures HT, avoirs et justificatifs de TVA.',
    ],
  },
};

export const ComplianceModal: React.FC<ComplianceModalProps> = ({
  topic,
  onClose,
  onSelectTopic,
  onOpenCatalog,
}) => {
  if (!topic) return null;
  const active = TOPIC_CONTENT[topic];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-agrow-ink/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compliance-modal-title"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-2xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/60 p-gutter-lg lg:p-gutter-xl shadow-2xl flex flex-col gap-gutter-lg">
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container">
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                {active.icon}
              </span>
            </div>
            <div className="flex flex-col">
              <h2 id="compliance-modal-title" className="font-display text-headline-md text-light-on-surface">
                {active.title}
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">{active.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre de conformité"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Topic Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-full bg-light-surface-container-high p-1">
          {(Object.keys(TOPIC_CONTENT) as ComplianceTopic[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => onSelectTopic(key)}
              className={`rounded-full px-3.5 py-1.5 font-label text-label-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                key === topic
                  ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {key === 'froid'
                ? 'Chaîne du froid'
                : key === 'ambiant'
                ? 'Transport ambiant'
                : key === 'kbis'
                ? 'Vérification KBIS'
                : 'Paiement sécurisé'}
            </button>
          ))}
        </div>

        <div className="rounded-lg bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-md">
          <span className="font-mono text-mono-md text-light-primary font-semibold">{active.metric}</span>
          <ul className="flex flex-col gap-gutter-sm">
            {active.points.map((pt) => (
              <li key={pt} className="flex items-start gap-gutter-sm text-light-on-surface">
                <span className="material-symbols-outlined text-title-md text-light-primary mt-0.5" aria-hidden="true">
                  check_circle
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-gutter-sm">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-light-surface-container-low px-gutter-lg py-2.5 font-label text-label-md text-light-on-surface hover:bg-light-surface-container-high cursor-pointer"
          >
            Fermer
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCatalog();
            }}
            className="rounded-full bg-light-primary px-gutter-lg py-2.5 font-label text-label-md text-light-on-primary hover:bg-light-primary-container cursor-pointer"
          >
            Parcourir les lots vérifiés
          </button>
        </div>
      </div>
    </div>
  );
};
