import { useEffect, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { CatalogView } from './components/CatalogView';
import { ComplianceModal, ComplianceTopic } from './components/ComplianceModal';
import { Footer } from './components/Footer';
import { LandingView } from './components/LandingView';
import { LotDetailDrawer } from './components/LotDetailDrawer';
import { Navbar } from './components/Navbar';
import { ProWorkspaceDrawer } from './components/ProWorkspaceDrawer';
import { INITIAL_LOTS } from './data/lots';
import { AgrowLot, FiliereType, QuoteRequest, UserAccount, UserRole } from './types/agrow';

const STORAGE_KEYS = {
  user: 'agrow_user_v1',
  customLots: 'agrow_custom_lots_v1',
  quotes: 'agrow_quotes_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState<'landing' | 'catalog'>('landing');
  const [filiereFilter, setFiliereFilter] = useState<'all' | FiliereType>('all');
  const [activeRoleTab, setActiveRoleTab] = useState<UserRole>('acheteur');

  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() =>
    readStorage<UserAccount | null>(STORAGE_KEYS.user, null),
  );
  const [customLots, setCustomLots] = useState<AgrowLot[]>(() =>
    readStorage<AgrowLot[]>(STORAGE_KEYS.customLots, []),
  );
  const [quotes, setQuotes] = useState<QuoteRequest[]>(() =>
    readStorage<QuoteRequest[]>(STORAGE_KEYS.quotes, []),
  );

  const [selectedLot, setSelectedLot] = useState<AgrowLot | null>(null);
  const [authModal, setAuthModal] = useState<{
    open: boolean;
    mode: 'login' | 'register';
    role: UserRole;
  }>({ open: false, mode: 'register', role: 'acheteur' });
  const [proDrawer, setProDrawer] = useState<{
    open: boolean;
    tab: 'quotes' | 'publish';
  }>({ open: false, tab: 'quotes' });
  const [complianceTopic, setComplianceTopic] = useState<ComplianceTopic | null>(null);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(STORAGE_KEYS.user);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.customLots, JSON.stringify(customLots));
    } catch {
      // Ignore storage quota errors
    }
  }, [customLots]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.quotes, JSON.stringify(quotes));
    } catch {
      // Ignore storage quota errors
    }
  }, [quotes]);

  const allLots = [...customLots, ...INITIAL_LOTS];
  const featuredLot = allLots.find((l) => l.code === '#AG-408') ?? allLots[0];

  const handleNavigateHome = () => {
    setActiveScreen('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId: string, roleTab?: UserRole) => {
    if (roleTab) {
      setActiveRoleTab(roleTab);
    }
    if (activeScreen !== 'landing') {
      setActiveScreen('landing');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenCatalog = (filter: 'all' | FiliereType = 'all') => {
    setFiliereFilter(filter);
    setActiveScreen('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAuth = (mode: 'login' | 'register', defaultRole: UserRole = 'acheteur') => {
    setAuthModal({ open: true, mode, role: defaultRole });
  };

  const handleSubmitQuote = (draft: Omit<QuoteRequest, 'id' | 'createdAt' | 'status'>) => {
    const created: QuoteRequest = {
      ...draft,
      id: 'quote-' + Date.now(),
      status: 'Devis transmis au fournisseur',
      createdAt: new Date().toISOString(),
    };
    setQuotes((prev) => [created, ...prev]);
  };

  const handlePublishLot = (newLot: AgrowLot) => {
    setCustomLots((prev) => [newLot, ...prev]);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-light-surface text-light-on-surface font-body">
      {/* Ambient Liquid Glass Light Washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-light-secondary-container/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-1/6 h-80 w-80 rounded-full bg-agrow-leaf/15 blur-3xl"
      />

      <Navbar
        activeScreen={activeScreen}
        currentUser={currentUser}
        quoteCount={quotes.length}
        onNavigateHome={handleNavigateHome}
        onNavigateSection={handleNavigateSection}
        onOpenCompliance={(topic = 'froid') => setComplianceTopic(topic)}
        onOpenAuth={handleOpenAuth}
        onOpenProWorkspace={() => setProDrawer({ open: true, tab: 'quotes' })}
        onOpenCatalog={() => handleOpenCatalog('all')}
      />

      {activeScreen === 'landing' ? (
        <LandingView
          featuredLot={featuredLot}
          activeRoleTab={activeRoleTab}
          onChangeRoleTab={setActiveRoleTab}
          onOpenAuth={handleOpenAuth}
          onOpenCatalog={handleOpenCatalog}
          onSelectLot={(lot) => setSelectedLot(lot)}
          onOpenProWorkspace={(tab = 'quotes') => setProDrawer({ open: true, tab })}
          isAuthenticated={Boolean(currentUser)}
        />
      ) : (
        <CatalogView
          lots={allLots}
          filiereFilter={filiereFilter}
          onChangeFiliereFilter={setFiliereFilter}
          onBackHome={handleNavigateHome}
          onSelectLot={(lot) => setSelectedLot(lot)}
          onOpenPublish={() => {
            if (!currentUser) {
              handleOpenAuth('register', 'fournisseur');
            } else {
              setProDrawer({ open: true, tab: 'publish' });
            }
          }}
        />
      )}

      <Footer
        onOpenCatalog={handleOpenCatalog}
        onNavigateSection={handleNavigateSection}
        onOpenCompliance={(topic) => setComplianceTopic(topic)}
      />

      <LotDetailDrawer
        lot={selectedLot}
        currentUser={currentUser}
        onClose={() => setSelectedLot(null)}
        onSubmitQuote={handleSubmitQuote}
        onRequireAuth={() => {
          setSelectedLot(null);
          handleOpenAuth('register', 'acheteur');
        }}
      />

      <AuthModal
        isOpen={authModal.open}
        initialMode={authModal.mode}
        initialRole={authModal.role}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
        onAuthenticated={(account) => {
          setCurrentUser(account);
          setAuthModal((prev) => ({ ...prev, open: false }));
          if (account.role === 'fournisseur') {
            setProDrawer({ open: true, tab: 'publish' });
          }
        }}
      />

      <ProWorkspaceDrawer
        isOpen={proDrawer.open}
        initialTab={proDrawer.tab}
        currentUser={currentUser}
        quotes={quotes}
        userPublishedLots={customLots}
        onClose={() => setProDrawer((prev) => ({ ...prev, open: false }))}
        onLogout={() => {
          setCurrentUser(null);
          setProDrawer((prev) => ({ ...prev, open: false }));
        }}
        onPublishLot={handlePublishLot}
        onOpenAuth={() => {
          setProDrawer((prev) => ({ ...prev, open: false }));
          handleOpenAuth('register', 'acheteur');
        }}
      />

      <ComplianceModal
        topic={complianceTopic}
        onClose={() => setComplianceTopic(null)}
        onSelectTopic={(t) => setComplianceTopic(t)}
        onOpenCatalog={() => handleOpenCatalog('all')}
      />
    </div>
  );
}
