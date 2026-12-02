import { DEFAULT_AGENCY_WHATSAPP, SEED_PROJECTS } from '../data/seedProjects';
import type { LeadSubmission, PortfolioProject } from '../types/portfolio';

const PROJECTS_KEY = 'dgpixel_portfolio_projects_v4';
const LEADS_KEY = 'dgpixel_portfolio_leads_v1';
const WHATSAPP_KEY = 'dgpixel_agency_whatsapp_v1';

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

export function loadAgencyWhatsApp(): string {
  try {
    return window.localStorage.getItem(WHATSAPP_KEY) || DEFAULT_AGENCY_WHATSAPP;
  } catch {
    return DEFAULT_AGENCY_WHATSAPP;
  }
}

export function saveAgencyWhatsApp(phone: string): void {
  try {
    const cleaned = phone.replace(/\D/g, '') || DEFAULT_AGENCY_WHATSAPP;
    window.localStorage.setItem(WHATSAPP_KEY, cleaned);
  } catch {
    // Ignore storage errors
  }
}
