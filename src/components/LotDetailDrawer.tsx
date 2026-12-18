import React, { useEffect, useState } from 'react';
import { AgrowLot, QuoteRequest, UserAccount } from '../types/agrow';

interface LotDetailDrawerProps {
  lot: AgrowLot | null;
  currentUser: UserAccount | null;
  onClose: () => void;
  onSubmitQuote: (quote: Omit<QuoteRequest, 'id' | 'createdAt' | 'status'>) => void;
  onRequireAuth: () => void;
}

export const LotDetailDrawer: React.FC<LotDetailDrawerProps> = ({
  lot,
  currentUser,
  onClose,
  onSubmitQuote,
  onRequireAuth,
}) => {
  const [pallets, setPallets] = useState(2);
  const [deliveryMode, setDeliveryMode] = useState<'Franco de port' | 'Départ producteur'>('Franco de port');
  const [requestedDate, setRequestedDate] = useState('2026-12-21');
  const [companyName, setCompanyName] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (lot) {
      setPallets(lot.minOrderPallets);
      setCompanyName(currentUser?.companyName ?? '');
      setSubmitted(false);
      setNotes('');
    }
  }, [lot, currentUser]);

  if (!lot) return null;

  const activeTier =
    [...lot.priceTiers]
      .reverse()
      .find((tier) => pallets >= tier.minPallets) ?? lot.priceTiers[0];

  const unitPrice = activeTier.pricePerUnit;
  const totalVolume = pallets * lot.kgPerPallet;
  const francoMultiplier = deliveryMode === 'Franco de port' ? 1.04 : 1;
  const totalEstimated = totalVolume * unitPrice * francoMultiplier;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser && !companyName.trim()) {
      onRequireAuth();
      return;
    }
    onSubmitQuote({
      lotCode: lot.code,
      lotTitle: lot.title,
      supplierName: lot.supplierName,
      pallets,
      unitPrice,
      totalEstimated,
      deliveryMode,
      requestedDate,
      companyName: (currentUser?.companyName || companyName).trim(),
      notes: notes.trim(),
    });
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-agrow-ink/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lot-drawer-title"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-xl h-full overflow-y-auto bg-light-surface-container-lowest border-l border-light-outline-variant/50 p-gutter-lg lg:p-gutter-xl shadow-2xl flex flex-col gap-gutter-lg">
        {/* Header */}
        <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant/40 pb-gutter-md">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-sm text-light-primary tabular-nums">
              {lot.code} · {lot.category} · {lot.sanitaryRef}
            </span>
            <h2 id="lot-drawer-title" className="font-display text-headline-md text-light-on-surface text-balance">
              {lot.title}
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {lot.supplierName} · {lot.origin} · {lot.availabilityLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fiche lot"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Thermal & Sanitary Overview */}
        <div className="rounded-lg bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-label text-label-md text-light-on-surface">
              Régime : {lot.regime}
            </span>
            <span className="font-mono text-mono-sm text-light-primary tabular-nums">{lot.dlcOrDluo}</span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">{lot.description}</p>
          <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1 font-body text-body-sm text-light-on-surface">
            {lot.certifications.map((cert, index) => (
              <React.Fragment key={cert}>
                {index > 0 && <span aria-hidden="true">·</span>}
                <span>{cert}</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Thermal Checkpoints */}
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-light-on-surface">Relevés de traçabilité thermique</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            {lot.thermalCheckpoints.map((cp) => (
              <div
                key={cp.stage}
                className="rounded-lg border border-light-outline-variant/50 bg-light-surface-container-lowest p-3 flex flex-col gap-1"
              >
                <span className="font-body text-body-sm text-light-on-surface-variant">{cp.stage}</span>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-mono-md text-light-primary font-semibold tabular-nums">
                    {cp.temperature}
                  </span>
                  <span className="font-mono text-mono-sm text-light-outline tabular-nums">{cp.verifiedAt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tiered Pricing Table */}
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-light-on-surface">Grille tarifaire à la palette</h3>
          <div className="grid grid-cols-3 gap-gutter-sm">
            {lot.priceTiers.map((tier) => {
              const isActive = activeTier.label === tier.label;
              return (
                <button
                  key={tier.label}
                  type="button"
                  onClick={() => setPallets(Math.min(lot.availablePallets, Math.max(lot.minOrderPallets, tier.minPallets)))}
                  className={`rounded-lg border p-3 text-left transition-all cursor-pointer ${
                    isActive
                      ? 'border-light-primary bg-light-secondary-container/40'
                      : 'border-light-outline-variant/50 bg-light-surface-container-lowest hover:bg-light-surface-container-low'
                  }`}
                >
                  <div className="font-label text-label-sm text-light-on-surface-variant">{tier.label}</div>
                  <div className="font-mono text-mono-md text-light-on-surface font-semibold tabular-nums mt-1">
                    {tier.pricePerUnit.toFixed(2).replace('.', ',')} € / {lot.unitLabel}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quote / Reservation Form */}
        {submitted ? (
          <div className="rounded-xl bg-light-secondary-container/50 border border-light-primary/30 p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm text-light-primary">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                check_circle
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface">Demande transmise au fournisseur</h3>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Votre réservation de <strong className="text-light-on-surface">{pallets} palettes</strong> ({lot.code} ·{' '}
              {totalEstimated.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} € HT
              estimés) a été enregistrée. Vous pouvez la suivre dans votre Espace Pro.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="self-start rounded-full bg-light-primary px-gutter-lg py-2.5 font-label text-label-md text-light-on-primary hover:bg-light-primary-container cursor-pointer"
            >
              Continuer l&apos;exploration
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md border-t border-light-outline-variant/40 pt-gutter-md">
            <h3 className="font-title text-title-md text-light-on-surface">Réserver ou demander un devis</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Nombre de palettes (max {lot.availablePallets})
                </span>
                <input
                  type="number"
                  min={lot.minOrderPallets}
                  max={lot.availablePallets}
                  value={pallets}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (!Number.isNaN(val)) {
                      setPallets(Math.max(lot.minOrderPallets, Math.min(lot.availablePallets, val)));
                    }
                  }}
                  className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-mono text-mono-md text-light-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Date de livraison souhaitée</span>
                <input
                  type="date"
                  value={requestedDate}
                  onChange={(e) => setRequestedDate(e.target.value)}
                  required
                  className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-mono text-mono-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </label>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Incoterm / Logistique</span>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setDeliveryMode('Franco de port')}
                  className={`rounded-lg border px-3 py-2.5 font-label text-label-md transition-colors cursor-pointer ${
                    deliveryMode === 'Franco de port'
                      ? 'border-light-primary bg-light-secondary-container/50 text-light-on-surface'
                      : 'border-light-outline-variant/60 text-light-on-surface-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  Franco de port (+4%)
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMode('Départ producteur')}
                  className={`rounded-lg border px-3 py-2.5 font-label text-label-md transition-colors cursor-pointer ${
                    deliveryMode === 'Départ producteur'
                      ? 'border-light-primary bg-light-secondary-container/50 text-light-on-surface'
                      : 'border-light-outline-variant/60 text-light-on-surface-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  Départ producteur
                </button>
              </div>
            </div>

            {!currentUser && (
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Raison sociale acheteur</span>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Ex. Centrale Grand Ouest SAS"
                  required
                  className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </label>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Précisions quai / conditionnement (optionnel)
              </span>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Horaires de réception quai, hayon requis, étiquetage..."
                className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-body text-body-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
              />
            </label>

            <div className="rounded-lg bg-light-surface-container-low p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Total estimé ({totalVolume.toLocaleString('fr-FR')} {lot.unitLabel})
                </span>
                <span className="font-mono text-title-lg text-light-primary font-semibold tabular-nums">
                  {totalEstimated.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} € HT
                </span>
              </div>
              <button
                type="submit"
                className="rounded-full bg-light-primary px-gutter-xl py-3 font-label text-label-lg text-light-on-primary shadow-[0_8px_24px_-6px_rgba(0,100,60,0.35)] hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Envoyer la demande
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
