import { useState } from 'react';
import { AdminModal } from './components/AdminModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LeadCaptureSection } from './components/LeadCaptureSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { DEFAULT_AGENCY_WHATSAPP } from './data/seedProjects';
import type { LeadSubmission, PortfolioProject } from './types/portfolio';
import {
  loadLeads,
  loadProjects,
  resetProjectsToSeed,
  saveLeads,
  saveProjects,
} from './utils/storage';

export default function App() {
  const [projects, setProjects] = useState<PortfolioProject[]>(() => loadProjects());
  const [leads, setLeads] = useState<LeadSubmission[]>(() => loadLeads());
  const [adminOpen, setAdminOpen] = useState(false);

  const handleUpdateProjects = (next: PortfolioProject[]) => {
    const ordered = [...next].map((item, idx) => ({ ...item, order: idx }));
    setProjects(ordered);
    saveProjects(ordered);
  };

  const handleResetProjects = () => {
    const restored = resetProjectsToSeed();
    setProjects(restored);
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
      <Header onOpenAdmin={() => setAdminOpen(true)} />

      <main>
        <HeroSection projects={projects} />
        <ServicesSection />
        <PortfolioSection projects={projects} />
        <LeadCaptureSection
          agencyWhatsApp={DEFAULT_AGENCY_WHATSAPP}
          onAddLead={handleAddLead}
        />
      </main>

      <Footer />

      <AdminModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        projects={projects}
        leads={leads}
        onUpdateProjects={handleUpdateProjects}
        onResetProjects={handleResetProjects}
        onDeleteLead={handleDeleteLead}
      />
    </div>
  );
}
