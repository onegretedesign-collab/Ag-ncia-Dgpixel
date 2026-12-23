import type {
  ConsultoriaWaitlistInput,
  ConsultoriaWaitlistValidationResult,
  LeadFormInput,
  LeadSubmission,
  LeadValidationResult,
  Partner,
  PartnerFormInput,
  PartnerValidationResult,
  PortfolioProject,
} from '../types/portfolio';

export function formatBrazilianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function normalizeProjectUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function isValidHttpUrl(raw: string): boolean {
  const normalized = normalizeProjectUrl(raw);
  try {
    const parsed = new URL(normalized);
    return (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      parsed.hostname.includes('.')
    );
  } catch {
    return false;
  }
}

export function isValidImageSource(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:image/')) return true;
  if (trimmed.startsWith('/')) return true;
  return isValidHttpUrl(trimmed);
}

export function validatePartnerInput(input: PartnerFormInput): PartnerValidationResult {
  if (input.name.trim().length < 2) {
    return { valid: false, error: 'Informe o nome do parceiro.' };
  }
  if (!isValidImageSource(input.logoUrl)) {
    return {
      valid: false,
      error: 'Informe a URL da logo ou envie uma imagem do seu dispositivo.',
    };
  }
  if (!isValidHttpUrl(input.url)) {
    return {
      valid: false,
      error: 'Informe um link de destino válido (ex: https://parceiro.com.br).',
    };
  }
  return { valid: true, error: '' };
}

export function extractHostname(url: string): string {
  try {
    const parsed = new URL(normalizeProjectUrl(url));
    return parsed.hostname.replace(/^www\./i, '');
  } catch {
    return url;
  }
}

export function validateLeadForm(input: LeadFormInput): LeadValidationResult {
  const errors: Partial<Record<keyof LeadFormInput, string>> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Informe seu nome completo ou nome da empresa.';
  }

  const phoneDigits = input.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10) {
    errors.phone = 'Informe um número de WhatsApp ou telefone válido com DDD.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(input.email.trim())) {
    errors.email = 'Informe um endereço de e-mail válido.';
  }

  if (!input.sector.trim()) {
    errors.sector = 'Selecione ou informe seu ramo de atuação.';
  } else if (
    input.sector === 'Outro' &&
    (!input.customSector || input.customSector.trim().length < 2)
  ) {
    errors.customSector = 'Descreva brevemente seu ramo de atuação.';
  }

  if (!input.projectType.trim()) {
    errors.projectType = 'Selecione o tipo de projeto desejado.';
  }

  if (!input.description.trim() || input.description.trim().length < 8) {
    errors.description = 'Conte um pouco sobre sua ideia (mínimo de 8 caracteres).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function reorderProjects(
  projects: PortfolioProject[],
  id: string,
  direction: 'up' | 'down'
): PortfolioProject[] {
  return reorderOrderedItems(projects, id, direction);
}

export function reorderPartners(
  partners: Partner[],
  id: string,
  direction: 'up' | 'down'
): Partner[] {
  return reorderOrderedItems(partners, id, direction);
}

function reorderOrderedItems<T extends { id: string; order: number }>(
  items: T[],
  id: string,
  direction: 'up' | 'down'
): T[] {
  const sorted = [...items].sort((a, b) => a.order - b.order);
  const idx = sorted.findIndex((p) => p.id === id);
  if (idx === -1) return sorted;

  const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (targetIdx < 0 || targetIdx >= sorted.length) return sorted;

  const next = [...sorted];
  const [moved] = next.splice(idx, 1);
  next.splice(targetIdx, 0, moved);

  return next.map((item, index) => ({ ...item, order: index }));
}

export function getUniqueCategories(projects: PortfolioProject[]): string[] {
  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const project of projects) {
    const cat = project.category.trim();
    if (cat && !seen.has(cat)) {
      seen.add(cat);
      ordered.push(cat);
    }
  }
  return ordered;
}

export function stepCircularIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return (((current + delta) % total) + total) % total;
}

export function getCircularOffset(index: number, activeIndex: number, total: number): number {
  if (total <= 1) return 0;
  const raw = (((index - activeIndex) % total) + total) % total;
  const half = Math.floor(total / 2);
  if (raw > half) {
    return raw - total;
  }
  return raw;
}

export function computeParallaxProgress(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number
): number {
  if (viewportHeight <= 0 || rectHeight <= 0) return 0;
  const sectionCenter = rectTop + rectHeight / 2;
  const viewportCenter = viewportHeight / 2;
  const maxDistance = (viewportHeight + rectHeight) / 2;
  if (maxDistance <= 0) return 0;
  const raw = (viewportCenter - sectionCenter) / maxDistance;
  return Math.max(-1, Math.min(1, raw));
}

export function buildDirectWhatsAppUrl(
  agencyPhone: string = '5564984530700',
  message: string = 'Olá, Rogério! Vi o portfólio da Agência Dgpixel e gostaria de conversar sobre um projeto.'
): string {
  const cleanAgency = agencyPhone.replace(/\D/g, '') || '5564984530700';
  return `https://wa.me/${cleanAgency}?text=${encodeURIComponent(message)}`;
}

export function buildLeadWhatsAppUrl(
  lead: Pick<LeadSubmission, 'name' | 'phone' | 'email' | 'sector' | 'projectType' | 'description'>,
  agencyPhone: string
): string {
  const cleanAgency = agencyPhone.replace(/\D/g, '') || '5564984530700';
  const lines = [
    'Olá, Agência Dgpixel! Gostaria de solicitar um orçamento:',
    '',
    `*Nome / Empresa:* ${lead.name}`,
    `*WhatsApp:* ${lead.phone}`,
    `*E-mail:* ${lead.email}`,
    `*Ramo de atuação:* ${lead.sector}`,
    `*Projeto desejado:* ${lead.projectType}`,
    `*Detalhes da ideia:* ${lead.description}`,
  ];
  return `https://wa.me/${cleanAgency}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildAdminOutreachWhatsAppUrl(lead: LeadSubmission): string {
  let digits = lead.phone.replace(/\D/g, '');
  if (digits.length === 10 || digits.length === 11) {
    digits = `55${digits}`;
  }
  const message = `Olá, ${lead.name}! Tudo bem? Aqui é da Agência Dgpixel. Recebemos sua solicitação sobre ${lead.projectType} para o segmento ${lead.sector} e gostaríamos de conversar sobre a sua ideia!`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function validateConsultoriaWaitlist(
  input: ConsultoriaWaitlistInput
): ConsultoriaWaitlistValidationResult {
  const errors: Partial<Record<keyof ConsultoriaWaitlistInput, string>> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Informe seu nome completo ou empresa.';
  }

  const phoneDigits = input.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10) {
    errors.phone = 'Informe um WhatsApp válido com DDD.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(input.email.trim())) {
    errors.email = 'Informe um endereço de e-mail válido.';
  }

  if (!input.profile.trim()) {
    errors.profile = 'Selecione o seu perfil de atendimento.';
  }

  if (!input.interest.trim()) {
    errors.interest = 'Selecione o formato de seu interesse.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildConsultoriaWhatsAppUrl(
  input: ConsultoriaWaitlistInput,
  agencyPhone: string = '5564984530700'
): string {
  const cleanAgency = agencyPhone.replace(/\D/g, '') || '5564984530700';
  const lines = [
    'Olá, Rogério! Quero entrar na lista VIP da Consultoria e Treinamentos (Parceria Dgpixel + Prof. José Florêncio da Silva Neto):',
    '',
    `*Nome / Empresa:* ${input.name.trim()}`,
    `*WhatsApp:* ${input.phone.trim()}`,
    `*E-mail:* ${input.email.trim()}`,
    `*Perfil:* ${input.profile}`,
    `*Formato de interesse:* ${input.interest}`,
  ];
  if (input.goal.trim()) {
    lines.push(`*Objetivo:* ${input.goal.trim()}`);
  }
  return `https://wa.me/${cleanAgency}?text=${encodeURIComponent(lines.join('\n'))}`;
}
