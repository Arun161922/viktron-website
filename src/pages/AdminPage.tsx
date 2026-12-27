import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  FolderKanban,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Plus,
  Settings,
  Trash2,
} from 'lucide-react';
import { ViktronLogo } from '../components/ViktronLogo';
import { useSiteData } from '../context/SiteDataContext';
import { usePageMeta } from '../lib/seo';
import type {
  CompanySettings,
  EnquiryRecord,
  PortfolioProject,
  ProjectCategory,
  ProjectVisualVariant,
} from '../types/site';

type TabKey = 'enquiries' | 'projects' | 'settings';

const categories: ProjectCategory[] = [
  'Web Development',
  'Software Development',
  'Automation',
  'E-commerce',
  'AI Solutions',
];

const variants: ProjectVisualVariant[] = [
  'erp',
  'commerce',
  'ai-workflow',
  'analytics-web',
  'security-portal',
  'whatsapp-ops',
];

const emptyProject: Omit<PortfolioProject, 'id'> = {
  slug: '',
  title: '',
  category: 'Web Development',
  industry: 'Startups',
  isDemo: true,
  summary: '',
  description: '',
  challenge: '',
  solution: '',
  technologies: [],
  highlights: [],
  visualVariant: 'analytics-web',
  liveUrl: '',
};

export function AdminPage() {
  const { refreshSiteData } = useSiteData();
  const [authState, setAuthState] = useState<'checking' | 'unauthenticated' | 'authenticated'>(
    'checking',
  );
  const [adminEmail, setAdminEmail] = useState('');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);

  const [tab, setTab] = useState<TabKey>('enquiries');
  const [notice, setNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [settings, setSettings] = useState<CompanySettings | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftProject, setDraftProject] = useState<Omit<PortfolioProject, 'id'>>(emptyProject);
  const [techInput, setTechInput] = useState('');
  const [highlightsInput, setHighlightsInput] = useState('');

  usePageMeta({
    title: 'Admin Console',
    description: 'Restricted content and enquiry management console for VIKTRON.',
    path: '/admin',
  });

  const showNotice = (kind: 'ok' | 'err', text: string) => {
    setNotice({ kind, text });
    window.setTimeout(() => setNotice(null), 4000);
  };

  const loadAdminData = useCallback(async () => {
    try {
      const [enqRes, siteRes] = await Promise.all([
        fetch('/api/admin/enquiries', { credentials: 'include' }),
        fetch('/api/site-data', { credentials: 'include' }),
      ]);
      if (enqRes.ok) {
        const d = (await enqRes.json()) as { enquiries: EnquiryRecord[] };
        setEnquiries(d.enquiries ?? []);
      }
      if (siteRes.ok) {
        const s = (await siteRes.json()) as {
          projects?: PortfolioProject[];
          settings?: CompanySettings;
        };
        if (s.projects) setProjects(s.projects);
        if (s.settings) setSettings(s.settings);
      }
    } catch {
      showNotice('err', 'Could not load admin data from backend.');
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/auth/me', { credentials: 'include' })
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) {
          setAuthState('unauthenticated');
          return;
        }
        const data = (await res.json()) as { authenticated?: boolean; email?: string };
        if (data.authenticated) {
          setAdminEmail(data.email ?? '');
          setAuthState('authenticated');
          void loadAdminData();
        } else {
          setAuthState('unauthenticated');
        }
      })
      .catch(() => {
        if (active) setAuthState('unauthenticated');
      });
    return () => {
      active = false;
    };
  }, [loadAdminData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginBusy(true);
    setLoginError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        email?: string;
        error?: string;
      } | null;
      if (!res.ok || !data?.ok) {
        setLoginError(
          data?.error ||
            'Sign-in failed. Confirm backend server and ADMIN_EMAIL / ADMIN_PASSWORD in .env.',
        );
        return;
      }
      setAdminEmail(data.email ?? loginEmail);
      setLoginPassword('');
      setAuthState('authenticated');
      await loadAdminData();
    } catch {
      setLoginError(
        'Backend API unreachable. Start the Express server (`npm run dev` or `npm start`).',
      );
    } finally {
      setLoginBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' }).catch(() => {});
    setAuthState('unauthenticated');
    setEnquiries([]);
  };

  const updateEnquiryStatus = async (id: string, status: EnquiryRecord['status']) => {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: 'PATCH',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
      showNotice('ok', 'Enquiry status updated.');
    } else {
      showNotice('err', 'Failed to update enquiry status.');
    }
  };

  const deleteEnquiry = async (id: string) => {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      showNotice('ok', 'Enquiry removed.');
    }
  };

  const startNewProject = () => {
    setEditingId('new');
    setDraftProject(emptyProject);
    setTechInput('');
    setHighlightsInput('');
  };

  const startEditProject = (project: PortfolioProject) => {
    setEditingId(project.id);
    const { id: _id, ...rest } = project;
    setDraftProject(rest);
    setTechInput(project.technologies.join(', '));
    setHighlightsInput(project.highlights.join('\n'));
  };

  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const body = {
      ...draftProject,
      technologies: techInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      highlights: highlightsInput
        .split('\n')
        .map((h) => h.trim())
        .filter(Boolean),
    };
    const isNew = editingId === 'new';
    const res = await fetch(
      isNew ? '/api/admin/projects' : `/api/admin/projects/${editingId}`,
      {
        method: isNew ? 'POST' : 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      },
    );
    const data = (await res.json().catch(() => null)) as {
      ok?: boolean;
      error?: string;
    } | null;
    if (!res.ok || !data?.ok) {
      showNotice('err', data?.error || 'Could not save project.');
      return;
    }
    setEditingId(null);
    await loadAdminData();
    await refreshSiteData();
    showNotice('ok', isNew ? 'Project added to portfolio.' : 'Project updated.');
  };

  const deleteProject = async (id: string) => {
    const res = await fetch(`/api/admin/projects/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (res.ok) {
      await loadAdminData();
      await refreshSiteData();
      showNotice('ok', 'Project deleted.');
    }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      await refreshSiteData();
      showNotice('ok', 'Company settings saved and published.');
    } else {
      showNotice('err', 'Failed to save settings.');
    }
  };

  if (authState === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0B0C] text-white">
        <Loader2 className="h-6 w-6 animate-spin text-[#C6F432]" />
      </div>
    );
  }

  if (authState === 'unauthenticated') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0B0C] px-4 py-16 text-white">
        <Link to="/" className="mb-8">
          <ViktronLogo variant="light" />
        </Link>
        <div className="w-full max-w-md rounded-[12px] border border-white/12 bg-white/6 p-8 shadow-2xl">
          <div className="flex items-center gap-2.5 text-[#C6F432]">
            <Lock className="h-4 w-4" />
            <span className="text-[13px] font-semibold">Protected Admin Console</span>
          </div>
          <h1 className="mt-3 font-display text-[24px] font-bold text-white">
            Sign in to manage VIKTRON
          </h1>
          <p className="mt-2 text-[13.5px] leading-relaxed text-white/65">
            Credentials are verified exclusively on the server via environment variables
            (`ADMIN_EMAIL` / `ADMIN_PASSWORD`).
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="text-[13px] font-medium text-white/80">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="mt-1.5 w-full rounded-[6px] border border-white/15 bg-[#0B0B0C] px-4 py-2.5 text-[14.5px] text-white focus:border-[#C6F432] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="admin-password"
                className="text-[13px] font-medium text-white/80"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="mt-1.5 w-full rounded-[6px] border border-white/15 bg-[#0B0B0C] px-4 py-2.5 text-[14.5px] text-white focus:border-[#C6F432] focus:outline-none"
              />
            </div>

            {loginError && (
              <div className="flex items-start gap-2 rounded-[6px] border border-red-400/40 bg-red-500/15 p-3 text-[13px] text-red-100">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loginBusy}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C6F432] px-5 py-3 text-[14.5px] font-semibold text-[#0B0B0C] transition-colors hover:bg-white hover:text-[#0B0B0C] disabled:opacity-60 cursor-pointer"
            >
              {loginBusy && <Loader2 className="h-4 w-4 animate-spin" />}
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link to="/" className="text-[13px] text-white/60 hover:text-white">
              Return to public website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-white/85">
      <header className="border-b border-white/10 bg-[#0B0B0C] text-white">
        <div className="container-viktron flex h-[68px] items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link to="/">
              <ViktronLogo variant="light" compact />
            </Link>
            <span className="hidden text-[13.5px] text-white/60 sm:inline">
              Admin Console · {adminEmail}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="rounded-full border border-white/20 px-3.5 py-1.5 text-[13px] font-medium text-white hover:bg-white/10"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C6F432] px-3.5 py-1.5 text-[13px] font-semibold text-[#0B0B0C] hover:bg-white hover:text-[#0B0B0C] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Log out
            </button>
          </div>
        </div>
      </header>

      <div className="container-viktron py-10">
        {notice && (
          <div
            role="status"
            className={`mb-6 flex items-center gap-2 rounded-[8px] border px-4 py-3 text-[14px] ${
              notice.kind === 'ok'
                ? 'border-[#C6F432]/35 bg-[#C6F432]/10 text-white'
                : 'border-red-400/35 bg-red-500/10 text-red-100'
            }`}
          >
            {notice.kind === 'ok' ? (
              <CheckCircle2 className="h-4 w-4 text-[#C6F432]" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-400" />
            )}
            {notice.text}
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
          <button
            type="button"
            onClick={() => setTab('enquiries')}
            className={`inline-flex items-center gap-2 rounded-[6px] px-4 py-2 text-[14px] font-semibold cursor-pointer ${
              tab === 'enquiries'
                ? 'bg-white text-[#0B0B0C]'
                : 'bg-[#151517] border border-white/10 text-white/60 hover:text-white'
            }`}
          >
            <Inbox className="h-4 w-4" />
            Enquiries ({enquiries.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('projects')}
            className={`inline-flex items-center gap-2 rounded-[6px] px-4 py-2 text-[14px] font-semibold cursor-pointer ${
              tab === 'projects'
                ? 'bg-white text-[#0B0B0C]'
                : 'bg-[#151517] border border-white/10 text-white/60 hover:text-white'
            }`}
          >
            <FolderKanban className="h-4 w-4" />
            Portfolio ({projects.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('settings')}
            className={`inline-flex items-center gap-2 rounded-[6px] px-4 py-2 text-[14px] font-semibold cursor-pointer ${
              tab === 'settings'
                ? 'bg-white text-[#0B0B0C]'
                : 'bg-[#151517] border border-white/10 text-white/60 hover:text-white'
            }`}
          >
            <Settings className="h-4 w-4" />
            Site Settings
          </button>
        </div>

        {/* ENQUIRIES TAB */}
        {tab === 'enquiries' && (
          <div className="mt-6 space-y-4">
            {enquiries.length === 0 ? (
              <div className="rounded-[10px] border border-white/10 bg-[#151517] p-12 text-center text-white/50">
                No enquiries submitted yet.
              </div>
            ) : (
              enquiries.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[10px] border border-white/10 bg-[#151517] p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="font-display text-[18px] font-semibold text-white">
                        {item.fullName}
                        {item.companyName && (
                          <span className="ml-2 text-[14px] font-normal text-white/50">
                            {item.companyName}
                          </span>
                        )}
                      </p>
                      <p className="mt-1 text-[13.5px] text-white/60">
                        {item.email}
                        {item.phone ? ` · ${item.phone}` : ''} · {item.serviceRequired} ·{' '}
                        {item.projectBudget}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={item.status}
                        onChange={(e) =>
                          void updateEnquiryStatus(
                            item.id,
                            e.target.value as EnquiryRecord['status'],
                          )
                        }
                        className="rounded-full border border-white/15 bg-white/4 px-3 py-1.5 text-[13px] font-medium"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="replied">Replied</option>
                        <option value="archived">Archived</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => void deleteEnquiry(item.id)}
                        aria-label="Delete enquiry"
                        className="rounded-[6px] border border-white/10 p-2 text-white/50 hover:border-red-400/60 hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-4 whitespace-pre-wrap rounded-[6px] bg-white/4 p-4 text-[14px] leading-relaxed text-white/85">
                    {item.description}
                  </p>
                  <p className="mt-2 text-[12px] text-white/50">
                    Received {new Date(item.createdAt).toLocaleString()} · ID: {item.id}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {/* PROJECTS TAB */}
        {tab === 'projects' && (
          <div className="mt-6">
            {editingId ? (
              <form
                onSubmit={saveProject}
                className="rounded-[10px] border border-white/10 bg-[#151517] p-7 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-[20px] font-bold text-white">
                    {editingId === 'new' ? 'Add Portfolio Project' : 'Edit Project'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className="text-[13.5px] font-medium text-white/50 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-[13px] font-semibold">Project Title</label>
                    <input
                      required
                      value={draftProject.title}
                      onChange={(e) =>
                        setDraftProject((p) => ({ ...p, title: e.target.value }))
                      }
                      className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="text-[13px] font-semibold">URL Slug</label>
                    <input
                      required
                      value={draftProject.slug}
                      onChange={(e) =>
                        setDraftProject((p) => ({ ...p, slug: e.target.value }))
                      }
                      placeholder="my-project-slug"
                      className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="text-[13px] font-semibold">Category</label>
                    <select
                      value={draftProject.category}
                      onChange={(e) =>
                        setDraftProject((p) => ({
                          ...p,
                          category: e.target.value as ProjectCategory,
                        }))
                      }
                      className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                    >
                      {categories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[13px] font-semibold">Industry</label>
                    <input
                      required
                      value={draftProject.industry}
                      onChange={(e) =>
                        setDraftProject((p) => ({ ...p, industry: e.target.value }))
                      }
                      className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="text-[13px] font-semibold">Mockup Style</label>
                    <select
                      value={draftProject.visualVariant}
                      onChange={(e) =>
                        setDraftProject((p) => ({
                          ...p,
                          visualVariant: e.target.value as ProjectVisualVariant,
                        }))
                      }
                      className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                    >
                      {variants.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center gap-2 pt-6">
                    <input
                      id="isDemo"
                      type="checkbox"
                      checked={draftProject.isDemo}
                      onChange={(e) =>
                        setDraftProject((p) => ({ ...p, isDemo: e.target.checked }))
                      }
                    />
                    <label htmlFor="isDemo" className="text-[14px] font-medium">
                      Label as Concept Demo
                    </label>
                  </div>
                </div>

                <div>
                  <label className="text-[13px] font-semibold">Short Summary</label>
                  <textarea
                    rows={2}
                    required
                    value={draftProject.summary}
                    onChange={(e) =>
                      setDraftProject((p) => ({ ...p, summary: e.target.value }))
                    }
                    className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                  />
                </div>
                <div>
                  <label className="text-[13px] font-semibold">Full Description</label>
                  <textarea
                    rows={3}
                    required
                    value={draftProject.description}
                    onChange={(e) =>
                      setDraftProject((p) => ({ ...p, description: e.target.value }))
                    }
                    className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-[13px] font-semibold">Challenge</label>
                    <textarea
                      rows={2}
                      value={draftProject.challenge}
                      onChange={(e) =>
                        setDraftProject((p) => ({ ...p, challenge: e.target.value }))
                      }
                      className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="text-[13px] font-semibold">Solution</label>
                    <textarea
                      rows={2}
                      value={draftProject.solution}
                      onChange={(e) =>
                        setDraftProject((p) => ({ ...p, solution: e.target.value }))
                      }
                      className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[13px] font-semibold">
                    Technologies (comma-separated)
                  </label>
                  <input
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    placeholder="React, TypeScript, Node.js, PostgreSQL"
                    className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                  />
                </div>
                <div>
                  <label className="text-[13px] font-semibold">
                    Key Highlights (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={highlightsInput}
                    onChange={(e) => setHighlightsInput(e.target.value)}
                    className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="rounded-full bg-[#C6F432] px-6 py-2.5 text-[14px] font-semibold text-[#0B0B0C] hover:bg-white cursor-pointer"
                  >
                    Save Project
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="mb-4 flex justify-end">
                  <button
                    type="button"
                    onClick={startNewProject}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C6F432] px-4 py-2 text-[14px] font-semibold text-[#0B0B0C] hover:bg-white cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    Add Project
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {projects.map((project) => (
                    <div
                      key={project.id}
                      className="flex flex-col justify-between rounded-[10px] border border-white/10 bg-[#151517] p-5"
                    >
                      <div>
                        <p className="text-[12px] font-medium text-[#C6F432]">
                          {project.category} · {project.industry}
                          {project.isDemo ? ' · Concept Demo' : ''}
                        </p>
                        <h3 className="mt-1.5 font-display text-[17px] font-semibold text-white">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] text-white/60">
                          {project.summary}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center gap-2 pt-3 border-t border-white/10">
                        <button
                          type="button"
                          onClick={() => startEditProject(project)}
                          className="rounded-[5px] border border-white/10 px-3 py-1.5 text-[13px] font-medium hover:border-[#C6F432] cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void deleteProject(project.id)}
                          className="rounded-[5px] border border-white/10 px-3 py-1.5 text-[13px] font-medium text-red-400 hover:border-red-400/60 cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* SETTINGS TAB */}
        {tab === 'settings' && settings && (
          <form
            onSubmit={saveSettings}
            className="mt-6 max-w-2xl rounded-[10px] border border-white/10 bg-[#151517] p-7 space-y-4"
          >
            <h2 className="font-display text-[20px] font-bold text-white">
              Contact &amp; Social Information
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-[13px] font-semibold">Contact Email</label>
                <input
                  type="email"
                  value={settings.contact.email}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      contact: { ...settings.contact, email: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                />
              </div>
              <div>
                <label className="text-[13px] font-semibold">Phone Number</label>
                <input
                  value={settings.contact.phone}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      contact: { ...settings.contact, phone: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                />
              </div>
              <div>
                <label className="text-[13px] font-semibold">
                  WhatsApp Digits (with country code)
                </label>
                <input
                  value={settings.contact.whatsappNumber}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      contact: { ...settings.contact, whatsappNumber: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                />
              </div>
              <div>
                <label className="text-[13px] font-semibold">
                  Office Location (optional)
                </label>
                <input
                  value={settings.contact.location}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      contact: { ...settings.contact, location: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                />
              </div>
              <div>
                <label className="text-[13px] font-semibold">LinkedIn URL</label>
                <input
                  value={settings.social.linkedin}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      social: { ...settings.social, linkedin: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                />
              </div>
              <div>
                <label className="text-[13px] font-semibold">Instagram URL</label>
                <input
                  value={settings.social.instagram}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      social: { ...settings.social, instagram: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-[6px] border border-white/15 px-3.5 py-2 text-[14px]"
                />
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <input
                id="placeholdersActive"
                type="checkbox"
                checked={settings.placeholdersActive}
                onChange={(e) =>
                  setSettings({ ...settings, placeholdersActive: e.target.checked })
                }
              />
              <label htmlFor="placeholdersActive" className="text-[13.5px]">
                Show configuration reminder note on Contact page
              </label>
            </div>
            <div className="pt-2">
              <button
                type="submit"
                className="rounded-full bg-[#C6F432] px-6 py-2.5 text-[14px] font-semibold text-[#0B0B0C] hover:bg-white cursor-pointer"
              >
                Save Settings
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

