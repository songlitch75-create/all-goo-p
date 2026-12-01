'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  FileText,
  FolderKanban,
  LayoutDashboard,
  ListChecks,
  LogOut,
  MessageSquare,
  Plus,
  Receipt,
  Send,
  Settings,
  TrendingUp,
} from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import { BrandLogo } from '@/components/shared/BrandLogo';
import {
  fetchClientPortalData,
  sendProjectMessage,
  submitPublicInquiry,
  updateRecord,
} from '@/lib/services/firestore-service';
import {
  DEMO_CLIENTS,
  DEMO_FILES,
  DEMO_INVOICES,
  DEMO_MESSAGES,
  DEMO_NOTIFICATIONS,
  DEMO_PROJECTS,
  DEMO_TASKS,
} from '@/lib/seed/default-data';
import type {
  ClientRecord,
  InvoiceRecord,
  MessageRecord,
  NotificationRecord,
  ProjectRecord,
  SharedFileRecord,
  TaskRecord,
} from '@/types/agency';

type PortalSection =
  | 'dashboard'
  | 'projects'
  | 'progress'
  | 'tasks'
  | 'messages'
  | 'files'
  | 'invoices'
  | 'settings';

const NAV_ITEMS: Array<{
  id: PortalSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'projects', label: 'My Projects', icon: FolderKanban },
  { id: 'progress', label: 'Project Progress', icon: TrendingUp },
  { id: 'tasks', label: 'Tasks', icon: ListChecks },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'files', label: 'Files & Documents', icon: FileText },
  { id: 'invoices', label: 'Invoices', icon: Receipt },
  { id: 'settings', label: 'Account Settings', icon: Settings },
];

const STAGES = ['discovery', 'design', 'development', 'review', 'launched', 'maintenance'] as const;

export function ClientPortal() {
  const { user, profile, role, loading, authError, signInWithGoogle, signOut } =
    useAuth();

  const [section, setSection] = useState<PortalSection>('dashboard');
  const [demoPreview, setDemoPreview] = useState(false);

  const [clientRecord, setClientRecord] = useState<ClientRecord | null>(null);
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [tasks, setTasks] = useState<TaskRecord[]>([]);
  const [messages, setMessages] = useState<MessageRecord[]>([]);
  const [files, setFiles] = useState<SharedFileRecord[]>([]);
  const [invoices, setInvoices] = useState<InvoiceRecord[]>([]);
  const [notifications, setNotifications] = useState<NotificationRecord[]>([]);

  const [dataLoading, setDataLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [selectedProjectId, setSelectedProjectId] = useState<string>('');
  const [messageDraft, setMessageDraft] = useState('');
  const [sendingMsg, setSendingMsg] = useState(false);

  const [displayNameDraft, setDisplayNameDraft] = useState('');
  const [companyDraft, setCompanyDraft] = useState('');
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);

  // New Project Request modal inside Portal
  const [requestOpen, setRequestOpen] = useState(false);
  const [reqTitle, setReqTitle] = useState('');
  const [reqService, setReqService] = useState('Business Website Development');
  const [reqBudget, setReqBudget] = useState('$2,000 – $5,000 (GROW)');
  const [reqDesc, setReqDesc] = useState('');
  const [reqNotice, setReqNotice] = useState<string | null>(null);

  const enterDemoPreview = useCallback(() => {
    setDemoPreview(true);
    setClientRecord(DEMO_CLIENTS[0]);
    setProjects([DEMO_PROJECTS[0]]);
    setTasks(DEMO_TASKS.filter((t) => t.projectId === DEMO_PROJECTS[0].id));
    setMessages(DEMO_MESSAGES);
    setFiles(DEMO_FILES);
    setInvoices([DEMO_INVOICES[0]]);
    setNotifications(DEMO_NOTIFICATIONS);
    setSelectedProjectId(DEMO_PROJECTS[0].id);
    setDisplayNameDraft(DEMO_CLIENTS[0].name);
    setCompanyDraft(DEMO_CLIENTS[0].company);
  }, []);

  const loadData = useCallback(async () => {
    if (!user) return;
    setDataLoading(true);
    setErrorMsg(null);
    try {
      const data = await fetchClientPortalData(user.uid);
      setClientRecord(data.client);
      setProjects(data.projects);
      setTasks(data.tasks);
      setMessages(data.messages);
      setFiles(data.files);
      setInvoices(data.invoices);
      setNotifications(data.notifications);
      if (data.projects.length > 0) {
        setSelectedProjectId((prev) => prev || data.projects[0].id);
      }
      setDisplayNameDraft(profile?.displayName || user.displayName || '');
      setCompanyDraft(profile?.company || data.client?.company || '');
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to load your workspace records.'
      );
    } finally {
      setDataLoading(false);
    }
  }, [user, profile]);

  useEffect(() => {
    if (!user) return;
    let active = true;
    void fetchClientPortalData(user.uid)
      .then((data) => {
        if (!active) return;
        setClientRecord(data.client);
        setProjects(data.projects);
        setTasks(data.tasks);
        setMessages(data.messages);
        setFiles(data.files);
        setInvoices(data.invoices);
        setNotifications(data.notifications);
        if (data.projects.length > 0) {
          setSelectedProjectId((prev) => prev || data.projects[0].id);
        }
        setDisplayNameDraft(profile?.displayName || user.displayName || '');
        setCompanyDraft(profile?.company || data.client?.company || '');
      })
      .catch((err) => {
        if (!active) return;
        setErrorMsg(
          err instanceof Error ? err.message : 'Unable to load your workspace records.'
        );
      });
    return () => {
      active = false;
    };
  }, [user, profile]);

  const activeProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) || projects[0] || null,
    [projects, selectedProjectId]
  );

  const projectMessages = useMemo(
    () =>
      activeProject
        ? messages.filter((m) => m.projectId === activeProject.id)
        : messages,
    [messages, activeProject]
  );

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = messageDraft.trim();
    if (!trimmed || !activeProject) return;

    if (demoPreview && !user) {
      setMessages((prev) => [
        ...prev,
        {
          id: `demo-msg-${Date.now()}`,
          projectId: activeProject.id,
          senderUid: 'demo-client',
          senderName: displayNameDraft || 'Demo Client',
          senderRole: 'client',
          body: trimmed,
        },
      ]);
      setMessageDraft('');
      return;
    }

    if (!user) return;
    setSendingMsg(true);
    setErrorMsg(null);
    try {
      await sendProjectMessage({
        projectId: activeProject.id,
        clientUid: user.uid,
        senderUid: user.uid,
        senderName: profile?.displayName || user.email || 'Client',
        senderRole: 'client',
        body: trimmed,
      });
      setMessageDraft('');
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to send message.');
    } finally {
      setSendingMsg(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (demoPreview && !user) {
      setSettingsSaved(true);
      return;
    }
    if (!user) return;
    setSavingSettings(true);
    setSettingsSaved(false);
    try {
      await updateRecord('users', user.uid, {
        displayName: displayNameDraft.trim() || 'Client',
        company: companyDraft.trim(),
      });
      setSettingsSaved(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save account settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleProjectRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqTitle.trim() || reqDesc.trim().length < 10) return;

    if (demoPreview && !user) {
      setReqNotice('Demo Preview mode: Sign in with Google to submit persistent project requests.');
      return;
    }
    if (!user) return;
    try {
      await submitPublicInquiry({
        fullName: profile?.displayName || user.displayName || 'Portal Client',
        email: user.email || '',
        companyName: companyDraft || reqTitle,
        serviceRequired: reqService,
        budget: reqBudget,
        projectDescription: `[${reqTitle.trim()}] ${reqDesc.trim()}`,
        submittedByUid: user.uid,
      });
      setReqTitle('');
      setReqDesc('');
      setRequestOpen(false);
      setReqNotice('Project request submitted to AQUA STUDIO.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit request.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-sm text-slate-500">
        Verifying session...
      </div>
    );
  }

  if (!user && !demoPreview) {
    return (
      <div className="min-h-screen bg-[#F0F9FF]/50 flex flex-col justify-between">
        <header className="border-b border-[#06B6D4]/25 bg-gradient-to-r from-[#071426] via-[#0B1E38] to-[#0D2A4A] px-6 py-3.5 flex items-center justify-between">
          <Link href="/">
            <BrandLogo variant="dark" />
          </Link>
          <Link
            href="/"
            className="text-xs font-medium text-slate-200 hover:text-[#22D3EE]"
          >
            Back to Website
          </Link>
        </header>

        <main className="mx-auto w-full max-w-md px-6 py-16">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#0284C7]">Secure Client Workspace</p>
              <h1 className="font-display text-2xl font-semibold text-[#0B192C]">
                Client Portal Sign In
              </h1>
              <p className="text-sm leading-relaxed text-slate-600">
                Sign in with your verified Google account to view your assigned projects, track milestones, exchange messages, and download deliverables.
              </p>
            </div>

            {authError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                {authError}
              </div>
            )}

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="w-full rounded-xl bg-[#0B192C] px-5 py-3 text-sm font-medium text-white hover:bg-[#132844] transition-colors"
              >
                Continue with Google
              </button>

              <button
                type="button"
                onClick={enterDemoPreview}
                className="w-full rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-[#0B192C] hover:bg-slate-50 transition-colors"
              >
                Explore Demo Client View
              </button>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Every client record is isolated by authenticated UID. Need portal access for an active project? Contact{' '}
              <span className="font-medium text-[#0B192C]">aqua.studio.business@gmail.com</span>.
            </p>
          </div>
        </main>

        <footer className="px-6 py-6 text-center text-xs text-slate-500">
          AQUA STUDIO Client Portal
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50/80 text-[#0B192C]">
      {/* Sidebar */}
      <aside className="hidden lg:sticky lg:top-0 lg:h-screen lg:flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-4 flex items-center justify-between">
          <Link href="/">
            <BrandLogo />
          </Link>
        </div>

        <nav aria-label="Client Portal Sections" className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#F0F9FF] text-[#0284C7]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#0B192C]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-4 space-y-3">
          {role === 'admin' && (
            <Link
              href="/admin"
              className="block w-full rounded-lg border border-slate-200 px-3 py-2 text-center text-xs font-medium text-[#0284C7] hover:bg-[#F0F9FF]"
            >
              Switch to Admin Dashboard
            </Link>
          )}
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#0B192C] truncate">
                {demoPreview && !user ? 'Demo Client View' : profile?.displayName || user?.email}
              </p>
              <p className="text-xs text-slate-500 truncate">
                {demoPreview && !user ? 'Read-only preview' : 'Client Account'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (demoPreview && !user) setDemoPreview(false);
                else void signOut();
              }}
              aria-label="Sign out"
              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-red-600"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="border-b border-slate-200 bg-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-500">Client Portal</span>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <h1 className="font-display text-lg font-semibold text-[#0B192C]">
              {NAV_ITEMS.find((n) => n.id === section)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {demoPreview && !user && (
              <span className="text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1">
                Demo Preview Data
              </span>
            )}
            <button
              type="button"
              onClick={() => setRequestOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#0369A1] whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Request Project</span>
            </button>
          </div>
        </header>

        {/* Mobile Section Switcher */}
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 py-2 overflow-x-auto flex gap-1.5">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSection(item.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                section === item.id
                  ? 'bg-[#0B192C] text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <main className="flex-1 p-6 max-w-6xl w-full mx-auto space-y-6">
          {errorMsg && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMsg}
            </div>
          )}
          {reqNotice && (
            <div className="rounded-xl border border-sky-200 bg-[#F0F9FF] px-4 py-3 text-sm text-[#0B192C]">
              {reqNotice}
            </div>
          )}

          {dataLoading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[1, 2, 3].map((k) => (
                <div
                  key={k}
                  className="h-28 rounded-2xl border border-slate-200 bg-white animate-pulse"
                />
              ))}
            </div>
          ) : (
            <>
              {section === 'dashboard' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                      <p className="text-xs text-slate-500">Assigned Projects</p>
                      <p className="mt-2 font-display text-3xl font-semibold tabular-nums">
                        {projects.length}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                      <p className="text-xs text-slate-500">Open Tasks</p>
                      <p className="mt-2 font-display text-3xl font-semibold tabular-nums">
                        {tasks.filter((t) => t.status !== 'done').length}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                      <p className="text-xs text-slate-500">Shared Files</p>
                      <p className="mt-2 font-display text-3xl font-semibold tabular-nums">
                        {files.length}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                      <p className="text-xs text-slate-500">Open Invoices</p>
                      <p className="mt-2 font-display text-3xl font-semibold tabular-nums">
                        {invoices.filter((i) => i.status !== 'paid').length}
                      </p>
                    </div>
                  </div>

                  {projects.length === 0 ? (
                    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3">
                      <h2 className="font-display text-lg font-semibold">
                        No active projects linked to your account yet
                      </h2>
                      <p className="text-sm text-slate-600 max-w-lg mx-auto">
                        Once AQUA STUDIO assigns your project to your account UID ({user?.uid}), your progress, tasks, shared files, and invoices will appear here.
                      </p>
                      <button
                        type="button"
                        onClick={() => setRequestOpen(true)}
                        className="rounded-xl bg-[#0284C7] px-5 py-2.5 text-sm font-medium text-white"
                      >
                        Submit a Project Request
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                        <h2 className="font-display text-base font-semibold">
                          Active Project Overview
                        </h2>
                        {projects.map((p) => (
                          <div
                            key={p.id}
                            className="border-t border-slate-100 pt-4 space-y-2"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-medium text-sm">{p.title}</p>
                              <span className="font-mono text-xs text-[#0284C7] tabular-nums">
                                {p.progress}%
                              </span>
                            </div>
                            <p className="text-xs text-slate-500">
                              {p.serviceType} · Stage: {p.status}
                            </p>
                            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full bg-[#0284C7] rounded-full"
                                style={{ width: `${Math.min(100, Math.max(0, p.progress))}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                        <h2 className="font-display text-base font-semibold">
                          Recent Notifications
                        </h2>
                        {notifications.length === 0 ? (
                          <p className="text-sm text-slate-500">No unread notifications.</p>
                        ) : (
                          <ul className="divide-y divide-slate-100">
                            {notifications.slice(0, 5).map((n) => (
                              <li key={n.id} className="py-3 space-y-1">
                                <p className="text-sm font-medium">{n.title}</p>
                                <p className="text-xs text-slate-600">{n.body}</p>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {section === 'projects' && (
                <div className="space-y-4">
                  {projects.length === 0 ? (
                    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                      No projects assigned yet.
                    </div>
                  ) : (
                    projects.map((p) => (
                      <div
                        key={p.id}
                        className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1.5">
                          <p className="text-xs text-slate-500">
                            {p.serviceType} · Deadline: {p.deadline || 'TBD'}
                          </p>
                          <h2 className="font-display text-lg font-semibold">{p.title}</h2>
                          <p className="text-sm text-slate-600">{p.summary}</p>
                        </div>
                        <div className="flex items-center gap-4 shrink-0">
                          <div className="text-right">
                            <p className="text-xs text-slate-500">Status</p>
                            <p className="text-sm font-semibold capitalize">{p.status}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedProjectId(p.id);
                              setSection('progress');
                            }}
                            className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium hover:bg-slate-50"
                          >
                            Track Progress
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {section === 'progress' && (
                <div className="space-y-6">
                  {activeProject ? (
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="text-xs text-slate-500">{activeProject.serviceType}</p>
                          <h2 className="font-display text-xl font-semibold">
                            {activeProject.title}
                          </h2>
                        </div>
                        <span className="font-mono text-lg font-semibold text-[#0284C7] tabular-nums">
                          {activeProject.progress}% Complete
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                        {STAGES.map((stage, idx) => {
                          const currentIdx = STAGES.indexOf(activeProject.status);
                          const completed = idx <= currentIdx;
                          return (
                            <div
                              key={stage}
                              className={`rounded-xl border p-3.5 ${
                                completed
                                  ? 'border-[#0284C7] bg-[#F0F9FF]'
                                  : 'border-slate-200 bg-slate-50/50'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-mono text-xs text-slate-500">
                                  0{idx + 1}
                                </span>
                                {completed && (
                                  <CheckCircle2 className="w-4 h-4 text-[#0284C7]" />
                                )}
                              </div>
                              <p className="mt-2 text-xs font-semibold capitalize">
                                {stage}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                      Select or request a project to view milestone progress.
                    </div>
                  )}
                </div>
              )}

              {section === 'tasks' && (
                <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50/70">
                      <tr>
                        <th className="px-5 py-3.5 font-semibold">Task</th>
                        <th className="px-5 py-3.5 font-semibold">Status</th>
                        <th className="px-5 py-3.5 font-semibold">Priority</th>
                        <th className="px-5 py-3.5 font-semibold">Due Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {tasks.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="px-5 py-8 text-center text-slate-500">
                            No project tasks available.
                          </td>
                        </tr>
                      ) : (
                        tasks.map((t) => (
                          <tr key={t.id}>
                            <td className="px-5 py-3.5 font-medium">{t.title}</td>
                            <td className="px-5 py-3.5 capitalize">{t.status.replace('_', ' ')}</td>
                            <td className="px-5 py-3.5 capitalize">{t.priority}</td>
                            <td className="px-5 py-3.5 font-mono text-xs tabular-nums">
                              {t.dueDate || '—'}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {section === 'messages' && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h2 className="font-display text-base font-semibold">
                      Studio Thread {activeProject ? `· ${activeProject.title}` : ''}
                    </h2>
                  </div>

                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {projectMessages.length === 0 ? (
                      <p className="text-sm text-slate-500 py-6 text-center">
                        No messages yet. Start a conversation with the studio below.
                      </p>
                    ) : (
                      projectMessages.map((m) => (
                        <div
                          key={m.id}
                          className={`rounded-xl p-4 text-sm ${
                            m.senderRole === 'client'
                              ? 'ml-8 bg-[#0B192C] text-white'
                              : 'mr-8 bg-slate-50 border border-slate-200 text-[#0B192C]'
                          }`}
                        >
                          <p className="text-xs opacity-75 mb-1">
                            {m.senderName} ({m.senderRole})
                          </p>
                          <p className="leading-relaxed">{m.body}</p>
                        </div>
                      ))
                    )}
                  </div>

                  {activeProject && (
                    <form onSubmit={handleSendMessage} className="flex gap-2 pt-2">
                      <label htmlFor="client-msg-input" className="sr-only">
                        Write a message to AQUA STUDIO
                      </label>
                      <input
                        id="client-msg-input"
                        type="text"
                        value={messageDraft}
                        onChange={(e) => setMessageDraft(e.target.value)}
                        placeholder="Write an update or question for the studio..."
                        className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0284C7] focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={sendingMsg || !messageDraft.trim()}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0369A1] disabled:bg-slate-300"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send</span>
                      </button>
                    </form>
                  )}
                </div>
              )}

              {section === 'files' && (
                <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
                  {files.length === 0 ? (
                    <div className="p-8 text-center text-sm text-slate-500">
                      No deliverables or shared documents uploaded yet.
                    </div>
                  ) : (
                    files.map((f) => (
                      <div
                        key={f.id}
                        className="p-5 flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="text-sm font-medium">{f.name}</p>
                          <p className="text-xs text-slate-500">
                            {f.category} · {f.sizeLabel || 'Document'}
                          </p>
                        </div>
                        <a
                          href={f.fileUrl}
                          className="rounded-lg border border-slate-200 px-3.5 py-1.5 text-xs font-medium text-[#0284C7] hover:bg-[#F0F9FF]"
                        >
                          View File
                        </a>
                      </div>
                    ))
                  )}
                </div>
              )}

              {section === 'invoices' && (
                <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50/70">
                      <tr>
                        <th className="px-5 py-3.5 font-semibold">Invoice #</th>
                        <th className="px-5 py-3.5 font-semibold">Due Date</th>
                        <th className="px-5 py-3.5 font-semibold">Status</th>
                        <th className="px-5 py-3.5 font-semibold text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {invoices.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="px-5 py-8 text-center text-slate-500">
                            No invoices issued yet.
                          </td>
                        </tr>
                      ) : (
                        invoices.map((inv) => (
                          <tr key={inv.id}>
                            <td className="px-5 py-3.5 font-mono font-medium">
                              {inv.invoiceNumber}
                            </td>
                            <td className="px-5 py-3.5 font-mono text-xs tabular-nums">
                              {inv.dueDate}
                            </td>
                            <td className="px-5 py-3.5 capitalize">{inv.status}</td>
                            <td className="px-5 py-3.5 text-right font-mono tabular-nums font-medium">
                              ${inv.amount.toLocaleString()} {inv.currency}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {section === 'settings' && (
                <form
                  onSubmit={handleSaveSettings}
                  className="max-w-xl rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
                >
                  <h2 className="font-display text-base font-semibold">
                    Account Profile
                  </h2>
                  {settingsSaved && (
                    <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                      Account settings updated.
                    </p>
                  )}
                  <div>
                    <label
                      htmlFor="portal-displayName"
                      className="block text-xs font-medium mb-1"
                    >
                      Display Name
                    </label>
                    <input
                      id="portal-displayName"
                      type="text"
                      value={displayNameDraft}
                      onChange={(e) => setDisplayNameDraft(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="portal-company"
                      className="block text-xs font-medium mb-1"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="portal-company"
                      type="text"
                      value={companyDraft}
                      onChange={(e) => setCompanyDraft(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                  </div>
                  {clientRecord && (
                    <p className="text-xs text-slate-500">
                      Linked Account Email: {clientRecord.email}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="rounded-xl bg-[#0B192C] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#132844]"
                  >
                    {savingSettings ? 'Saving...' : 'Save Settings'}
                  </button>
                </form>
              )}
            </>
          )}
        </main>
      </div>

      {requestOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B192C]/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portal-request-title"
        >
          <form
            onSubmit={handleProjectRequest}
            className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-xl"
          >
            <h2 id="portal-request-title" className="font-display text-lg font-semibold">
              Submit New Project Request
            </h2>
            <div>
              <label htmlFor="req-title" className="block text-xs font-medium mb-1">
                Project Title
              </label>
              <input
                id="req-title"
                required
                value={reqTitle}
                onChange={(e) => setReqTitle(e.target.value)}
                placeholder="e.g., Q1 Product Microsite"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="req-service" className="block text-xs font-medium mb-1">
                  Service
                </label>
                <select
                  id="req-service"
                  value={reqService}
                  onChange={(e) => setReqService(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                >
                  <option>Landing Page Development</option>
                  <option>Business Website Development</option>
                  <option>E-commerce Website Design</option>
                  <option>Website Redesign</option>
                  <option>Website Maintenance</option>
                </select>
              </div>
              <div>
                <label htmlFor="req-budget" className="block text-xs font-medium mb-1">
                  Estimated Budget
                </label>
                <select
                  id="req-budget"
                  value={reqBudget}
                  onChange={(e) => setReqBudget(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                >
                  <option>Under $2,000 (LAUNCH)</option>
                  <option>$2,000 – $5,000 (GROW)</option>
                  <option>$5,000 – $10,000 (SIGNATURE)</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="req-desc" className="block text-xs font-medium mb-1">
                Scope & Goals
              </label>
              <textarea
                id="req-desc"
                required
                minLength={10}
                rows={4}
                value={reqDesc}
                onChange={(e) => setReqDesc(e.target.value)}
                placeholder="Describe deliverables and target dates..."
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRequestOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#0284C7] px-4 py-2 text-sm font-medium text-white"
              >
                Submit Request
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
