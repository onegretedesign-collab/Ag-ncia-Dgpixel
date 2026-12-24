import { SEED_PARTNERS, SEED_PROJECTS } from '../data/seedProjects';
import type { LeadSubmission, Partner, PortfolioProject } from '../types/portfolio';

const PROJECTS_KEY = 'dgpixel_portfolio_projects_v11';
const LEADS_KEY = 'dgpixel_portfolio_leads_v1';
const PARTNERS_KEY = 'dgpixel_portfolio_partners_v4';
const CONSULTORIA_PUBLISHED_KEY = 'dgpixel_consultoria_published_v1';

export function loadProjects(): PortfolioProject[] {
  try {
    const raw = window.localStorage.getItem(PROJECTS_KEY);
    if (!raw) return SEED_PROJECTS;
    const parsed = JSON.parse(raw) as PortfolioProject[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return SEED_PROJECTS;
    }
    return [...parsed].sort((a, b) => a.order - b.order);
  } catch {
    return SEED_PROJECTS;
  }
}

export function saveProjects(projects: PortfolioProject[]): void {
  try {
    const ordered = [...projects]
      .sort((a, b) => a.order - b.order)
      .map((item, index) => ({ ...item, order: index }));
    window.localStorage.setItem(PROJECTS_KEY, JSON.stringify(ordered));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function resetProjectsToSeed(): PortfolioProject[] {
  saveProjects(SEED_PROJECTS);
  return SEED_PROJECTS;
}

export function loadLeads(): LeadSubmission[] {
  try {
    const raw = window.localStorage.getItem(LEADS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as LeadSubmission[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLeads(leads: LeadSubmission[]): void {
  try {
    window.localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function loadPartners(): Partner[] {
  try {
    const raw = window.localStorage.getItem(PARTNERS_KEY);
    if (raw === null) return SEED_PARTNERS;
    const parsed = JSON.parse(raw) as Partner[];
    if (!Array.isArray(parsed)) return SEED_PARTNERS;
    return [...parsed].sort((a, b) => a.order - b.order);
  } catch {
    return SEED_PARTNERS;
  }
}

export function savePartners(partners: Partner[]): void {
  try {
    const ordered = [...partners]
      .sort((a, b) => a.order - b.order)
      .map((item, index) => ({ ...item, order: index }));
    window.localStorage.setItem(PARTNERS_KEY, JSON.stringify(ordered));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function loadConsultoriaPublished(): boolean {
  try {
    return window.localStorage.getItem(CONSULTORIA_PUBLISHED_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveConsultoriaPublished(published: boolean): void {
  try {
    window.localStorage.setItem(CONSULTORIA_PUBLISHED_KEY, published ? 'true' : 'false');
  } catch {
    // Ignore storage quota issues gracefully
  }
}
