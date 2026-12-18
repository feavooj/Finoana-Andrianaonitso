import React from 'react';
import { STITCH_IMAGES } from '../data/lots';
import { UserAccount, UserRole } from '../types/agrow';
import { AgrowLogo } from './ResilientImage';

interface NavbarProps {
  activeScreen: 'landing' | 'catalog';
  currentUser: UserAccount | null;
  quoteCount: number;
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: string, roleTab?: UserRole) => void;
  onOpenCompliance: (topic?: 'froid' | 'ambiant' | 'kbis' | 'paiement') => void;
  onOpenAuth: (mode: 'login' | 'register', defaultRole?: UserRole) => void;
  onOpenProWorkspace: () => void;
  onOpenCatalog: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeScreen,
  currentUser,
  quoteCount,
  onNavigateHome,
  onNavigateSection,
  onOpenCompliance,
  onOpenAuth,
  onOpenProWorkspace,
  onOpenCatalog,
}) => {
  return (
    <header className="sticky top-4 z-50 mx-auto max-w-7xl px-gutter-md lg:px-page-margin pt-gutter-md">
      <nav
        aria-label="Navigation principale"
        className="flex items-center justify-between gap-gutter-md rounded-full bg-light-surface-container-lowest/75 backdrop-blur-2xl border border-light-outline-variant/50 px-gutter-lg py-3 shadow-[0_12px_40px_-12px_rgba(24,29,25,0.08)]"
      >
        <button
          type="button"
          onClick={onNavigateHome}
          className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-full shrink-0 cursor-pointer"
          aria-label="AGROW Accueil"
        >
          <AgrowLogo src={STITCH_IMAGES.logo} className="h-8 w-auto object-contain" />
        </button>

        <div className="hidden md:flex items-center gap-gutter-xl">
          <button
            type="button"
            onClick={() => (activeScreen === 'catalog' ? onOpenCatalog() : onNavigateSection('filieres'))}
            className={`font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
              activeScreen === 'catalog'
                ? 'text-light-primary underline underline-offset-4'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Filières
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('fonctionnement', 'fournisseur')}
            className="font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change hover:text-light-on-surface whitespace-nowrap shrink-0 cursor-pointer"
          >
            Fournisseurs
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('fonctionnement', 'acheteur')}
            className="font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change hover:text-light-on-surface whitespace-nowrap shrink-0 cursor-pointer"
          >
            Acheteurs
          </button>
          <button
            type="button"
            onClick={() => onOpenCompliance('froid')}
            className="font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change hover:text-light-on-surface whitespace-nowrap shrink-0 cursor-pointer"
          >
            Traçabilité
          </button>
        </div>

        <div className="flex items-center gap-gutter-sm shrink-0">
          {currentUser ? (
            <>
              <button
                type="button"
                onClick={onOpenCatalog}
                className="hidden sm:inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-surface-container-lowest/75 backdrop-blur-xl border border-light-outline-variant/60 px-gutter-md py-2 text-light-on-surface transition-all duration-state-change ease-state-change hover:bg-light-surface-container-lowest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-md">Catalogue lots</span>
              </button>
              <button
                type="button"
                onClick={onOpenProWorkspace}
                className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-lg py-2.5 text-light-on-primary shadow-[0_8px_24px_-6px_rgba(0,100,60,0.35)] transition-all duration-state-change ease-state-change hover:bg-light-primary-container active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-md truncate max-w-[160px]">
                  {currentUser.companyName}
                </span>
                {quoteCount > 0 && (
                  <span className="font-mono text-mono-sm bg-light-on-primary/20 px-1.5 py-0.5 rounded-full tabular-nums">
                    {quoteCount}
                  </span>
                )}
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="hidden sm:inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-surface-container-lowest/75 backdrop-blur-xl border border-light-outline-variant/60 px-gutter-md py-2 text-light-on-surface transition-all duration-state-change ease-state-change hover:bg-light-surface-container-lowest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-md">Connexion</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('register', 'acheteur')}
                className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-lg py-2.5 text-light-on-primary shadow-[0_8px_24px_-6px_rgba(0,100,60,0.35)] transition-all duration-state-change ease-state-change hover:bg-light-primary-container active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-md">Créer un compte pro</span>
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};
