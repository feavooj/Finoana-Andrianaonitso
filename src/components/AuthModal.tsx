import React, { useEffect, useState } from 'react';
import { UserAccount, UserRole } from '../types/agrow';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'register';
  initialRole: UserRole;
  onClose: () => void;
  onAuthenticated: (account: UserAccount) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode,
  initialRole,
  onClose,
  onAuthenticated,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [role, setRole] = useState<UserRole>(initialRole);
  const [companyName, setCompanyName] = useState('');
  const [siret, setSiret] = useState('');
  const [email, setEmail] = useState('');
  const [activity, setActivity] = useState('Grossiste & Distribution');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setRole(initialRole);
      setError('');
    }
  }, [isOpen, initialMode, initialRole]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanEmail = email.trim();
    if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setError('Veuillez saisir une adresse e-mail professionnelle valide.');
      return;
    }

    if (mode === 'login') {
      const account: UserAccount = {
        id: 'pro-' + Date.now(),
        companyName: cleanEmail.split('@')[1]?.split('.')[0]?.toUpperCase() + ' Distribution' || 'Entreprise Pro',
        siret: '812 490 331 00018',
        email: cleanEmail,
        role,
        activity: role === 'acheteur' ? 'Centrale d’achat / RHD' : 'Coopérative agricole',
        kbisStatus: 'Vérifié',
        createdAt: new Date().toISOString(),
      };
      onAuthenticated(account);
      return;
    }

    const digits = siret.replace(/\s+/g, '');
    if (!/^\d{9,14}$/.test(digits)) {
      setError('Le numéro SIREN/SIRET doit comporter entre 9 et 14 chiffres.');
      return;
    }

    if (companyName.trim().length < 2) {
      setError('Veuillez renseigner la raison sociale de votre entreprise.');
      return;
    }

    const formattedSiret = digits.length === 14
      ? `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9, 14)}`
      : digits;

    const newAccount: UserAccount = {
      id: 'pro-' + Date.now(),
      companyName: companyName.trim(),
      siret: formattedSiret,
      email: cleanEmail,
      role,
      activity,
      kbisStatus: 'En cours (24 h)',
      createdAt: new Date().toISOString(),
    };
    onAuthenticated(newAccount);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-agrow-ink/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/60 p-gutter-lg lg:p-gutter-xl shadow-2xl flex flex-col gap-gutter-lg">
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-primary">
              Accès B2B vérifié par SIRET / KBIS
            </span>
            <h2 id="auth-modal-title" className="font-display text-headline-md text-light-on-surface">
              {mode === 'login' ? 'Connexion espace pro' : 'Créer un compte professionnel'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre de connexion"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-1 rounded-full bg-light-surface-container-high p-1">
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`rounded-full py-2 font-label text-label-md transition-all cursor-pointer ${
              mode === 'register'
                ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Créer un compte pro
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`rounded-full py-2 font-label text-label-md transition-all cursor-pointer ${
              mode === 'login'
                ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Connexion
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          {/* Role Selection */}
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Profil de votre entreprise</span>
            <div className="grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick={() => setRole('acheteur')}
                className={`rounded-lg border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                  role === 'acheteur'
                    ? 'border-light-primary bg-light-secondary-container/40 text-light-on-surface'
                    : 'border-light-outline-variant/60 bg-light-surface-container-low text-light-on-surface-variant'
                }`}
              >
                <div className="font-label text-label-md">Acheteur Pro</div>
                <div className="font-body text-body-sm text-light-on-surface-variant">GMS, RHD, Grossiste</div>
              </button>
              <button
                type="button"
                onClick={() => setRole('fournisseur')}
                className={`rounded-lg border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                  role === 'fournisseur'
                    ? 'border-light-primary bg-light-secondary-container/40 text-light-on-surface'
                    : 'border-light-outline-variant/60 bg-light-surface-container-low text-light-on-surface-variant'
                }`}
              >
                <div className="font-label text-label-md">Fournisseur Agréé</div>
                <div className="font-body text-body-sm text-light-on-surface-variant">Producteur, Coopérative</div>
              </button>
            </div>
          </div>

          {mode === 'register' && (
            <>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Raison sociale</span>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder={role === 'fournisseur' ? 'Ex. Coopérative Val de Loire' : 'Ex. Centrale RHD Atlantique'}
                  className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Numéro SIRET (14 chiffres)</span>
                  <input
                    type="text"
                    required
                    value={siret}
                    onChange={(e) => setSiret(e.target.value)}
                    placeholder="812 490 331 00018"
                    className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-mono text-mono-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Secteur d&apos;activité</span>
                  <select
                    value={activity}
                    onChange={(e) => setActivity(e.target.value)}
                    className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  >
                    <option value="Grossiste & Distribution">Grossiste &amp; Distribution</option>
                    <option value="GMS / Centrale d’achat">GMS / Centrale d&apos;achat</option>
                    <option value="RHD & Restauration collective">RHD &amp; Restauration collective</option>
                    <option value="Producteur / Coopérative">Producteur / Coopérative</option>
                    <option value="Industrie agroalimentaire">Industrie agroalimentaire</option>
                  </select>
                </label>
              </div>
            </>
          )}

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">E-mail professionnel</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="achats@entreprise-agro.fr"
              className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
            />
          </label>

          {error && (
            <p role="alert" className="rounded-lg bg-light-error-container px-3.5 py-2 font-body text-body-sm text-light-on-error-container">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-1 inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-xl py-3 font-label text-label-lg text-light-on-primary shadow-[0_8px_24px_-6px_rgba(0,100,60,0.35)] hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            <span>{mode === 'login' ? 'Accéder à mon espace pro' : 'Valider et ouvrir mon compte'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
