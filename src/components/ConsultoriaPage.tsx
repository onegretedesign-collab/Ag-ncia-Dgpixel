import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  ExternalLink,
  GraduationCap,
  Laptop,
  MessageCircle,
  Play,
  Users,
} from 'lucide-react';
import heroStudioImg from '../assets/images/consultoria_hero_studio_1796870265873.jpg';
import mentoriaPresencialImg from '../assets/images/consultoria_mentoria_presencial_1796870268307.jpg';
import ebooksEditorialImg from '../assets/images/consultoria_ebooks_editorial_1796870269129.jpg';
import {
  PROFESSOR_FULL_NAME,
  PROFESSOR_TITLE,
  TRAINING_CONSIDERATIONS,
  TRAINING_TRACKS,
  countTrackPeopleTopics,
  type TrainingTrack,
  type TrainingTrackId,
} from '../data/consultoriaTrainings';
import { AGENCY_CONTACT } from '../data/seedProjects';
import type { ConsultoriaWaitlistInput, LeadSubmission } from '../types/portfolio';
import {
  buildConsultoriaWhatsAppUrl,
  formatBrazilianPhone,
  validateConsultoriaWaitlist,
} from '../utils/portfolioLogic';

interface ConsultoriaPageProps {
  agencyWhatsApp: string;
  isPublished: boolean;
  onBackHome: () => void;
  onAddLead: (lead: LeadSubmission) => void;
}

const YOUTUBE_CHANNEL_URL =
  'https://www.youtube.com/channel/UCdzZDpIVK0Xjw2yIMwm3tBQ';

const WAITLIST_PROFILES = [
  'Empresário / Empresa',
  'Gestor / Coordenador',
  'Líder / Professor / Instituição de Ensino',
  'Colaborador / Aluno',
  'Profissional / Finanças Pessoais',
] as const;

const WAITLIST_INTERESTS = [
  'Mentoria Online',
  'Mentoria Presencial',
  'Cursos',
  'Ebooks',
  'Treinamentos & Palestras Sob Medida',
  'Pacote Corporativo Completo',
] as const;

const FEATURED_YOUTUBE_EPISODES = [
  {
    id: 'dUGG30qro7I',
    series: 'Temporada 1 · Gestão de Vendas',
    title: 'Vender Não é Dom, É Técnica Pura',
    summary:
      'Como estruturar processos previsíveis de venda e negociação para gerar caixa recorrente com método e disciplina.',
    url: 'https://www.youtube.com/watch?v=dUGG30qro7I',
  },
  {
    id: 'SvmoUifKyWU',
    series: 'Temporada 2 · Avaliação de Desempenho',
    title: 'O Fim do Tribunal Corporativo',
    summary:
      'Indicadores claros, alinhamento de metas e cultura de resultado para empresas que querem crescer com segurança.',
    url: 'https://www.youtube.com/watch?v=SvmoUifKyWU',
  },
  {
    id: 'JUC3t1NcXoI',
    series: 'Temporada 2 · Liderança & Performance',
    title: 'Forças Invisíveis no Trabalho',
    summary:
      'Os fatores silenciosos que impactam produtividade, margem operacional e decisões estratégicas no dia a dia.',
    url: 'https://www.youtube.com/watch?v=JUC3t1NcXoI',
  },
] as const;

const INITIAL_FORM: ConsultoriaWaitlistInput = {
  name: '',
  phone: '',
  email: '',
  profile: '',
  interest: '',
  goal: '',
};

export function ConsultoriaPage({
  agencyWhatsApp,
  isPublished,
  onBackHome,
  onAddLead,
}: ConsultoriaPageProps) {
  const [form, setForm] = useState<ConsultoriaWaitlistInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ConsultoriaWaitlistInput, string>>
  >({});
  const [submittedData, setSubmittedData] =
    useState<ConsultoriaWaitlistInput | null>(null);
  const [activeTrackId, setActiveTrackId] = useState<TrainingTrackId>('gestores');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [presencialImgFailed, setPresencialImgFailed] = useState(false);
  const [ebooksImgFailed, setEbooksImgFailed] = useState(false);
  const [professorImgFailed, setProfessorImgFailed] = useState(false);
  const [podImgFailed, setPodImgFailed] = useState(false);

  const activeTrack =
    TRAINING_TRACKS.find((track) => track.id === activeTrackId) ?? TRAINING_TRACKS[0];

  const handleSelectOffering = (interestLabel: string) => {
    setSubmittedData(null);
    setForm((prev) => ({ ...prev, interest: interestLabel }));
    setErrors((prev) => ({ ...prev, interest: undefined }));
    const target = document.getElementById('lista-vip');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectTrack = (track: TrainingTrack) => {
    setSubmittedData(null);
    setForm((prev) => ({
      ...prev,
      interest: track.recommendedInterest,
      goal: track.prefillGoal,
    }));
    setErrors((prev) => ({ ...prev, interest: undefined }));
    const target = document.getElementById('lista-vip');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFieldChange = (
    field: keyof ConsultoriaWaitlistInput,
    value: string
  ) => {
    const nextValue = field === 'phone' ? formatBrazilianPhone(value) : value;
    setForm((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = validateConsultoriaWaitlist(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const cleanSubmission: ConsultoriaWaitlistInput = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      profile: form.profile,
      interest: form.interest,
      goal: form.goal.trim(),
    };

    const newLead: LeadSubmission = {
      id: `lead-consultoria-${Date.now()}`,
      name: cleanSubmission.name,
      phone: cleanSubmission.phone,
      email: cleanSubmission.email,
      sector: `Consultoria & Treinamentos · ${cleanSubmission.profile}`,
      projectType: `${cleanSubmission.interest} (Prof. ${PROFESSOR_FULL_NAME})`,
      description:
        cleanSubmission.goal ||
        `Pré-cadastro na Lista VIP para ${cleanSubmission.interest} — Parceria Dgpixel & Prof. ${PROFESSOR_FULL_NAME}.`,
      createdAt: new Date().toISOString(),
    };

    onAddLead(newLead);
    setSubmittedData(cleanSubmission);
    setErrors({});
    setForm(INITIAL_FORM);
  };

  const whatsappConfirmUrl = submittedData
    ? buildConsultoriaWhatsAppUrl(submittedData, agencyWhatsApp)
    : buildConsultoriaWhatsAppUrl(
        {
          name: 'Interessado na Consultoria',
          phone: AGENCY_CONTACT.phoneDisplay,
          email: 'contato@agenciadgpixel.com',
          profile: 'Empresário / Empresa',
          interest: 'Lista VIP de Lançamento',
          goal: `Quero receber informações em primeira mão sobre as mentorias, cursos, ebooks e treinamentos com o Professor ${PROFESSOR_FULL_NAME}.`,
        },
        agencyWhatsApp
      );

  return (
    <div data-testid="consultoria-page" className="bg-white text-[#0B0B0E]">
      {/* Stage 1: Executive Hero Proposition */}
      <section
        id="consultoria-inicio"
        className="relative overflow-hidden bg-[#050507] pt-14 pb-24 text-white sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
      >
        {/* Full-bleed dark editorial studio backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden bg-[#050507]"
        >
          {!heroImgFailed && (
            <img
              src={heroStudioImg}
              alt=""
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="h-full w-full object-cover object-center opacity-55"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#07070B]/88 to-[#07070B]/40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050507]/70 via-transparent to-[#050507]/95" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 whitespace-nowrap text-xs font-semibold text-[#D2D4DC] transition-colors hover:text-[#FF6B1A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B1A]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Voltar ao Portfólio Agência Dgpixel</span>
            </button>

            <p className="text-xs font-medium tracking-wide text-[#A5AAB6]">
              {isPublished
                ? `Parceria Oficial · Agência Dgpixel & Prof. ${PROFESSOR_FULL_NAME}`
                : 'Prévia em Standby · Breve Parceria Agência Dgpixel'}
            </p>
          </div>

          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-medium tracking-wide text-[#FF8433]">
              Em Breve · Parceria Dgpixel · Finanças, Liderança &amp; Alta Performance
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.7vw,3.95rem)] font-extrabold leading-[1.06] tracking-tight text-white [text-wrap:balance]">
              Domine as Finanças do seu{' '}
              <span className="text-[#FF6B1A]">Negócio e Patrimônio</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D4D7E0] sm:text-lg">
              Consultoria financeira, formações e treinamentos sob medida para
              empresas, gestores, equipes e pessoas que buscam evoluir em
              finanças, liderança, vendas e tecnologia — com o{' '}
              <strong className="font-semibold text-white">
                Professor {PROFESSOR_FULL_NAME}
              </strong>
              , {PROFESSOR_TITLE}.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#lista-vip"
                className="inline-flex min-h-12 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl bg-[#FF6B1A] px-6 py-3 text-sm font-bold text-[#08080A] shadow-[0_12px_32px_rgba(255,107,26,0.28)] transition-colors duration-150 hover:bg-[#FF7F33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
              >
                <span>Entrar na Lista VIP</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#treinamentos"
                className="inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-[#08080C]/70 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-150 hover:border-[#FF6B1A]/60 hover:bg-[#0B0B10]/90"
              >
                <span>Explorar Trilhas de Treinamento</span>
              </a>
            </div>
          </div>

          {/* Full-width quiet 3-column proof bar below hero split */}
          <div className="mt-14 grid grid-cols-1 gap-6 border-t border-white/12 pt-7 sm:grid-cols-3">
            <div>
              <p className="font-display text-xl font-bold tabular-nums text-white sm:text-2xl">
                04 Formatos
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#B2B7C4]">
                Mentorias Online, Mentorias Presenciais, Cursos e Ebooks
              </p>
            </div>
            <div>
              <p className="font-display text-xl font-bold tabular-nums text-white sm:text-2xl">
                03 Trilhas Completas
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#B2B7C4]">
                Gestores e Coordenadores · Líderes e Professores · Colaboradores e Alunos
              </p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-[#FF6B1A] sm:text-2xl">
                Breve Parceria Dgpixel
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#B2B7C4]">
                Treinamentos sob medida, dinâmicas práticas e acesso VIP
              </p>
            </div>
          </div>
        </div>

        {/* Organic curved wave transition to white */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 86"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="h-12 w-full sm:h-16"
          >
            <path
              d="M0 32C280 86 640 86 980 42C1180 16 1330 6 1440 14V86H0V32Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </section>

      {/* Stage 2: Asymmetric Bento Grid of the 4 Core Financial Offerings */}
      <section id="solucoes" className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <h2 className="font-display text-sm font-bold text-[#D44700]">
                  Soluções em Preparação
                </h2>
                <span
                  aria-hidden="true"
                  className="h-[2px] w-12 rounded-full bg-[#FF6B1A]"
                />
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B0B0E] sm:text-4xl [text-wrap:balance]">
                Quatro frentes práticas para acelerar sua gestão financeira
              </p>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#4E535B]">
              Cada formato foi desenhado para entregar método aplicável desde o
              primeiro encontro — sem teoria distante da realidade do caixa.
            </p>
          </div>

          {/* Asymmetric 12-col bento grid (7+5 and 5+7) */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 01. Mentorias Online (Featured Dark Piano Card — 7 cols) */}
            <article className="piano-surface relative flex flex-col justify-between overflow-hidden rounded-2xl border border-black/15 p-7 text-white sm:p-9 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-xs font-semibold tabular-nums text-[#FF8433]">
                    01. Atendimento Remoto · Individual ou em Grupo
                  </p>
                  <Laptop
                    className="h-5 w-5 shrink-0 text-[#FF6B1A]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Mentorias Online
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#D4D7E0] sm:text-base">
                  Encontros estratégicos ao vivo por videoconferência para
                  empresários e profissionais organizarem fluxo de caixa,
                  precificação, reservas financeiras e decisões de crescimento
                  com acompanhamento direto do Professor {PROFESSOR_FULL_NAME}.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Diagnóstico de Caixa &amp; Margem
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A5AAB6]">
                      Mapeamento de gargalos, custos ocultos e metas financeiras
                      reais.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Plano de Ação Aplicável
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A5AAB6]">
                      Planilhas práticas, roteiro semanal e revisão de
                      indicadores.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#A5AAB6]">
                  Vagas limitadas na abertura da turma
                </span>
                <button
                  type="button"
                  onClick={() => handleSelectOffering('Mentoria Online')}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-[#FF6B1A] px-5 py-2.5 text-xs font-bold text-[#08080A] transition-colors hover:bg-[#FF7F33]"
                >
                  <span>Reservar prioridade</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* 02. Mentorias Presenciais (Editorial Photo Card — 5 cols) */}
            <article className="flex flex-col overflow-hidden rounded-2xl border border-[#E6E8EC] bg-white lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E0E13]">
                {!presencialImgFailed ? (
                  <img
                    src={mentoriaPresencialImg}
                    alt="Sessão de mentoria presencial corporativa em sala executiva"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setPresencialImgFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#0D0D12] text-[#FF6B1A]">
                    <Users className="h-10 w-10" aria-hidden="true" />
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <p className="font-mono text-xs font-semibold tabular-nums text-[#D44700]">
                    02. In-Company &amp; Executivo
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B0B0E]">
                    Mentorias Presenciais
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E535B]">
                    Imersão presencial na sua empresa ou em turmas executivas
                    fechadas. Alinhamento financeiro, gestão comercial e
                    avaliação de performance para diretores, sócios e equipes.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#ECEEF2] pt-5">
                  <span className="text-xs text-[#525760]">
                    Sob agendamento · Parceria Dgpixel
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectOffering('Mentoria Presencial')}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap text-xs font-bold text-[#D44700] transition-colors hover:text-[#0B0B0E]"
                  >
                    <span>Tenho interesse</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>

            {/* 03. Cursos (Clean Architectural Card — 5 cols) */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#E6E8EC] bg-[#F7F8FA] p-7 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-xs font-semibold tabular-nums text-[#D44700]">
                    03. Formação Prática &amp; Certificada
                  </p>
                  <GraduationCap
                    className="h-5 w-5 shrink-0 text-[#FF6B1A]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#0B0B0E]">
                  Cursos Especializados
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#4E535B]">
                  Trilhas objetivas passo a passo combinando educação
                  financeira, Excel aplicado a resultados, gestão de vendas e
                  uso inteligente de tecnologia no controle diário.
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#E4E7EC] pt-5 text-xs font-medium text-[#2C3038]">
                  <li>· Finanças pessoais e organização patrimonial na prática</li>
                  <li>· Gestão financeira e precificação para PMEs</li>
                  <li>· Planilhas inteligentes e indicadores de vendas</li>
                </ul>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#E4E7EC] pt-5">
                <span className="text-xs text-[#525760]">
                  Aulas gravadas + materiais de apoio
                </span>
                <button
                  type="button"
                  onClick={() => handleSelectOffering('Cursos')}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap text-xs font-bold text-[#D44700] transition-colors hover:text-[#0B0B0E]"
                >
                  <span>Entrar na lista</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* 04. Ebooks & Playbooks (Split Editorial Visual Card — 7 cols) */}
            <article className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E6E8EC] bg-white sm:grid-cols-12 lg:col-span-7">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101014] sm:col-span-5 sm:aspect-auto sm:h-full">
                {!ebooksImgFailed ? (
                  <img
                    src={ebooksEditorialImg}
                    alt="Coleção editorial de ebooks e playbooks de estratégia financeira"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setEbooksImgFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#101014] text-[#FF6B1A]">
                    <BookOpen className="h-10 w-10" aria-hidden="true" />
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <p className="font-mono text-xs font-semibold tabular-nums text-[#D44700]">
                    04. Biblioteca Digital · Acesso Imediato
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B0B0E]">
                    Ebooks &amp; Playbooks
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E535B]">
                    Guias digitais diretos ao ponto com checklists de diagnóstico
                    financeiro, modelos de orçamento empresarial e pessoal,
                    roteiros de negociação e ferramentas prontas para aplicar no
                    mesmo dia.
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECEEF2] pt-5">
                  <span className="text-xs text-[#525760]">
                    Leitura ágil · PDF + planilhas bônus
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectOffering('Ebooks')}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-[#0B0B0E] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#FF6B1A] hover:text-[#08080A]"
                  >
                    <span>Quero ser avisado</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Stage 2.5: Full Interactive Trainings & Formations Catalog */}
      <section
        id="treinamentos"
        className="scroll-mt-20 border-t border-[#E6E8EC] bg-[#F7F8FA] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <h2 className="font-display text-sm font-bold text-[#D44700]">
                  Formações &amp; Treinamentos Oficiais
                </h2>
                <span
                  aria-hidden="true"
                  className="h-[2px] w-12 rounded-full bg-[#FF6B1A]"
                />
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B0B0E] sm:text-4xl [text-wrap:balance]">
                Trilhas sob medida para líderes, educadores e equipes
              </p>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#4E535B]">
              Conteúdo estruturado pelo Professor {PROFESSOR_FULL_NAME} unindo
              desenvolvimento humano, finanças, liderança, vendas e recursos
              tecnológicos de alta performance.
            </p>
          </div>

          {/* 3-Audience Track Switcher */}
          <div
            role="tablist"
            aria-label="Trilhas de formação por público"
            className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {TRAINING_TRACKS.map((track) => {
              const isSelected = track.id === activeTrack.id;
              const peopleCount = countTrackPeopleTopics(track);
              const techCount = track.techTopics.length;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  id={`tab-track-${track.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-track-${track.id}`}
                  onClick={() => setActiveTrackId(track.id)}
                  className={`flex cursor-pointer flex-col items-start justify-between rounded-2xl border p-5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] ${
                    isSelected
                      ? 'border-[#0B0B0E] bg-[#0B0B0E] text-white shadow-[0_14px_34px_rgba(11,11,14,0.16)]'
                      : 'border-[#E4E7EC] bg-white text-[#0B0B0E] hover:border-[#FF6B1A]/60'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-bold tabular-nums ${
                        isSelected ? 'text-[#FF8433]' : 'text-[#D44700]'
                      }`}
                    >
                      Trilha {track.orderLabel}
                    </span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isSelected ? 'text-[#A5AAB6]' : 'text-[#525760]'
                      }`}
                    >
                      {peopleCount + techCount} temas
                    </span>
                  </div>
                  <span className="mt-2 font-display text-base font-extrabold tracking-tight sm:text-lg">
                    {track.shortLabel}
                  </span>
                  <span
                    className={`mt-1 text-xs ${
                      isSelected ? 'text-[#C9CCD6]' : 'text-[#525760]'
                    }`}
                  >
                    {peopleCount} desenvolvimento · {techCount} tecnologia
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Track Panel */}
          <div
            role="tabpanel"
            id={`panel-track-${activeTrack.id}`}
            aria-labelledby={`tab-track-${activeTrack.id}`}
            data-testid="active-training-panel"
            className="mt-6"
          >
            {/* Track Summary Strip */}
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E6E8EC] bg-white p-6 sm:p-7 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#D44700]">
                  {activeTrack.audience}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#3E434B] sm:text-base">
                  {activeTrack.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleSelectTrack(activeTrack)}
                className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 self-start whitespace-nowrap rounded-xl bg-[#FF6B1A] px-5 py-2.5 text-xs font-bold text-[#08080A] transition-colors hover:bg-[#FF7F33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] lg:self-center"
              >
                <span>Solicitar esta trilha sob medida</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Asymmetric 12-Col Curriculum Split */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left 7 Cols: Desenvolvimento de Pessoas & Liderança */}
              <div className="rounded-2xl border border-[#E6E8EC] bg-white p-6 sm:p-8 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECEEF2] pb-5">
                  <div>
                    <p className="font-mono text-xs font-semibold tabular-nums text-[#D44700]">
                      Eixo 01 · Humano, Financeiro &amp; Estratégico
                    </p>
                    <h3 className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#0B0B0E] sm:text-2xl">
                      {activeTrack.peopleHeading}
                    </h3>
                  </div>
                  <Users
                    className="h-5 w-5 shrink-0 text-[#FF6B1A]"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {activeTrack.peopleGroups.map((group) => (
                    <div
                      key={group.title}
                      className="rounded-xl border border-[#ECEEF2] bg-[#FAFBFD] p-5"
                    >
                      <h4 className="font-display text-sm font-bold text-[#0B0B0E]">
                        {group.title}
                      </h4>
                      <ul className="mt-3.5 space-y-2.5">
                        {group.topics.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[#3E434B]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B1A]"
                            />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 5 Cols: Recursos Tecnológicos (Black Piano Card) */}
              <div className="piano-surface flex flex-col justify-between rounded-2xl border border-black/15 p-6 text-white sm:p-8 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-5">
                    <div>
                      <p className="font-mono text-xs font-semibold tabular-nums text-[#FF8433]">
                        Eixo 02 · Ferramentas &amp; IA Aplicada
                      </p>
                      <h3 className="mt-1 font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                        {activeTrack.techHeading}
                      </h3>
                    </div>
                    <Cpu
                      className="h-5 w-5 shrink-0 text-[#FF6B1A]"
                      aria-hidden="true"
                    />
                  </div>

                  <ol className="mt-5 divide-y divide-white/8">
                    {activeTrack.techTopics.map((topic, index) => (
                      <li
                        key={topic}
                        className="flex items-start gap-3 py-2.5 text-xs leading-relaxed text-[#E2E5ED] first:pt-0 last:pb-0 sm:text-[13px]"
                      >
                        <span className="w-6 shrink-0 font-mono text-[11px] font-semibold tabular-nums text-[#FF8433]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <span className="text-xs text-[#A5AAB6]">
                    Prática aplicada · Word, Excel, Google &amp; IA
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectTrack(activeTrack)}
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap text-xs font-bold text-[#FF8433] transition-colors hover:text-white"
                  >
                    <span>Personalizar módulos</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Operational Considerations Strip (from Document Page 4, clean & brand-aligned) */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E4E7EC] pt-10 md:grid-cols-3">
            {TRAINING_CONSIDERATIONS.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-[#E6E8EC] bg-white p-6"
              >
                <p className="font-mono text-xs font-bold tabular-nums text-[#D44700]">
                  {item.number} · Diferencial
                </p>
                <h3 className="mt-2 font-display text-base font-extrabold tracking-tight text-[#0B0B0E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4E535B] sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stage 3: About Professor José Florêncio da Silva Neto & Real YouTube Channel Highlights */}
      <section
        id="mentor"
        className="showcase-grid-bg scroll-mt-20 border-y border-[#E6E8EC] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* 2-Column Balanced Split: Mentor Profile */}
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Portrait & Channel Philosophy Card */}
            <div className="flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#0B0B0E] text-white lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#060B14]">
                {!professorImgFailed ? (
                  <img
                    src="/assets/consultoria-professor-avatar.jpg"
                    alt={`Professor ${PROFESSOR_FULL_NAME} — ${PROFESSOR_TITLE}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setProfessorImgFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#0B0B0E] font-display text-4xl font-extrabold text-[#FF6B1A]">
                    JFN
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#FF8433]">
                    Canal Oficial · JF Neto - ProMaker
                  </p>
                  <blockquote className="mt-3 font-display text-lg font-bold leading-snug text-white">
                    “Toda aprendizagem genuína deriva da experiência.”
                  </blockquote>
                  <p className="mt-1.5 text-xs text-[#9EA3B0]">
                    John Dewey · Princípio educacional do canal
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#C9CCD6]">
                  <span>“Você pode aprender tudo, se quiser!”</span>
                  <a
                    href={YOUTUBE_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#FF6B1A] hover:underline"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Mentor Biography & Partnership Positioning */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E6E8EC] bg-white p-7 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="font-display text-sm font-bold text-[#D44700]">
                    Quem Conduz a Jornada
                  </h2>
                  <span
                    aria-hidden="true"
                    className="h-[2px] w-12 rounded-full bg-[#FF6B1A]"
                  />
                </div>

                <h3 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B0B0E] sm:text-4xl [text-wrap:balance]">
                  Professor {PROFESSOR_FULL_NAME}
                </h3>

                <p className="mt-1.5 text-sm font-semibold text-[#525760]">
                  {PROFESSOR_TITLE} · ProMaker Academy · Parceria Agência
                  Dgpixel
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[#4E535B] sm:text-base">
                  Educador, treinador e estrategista à frente do canal{' '}
                  <strong className="font-semibold text-[#0B0B0E]">
                    JF Neto - ProMaker
                  </strong>
                  , une didática acessível, ferramentas tecnológicas e visão
                  prática de gestão para capacitar gestores, líderes,
                  professores, equipes e pessoas comuns a tomarem decisões
                  financeiras, comerciais e profissionais com método.
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#4E535B] sm:text-base">
                  Com a nova frente em parceria com a{' '}
                  <strong className="font-semibold text-[#0B0B0E]">
                    Agência Dgpixel
                  </strong>
                  , seu portfólio de ensino — que abrange desde finanças,
                  liderança, matemática das vendas e perfis comportamentais até
                  Excel aplicado, ferramentas Google e Inteligência Artificial —
                  chega agora no formato completo de consultoria, mentorias,
                  cursos, ebooks e treinamentos sob medida.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[#ECEEF2] pt-6 sm:grid-cols-3">
                  <div>
                    <p className="font-display text-base font-bold text-[#0B0B0E]">
                      Didática Direta
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#525760]">
                      Linguagem clara que transforma finanças complexas em
                      passos executáveis.
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-[#0B0B0E]">
                      Técnica &amp; Gestão
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#525760]">
                      Vendas, indicadores, Excel e estratégia integrados ao
                      resultado real.
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-[#0B0B0E]">
                      Foco no Aluno
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#525760]">
                      Acompanhamento próximo voltado para resultados concretos
                      no caixa.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-[#0B0B0E] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#FF6B1A] hover:text-[#08080A]"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Assistir ao Canal no YouTube</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href="#lista-vip"
                  className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-xs font-bold text-[#D44700] transition-colors hover:text-[#0B0B0E]"
                >
                  <span>Garantir acesso antecipado</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Real YouTube Channel Highlights — POD I.A. & Featured Episodes */}
          <div id="conteudos" className="mt-16 scroll-mt-24">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-display text-sm font-bold text-[#D44700]">
                  Referências do Canal JF Neto - ProMaker
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B0B0E] sm:text-3xl">
                  Aulas e episódios em destaque no YouTube
                </h3>
              </div>

              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-bold text-[#0B0B0E] transition-colors hover:text-[#D44700]"
              >
                <span>Ver todos os vídeos do canal</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
              {/* POD I.A. Series Visual Spotlight */}
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#07111F] text-white transition-transform duration-200 hover:-translate-y-0.5 lg:col-span-4"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#07111F]">
                  {!podImgFailed ? (
                    <img
                      src="/assets/consultoria/yt-vendas.jpg"
                      alt="POD I.A. — Com JF Neto | ProMaker Academy"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setPodImgFailed(true)}
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-2xl font-extrabold text-[#FF6B1A]">
                      POD I.A.
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-semibold text-[#FF8433]">
                      Série em Áudio &amp; Vídeo · ProMaker Academy
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-white">
                      POD I.A. &amp; Resume A.Í. com JF Neto
                    </p>
                  </div>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D2D4DC] group-hover:text-[#FF6B1A]">
                    <span>Abrir canal oficial</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </p>
                </div>
              </a>

              {/* 3 Real Episode Links */}
              <div className="flex flex-col justify-between gap-4 lg:col-span-8">
                {FEATURED_YOUTUBE_EPISODES.map((ep, idx) => (
                  <a
                    key={ep.id}
                    href={ep.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-1 flex-col justify-between gap-4 rounded-2xl border border-[#E6E8EC] bg-white p-6 transition-colors duration-200 hover:border-[#FF6B1A]/60 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-xs font-semibold tabular-nums text-[#D44700]">
                        0{idx + 1}. {ep.series}
                      </p>
                      <h4 className="mt-1.5 font-display text-lg font-bold tracking-tight text-[#0B0B0E] transition-colors group-hover:text-[#D44700]">
                        {ep.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#525760]">
                        {ep.summary}
                      </p>
                    </div>

                    <span className="inline-flex min-h-10 shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-xl border border-black/12 bg-[#F7F8FA] px-4 py-2 text-xs font-bold text-[#0B0B0E] transition-colors group-hover:border-[#FF6B1A] group-hover:bg-[#FF6B1A] group-hover:text-[#08080A] sm:self-center">
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Assistir</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stage 4: VIP Waitlist & Pre-Launch Conversion */}
      <section
        id="lista-vip"
        className="relative scroll-mt-20 overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="piano-surface relative overflow-hidden rounded-3xl border border-black/15 p-7 text-white sm:p-10 lg:p-14">
            <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Pitch */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="font-display text-sm font-bold text-[#FF8433]">
                    Lista VIP · Breve Lançamento Dgpixel
                  </p>

                  <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                    Garanta prioridade antes da abertura oficial
                  </h2>

                  <p className="mt-4 text-sm leading-relaxed text-[#C9CCD6] sm:text-base">
                    Estamos finalizando a estrutura das mentorias, cursos,
                    ebooks e treinamentos sob medida com o Professor{' '}
                    {PROFESSOR_FULL_NAME}. Cadastre-se para receber o aviso em
                    primeira mão e condições exclusivas de lançamento.
                  </p>

                  <div className="mt-7 space-y-3 border-t border-white/10 pt-6 text-sm text-[#D4D7E0]">
                    <p>· Condições especiais de estreia para empresas e alunos</p>
                    <p>· Diagnóstico inicial prioritário nas mentorias</p>
                    <p>· Atendimento direto com a equipe Agência Dgpixel</p>
                  </div>
                </div>

                <a
                  href={whatsappConfirmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-4 transition-colors hover:border-[#FF6B1A]/60 hover:bg-white/[0.07]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6B1A]/15 text-[#FF6B1A]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#9EA3B0]">
                      Atendimento Direto · Parceria Dgpixel
                    </p>
                    <p className="truncate font-display text-sm font-bold text-white">
                      {AGENCY_CONTACT.name}
                    </p>
                    <p className="font-mono text-xs font-semibold text-[#FF8433]">
                      {AGENCY_CONTACT.phoneDisplay}
                    </p>
                  </div>
                </a>
              </div>

              {/* Right Interactive Waitlist Form */}
              <div className="lg:col-span-7">
                {submittedData ? (
                  <div
                    data-testid="consultoria-waitlist-success"
                    className="flex h-full flex-col justify-center rounded-2xl border border-white/12 bg-[#111117]/90 p-7 sm:p-9"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF6B1A]/15 text-[#FF6B1A]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-white">
                      Pré-cadastro VIP confirmado!
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#C9CCD6]">
                      Obrigado,{' '}
                      <strong className="text-white">
                        {submittedData.name}
                      </strong>
                      . Seu interesse em{' '}
                      <strong className="text-[#FF8433]">
                        {submittedData.interest}
                      </strong>{' '}
                      foi registrado no painel da Agência Dgpixel. Para falar
                      agora com Rogério Negrete pelo WhatsApp, clique abaixo.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href={whatsappConfirmUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-[#FF6B1A] px-5 py-2.5 text-sm font-bold text-[#08080A] transition-colors hover:bg-[#FF7F33]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Confirmar no WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setSubmittedData(null)}
                        className="inline-flex min-h-11 cursor-pointer items-center whitespace-nowrap rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#FF6B1A]/60 hover:text-[#FF6B1A]"
                      >
                        Fazer outro cadastro
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    data-testid="consultoria-waitlist-form"
                    className="rounded-2xl border border-white/12 bg-[#111117]/85 p-6 sm:p-8"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="consultoria-name"
                          className="mb-1.5 block text-xs font-semibold text-[#D6D9E2]"
                        >
                          Nome completo / Empresa *
                        </label>
                        <input
                          id="consultoria-name"
                          type="text"
                          value={form.name}
                          onChange={(e) =>
                            handleFieldChange('name', e.target.value)
                          }
                          placeholder="Ex: Ana Paula · Grupo Horizonte"
                          className="min-h-11 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
                        />
                        {errors.name && (
                          <p
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#FF8A47]"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="consultoria-phone"
                          className="mb-1.5 block text-xs font-semibold text-[#D6D9E2]"
                        >
                          WhatsApp *
                        </label>
                        <input
                          id="consultoria-phone"
                          type="tel"
                          inputMode="tel"
                          value={form.phone}
                          onChange={(e) =>
                            handleFieldChange('phone', e.target.value)
                          }
                          placeholder="(64) 99999-9999"
                          className="min-h-11 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
                        />
                        {errors.phone && (
                          <p
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#FF8A47]"
                          >
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="consultoria-email"
                          className="mb-1.5 block text-xs font-semibold text-[#D6D9E2]"
                        >
                          E-mail *
                        </label>
                        <input
                          id="consultoria-email"
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            handleFieldChange('email', e.target.value)
                          }
                          placeholder="voce@empresa.com.br"
                          className="min-h-11 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
                        />
                        {errors.email && (
                          <p
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#FF8A47]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="consultoria-profile"
                          className="mb-1.5 block text-xs font-semibold text-[#D6D9E2]"
                        >
                          Seu perfil *
                        </label>
                        <select
                          id="consultoria-profile"
                          value={form.profile}
                          onChange={(e) =>
                            handleFieldChange('profile', e.target.value)
                          }
                          className="min-h-11 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 text-sm text-white focus:border-[#FF6B1A] focus:outline-none"
                        >
                          <option value="">Selecione seu perfil</option>
                          {WAITLIST_PROFILES.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                        {errors.profile && (
                          <p
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#FF8A47]"
                          >
                            {errors.profile}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-5">
                      <label
                        htmlFor="consultoria-interest"
                        className="mb-1.5 block text-xs font-semibold text-[#D6D9E2]"
                      >
                        Formato de maior interesse *
                      </label>
                      <select
                        id="consultoria-interest"
                        value={form.interest}
                        onChange={(e) =>
                          handleFieldChange('interest', e.target.value)
                        }
                        className="min-h-11 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 text-sm text-white focus:border-[#FF6B1A] focus:outline-none"
                      >
                        <option value="">
                          Escolha entre mentorias, cursos ou ebooks
                        </option>
                        {WAITLIST_INTERESTS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                      {errors.interest && (
                        <p
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#FF8A47]"
                        >
                          {errors.interest}
                        </p>
                      )}
                    </div>

                    <div className="mt-5">
                      <label
                        htmlFor="consultoria-goal"
                        className="mb-1.5 block text-xs font-semibold text-[#D6D9E2]"
                      >
                        Principal desafio financeiro hoje (opcional)
                      </label>
                      <textarea
                        id="consultoria-goal"
                        rows={3}
                        value={form.goal}
                        onChange={(e) =>
                          handleFieldChange('goal', e.target.value)
                        }
                        placeholder="Conte rapidamente o que você ou sua empresa desejam organizar ou acelerar..."
                        className="w-full rounded-xl border border-white/15 bg-[#09090D] p-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="mt-6 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#FF6B1A] px-6 py-3 text-sm font-bold text-[#08080A] shadow-[0_12px_30px_rgba(255,107,26,0.28)] transition-colors hover:bg-[#FF7F33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                    >
                      <span>Quero Entrar na Lista VIP</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
