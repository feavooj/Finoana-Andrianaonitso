import React, { useEffect, useState } from 'react';
import { AgrowLot, FiliereType, QuoteRequest, StorageRegime, UserAccount } from '../types/agrow';

interface ProWorkspaceDrawerProps {
  isOpen: boolean;
  initialTab: 'quotes' | 'publish';
  currentUser: UserAccount | null;
  quotes: QuoteRequest[];
  userPublishedLots: AgrowLot[];
  onClose: () => void;
  onLogout: () => void;
  onPublishLot: (lot: AgrowLot) => void;
  onOpenAuth: () => void;
}

export const ProWorkspaceDrawer: React.FC<ProWorkspaceDrawerProps> = ({
  isOpen,
  initialTab,
  currentUser,
  quotes,
  userPublishedLots,
  onClose,
  onLogout,
  onPublishLot,
  onOpenAuth,
}) => {
  const [activeTab, setActiveTab] = useState<'quotes' | 'publish'>(initialTab);

  // Publish form state
  const [title, setTitle] = useState('');
  const [filiere, setFiliere] = useState<FiliereType>('perishable');
  const [category, setCategory] = useState('Fruits & Légumes');
  const [origin, setOrigin] = useState('Val de Loire (49)');
  const [regime, setRegime] = useState<StorageRegime>('Frais (+4°C)');
  const [dlcOrDluo, setDlcOrDluo] = useState('DLC 10 jours');
  const [unitLabel, setUnitLabel] = useState('kg');
  const [basePrice, setBasePrice] = useState('2.40');
  const [availablePallets, setAvailablePallets] = useState('12');
  const [minOrderPallets, setMinOrderPallets] = useState('2');
  const [description, setDescription] = useState('');
  const [publishedSuccess, setPublishedSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setPublishedSuccess(false);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const price = Math.max(0.1, Number.parseFloat(basePrice.replace(',', '.')) || 2.0);
    const pallets = Math.max(1, Number.parseInt(availablePallets, 10) || 10);
    const minPallets = Math.max(1, Math.min(pallets, Number.parseInt(minOrderPallets, 10) || 1));
    const randomCode = `#AG-${Math.floor(600 + Math.random() * 390)}`;

    const newLot: AgrowLot = {
      id: 'lot-' + Date.now(),
      code: randomCode,
      title: title.trim(),
      filiere,
      category,
      supplierName: currentUser?.companyName || 'Producteur Partenaire AGROW',
      origin: origin.trim(),
      availabilityLabel: 'Départ 24–48 h',
      regime,
      badgeText:
        regime === 'Surgelé (-18°C)'
          ? 'Surgelé · -18°C'
          : regime === 'Ambiant (15°C / 20°C)'
          ? 'Ambiant · DLUO'
          : 'Frais · +4°C',
      dlcOrDluo: dlcOrDluo.trim(),
      unitLabel,
      basePricePerUnit: price,
      kgPerPallet: 500,
      availablePallets: pallets,
      minOrderPallets: minPallets,
      certifications: ['Contrôle KBIS AGROW', 'Traçabilité Lot'],
      sanitaryRef: `AG-${Date.now().toString().slice(-6)}`,
      description:
        description.trim() ||
        'Lot professionnel conditionné sur palette Europe, prêt pour enlèvement ou livraison franco.',
      priceTiers: [
        { minPallets, maxPallets: Math.max(minPallets + 2, 5), pricePerUnit: price, label: `${minPallets}–5 palettes` },
        {
          minPallets: 6,
          maxPallets: 12,
          pricePerUnit: Number((price * 0.93).toFixed(2)),
          label: '6–12 palettes',
        },
        {
          minPallets: 13,
          maxPallets: null,
          pricePerUnit: Number((price * 0.86).toFixed(2)),
          label: '13+ palettes',
        },
      ],
      thermalCheckpoints: [
        {
          stage: 'Contrôle initial entrepôt fournisseur',
          temperature: regime === 'Surgelé (-18°C)' ? '-18,6°C' : regime === 'Ambiant (15°C / 20°C)' ? '+16,0°C' : '+3,8°C',
          verifiedAt: 'À l’instant',
        },
      ],
      isUserPublished: true,
    };

    onPublishLot(newLot);
    setTitle('');
    setDescription('');
    setPublishedSuccess(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-agrow-ink/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pro-workspace-title"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-xl h-full overflow-y-auto bg-light-surface-container-lowest border-l border-light-outline-variant/50 p-gutter-lg lg:p-gutter-xl shadow-2xl flex flex-col gap-gutter-lg">
        {/* Header */}
        <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant/40 pb-gutter-md">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-primary">
              {currentUser ? `${currentUser.role === 'fournisseur' ? 'Fournisseur' : 'Acheteur'} · KBIS ${currentUser.kbisStatus}` : 'Espace Pro AGROW'}
            </span>
            <h2 id="pro-workspace-title" className="font-display text-headline-md text-light-on-surface">
              {currentUser ? currentUser.companyName : 'Gestion B2B'}
            </h2>
            {currentUser && (
              <p className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                SIRET {currentUser.siret} · {currentUser.email}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l’espace pro"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Workspace Tab Switcher */}
        <div className="grid grid-cols-2 gap-1 rounded-full bg-light-surface-container-high p-1">
          <button
            type="button"
            onClick={() => setActiveTab('quotes')}
            className={`rounded-full py-2 font-label text-label-md transition-all cursor-pointer ${
              activeTab === 'quotes'
                ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Demandes &amp; Devis ({quotes.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('publish')}
            className={`rounded-full py-2 font-label text-label-md transition-all cursor-pointer ${
              activeTab === 'publish'
                ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Publier un lot ({userPublishedLots.length})
          </button>
        </div>

        {activeTab === 'quotes' ? (
          <div className="flex flex-col gap-gutter-md flex-1">
            {quotes.length === 0 ? (
              <div className="rounded-xl bg-light-surface-container-low p-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-3xl text-light-outline" aria-hidden="true">
                  receipt_long
                </span>
                <p className="font-title text-title-md text-light-on-surface">Aucune demande enregistrée</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Sélectionnez un lot dans le catalogue (ou le lot #AG-408 en page d&apos;accueil) pour simuler une
                  demande de devis ou réservation de palettes.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-gutter-sm">
                {quotes.map((q) => (
                  <div
                    key={q.id}
                    className="rounded-xl border border-light-outline-variant/50 bg-light-surface-container-low p-gutter-md flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-mono-sm text-light-primary font-semibold tabular-nums">
                        {q.lotCode} · {q.pallets} palettes
                      </span>
                      <span className="font-label text-label-sm text-light-primary">{q.status}</span>
                    </div>
                    <div className="font-title text-title-md text-light-on-surface">{q.lotTitle}</div>
                    <div className="font-body text-body-sm text-light-on-surface-variant">
                      {q.supplierName} · {q.deliveryMode} · Livraison {q.requestedDate}
                    </div>
                    <div className="flex items-center justify-between pt-1 border-t border-light-outline-variant/40">
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        Acheteur : {q.companyName}
                      </span>
                      <span className="font-mono text-mono-md text-light-on-surface font-semibold tabular-nums">
                        {q.totalEstimated.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} € HT
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-gutter-md flex-1">
            {publishedSuccess && (
              <div className="rounded-lg bg-light-secondary-container/50 border border-light-primary/30 p-gutter-md flex items-center gap-gutter-sm text-light-on-surface">
                <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                  check_circle
                </span>
                <span className="font-body text-body-sm">
                  Votre lot a été publié en direct dans la Bourse aux lots AGROW.
                </span>
              </div>
            )}

            <form onSubmit={handlePublish} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Désignation du lot</span>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex. Pommes Gala Bio Catégorie 1"
                  className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Filière</span>
                  <select
                    value={filiere}
                    onChange={(e) => {
                      const next = e.target.value as FiliereType;
                      setFiliere(next);
                      if (next === 'non-perishable') {
                        setRegime('Ambiant (15°C / 20°C)');
                        setDlcOrDluo('DLUO 24 mois');
                      } else {
                        setRegime('Frais (+4°C)');
                        setDlcOrDluo('DLC 10 jours');
                      }
                    }}
                    className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  >
                    <option value="perishable">Périssables &amp; Frais</option>
                    <option value="non-perishable">Non Périssables &amp; Secs</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Catégorie</span>
                  <input
                    type="text"
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Régime thermique</span>
                  <select
                    value={regime}
                    onChange={(e) => setRegime(e.target.value as StorageRegime)}
                    className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  >
                    <option value="Frais (+4°C)">Frais (+4°C)</option>
                    <option value="Frais (+2°C / +4°C)">Frais (+2°C / +4°C)</option>
                    <option value="Surgelé (-18°C)">Surgelé (-18°C)</option>
                    <option value="Ambiant (15°C / 20°C)">Ambiant (15°C / 20°C)</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Origine géographique</span>
                  <input
                    type="text"
                    required
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </label>
              </div>

              <div className="grid grid-cols-3 gap-gutter-sm">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface">Prix HT (€/{unitLabel})</span>
                  <input
                    type="text"
                    required
                    value={basePrice}
                    onChange={(e) => setBasePrice(e.target.value)}
                    className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-mono text-mono-md text-light-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface">Palettes disp.</span>
                  <input
                    type="number"
                    min={1}
                    max={99}
                    required
                    value={availablePallets}
                    onChange={(e) => setAvailablePallets(e.target.value)}
                    className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-mono text-mono-md text-light-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface">Unité</span>
                  <select
                    value={unitLabel}
                    onChange={(e) => setUnitLabel(e.target.value)}
                    className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  >
                    <option value="kg">kg</option>
                    <option value="L">L</option>
                    <option value="colis">colis</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">DLC / DLUO</span>
                  <input
                    type="text"
                    required
                    value={dlcOrDluo}
                    onChange={(e) => setDlcOrDluo(e.target.value)}
                    className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-body text-body-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Minimum commande (pal.)</span>
                  <input
                    type="number"
                    min={1}
                    required
                    value={minOrderPallets}
                    onChange={(e) => setMinOrderPallets(e.target.value)}
                    className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-mono text-mono-md text-light-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Spécifications logistiques</span>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Calibre, conditionnement, certification bio ou AOP..."
                  className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-body text-body-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-xl py-3 font-label text-label-lg text-light-on-primary shadow-[0_8px_24px_-6px_rgba(0,100,60,0.35)] hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  publish
                </span>
                <span>Publier ce lot sur la place de marché</span>
              </button>
            </form>
          </div>
        )}

        {/* Footer Session Actions */}
        <div className="border-t border-light-outline-variant/40 pt-gutter-md flex items-center justify-between gap-gutter-md">
          {currentUser ? (
            <button
              type="button"
              onClick={onLogout}
              className="font-label text-label-md text-light-error hover:underline cursor-pointer"
            >
              Se déconnecter ({currentUser.companyName})
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
            >
              Connecter ou créer un compte entreprise
            </button>
          )}
          <span className="font-mono text-mono-sm text-light-outline">AGROW B2B</span>
        </div>
      </div>
    </div>
  );
};
