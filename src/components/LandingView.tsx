import React from 'react';
import { STITCH_IMAGES } from '../data/lots';
import { AgrowLot, FiliereType, UserRole } from '../types/agrow';
import { ResilientImage } from './ResilientImage';

interface LandingViewProps {
  featuredLot: AgrowLot;
  activeRoleTab: UserRole;
  onChangeRoleTab: (role: UserRole) => void;
  onOpenAuth: (mode: 'login' | 'register', defaultRole?: UserRole) => void;
  onOpenCatalog: (filiereFilter?: 'all' | FiliereType) => void;
  onSelectLot: (lot: AgrowLot) => void;
  onOpenProWorkspace: (initialTab?: 'publish' | 'quotes') => void;
  isAuthenticated: boolean;
}

export const LandingView: React.FC<LandingViewProps> = ({
  featuredLot,
  activeRoleTab,
  onChangeRoleTab,
  onOpenAuth,
  onOpenCatalog,
  onSelectLot,
  onOpenProWorkspace,
  isAuthenticated,
}) => {
  const handleRoleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, current: UserRole) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next: UserRole = current === 'acheteur' ? 'fournisseur' : 'acheteur';
      onChangeRoleTab(next);
      const nextId = next === 'acheteur' ? 'tab-acheteur' : 'tab-fournisseur';
      document.getElementById(nextId)?.focus();
    }
  };

  return (
    <main id="top" className="relative z-10 mx-auto max-w-7xl px-gutter-md lg:px-page-margin">
      {/* Hero Section */}
      <section className="py-12 lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center gap-gutter-sm rounded-full bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant/60 px-gutter-md py-1.5 text-light-primary shadow-sm"
              >
                <span className="inline-block h-2 w-2 rounded-full bg-agrow-leaf" aria-hidden="true" />
                <span className="font-label text-label-md">Plateforme B2B agroalimentaire</span>
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Reliez fournisseurs et acheteurs, du frais au sec.
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              AGROW connecte directement les producteurs et grossistes de denrées périssables et non périssables aux
              acheteurs professionnels, avec traçabilité thermique et tarifs négociés à la palette.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() =>
                  isAuthenticated ? onOpenProWorkspace('quotes') : onOpenAuth('register', 'acheteur')
                }
                className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-xl py-3.5 text-light-on-primary shadow-[0_8px_24px_-6px_rgba(0,100,60,0.35)] transition-all duration-state-change ease-state-change hover:bg-light-primary-container active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-lg">
                  {isAuthenticated ? 'Accéder à mon espace pro' : 'Créer un compte pro'}
                </span>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => onOpenCatalog('all')}
                className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-surface-container-lowest/75 backdrop-blur-xl border border-light-outline-variant/60 px-gutter-xl py-3.5 text-light-on-surface shadow-[0_8px_24px_-8px_rgba(24,29,25,0.08)] transition-all duration-state-change ease-state-change hover:bg-light-surface-container-lowest active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-lg">Explorer les filières</span>
              </button>
            </div>

            {/* Key Metrics Strip */}
            <div className="grid grid-cols-3 gap-gutter-md pt-gutter-lg border-t border-light-outline-variant/50">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">1 420+</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">Fournisseurs agréés</span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">0°C / +4°C</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">Suivi chaîne du froid</span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">48 h</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">Expédition moyenne</span>
              </div>
            </div>
          </div>

          {/* Hero Liquid Glass Showcase */}
          <div className="lg:col-span-6">
            <div className="relative rounded-xl bg-light-surface-container-lowest/60 backdrop-blur-xl border border-light-outline-variant/50 p-gutter-sm shadow-[0_24px_60px_-15px_rgba(24,29,25,0.14)]">
              <ResilientImage
                src={STITCH_IMAGES.hero}
                alt="Produits agroalimentaires frais et secs sélectionnés sur AGROW"
                className="w-full h-80 lg:h-[440px] object-cover rounded-lg"
                fallbackTitle="Sélection AGROW Frais & Sec"
                fallbackIcon="agriculture"
              />

              {/* Floating Liquid Glass Live Lot Card */}
              <button
                type="button"
                onClick={() => onSelectLot(featuredLot)}
                className="w-full text-left mt-gutter-sm lg:mt-0 lg:w-auto lg:absolute lg:bottom-gutter-lg lg:left-gutter-lg lg:right-gutter-lg rounded-lg bg-light-surface-container-lowest/85 backdrop-blur-2xl border border-light-outline-variant/50 p-gutter-md shadow-[0_12px_40px_-12px_rgba(24,29,25,0.12)] transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
                aria-label={`Voir le lot ${featuredLot.title} (${featuredLot.code})`}
              >
                <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                  <div className="flex items-center gap-gutter-md">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container">
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                        ac_unit
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-gutter-sm">
                        <span className="font-title text-title-md text-light-on-surface text-balance">
                          {featuredLot.title} · {featuredLot.code}
                        </span>
                      </div>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {featuredLot.supplierName} · {featuredLot.availabilityLabel}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-gutter-md">
                    <span
                      role="status"
                      className="inline-flex items-center gap-1.5 rounded-full bg-light-secondary-container px-3 py-1 text-light-on-secondary-container whitespace-nowrap shrink-0"
                    >
                      <span className="font-label text-label-sm">{featuredLot.badgeText}</span>
                    </span>
                    <div className="flex flex-col items-end">
                      <span className="font-mono text-mono-md text-light-primary tabular-nums whitespace-nowrap">
                        {featuredLot.basePricePerUnit.toFixed(2).replace('.', ',')} € / {featuredLot.unitLabel}
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                        {featuredLot.availablePallets} palettes disp.
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filières Section: Périssables vs Non Périssables */}
      <section id="filieres" className="py-12 lg:py-section">
        <div className="flex flex-col gap-gutter-sm mb-gutter-xl max-w-2xl">
          <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
            Deux filières, une maîtrise totale.
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Chaque catégorie dispose de ses propres critères sanitaires, unités de conditionnement et flux logistiques
            dédiés.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
          {/* Card Périssables */}
          <article className="flex flex-col justify-between gap-gutter-lg h-full rounded-xl bg-light-surface-container-lowest/75 backdrop-blur-xl border border-light-outline-variant/40 p-gutter-lg shadow-[0_12px_40px_-12px_rgba(24,29,25,0.08)]">
            <div className="flex flex-col gap-gutter-md">
              <div className="overflow-hidden rounded-lg">
                <ResilientImage
                  src={STITCH_IMAGES.perishable}
                  alt="Filière produits périssables sous chaîne du froid"
                  className="w-full h-56 object-cover"
                  fallbackTitle="Filière Frais & Périssables"
                  fallbackIcon="ac_unit"
                />
              </div>
              <div className="flex items-center justify-between gap-gutter-sm">
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 rounded-full bg-light-secondary-container px-3 py-1 text-light-on-secondary-container"
                >
                  <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                    ac_unit
                  </span>
                  <span className="font-label text-label-sm">Chaîne du froid · -18°C à +4°C</span>
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">DLC suivie</span>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-md text-light-on-surface">Lots Périssables &amp; Frais</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Fruits, légumes, produits laitiers, viandes et produits de la mer expédiés en flux tendu sous
                  température dirigée.
                </p>
              </header>
              <ul className="flex flex-col gap-gutter-sm pt-gutter-xs">
                <li className="flex items-center gap-gutter-sm text-light-on-surface">
                  <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                    check_circle
                  </span>
                  <span className="font-body text-body-sm">
                    Certificats sanitaires et DLC vérifiés avant mise en ligne
                  </span>
                </li>
                <li className="flex items-center gap-gutter-sm text-light-on-surface">
                  <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                    check_circle
                  </span>
                  <span className="font-body text-body-sm">
                    Transport frigorifique suivi jusqu&apos;au quai de réception
                  </span>
                </li>
              </ul>
            </div>
            <footer className="flex items-center gap-gutter-sm pt-gutter-sm">
              <button
                type="button"
                onClick={() => onOpenCatalog('perishable')}
                className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-lg py-2.5 text-light-on-primary transition-colors duration-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-md">Accéder aux lots frais</span>
              </button>
            </footer>
          </article>

          {/* Card Non Périssables */}
          <article className="flex flex-col justify-between gap-gutter-lg h-full rounded-xl bg-light-surface-container-lowest/75 backdrop-blur-xl border border-light-outline-variant/40 p-gutter-lg shadow-[0_12px_40px_-12px_rgba(24,29,25,0.08)]">
            <div className="flex flex-col gap-gutter-md">
              <div className="overflow-hidden rounded-lg">
                <ResilientImage
                  src={STITCH_IMAGES.nonPerishable}
                  alt="Filière produits non périssables et épicerie sèche"
                  className="w-full h-56 object-cover"
                  fallbackTitle="Filière Secs & Non Périssables"
                  fallbackIcon="inventory_2"
                />
              </div>
              <div className="flex items-center justify-between gap-gutter-sm">
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 px-3 py-1 text-light-primary"
                >
                  <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                    inventory_2
                  </span>
                  <span className="font-label text-label-sm">Ambiant · DLUO longue</span>
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  1 à 33 palettes
                </span>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Lots Non Périssables &amp; Secs
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Céréales, huiles, conserves, légumineuses et boissons disponibles en palettes complètes ou panachées
                  avec tarifs dégressifs.
                </p>
              </header>
              <ul className="flex flex-col gap-gutter-sm pt-gutter-xs">
                <li className="flex items-center gap-gutter-sm text-light-on-surface">
                  <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                    check_circle
                  </span>
                  <span className="font-body text-body-sm">
                    Contrats d&apos;approvisionnement récurrents ou achats ponctuels
                  </span>
                </li>
                <li className="flex items-center gap-gutter-sm text-light-on-surface">
                  <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                    check_circle
                  </span>
                  <span className="font-body text-body-sm">
                    Grilles tarifaires dégressives selon le volume commandé
                  </span>
                </li>
              </ul>
            </div>
            <footer className="flex items-center gap-gutter-sm pt-gutter-sm">
              <button
                type="button"
                onClick={() => onOpenCatalog('non-perishable')}
                className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/60 px-gutter-lg py-2.5 text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-md">Accéder aux lots secs</span>
              </button>
            </footer>
          </article>
        </div>
      </section>

      {/* Fonctionnement: Interactive Role Switcher (Acheteur vs Fournisseur) */}
      <section id="fonctionnement" className="py-12 lg:py-section">
        <div className="flex flex-col gap-gutter-sm mb-gutter-xl max-w-2xl">
          <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
            Conçu pour les deux côtés de la transaction.
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Basculez entre l&apos;espace Acheteur et l&apos;espace Fournisseur pour découvrir le parcours adapté à votre
            activité.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-lg">
          <div
            role="tablist"
            aria-label="Profils AGROW"
            className="inline-flex w-fit items-center gap-gutter-xs rounded-full bg-light-surface-container-high/80 backdrop-blur-xl border border-light-outline-variant/50 p-1.5"
          >
            <button
              type="button"
              role="tab"
              id="tab-acheteur"
              aria-selected={activeRoleTab === 'acheteur'}
              aria-controls="panel-acheteur"
              tabIndex={activeRoleTab === 'acheteur' ? 0 : -1}
              onClick={() => onChangeRoleTab('acheteur')}
              onKeyDown={(e) => handleRoleKeyDown(e, 'acheteur')}
              className={`rounded-full px-gutter-lg py-2.5 transition-all duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                activeRoleTab === 'acheteur'
                  ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span className="font-label text-label-lg">Je suis Acheteur</span>
            </button>
            <button
              type="button"
              role="tab"
              id="tab-fournisseur"
              aria-selected={activeRoleTab === 'fournisseur'}
              aria-controls="panel-fournisseur"
              tabIndex={activeRoleTab === 'fournisseur' ? 0 : -1}
              onClick={() => onChangeRoleTab('fournisseur')}
              onKeyDown={(e) => handleRoleKeyDown(e, 'fournisseur')}
              className={`rounded-full px-gutter-lg py-2.5 transition-all duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                activeRoleTab === 'fournisseur'
                  ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span className="font-label text-label-lg">Je suis Fournisseur</span>
            </button>
          </div>

          {/* Panel Acheteur */}
          <div
            role="tabpanel"
            id="panel-acheteur"
            aria-labelledby="tab-acheteur"
            tabIndex={0}
            hidden={activeRoleTab !== 'acheteur'}
            className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
          >
            <article className="flex flex-col gap-gutter-md h-full rounded-xl bg-light-surface-container-lowest/75 backdrop-blur-xl border border-light-outline-variant/40 p-gutter-lg shadow-[0_12px_40px_-12px_rgba(24,29,25,0.08)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  manage_search
                </span>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-light-on-surface">Sourcez par critère métier</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Filtrez en temps réel par température, DLC ou DLUO, origine géographique et quantité minimale de
                  commande.
                </p>
              </header>
            </article>

            <article className="flex flex-col gap-gutter-md h-full rounded-xl bg-light-surface-container-lowest/75 backdrop-blur-xl border border-light-outline-variant/40 p-gutter-lg shadow-[0_12px_40px_-12px_rgba(24,29,25,0.08)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  handshake
                </span>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-light-on-surface">Négociez directement</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Demandez un devis sur mesure ou réservez immédiatement des palettes au tarif franco ou départ
                  producteur.
                </p>
              </header>
            </article>

            <article className="flex flex-col gap-gutter-md h-full rounded-xl bg-light-surface-container-lowest/75 backdrop-blur-xl border border-light-outline-variant/40 p-gutter-lg shadow-[0_12px_40px_-12px_rgba(24,29,25,0.08)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  local_shipping
                </span>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-light-on-surface">Recevez en toute conformité</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Centralisez bons de livraison, relevés de température et facturation unifiée à 30 jours fin de mois.
                </p>
              </header>
            </article>
          </div>

          {/* Panel Fournisseur */}
          <div
            role="tabpanel"
            id="panel-fournisseur"
            aria-labelledby="tab-fournisseur"
            tabIndex={0}
            hidden={activeRoleTab !== 'fournisseur'}
            className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
          >
            <article className="flex flex-col gap-gutter-md h-full rounded-xl bg-light-surface-container-lowest/75 backdrop-blur-xl border border-light-outline-variant/40 p-gutter-lg shadow-[0_12px_40px_-12px_rgba(24,29,25,0.08)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  publish
                </span>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-light-on-surface">Publiez vos lots en 2 minutes</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Indiquez vos volumes disponibles, calibres, températures de stockage et paliers de prix par palette.
                </p>
              </header>
            </article>

            <article className="flex flex-col gap-gutter-md h-full rounded-xl bg-light-surface-container-lowest/75 backdrop-blur-xl border border-light-outline-variant/40 p-gutter-lg shadow-[0_12px_40px_-12px_rgba(24,29,25,0.08)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  verified_user
                </span>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-light-on-surface">Vendez à des pros vérifiés</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Touchez un réseau d&apos;acheteurs solvables (distributeurs, centrales, GMS, RHD) contrôlés par SIRET.
                </p>
              </header>
            </article>

            <article className="flex flex-col gap-gutter-md h-full rounded-xl bg-light-surface-container-lowest/75 backdrop-blur-xl border border-light-outline-variant/40 p-gutter-lg shadow-[0_12px_40px_-12px_rgba(24,29,25,0.08)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  payments
                </span>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-light-on-surface">Encaissements garantis</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  AGROW sécurise chaque transaction par séquestre bancaire et déclenche vos virements dès confirmation de
                  livraison.
                </p>
              </header>
            </article>
          </div>
        </div>
      </section>

      {/* Garanties & Traçabilité + CTA Inscription */}
      <section id="inscription" className="py-12 lg:py-section">
        <div
          id="garanties"
          className="rounded-xl bg-light-surface-container-lowest/80 backdrop-blur-2xl border border-light-outline-variant/50 p-gutter-xl lg:p-12 shadow-[0_24px_60px_-15px_rgba(24,29,25,0.1)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-light-primary">
                Inscription professionnelle gratuite · Vérification KBIS sous 24 h
              </span>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
                Rejoignez la place de marché AGROW.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                Ouvrez votre accès B2B en quelques instants pour publier vos premiers stocks ou sourcer vos prochaines
                palettes frais et sec.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-gutter-md lg:items-end">
              <button
                type="button"
                onClick={() => (isAuthenticated ? onOpenCatalog('all') : onOpenAuth('register', 'acheteur'))}
                className="inline-flex w-full lg:w-auto items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-xl py-3.5 text-light-on-primary shadow-[0_8px_24px_-6px_rgba(0,100,60,0.35)] transition-all duration-state-change ease-state-change hover:bg-light-primary-container active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-lg">Créer un compte acheteur</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  isAuthenticated ? onOpenProWorkspace('publish') : onOpenAuth('register', 'fournisseur')
                }
                className="inline-flex w-full lg:w-auto items-center justify-center gap-gutter-sm rounded-full bg-light-surface-container-lowest/90 backdrop-blur-xl border border-light-outline-variant/60 px-gutter-xl py-3.5 text-light-on-surface transition-all duration-state-change ease-state-change hover:bg-light-surface-container-low active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-lg">Devenir fournisseur agréé</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
