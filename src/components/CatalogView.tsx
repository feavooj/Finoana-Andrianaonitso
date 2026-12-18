import React, { useMemo, useState } from 'react';
import { AgrowLot, FiliereType, StorageRegime } from '../types/agrow';

interface CatalogViewProps {
  lots: AgrowLot[];
  filiereFilter: 'all' | FiliereType;
  onChangeFiliereFilter: (filter: 'all' | FiliereType) => void;
  onBackHome: () => void;
  onSelectLot: (lot: AgrowLot) => void;
  onOpenPublish: () => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  lots,
  filiereFilter,
  onChangeFiliereFilter,
  onBackHome,
  onSelectLot,
  onOpenPublish,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [regimeFilter, setRegimeFilter] = useState<'all' | StorageRegime>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'pallets-desc'>('featured');

  const filteredLots = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = lots.filter((lot) => {
      if (filiereFilter !== 'all' && lot.filiere !== filiereFilter) return false;
      if (regimeFilter !== 'all' && lot.regime !== regimeFilter) return false;
      if (!query) return true;
      return (
        lot.title.toLowerCase().includes(query) ||
        lot.code.toLowerCase().includes(query) ||
        lot.supplierName.toLowerCase().includes(query) ||
        lot.origin.toLowerCase().includes(query) ||
        lot.category.toLowerCase().includes(query)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.basePricePerUnit - b.basePricePerUnit);
    }
    if (sortBy === 'pallets-desc') {
      return [...list].sort((a, b) => b.availablePallets - a.availablePallets);
    }
    return list;
  }, [lots, filiereFilter, regimeFilter, searchQuery, sortBy]);

  return (
    <main className="relative z-10 mx-auto max-w-7xl px-gutter-md lg:px-page-margin py-10 lg:py-12">
      {/* Breadcrumb & Header */}
      <div className="flex flex-col gap-gutter-md mb-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Retour à l&apos;accueil</span>
          </button>

          <button
            type="button"
            onClick={onOpenPublish}
            className="inline-flex items-center gap-gutter-sm rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/60 px-gutter-lg py-2 text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container-low whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
              publish
            </span>
            <span className="font-label text-label-md">Publier un lot fournisseur</span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-xs max-w-2xl">
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
            Bourse aux lots B2B
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Stocks disponibles à la palette, tarifs dégressifs et traçabilité thermique certifiée avant expédition.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="rounded-xl bg-light-surface-container-lowest/80 backdrop-blur-xl border border-light-outline-variant/50 p-gutter-md lg:p-gutter-lg mb-gutter-xl shadow-[0_12px_40px_-12px_rgba(24,29,25,0.06)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
          {/* Filière Segmented Control */}
          <div
            role="group"
            aria-label="Filtrer par filière"
            className="inline-flex flex-wrap items-center gap-gutter-xs rounded-full bg-light-surface-container-high/80 border border-light-outline-variant/50 p-1"
          >
            <button
              type="button"
              onClick={() => onChangeFiliereFilter('all')}
              className={`rounded-full px-gutter-md py-2 font-label text-label-md transition-all duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                filiereFilter === 'all'
                  ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Toutes les filières ({lots.length})
            </button>
            <button
              type="button"
              onClick={() => onChangeFiliereFilter('perishable')}
              className={`rounded-full px-gutter-md py-2 font-label text-label-md transition-all duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                filiereFilter === 'perishable'
                  ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Périssables &amp; Frais ({lots.filter((l) => l.filiere === 'perishable').length})
            </button>
            <button
              type="button"
              onClick={() => onChangeFiliereFilter('non-perishable')}
              className={`rounded-full px-gutter-md py-2 font-label text-label-md transition-all duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                filiereFilter === 'non-perishable'
                  ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Non Périssables &amp; Secs ({lots.filter((l) => l.filiere === 'non-perishable').length})
            </button>
          </div>

          {/* Search, Regime & Sort */}
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <div className="relative flex-1 min-w-[210px]">
              <span
                className="material-symbols-outlined text-title-md text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Produit, #AG, région..."
                aria-label="Rechercher un lot"
                className="w-full rounded-full bg-light-surface-container-low border border-light-outline-variant/60 pl-9 pr-4 py-2 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-2 focus:ring-light-primary"
              />
            </div>

            <select
              value={regimeFilter}
              onChange={(e) => setRegimeFilter(e.target.value as 'all' | StorageRegime)}
              aria-label="Filtrer par température"
              className="rounded-full bg-light-surface-container-low border border-light-outline-variant/60 px-4 py-2 font-label text-label-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary cursor-pointer"
            >
              <option value="all">Toutes températures</option>
              <option value="Frais (+4°C)">Frais (+4°C)</option>
              <option value="Frais (+2°C / +4°C)">Frais (+2°C / +4°C)</option>
              <option value="Surgelé (-18°C)">Surgelé (-18°C)</option>
              <option value="Ambiant (15°C / 20°C)">Ambiant (15°C / 20°C)</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'pallets-desc')}
              aria-label="Trier les lots"
              className="rounded-full bg-light-surface-container-low border border-light-outline-variant/60 px-4 py-2 font-label text-label-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary cursor-pointer"
            >
              <option value="featured">Tri : Mis en avant</option>
              <option value="price-asc">Prix unitaire croissant</option>
              <option value="pallets-desc">Volume disponible décroissant</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lots Grid */}
      {filteredLots.length === 0 ? (
        <div className="rounded-xl bg-light-surface-container-lowest/75 border border-light-outline-variant/40 p-12 text-center flex flex-col items-center gap-gutter-md">
          <span className="material-symbols-outlined text-4xl text-light-outline" aria-hidden="true">
            inventory_2
          </span>
          <div className="flex flex-col gap-1">
            <h2 className="font-title text-title-lg text-light-on-surface">Aucun lot ne correspond à ces critères</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Modifiez vos filtres de température ou de recherche pour afficher d&apos;autres disponibilités.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onChangeFiliereFilter('all');
              setRegimeFilter('all');
              setSearchQuery('');
            }}
            className="rounded-full bg-light-primary px-gutter-lg py-2.5 font-label text-label-md text-light-on-primary hover:bg-light-primary-container cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {filteredLots.map((lot) => {
            const bestTier = lot.priceTiers[lot.priceTiers.length - 1];
            return (
              <article
                key={lot.id}
                className="flex flex-col justify-between gap-gutter-md h-full rounded-xl bg-light-surface-container-lowest/80 backdrop-blur-xl border border-light-outline-variant/45 p-gutter-lg shadow-[0_12px_40px_-12px_rgba(24,29,25,0.08)] transition-transform duration-state-change hover:-translate-y-0.5"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {lot.code} · {lot.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-label text-label-sm whitespace-nowrap shrink-0 ${
                        lot.filiere === 'perishable'
                          ? 'bg-light-secondary-container text-light-on-secondary-container'
                          : 'bg-light-surface-container-low border border-light-outline-variant/60 text-light-primary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-label-sm" aria-hidden="true">
                        {lot.filiere === 'perishable' ? 'ac_unit' : 'inventory_2'}
                      </span>
                      {lot.badgeText}
                    </span>
                  </div>

                  <h2 className="font-title text-title-lg text-light-on-surface text-balance">{lot.title}</h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {lot.supplierName} · {lot.origin}
                  </p>

                  <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-2 pt-1">
                    {lot.description}
                  </p>

                  <div className="pt-gutter-xs flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-body-sm text-light-on-surface-variant">
                    <span>{lot.dlcOrDluo}</span>
                    <span aria-hidden="true">·</span>
                    <span>Min. {lot.minOrderPallets} pal.</span>
                  </div>
                </div>

                <div className="pt-gutter-md border-t border-light-outline-variant/40 flex items-end justify-between gap-gutter-md">
                  <div className="flex flex-col">
                    <span className="font-mono text-title-md text-light-primary font-semibold tabular-nums">
                      {lot.basePricePerUnit.toFixed(2).replace('.', ',')} € / {lot.unitLabel}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      Dès {bestTier.pricePerUnit.toFixed(2).replace('.', ',')} € ({bestTier.label})
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {lot.availablePallets} palettes disp.
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectLot(lot)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-light-primary px-gutter-md py-2.5 text-light-on-primary transition-colors duration-state-change hover:bg-light-primary-container whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <span className="font-label text-label-md">Détails &amp; devis</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
};
