import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Briefcase,
  ExternalLink,
  Eye,
  EyeOff,
  FolderKanban,
  Globe,
  Handshake,
  Lock,
  LogOut,
  MessageCircle,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { PROJECT_CATEGORIES, SEED_PROJECTS } from '../data/seedProjects';
import type { LeadSubmission, Partner, PortfolioProject } from '../types/portfolio';
import {
  buildAdminOutreachWhatsAppUrl,
  extractHostname,
  isValidHttpUrl,
  normalizeProjectUrl,
  reorderPartners,
  reorderProjects,
  validatePartnerInput,
} from '../utils/portfolioLogic';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: PortfolioProject[];
  partners: Partner[];
  leads: LeadSubmission[];
  consultoriaPublished: boolean;
  onToggleConsultoriaPublished: (published: boolean) => void;
  onPreviewConsultoria: () => void;
  onUpdateProjects: (next: PortfolioProject[]) => void;
  onResetProjects: () => void;
  onUpdatePartners: (next: Partner[]) => void;
  onDeleteLead: (id: string) => void;
}

const ADMIN_PASSCODE = 'admin123';

export function AdminModal({
  isOpen,
  onClose,
  projects,
  partners,
  leads,
  consultoriaPublished,
  onToggleConsultoriaPublished,
  onPreviewConsultoria,
  onUpdateProjects,
  onResetProjects,
  onUpdatePartners,
  onDeleteLead,
}: AdminModalProps) {
  const [authenticated, setAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<'projects' | 'partners' | 'consultoria' | 'leads'>('projects');

  // Project add/edit form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [nameInput, setNameInput] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [categoryInput, setCategoryInput] = useState<string>(PROJECT_CATEGORIES[0]);
  const [coverImageInput, setCoverImageInput] = useState('');
  const [preferCoverInput, setPreferCoverInput] = useState(false);
  const [projectError, setProjectError] = useState('');

  // Partner add/edit form state
  const [editingPartnerId, setEditingPartnerId] = useState<string | null>(null);
  const [partnerNameInput, setPartnerNameInput] = useState('');
  const [partnerLogoInput, setPartnerLogoInput] = useState('');
  const [partnerUrlInput, setPartnerUrlInput] = useState('');
  const [partnerError, setPartnerError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetProjectForm = () => {
    setEditingId(null);
    setNameInput('');
    setUrlInput('');
    setCategoryInput(PROJECT_CATEGORIES[0]);
    setCoverImageInput('');
    setPreferCoverInput(false);
    setProjectError('');
  };

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (passwordInput.trim() === ADMIN_PASSCODE) {
      setAuthenticated(true);
      setAuthError('');
      setPasswordInput('');
    } else {
      setAuthError('Senha incorreta. Tente novamente.');
    }
  };

  const handleSaveProject = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = nameInput.trim();
    const trimmedCategory = categoryInput.trim() || 'Site Institucional';

    if (trimmedName.length < 2) {
      setProjectError('Informe o nome do projeto ou cliente.');
      return;
    }
    if (!isValidHttpUrl(urlInput)) {
      setProjectError('Informe um link válido (ex: https://seusite.com.br).');
      return;
    }

    const normalizedUrl = normalizeProjectUrl(urlInput);
    const trimmedCover = coverImageInput.trim() || undefined;

    if (editingId) {
      const updated = projects.map((item) =>
        item.id === editingId
          ? {
              ...item,
              name: trimmedName,
              url: normalizedUrl,
              category: trimmedCategory,
              coverImage: trimmedCover,
              preferCover: Boolean(trimmedCover && preferCoverInput),
            }
          : item
      );
      onUpdateProjects(updated);
    } else {
      const nextProject: PortfolioProject = {
        id: `proj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: trimmedName,
        url: normalizedUrl,
        category: trimmedCategory,
        coverImage: trimmedCover,
        preferCover: Boolean(trimmedCover && preferCoverInput),
        order: projects.length,
      };
      onUpdateProjects([...projects, nextProject]);
    }

    resetProjectForm();
  };

  const handleStartEdit = (project: PortfolioProject) => {
    setEditingId(project.id);
    setNameInput(project.name);
    setUrlInput(project.url);
    setCategoryInput(project.category);
    setCoverImageInput(project.coverImage ?? '');
    setPreferCoverInput(Boolean(project.preferCover));
    setProjectError('');
  };

  const handleDeleteProject = (id: string) => {
    const remaining = projects
      .filter((item) => item.id !== id)
      .map((item, idx) => ({ ...item, order: idx }));
    onUpdateProjects(remaining);
    if (editingId === id) {
      resetProjectForm();
    }
  };

  const handleMove = (id: string, direction: 'up' | 'down') => {
    onUpdateProjects(reorderProjects(projects, id, direction));
  };

  const resetPartnerForm = () => {
    setEditingPartnerId(null);
    setPartnerNameInput('');
    setPartnerLogoInput('');
    setPartnerUrlInput('');
    setPartnerError('');
  };

  const handlePartnerLogoFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPartnerError('Selecione um arquivo de imagem válido (PNG, JPG, WebP ou SVG).');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;

      // Keep SVG data URLs directly; scale raster logos cleanly to save localStorage space
      if (file.type === 'image/svg+xml') {
        setPartnerLogoInput(result);
        setPartnerError('');
        return;
      }

      const img = new Image();
      img.onload = () => {
        const maxW = 560;
        const maxH = 220;
        const scale = Math.min(1, maxW / img.width, maxH / img.height);
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, w, h);
          setPartnerLogoInput(canvas.toDataURL('image/png'));
        } else {
          setPartnerLogoInput(result);
        }
        setPartnerError('');
      };
      img.onerror = () => {
        setPartnerLogoInput(result);
        setPartnerError('');
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleSavePartner = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validatePartnerInput({
      name: partnerNameInput,
      logoUrl: partnerLogoInput,
      url: partnerUrlInput,
    });
    if (!validation.valid) {
      setPartnerError(validation.error);
      return;
    }

    const trimmedName = partnerNameInput.trim();
    const trimmedLogo = partnerLogoInput.trim();
    const normalizedUrl = normalizeProjectUrl(partnerUrlInput);

    if (editingPartnerId) {
      const updated = partners.map((item) =>
        item.id === editingPartnerId
          ? {
              ...item,
              name: trimmedName,
              logoUrl: trimmedLogo,
              url: normalizedUrl,
            }
          : item
      );
      onUpdatePartners(updated);
    } else {
      const nextPartner: Partner = {
        id: `partner-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: trimmedName,
        logoUrl: trimmedLogo,
        url: normalizedUrl,
        order: partners.length,
      };
      onUpdatePartners([...partners, nextPartner]);
    }

    resetPartnerForm();
  };

  const handleStartEditPartner = (partner: Partner) => {
    setEditingPartnerId(partner.id);
    setPartnerNameInput(partner.name);
    setPartnerLogoInput(partner.logoUrl);
    setPartnerUrlInput(partner.url);
    setPartnerError('');
  };

  const handleDeletePartner = (id: string) => {
    const remaining = partners
      .filter((item) => item.id !== id)
      .map((item, idx) => ({ ...item, order: idx }));
    onUpdatePartners(remaining);
    if (editingPartnerId === id) {
      resetPartnerForm();
    }
  };

  const handleMovePartner = (id: string, direction: 'up' | 'down') => {
    onUpdatePartners(reorderPartners(partners, id, direction));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Painel Administrativo Agência Dgpixel"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050507]/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0D0D12] text-white shadow-[0_32px_90px_rgba(0,0,0,0.8)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF6B1A]/15 text-[#FF6B1A]">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-white">
                Painel Administrativo
              </h2>
              <p className="text-xs text-[#9EA3B0]">Agência Dgpixel</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {authenticated && (
              <button
                type="button"
                onClick={() => {
                  setAuthenticated(false);
                  resetProjectForm();
                  resetPartnerForm();
                }}
                className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 px-3 text-xs font-semibold text-[#D1D5DB] transition-colors hover:border-[#FF6B1A]/60 hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sair</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar painel administrativo"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        {!authenticated ? (
          <form onSubmit={handleLogin} className="mx-auto my-10 w-full max-w-sm px-6">
            <h3 className="font-display text-xl font-bold text-white">
              Acesso Restrito
            </h3>
            <p className="mt-1.5 text-sm text-[#9EA3B0]">
              Digite a senha do administrador para gerenciar sites do portfólio e visualizar leads recebidos.
            </p>

            <div className="mt-5">
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold text-[#D6D9E2]"
              >
                Senha de acesso
              </label>
              <input
                id="admin-password"
                type="password"
                autoFocus
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  if (authError) setAuthError('');
                }}
                placeholder="Digite a senha"
                className="min-h-11 w-full rounded-xl border border-white/15 bg-[#07070A] px-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
              />
              {authError && (
                <p role="alert" className="mt-2 text-xs font-medium text-[#FF8A47]">
                  {authError}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-[#FF6B1A] px-5 text-sm font-bold text-[#08080A] transition-colors hover:bg-[#FF7F33]"
            >
              Entrar no Painel
            </button>
          </form>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col">
            {/* Admin Tabs */}
            <div
              role="tablist"
              aria-label="Seções do painel administrativo"
              className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-[#09090D] px-6 py-3"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'projects'}
                onClick={() => setActiveTab('projects')}
                className={`inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors ${
                  activeTab === 'projects'
                    ? 'bg-[#FF6B1A] text-[#08080A]'
                    : 'text-[#C9CCD6] hover:bg-white/5 hover:text-white'
                }`}
              >
                <FolderKanban className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Projetos ({projects.length})</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'partners'}
                onClick={() => setActiveTab('partners')}
                className={`inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors ${
                  activeTab === 'partners'
                    ? 'bg-[#FF6B1A] text-[#08080A]'
                    : 'text-[#C9CCD6] hover:bg-white/5 hover:text-white'
                }`}
              >
                <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Parceiros ({partners.length})</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'consultoria'}
                onClick={() => setActiveTab('consultoria')}
                className={`inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors ${
                  activeTab === 'consultoria'
                    ? 'bg-[#FF6B1A] text-[#08080A]'
                    : 'text-[#C9CCD6] hover:bg-white/5 hover:text-white'
                }`}
              >
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Consultoria ({consultoriaPublished ? 'No Ar' : 'Standby'})</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'leads'}
                onClick={() => setActiveTab('leads')}
                className={`inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors ${
                  activeTab === 'leads'
                    ? 'bg-[#FF6B1A] text-[#08080A]'
                    : 'text-[#C9CCD6] hover:bg-white/5 hover:text-white'
                }`}
              >
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Leads ({leads.length})</span>
              </button>
            </div>

            {/* Scrollable Panel Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'projects' ? (
                <div className="space-y-8">
                  {/* Add / Edit Project Form */}
                  <form
                    onSubmit={handleSaveProject}
                    className="rounded-xl border border-white/10 bg-[#121218] p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-white">
                        {editingId ? 'Editar Projeto' : 'Adicionar Novo Projeto'}
                      </h3>
                      {editingId && (
                        <button
                          type="button"
                          onClick={resetProjectForm}
                          className="cursor-pointer text-xs font-medium text-[#FF8433] hover:underline"
                        >
                          Cancelar edição
                        </button>
                      )}
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="admin-proj-name"
                          className="mb-1 block text-xs font-medium text-[#C9CCD6]"
                        >
                          Nome do Site / Cliente *
                        </label>
                        <input
                          id="admin-proj-name"
                          type="text"
                          value={nameInput}
                          onChange={(e) => {
                            setNameInput(e.target.value);
                            setProjectError('');
                          }}
                          placeholder="Ex: Clínica Horizonte"
                          className="min-h-10 w-full rounded-lg border border-white/15 bg-[#08080B] px-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="admin-proj-url"
                          className="mb-1 block text-xs font-medium text-[#C9CCD6]"
                        >
                          Link completo (URL) *
                        </label>
                        <input
                          id="admin-proj-url"
                          type="url"
                          value={urlInput}
                          onChange={(e) => {
                            setUrlInput(e.target.value);
                            setProjectError('');
                          }}
                          placeholder="https://exemplo.com.br"
                          className="min-h-10 w-full rounded-lg border border-white/15 bg-[#08080B] px-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="admin-proj-cat"
                          className="mb-1 block text-xs font-medium text-[#C9CCD6]"
                        >
                          Categoria *
                        </label>
                        <input
                          id="admin-proj-cat"
                          list="dgpixel-category-suggestions"
                          type="text"
                          value={categoryInput}
                          onChange={(e) => setCategoryInput(e.target.value)}
                          placeholder="Site Institucional"
                          className="min-h-10 w-full rounded-lg border border-white/15 bg-[#08080B] px-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
                        />
                        <datalist id="dgpixel-category-suggestions">
                          {PROJECT_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat} />
                          ))}
                        </datalist>
                      </div>

                      <div>
                        <label
                          htmlFor="admin-proj-cover"
                          className="mb-1 block text-xs font-medium text-[#C9CCD6]"
                        >
                          URL da Imagem de Capa (opcional)
                        </label>
                        <input
                          id="admin-proj-cover"
                          type="url"
                          value={coverImageInput}
                          onChange={(e) => setCoverImageInput(e.target.value)}
                          placeholder="https://.../capa.jpg"
                          className="min-h-10 w-full rounded-lg border border-white/15 bg-[#08080B] px-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
                        />
                      </div>
                    </div>

                    {coverImageInput.trim() && (
                      <label className="mt-3 flex cursor-pointer items-center gap-2 text-xs text-[#C9CCD6]">
                        <input
                          type="checkbox"
                          checked={preferCoverInput}
                          onChange={(e) => setPreferCoverInput(e.target.checked)}
                          className="h-4 w-4 accent-[#FF6B1A]"
                        />
                        <span>Exibir apenas a imagem de capa (recomendado se o site bloquear iframe)</span>
                      </label>
                    )}

                    {projectError && (
                      <p role="alert" className="mt-3 text-xs font-medium text-[#FF8A47]">
                        {projectError}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="submit"
                        className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#FF6B1A] px-4 text-xs font-bold text-[#08080A] transition-colors hover:bg-[#FF7F33]"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>{editingId ? 'Salvar Alterações' : 'Adicionar Projeto'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={onResetProjects}
                        className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/12 px-3 text-xs font-medium text-[#9EA3B0] transition-colors hover:border-white/25 hover:text-white"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Restaurar lista padrão ({SEED_PROJECTS.length})</span>
                      </button>
                    </div>
                  </form>

                  {/* Registered Projects List */}
                  <div>
                    <h3 className="mb-3 font-display text-sm font-bold text-white">
                      Projetos Cadastrados e Ordem de Exibição
                    </h3>
                    <div className="divide-y divide-white/8 overflow-hidden rounded-xl border border-white/10 bg-[#101016]">
                      {projects.map((proj, index) => (
                        <div
                          key={proj.id}
                          className="flex flex-col justify-between gap-3 px-4 py-3 sm:flex-row sm:items-center"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="w-6 shrink-0 font-mono text-xs tabular-nums text-[#FF6B1A]">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-white">
                                {proj.name}
                              </p>
                              <p className="truncate text-xs text-[#9EA3B0]">
                                {proj.category} · {extractHostname(proj.url)}
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              disabled={index === 0}
                              onClick={() => handleMove(proj.id, 'up')}
                              aria-label={`Mover ${proj.name} para cima`}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-[#C9CCD6] transition-colors hover:border-[#FF6B1A] hover:text-[#FF6B1A] disabled:cursor-not-allowed disabled:opacity-30"
                            >
                              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>

                            <button
                              type="button"
                              disabled={index === projects.length - 1}
                              onClick={() => handleMove(proj.id, 'down')}
                              aria-label={`Mover ${proj.name} para baixo`}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-[#C9CCD6] transition-colors hover:border-[#FF6B1A] hover:text-[#FF6B1A] disabled:cursor-not-allowed disabled:opacity-30"
                            >
                              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>

                            <a
                              href={proj.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Abrir site ${proj.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 text-[#C9CCD6] transition-colors hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>

                            <button
                              type="button"
                              onClick={() => handleStartEdit(proj)}
                              aria-label={`Editar ${proj.name}`}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-[#C9CCD6] transition-colors hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
                            >
                              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteProject(proj.id)}
                              aria-label={`Excluir ${proj.name}`}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-[#C9CCD6] transition-colors hover:border-red-400 hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : activeTab === 'partners' ? (
                /* Partners CRUD Tab */
                <div className="space-y-8">
                  <form
                    onSubmit={handleSavePartner}
                    className="rounded-xl border border-white/10 bg-[#121218] p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-white">
                        {editingPartnerId ? 'Editar Parceiro' : 'Adicionar Novo Parceiro'}
                      </h3>
                      {editingPartnerId && (
                        <button
                          type="button"
                          onClick={resetPartnerForm}
                          className="cursor-pointer text-xs font-medium text-[#FF8433] hover:underline"
                        >
                          Cancelar edição
                        </button>
                      )}
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="admin-partner-name"
                          className="mb-1 block text-xs font-medium text-[#C9CCD6]"
                        >
                          Nome do Parceiro *
                        </label>
                        <input
                          id="admin-partner-name"
                          type="text"
                          value={partnerNameInput}
                          onChange={(e) => {
                            setPartnerNameInput(e.target.value);
                            setPartnerError('');
                          }}
                          placeholder="Ex: Studio Parceiro"
                          className="min-h-10 w-full rounded-lg border border-white/15 bg-[#08080B] px-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="admin-partner-url"
                          className="mb-1 block text-xs font-medium text-[#C9CCD6]"
                        >
                          Link de Destino (URL) *
                        </label>
                        <input
                          id="admin-partner-url"
                          type="url"
                          value={partnerUrlInput}
                          onChange={(e) => {
                            setPartnerUrlInput(e.target.value);
                            setPartnerError('');
                          }}
                          placeholder="https://parceiro.com.br"
                          className="min-h-10 w-full rounded-lg border border-white/15 bg-[#08080B] px-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="admin-partner-logo"
                          className="mb-1 block text-xs font-medium text-[#C9CCD6]"
                        >
                          Logo do Parceiro (URL da imagem ou envie um arquivo) *
                        </label>
                        <div className="flex flex-col gap-2 sm:flex-row">
                          <input
                            id="admin-partner-logo"
                            type="text"
                            value={partnerLogoInput}
                            onChange={(e) => {
                              setPartnerLogoInput(e.target.value);
                              setPartnerError('');
                            }}
                            placeholder="https://.../logo.png"
                            className="min-h-10 flex-1 rounded-lg border border-white/15 bg-[#08080B] px-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF6B1A] focus:outline-none"
                          />

                          <label
                            htmlFor="admin-partner-file"
                            className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#08080B] px-3.5 text-xs font-semibold text-[#E5E7EB] transition-colors hover:border-[#FF6B1A] hover:text-[#FF8433]"
                          >
                            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Enviar arquivo</span>
                            <input
                              id="admin-partner-file"
                              type="file"
                              accept="image/*"
                              onChange={handlePartnerLogoFile}
                              className="sr-only"
                            />
                          </label>
                        </div>
                      </div>
                    </div>

                    {partnerLogoInput.trim() && (
                      <div className="mt-3.5 flex items-center gap-3 rounded-lg border border-white/10 bg-white px-4 py-2.5">
                        <span className="text-[11px] font-semibold text-[#525760]">
                          Prévia da logo:
                        </span>
                        <img
                          src={partnerLogoInput.trim()}
                          alt="Prévia da logo do parceiro"
                          className="h-9 max-w-[160px] object-contain"
                        />
                      </div>
                    )}

                    {partnerError && (
                      <p role="alert" className="mt-3 text-xs font-medium text-[#FF8A47]">
                        {partnerError}
                      </p>
                    )}

                    <div className="mt-4">
                      <button
                        type="submit"
                        className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#FF6B1A] px-4 text-xs font-bold text-[#08080A] transition-colors hover:bg-[#FF7F33]"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {editingPartnerId ? 'Salvar Alterações' : 'Adicionar Parceiro'}
                        </span>
                      </button>
                    </div>
                  </form>

                  {/* Registered Partners List */}
                  <div>
                    <h3 className="mb-3 font-display text-sm font-bold text-white">
                      Parceiros Cadastrados ({partners.length})
                    </h3>

                    {partners.length === 0 ? (
                      <div className="rounded-xl border border-white/10 bg-[#121218] p-8 text-center">
                        <p className="font-display text-sm font-bold text-white">
                          Nenhum parceiro cadastrado ainda
                        </p>
                        <p className="mt-1 text-xs text-[#9EA3B0]">
                          Adicione a logo e o link acima para exibir na faixa horizontal de parceiros.
                        </p>
                      </div>
                    ) : (
                      <div className="divide-y divide-white/8 overflow-hidden rounded-xl border border-white/10 bg-[#101016]">
                        {partners.map((partner, index) => (
                          <div
                            key={partner.id}
                            data-testid="admin-partner-item"
                            className="flex flex-col justify-between gap-3 px-4 py-3 sm:flex-row sm:items-center"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span className="w-6 shrink-0 font-mono text-xs tabular-nums text-[#FF6B1A]">
                                {String(index + 1).padStart(2, '0')}
                              </span>
                              <div className="flex h-10 w-20 shrink-0 items-center justify-center rounded-lg bg-white px-2 py-1">
                                <img
                                  src={partner.logoUrl}
                                  alt={partner.name}
                                  className="max-h-7 max-w-full object-contain"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-white">
                                  {partner.name}
                                </p>
                                <p className="truncate text-xs text-[#9EA3B0]">
                                  {extractHostname(partner.url)}
                                </p>
                              </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-1.5">
                              <button
                                type="button"
                                disabled={index === 0}
                                onClick={() => handleMovePartner(partner.id, 'up')}
                                aria-label={`Mover parceiro ${partner.name} para cima`}
                                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-[#C9CCD6] transition-colors hover:border-[#FF6B1A] hover:text-[#FF6B1A] disabled:cursor-not-allowed disabled:opacity-30"
                              >
                                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>

                              <button
                                type="button"
                                disabled={index === partners.length - 1}
                                onClick={() => handleMovePartner(partner.id, 'down')}
                                aria-label={`Mover parceiro ${partner.name} para baixo`}
                                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-[#C9CCD6] transition-colors hover:border-[#FF6B1A] hover:text-[#FF6B1A] disabled:cursor-not-allowed disabled:opacity-30"
                              >
                                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>

                              <a
                                href={partner.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Abrir site de ${partner.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 text-[#C9CCD6] transition-colors hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
                              >
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>

                              <button
                                type="button"
                                onClick={() => handleStartEditPartner(partner)}
                                aria-label={`Editar parceiro ${partner.name}`}
                                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-[#C9CCD6] transition-colors hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
                              >
                                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDeletePartner(partner.id)}
                                aria-label={`Excluir parceiro ${partner.name}`}
                                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-[#C9CCD6] transition-colors hover:border-red-400 hover:text-red-400"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : activeTab === 'consultoria' ? (
                /* Consultoria Standby / Publish Tab */
                <div className="space-y-6">
                  <div className="rounded-xl border border-white/10 bg-[#121218] p-6">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF8433]">
                          Página Especial · Breve Parceria Dgpixel
                        </p>
                        <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                          Consultoria &amp; Treinamentos — Prof. José Florêncio da Silva Neto
                        </h3>
                        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#9EA3B0]">
                          Página pronta para lançamento de mentorias online, mentorias presenciais, cursos, ebooks e trilhas completas de treinamentos com lista VIP integrada ao WhatsApp.
                        </p>
                      </div>

                      <div className="shrink-0 text-left sm:text-right">
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9EA3B0]">
                          Status atual
                        </p>
                        <p
                          data-testid="consultoria-admin-status"
                          className={`mt-1 text-sm font-bold ${
                            consultoriaPublished ? 'text-[#4ADE80]' : 'text-[#FF8433]'
                          }`}
                        >
                          {consultoriaPublished
                            ? 'Publicada no menu principal'
                            : 'Em Standby (oculta no menu)'}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                      <button
                        type="button"
                        onClick={onPreviewConsultoria}
                        className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#FF6B1A] px-4 text-xs font-bold text-[#08080A] transition-colors hover:bg-[#FF7F33]"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>Visualizar Página</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleConsultoriaPublished(!consultoriaPublished)}
                        className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-[#08080B] px-4 text-xs font-semibold text-white transition-colors hover:border-[#FF6B1A] hover:text-[#FF8433]"
                      >
                        {consultoriaPublished ? (
                          <>
                            <EyeOff className="h-4 w-4" aria-hidden="true" />
                            <span>Colocar em Standby</span>
                          </>
                        ) : (
                          <>
                            <Globe className="h-4 w-4" aria-hidden="true" />
                            <span>Publicar no Menu Principal</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-[#101016] p-5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9EA3B0]">
                        Mentor &amp; Referência
                      </p>
                      <p className="mt-2 font-display text-sm font-bold text-white">
                        Professor José Florêncio da Silva Neto
                      </p>
                      <p className="mt-1 text-xs text-[#C9CCD6]">
                        Treinador e Estrategista · Canal JF Neto - ProMaker
                      </p>
                      <p className="mt-2 text-xs text-[#9EA3B0]">
                        Inclui foto oficial, 3 trilhas completas de treinamentos (Gestores, Líderes/Professores e Colaboradores/Alunos) e episódios reais do YouTube.
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#101016] p-5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9EA3B0]">
                        Formatos e Acesso Direto
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#D6D9E2]">
                        Mentorias Online · Mentorias Presenciais · Cursos · Ebooks
                      </p>
                      <p className="mt-2 text-xs text-[#9EA3B0]">
                        Enquanto estiver em standby, a página não aparece para visitantes no cabeçalho nem no rodapé, mas pode ser acessada a qualquer momento por aqui ou via <span className="font-mono text-[#FF8433]">#consultoria</span>.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                /* Leads List Tab */
                <div className="space-y-4">
                  {leads.length === 0 ? (
                    <div className="rounded-xl border border-white/10 bg-[#121218] p-10 text-center">
                      <p className="font-display text-base font-bold text-white">
                        Nenhum lead recebido ainda
                      </p>
                      <p className="mt-1 text-xs text-[#9EA3B0]">
                        As solicitações enviadas pelo formulário de orçamento aparecerão aqui automaticamente.
                      </p>
                    </div>
                  ) : (
                    leads.map((lead) => (
                      <article
                        key={lead.id}
                        data-testid="admin-lead-item"
                        className="rounded-xl border border-white/10 bg-[#121218] p-5"
                      >
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                          <div>
                            <h4 className="font-display text-base font-bold text-white">
                              {lead.name}
                            </h4>
                            <p className="mt-0.5 text-xs text-[#FF8433]">
                              {lead.projectType} · {lead.sector}
                            </p>
                            <p className="mt-1 text-xs text-[#9EA3B0]">
                              {lead.phone} · {lead.email}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            <a
                              href={buildAdminOutreachWhatsAppUrl(lead)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#FF6B1A] px-3.5 text-xs font-bold text-[#08080A] transition-colors hover:bg-[#FF7F33]"
                            >
                              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Chamar no WhatsApp</span>
                            </a>

                            <button
                              type="button"
                              onClick={() => onDeleteLead(lead.id)}
                              aria-label={`Remover lead de ${lead.name}`}
                              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-[#C9CCD6] transition-colors hover:border-red-400 hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <p className="mt-3 rounded-lg bg-[#08080B] p-3 text-sm leading-relaxed text-[#D6D9E2]">
                          {lead.description}
                        </p>

                        <p className="mt-2 font-mono text-[11px] text-[#7E8492]">
                          Recebido em {new Date(lead.createdAt).toLocaleString('pt-BR')}
                        </p>
                      </article>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
