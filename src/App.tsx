import { useEffect, useState } from 'react';
import { AdminModal } from './components/AdminModal';
import { ConsultoriaPage } from './components/ConsultoriaPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LeadCaptureSection } from './components/LeadCaptureSection';
import { PartnersSection } from './components/PartnersSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { WhatsAppBotWidget } from './components/WhatsAppBotWidget';
import { DEFAULT_AGENCY_WHATSAPP } from './data/seedProjects';
import type {
  ActivePage,
  LeadSubmission,
  Partner,
  PortfolioProject,
} from './types/portfolio';
import {
  loadConsultoriaPublished,
  loadLeads,
  loadPartners,
  loadProjects,
  resetProjectsToSeed,
  saveConsultoriaPublished,
  saveLeads,
  savePartners,
  saveProjects,
} from './utils/storage';

function resolveInitialPage(): ActivePage {
  if (typeof window === 'undefined') return 'home';
  const params = new URLSearchParams(window.location.search);
  if (
    params.get('pagina') === 'consultoria' ||
    window.location.hash === '#consultoria'
  ) {
    return 'consultoria';
  }
  return 'home';
}

export default function App() {
  const [projects, setProjects] = useState<PortfolioProject[]>(() => loadProjects());
  const [partners, setPartners] = useState<Partner[]>(() => loadPartners());
  const [leads, setLeads] = useState<LeadSubmission[]>(() => loadLeads());
  const [consultoriaPublished, setConsultoriaPublished] = useState<boolean>(() =>
    loadConsultoriaPublished()
  );
  const [activePage, setActivePage] = useState<ActivePage>(() => resolveInitialPage());
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#consultoria') {
        setActivePage('consultoria');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigatePage = (page: ActivePage, sectionId?: string) => {
    setActivePage(page);
    if (page === 'consultoria') {
      if (!sectionId && window.location.hash !== '#consultoria') {
        window.history.replaceState(null, '', '#consultoria');
      }
      window.setTimeout(() => {
        if (sectionId) {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 40);
    } else {
      if (window.location.hash === '#consultoria') {
        window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#inicio');
      }
      window.setTimeout(() => {
        if (sectionId && sectionId !== 'inicio') {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 40);
    }
  };

  const handleToggleConsultoriaPublished = (published: boolean) => {
    setConsultoriaPublished(published);
    saveConsultoriaPublished(published);
  };

  const handlePreviewConsultoria = () => {
    setAdminOpen(false);
    handleNavigatePage('consultoria');
  };

  const handleUpdateProjects = (next: PortfolioProject[]) => {
    const ordered = [...next].map((item, idx) => ({ ...item, order: idx }));
    setProjects(ordered);
    saveProjects(ordered);
  };

  const handleResetProjects = () => {
    const restored = resetProjectsToSeed();
    setProjects(restored);
  };

  const handleUpdatePartners = (next: Partner[]) => {
    const ordered = [...next].map((item, idx) => ({ ...item, order: idx }));
    setPartners(ordered);
    savePartners(ordered);
  };

  const handleAddLead = (lead: LeadSubmission) => {
    setLeads((prev) => {
      const next = [lead, ...prev];
      saveLeads(next);
      return next;
    });
  };

  const handleDeleteLead = (id: string) => {
    setLeads((prev) => {
      const next = prev.filter((item) => item.id !== id);
      saveLeads(next);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#0B0B0E]">
      <Header
        activePage={activePage}
        consultoriaPublished={consultoriaPublished}
        onNavigatePage={handleNavigatePage}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <main>
        {activePage === 'consultoria' ? (
          <ConsultoriaPage
            agencyWhatsApp={DEFAULT_AGENCY_WHATSAPP}
            isPublished={consultoriaPublished}
            onBackHome={() => handleNavigatePage('home', 'inicio')}
            onAddLead={handleAddLead}
          />
        ) : (
          <>
            <HeroSection projects={projects} />
            <ServicesSection />
            <PortfolioSection projects={projects} />
            <PartnersSection partners={partners} />
            <LeadCaptureSection
              agencyWhatsApp={DEFAULT_AGENCY_WHATSAPP}
              onAddLead={handleAddLead}
            />
          </>
        )}
      </main>

      <Footer
        activePage={activePage}
        consultoriaPublished={consultoriaPublished}
        onNavigatePage={handleNavigatePage}
      />

      <AdminModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        projects={projects}
        partners={partners}
        leads={leads}
        consultoriaPublished={consultoriaPublished}
        onToggleConsultoriaPublished={handleToggleConsultoriaPublished}
        onPreviewConsultoria={handlePreviewConsultoria}
        onUpdateProjects={handleUpdateProjects}
        onResetProjects={handleResetProjects}
        onUpdatePartners={handleUpdatePartners}
        onDeleteLead={handleDeleteLead}
      />

      <WhatsAppBotWidget agencyWhatsApp={DEFAULT_AGENCY_WHATSAPP} />
    </div>
  );
}
