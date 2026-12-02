import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { AGENCY_CONTACT, LEAD_PROJECT_TYPES, LEAD_SECTORS } from '../data/seedProjects';
import type { LeadFormInput, LeadSubmission } from '../types/portfolio';
import {
  buildDirectWhatsAppUrl,
  buildLeadWhatsAppUrl,
  formatBrazilianPhone,
  validateLeadForm,
} from '../utils/portfolioLogic';

interface LeadCaptureSectionProps {
  agencyWhatsApp: string;
  onAddLead: (lead: LeadSubmission) => void;
}

const INITIAL_FORM: LeadFormInput = {
  name: '',
  phone: '',
  email: '',
  sector: '',
  customSector: '',
  projectType: '',
  description: '',
};

export function LeadCaptureSection({
  agencyWhatsApp,
  onAddLead,
}: LeadCaptureSectionProps) {
  const [form, setForm] = useState<LeadFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof LeadFormInput, string>>>({});
  const [submittedLead, setSubmittedLead] = useState<LeadSubmission | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateLeadForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const resolvedSector =
      form.sector === 'Outro' && form.customSector?.trim()
        ? form.customSector.trim()
        : form.sector;

    const newLead: LeadSubmission = {
      id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      sector: resolvedSector,
      projectType: form.projectType,
      description: form.description.trim(),
      createdAt: new Date().toISOString(),
    };

    onAddLead(newLead);
    setSubmittedLead(newLead);
    setErrors({});
    setForm(INITIAL_FORM);
  };

  const clearFieldError = (field: keyof LeadFormInput) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const whatsappUrl = submittedLead
    ? buildLeadWhatsAppUrl(submittedLead, agencyWhatsApp)
    : '';
  const directWhatsAppUrl = buildDirectWhatsAppUrl(agencyWhatsApp);

  return (
    <section id="orcamento" className="relative bg-white py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Organic Curved Black Piano Band (referencing the bold dark sweeping curve) */}
        <div className="piano-surface relative overflow-hidden rounded-[32px] border border-white/10 px-6 py-12 text-white shadow-[0_30px_80px_-24px_rgba(5,5,7,0.65)] sm:rounded-[48px] sm:px-10 sm:py-16 lg:rounded-[64px] lg:px-16">
          {/* Subtle specular accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#FF6B1A]/15 blur-[110px]"
          />

          <div className="relative grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Persuasive Column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 rounded-full bg-[#FF6B1A]" />
                <p className="font-display text-sm font-bold text-[#FF8433]">
                  Vamos Criar Algo Incrível
                </p>
              </div>

              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                Seu Sucesso é a{' '}
                <span className="text-[#FF6B1A]">Nossa Missão</span>
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#C9CCD6]">
                Quer um site, landing page ou aplicativo profissional para o seu negócio? Preencha os dados ao lado para receber uma proposta personalizada da Agência Dgpixel.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm text-[#C9CCD6]">
                <div>
                  <p className="font-semibold text-white">Atendimento consultivo direto</p>
                  <p className="mt-0.5 text-xs text-[#9EA3B0]">
                    Analisamos seu segmento e sugerimos a melhor arquitetura de páginas e conversão.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-white">Entrega ágil e pronta para vender</p>
                  <p className="mt-0.5 text-xs text-[#9EA3B0]">
                    Integração com WhatsApp, SEO configurado e layout 100% adaptado para celular e desktop.
                  </p>
                </div>
              </div>

              {/* Direct WhatsApp Contact Card */}
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 flex items-center justify-between gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-4 transition-colors duration-200 hover:border-[#FF6B1A]/60 hover:bg-[#FF6B1A]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6B1A]/15 text-[#FF6B1A]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FF8433]">
                      WhatsApp Direto
                    </p>
                    <p className="font-display text-sm font-bold text-white">
                      {AGENCY_CONTACT.name}
                    </p>
                    <p className="font-mono text-xs text-[#C9CCD6]">
                      {AGENCY_CONTACT.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#9EA3B0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF6B1A]"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Right Modern Lead Capture Form */}
            <div className="lg:col-span-7">
              <div className="piano-card-gloss rounded-2xl border border-white/12 p-6 backdrop-blur-xl sm:p-8">
                {submittedLead ? (
                  <div
                    data-testid="lead-success-box"
                    className="flex flex-col items-start gap-5 py-4"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF6B1A]/15 text-[#FF6B1A]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        Solicitação enviada com sucesso
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#C9CCD6]">
                        Obrigado, <strong className="text-white">{submittedLead.name}</strong>. Seus dados foram registrados com sucesso. Se quiser agilizar o atendimento agora mesmo, envie os detalhes direto para o nosso WhatsApp.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#FF6B1A] px-5 py-2.5 text-sm font-bold text-[#08080A] transition-colors hover:bg-[#FF7F33]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Enviar direto no WhatsApp da Dgpixel</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setSubmittedLead(null)}
                        className="inline-flex min-h-11 cursor-pointer items-center rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#FF6B1A]/60 hover:text-[#FF6B1A]"
                      >
                        Enviar nova solicitação
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {/* Nome / Empresa */}
                      <div>
                        <label
                          htmlFor="lead-name"
                          className="mb-1.5 block text-xs font-semibold text-[#D6D9E2]"
                        >
                          Nome completo / Empresa *
                        </label>
                        <input
                          id="lead-name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, name: e.target.value }));
                            clearFieldError('name');
                          }}
                          placeholder="Ex: João Silva · Clínica Vida"
                          className="min-h-11 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
                        />
                        {errors.name && (
                          <p role="alert" className="mt-1 text-xs text-[#FF8A47]">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* WhatsApp / Telefone */}
                      <div>
                        <label
                          htmlFor="lead-phone"
                          className="mb-1.5 block text-xs font-semibold text-[#D6D9E2]"
                        >
                          WhatsApp / Telefone *
                        </label>
                        <input
                          id="lead-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          required
                          value={form.phone}
                          onChange={(e) => {
                            setForm((prev) => ({
                              ...prev,
                              phone: formatBrazilianPhone(e.target.value),
                            }));
                            clearFieldError('phone');
                          }}
                          placeholder="(64) 99999-9999"
                          className="min-h-11 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
                        />
                        {errors.phone && (
                          <p role="alert" className="mt-1 text-xs text-[#FF8A47]">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {/* E-mail */}
                      <div>
                        <label
                          htmlFor="lead-email"
                          className="mb-1.5 block text-xs font-semibold text-[#D6D9E2]"
                        >
                          E-mail *
                        </label>
                        <input
                          id="lead-email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, email: e.target.value }));
                            clearFieldError('email');
                          }}
                          placeholder="contato@suaempresa.com.br"
                          className="min-h-11 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
                        />
                        {errors.email && (
                          <p role="alert" className="mt-1 text-xs text-[#FF8A47]">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      {/* Ramo / Campo de trabalho */}
                      <div>
                        <label
                          htmlFor="lead-sector"
                          className="mb-1.5 block text-xs font-semibold text-[#D6D9E2]"
                        >
                          Ramo / Campo de trabalho *
                        </label>
                        <select
                          id="lead-sector"
                          name="sector"
                          required
                          value={form.sector}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, sector: e.target.value }));
                            clearFieldError('sector');
                          }}
                          className="min-h-11 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 text-sm text-white focus:border-[#FF6B1A] focus:outline-none"
                        >
                          <option value="">Selecione seu segmento</option>
                          {LEAD_SECTORS.map((sector) => (
                            <option key={sector} value={sector}>
                              {sector}
                            </option>
                          ))}
                        </select>
                        {errors.sector && (
                          <p role="alert" className="mt-1 text-xs text-[#FF8A47]">
                            {errors.sector}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Conditional custom sector field when 'Outro' is chosen */}
                    {form.sector === 'Outro' && (
                      <div>
                        <label
                          htmlFor="lead-custom-sector"
                          className="mb-1.5 block text-xs font-semibold text-[#D6D9E2]"
                        >
                          Qual é o seu ramo de atuação? *
                        </label>
                        <input
                          id="lead-custom-sector"
                          name="customSector"
                          type="text"
                          value={form.customSector ?? ''}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, customSector: e.target.value }));
                            clearFieldError('customSector');
                          }}
                          placeholder="Ex: Imobiliária, Arquitetura, Educação..."
                          className="min-h-11 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
                        />
                        {errors.customSector && (
                          <p role="alert" className="mt-1 text-xs text-[#FF8A47]">
                            {errors.customSector}
                          </p>
                        )}
                      </div>
                    )}

                    {/* O que deseja criar */}
                    <div>
                      <label
                        htmlFor="lead-project-type"
                        className="mb-1.5 block text-xs font-semibold text-[#D6D9E2]"
                      >
                        O que deseja criar? *
                      </label>
                      <select
                        id="lead-project-type"
                        name="projectType"
                        required
                        value={form.projectType}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, projectType: e.target.value }));
                          clearFieldError('projectType');
                        }}
                        className="min-h-11 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 text-sm text-white focus:border-[#FF6B1A] focus:outline-none"
                      >
                        <option value="">Escolha o tipo de solução</option>
                        {LEAD_PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.projectType && (
                        <p role="alert" className="mt-1 text-xs text-[#FF8A47]">
                          {errors.projectType}
                        </p>
                      )}
                    </div>

                    {/* Breve descrição */}
                    <div>
                      <label
                        htmlFor="lead-description"
                        className="mb-1.5 block text-xs font-semibold text-[#D6D9E2]"
                      >
                        Breve descrição da ideia *
                      </label>
                      <textarea
                        id="lead-description"
                        name="description"
                        rows={3}
                        required
                        value={form.description}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, description: e.target.value }));
                          clearFieldError('description');
                        }}
                        placeholder="Conte rapidamente seus objetivos, funcionalidades desejadas ou referências..."
                        className="w-full rounded-xl border border-white/15 bg-[#09090D] p-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
                      />
                      {errors.description && (
                        <p role="alert" className="mt-1 text-xs text-[#FF8A47]">
                          {errors.description}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#FF6B1A] px-6 py-3 text-sm font-bold text-[#08080A] shadow-[0_12px_30px_rgba(255,107,26,0.28)] transition-all duration-150 hover:bg-[#FF7F33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Enviar Solicitação</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
