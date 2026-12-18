import React from 'react';
import { STITCH_IMAGES } from '../data/lots';
import { FiliereType, UserRole } from '../types/agrow';
import { AgrowLogo } from './ResilientImage';

interface FooterProps {
  onOpenCatalog: (filiere?: 'all' | FiliereType) => void;
  onNavigateSection: (sectionId: string, roleTab?: UserRole) => void;
  onOpenCompliance: (topic: 'froid' | 'ambiant' | 'kbis' | 'paiement') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenCatalog,
  onNavigateSection,
  onOpenCompliance,
}) => {
  return (
    <footer className="relative z-10 border-t border-light-outline-variant/50 bg-light-surface-container-low/60 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-gutter-md lg:px-page-margin py-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <AgrowLogo src={STITCH_IMAGES.logo} className="h-7 w-auto self-start object-contain" />
            <p className="font-body text-body-sm text-light-on-surface-variant max-w-sm text-pretty">
              Place de marché B2B agroalimentaire dédiée aux échanges directs entre fournisseurs de produits périssables
              ou non périssables et acheteurs professionnels.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-gutter-lg">
            <div className="flex flex-col items-start gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface">Plateforme</span>
              <button
                type="button"
                onClick={() => onOpenCatalog('all')}
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors text-left cursor-pointer"
              >
                Filières produits
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('fonctionnement', 'acheteur')}
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors text-left cursor-pointer"
              >
                Espace Acheteur
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('fonctionnement', 'fournisseur')}
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors text-left cursor-pointer"
              >
                Espace Fournisseur
              </button>
            </div>
            <div className="flex flex-col items-start gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface">Logistique</span>
              <button
                type="button"
                onClick={() => onOpenCompliance('froid')}
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors text-left cursor-pointer"
              >
                Chaîne du froid
              </button>
              <button
                type="button"
                onClick={() => onOpenCompliance('ambiant')}
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors text-left cursor-pointer"
              >
                Transport ambiant
              </button>
              <button
                type="button"
                onClick={() => onOpenCatalog('all')}
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors text-left cursor-pointer"
              >
                Suivi des palettes
              </button>
            </div>
            <div className="flex flex-col items-start gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface">Conformité</span>
              <button
                type="button"
                onClick={() => onOpenCompliance('kbis')}
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors text-left cursor-pointer"
              >
                Vérification KBIS
              </button>
              <button
                type="button"
                onClick={() => onOpenCompliance('paiement')}
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors text-left cursor-pointer"
              >
                Paiement sécurisé
              </button>
              <span className="font-body text-body-sm text-light-on-surface-variant">© 2026 AGROW B2B</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
