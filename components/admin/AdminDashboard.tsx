'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { LogOut, RefreshCw } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import {
  ADMIN_NAV_GROUPS,
  type AdminSection,
} from '@/components/admin/AdminTypes';
import { AdminBusinessPanels } from '@/components/admin/AdminBusinessPanels';
import { AdminCatalogPanels } from '@/components/admin/AdminCatalogPanels';
import { AdminOperationsPanels } from '@/components/admin/AdminOperationsPanels';
import {
  createRecord,
  deleteRecord,
  fetchAdminSnapshotData,
  logActivity,
  seedInitialDatabase,
  sendProjectMessage,
  updateRecord,
} from '@/lib/services/firestore-service';
import {
  DEFAULT_AUTOMATIONS,
  DEFAULT_PORTFOLIO_ITEMS,
  DEFAULT_PRICING_PLANS,
  DEFAULT_ROLES,
  DEFAULT_SERVICES,
  DEFAULT_SITE_CONTENT,
  DEMO_ACTIVITY_LOGS,
  DEMO_CLIENTS,
  DEMO_EXPENSES,
  DEMO_INQUIRIES,
  DEMO_INVOICES,
  DEMO_MESSAGES,
  DEMO_NOTIFICATIONS,
  DEMO_PAYMENTS,
  DEMO_PROJECTS,
  DEMO_TASKS,
} from '@/lib/seed/default-data';
import type {
  ActivityLogRecord,
  AutomationConfig,
  ClientRecord,
  ExpenseRecord,
  InquiryRecord,
  InquiryStatus,
  InvoiceRecord,
  InvoiceStatus,
  MessageRecord,
  NotificationRecord,
  PaymentRecord,
  PortfolioItem,
  PricingPlan,
  ProjectRecord,
  RoleDefinition,
  ServiceOffering,
  SiteContent,
  TaskRecord,
  TaskStatus,
  UserProfile,
  UserRole,
} from '@/types/agency';

interface PendingDelete {
  label: string;
  collection: string;
  id: string;
}

export function AdminDashboard() {
  const { user, isAdmin, loading, authError, signInWithGoogle, signOut, getIdToken } =
    useAuth();

  const [section, setSection] = useState<AdminSection>('overview');
  const [demoPreview, setDemoPreview] = useState(false);

  const [clients, setClients] = useState<ClientRecord[]>([]);
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [services, setServices] = useState<ServiceOffering[]>(DEFAULT_SERVICES);
  const [pricingPlans, setPricingPlans] = useState<PricingPlan[]>(DEFAULT_PRICING_PLANS);
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(DEFAULT_PORTFOLIO_ITEMS);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [messages, setMessages] = useState<MessageRecord[]>([]);
  const [tasks, setTasks] = useState<TaskRecord[]>([]);
  const [invoices, setInvoices] = useState<InvoiceRecord[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [roles, setRoles] = useState<RoleDefinition[]>(DEFAULT_ROLES);
  const [notifications, setNotifications] = useState<NotificationRecord[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLogRecord[]>([]);
  const [automations, setAutomations] = useState<AutomationConfig[]>(DEFAULT_AUTOMATIONS);
  const [siteContent, setSiteContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);

  const [busy, setBusy] = useState(false);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<PendingDelete | null>(null);

  const enterDemoPreview = useCallback(() => {
    setDemoPreview(true);
    setClients(DEMO_CLIENTS);
    setProjects(DEMO_PROJECTS);
    setServices(DEFAULT_SERVICES);
    setPricingPlans(DEFAULT_PRICING_PLANS);
    setPortfolioItems(DEFAULT_PORTFOLIO_ITEMS);
    setInquiries(DEMO_INQUIRIES);
    setMessages(DEMO_MESSAGES);
    setTasks(DEMO_TASKS);
    setInvoices(DEMO_INVOICES);
    setPayments(DEMO_PAYMENTS);
    setExpenses(DEMO_EXPENSES);
    setRoles(DEFAULT_ROLES);
    setNotifications(DEMO_NOTIFICATIONS);
    setActivityLogs(DEMO_ACTIVITY_LOGS);
    setAutomations(DEFAULT_AUTOMATIONS);
    setSiteContent(DEFAULT_SITE_CONTENT);
  }, []);

  const loadWorkspace = useCallback(async () => {
    if (!user || !isAdmin) return;
    setBusy(true);
    setErrorBanner(null);
    try {
      const snap = await fetchAdminSnapshotData();
      setClients(snap.clients);
      setProjects(snap.projects);
      setServices(snap.services);
      setPricingPlans(snap.pricingPlans);
      setPortfolioItems(snap.portfolioItems);
      setInquiries(snap.inquiries);
      setMessages(snap.messages);
      setTasks(snap.tasks);
      setInvoices(snap.invoices);
      setPayments(snap.payments);
      setExpenses(snap.expenses);
      setUsers(snap.users);
      setRoles(snap.roles);
      setNotifications(snap.notifications);
      setActivityLogs(snap.activityLogs);
      setAutomations(snap.automations);
      setSiteContent(snap.siteContent);
    } catch (err) {
      setErrorBanner(
        err instanceof Error ? err.message : 'Unable to load Admin Dashboard records.'
      );
    } finally {
      setBusy(false);
    }
  }, [isAdmin, user]);

  useEffect(() => {
    if (!user || !isAdmin) return;
    let active = true;
    void fetchAdminSnapshotData()
      .then((snap) => {
        if (!active) return;
        setClients(snap.clients);
        setProjects(snap.projects);
        setServices(snap.services);
        setPricingPlans(snap.pricingPlans);
        setPortfolioItems(snap.portfolioItems);
        setInquiries(snap.inquiries);
        setMessages(snap.messages);
        setTasks(snap.tasks);
        setInvoices(snap.invoices);
        setPayments(snap.payments);
        setExpenses(snap.expenses);
        setUsers(snap.users);
        setRoles(snap.roles);
        setNotifications(snap.notifications);
        setActivityLogs(snap.activityLogs);
        setAutomations(snap.automations);
        setSiteContent(snap.siteContent);
      })
      .catch((err) => {
        if (!active) return;
        setErrorBanner(
          err instanceof Error ? err.message : 'Unable to load Admin Dashboard records.'
        );
      });
    return () => {
      active = false;
    };
  }, [isAdmin, user]);

  const recordLog = async (action: string, entityType: string, details?: string) => {
    if (!user || !isAdmin) return;
    try {
      await logActivity({
        actorUid: user.uid,
        actorEmail: user.email || '',
        action,
        entityType,
        details,
      });
    } catch {
      // Non-blocking audit helper
    }
  };

  const confirmDeleteAction = async () => {
    if (!pendingDelete) return;
    if (demoPreview && !isAdmin) {
      const { collection: col, id } = pendingDelete;
      if (col === 'clients') setClients((prev) => prev.filter((x) => x.id !== id));
      if (col === 'projects') setProjects((prev) => prev.filter((x) => x.id !== id));
      if (col === 'services') setServices((prev) => prev.filter((x) => x.id !== id));
      if (col === 'portfolio_items')
        setPortfolioItems((prev) => prev.filter((x) => x.id !== id));
      if (col === 'inquiries') setInquiries((prev) => prev.filter((x) => x.id !== id));
      if (col === 'tasks') setTasks((prev) => prev.filter((x) => x.id !== id));
      if (col === 'invoices') setInvoices((prev) => prev.filter((x) => x.id !== id));
      if (col === 'expenses') setExpenses((prev) => prev.filter((x) => x.id !== id));
      setStatusBanner(`Removed "${pendingDelete.label}" in Demo Preview.`);
      setPendingDelete(null);
      return;
    }

    setBusy(true);
    try {
      await deleteRecord(pendingDelete.collection, pendingDelete.id);
      await recordLog(
        `Deleted ${pendingDelete.collection} record`,
        pendingDelete.collection,
        pendingDelete.label
      );
      setStatusBanner(`Deleted "${pendingDelete.label}".`);
      setPendingDelete(null);
      await loadWorkspace();
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-sm text-slate-500">
        Checking administrator permissions...
      </div>
    );
  }

  if ((!user || !isAdmin) && !demoPreview) {
    return (
      <div className="min-h-screen bg-[#F0F9FF]/50 flex flex-col justify-between">
        <header className="border-b border-[#06B6D4]/25 bg-gradient-to-r from-[#071426] via-[#0B1E38] to-[#0D2A4A] px-6 py-3.5 flex items-center justify-between">
          <Link href="/">
            <BrandLogo variant="dark" />
          </Link>
          <Link href="/" className="text-xs font-medium text-slate-200 hover:text-[#22D3EE]">
            Back to Website
          </Link>
        </header>

        <main className="mx-auto w-full max-w-md px-6 py-16">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#0284C7]">Restricted Access</p>
              <h1 className="font-display text-2xl font-semibold text-[#0B192C]">
                AQUA STUDIO Admin Console
              </h1>
              <p className="text-sm leading-relaxed text-slate-600">
                Sign in with an authorized administrator Google account to manage clients, projects, services, pricing, inquiries, finances, and automations.
              </p>
            </div>

            {user && !isAdmin && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 space-y-2">
                <p>
                  Signed in as <strong>{user.email}</strong>, which currently has standard client permissions.
                </p>
                <div className="flex gap-3">
                  <Link href="/portal" className="underline font-medium">
                    Go to Client Portal
                  </Link>
                  <button
                    type="button"
                    onClick={() => void signOut()}
                    className="underline font-medium"
                  >
                    Switch Account
                  </button>
                </div>
              </div>
            )}

            {authError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                {authError}
              </div>
            )}

            <div className="space-y-3">
              {!user && (
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="w-full rounded-xl bg-[#0B192C] px-5 py-3 text-sm font-medium text-white hover:bg-[#132844]"
                >
                  Sign In with Google
                </button>
              )}
              <button
                type="button"
                onClick={enterDemoPreview}
                className="w-full rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-[#0B192C] hover:bg-slate-50"
              >
                Preview Admin Console (Local Demo Sandbox)
              </button>
            </div>
          </div>
        </main>

        <footer className="px-6 py-6 text-center text-xs text-slate-500">
          AQUA STUDIO Business Management System
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50/80 text-[#0B192C]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:sticky lg:top-0 lg:h-screen lg:flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-4 flex items-center justify-between">
          <Link href="/">
            <BrandLogo />
          </Link>
        </div>

        <nav aria-label="Admin Dashboard Navigation" className="flex-1 overflow-y-auto p-3 space-y-3.5">
          {ADMIN_NAV_GROUPS.map((group) => (
            <div key={group.label} className="space-y-0.5">
              <p className="px-3 pb-1 text-xs font-semibold text-slate-400">
                {group.label}
              </p>
              {group.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`w-full text-left rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    section === item.id
                      ? 'bg-[#F0F9FF] text-[#0284C7]'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#0B192C]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="border-t border-slate-200 p-4 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-semibold truncate">
              {demoPreview && !isAdmin ? 'Demo Admin Sandbox' : user?.email}
            </p>
            <p className="text-xs text-slate-500">
              {demoPreview && !isAdmin ? 'Local state only' : 'Verified Admin'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (demoPreview && !isAdmin) setDemoPreview(false);
              else void signOut();
            }}
            aria-label="Sign out of Admin Console"
            className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-red-600"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="border-b border-slate-200 bg-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-500">Admin Console</span>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <h1 className="font-display text-lg font-semibold">
              {ADMIN_NAV_GROUPS.flatMap((g) => g.items).find((i) => i.id === section)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {demoPreview && !isAdmin && (
              <span className="text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1">
                Local Demo Sandbox
              </span>
            )}
            <Link
              href="/"
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => void loadWorkspace()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium hover:bg-slate-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${busy ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </header>

        {/* Mobile Nav Strip */}
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 py-2 overflow-x-auto flex gap-1.5">
          {ADMIN_NAV_GROUPS.flatMap((g) => g.items).map((item) => (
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

        <main className="flex-1 p-6 max-w-7xl w-full mx-auto space-y-6">
          {statusBanner && (
            <div className="rounded-xl border border-sky-200 bg-[#F0F9FF] px-4 py-3 text-sm text-[#0B192C] flex items-center justify-between">
              <span>{statusBanner}</span>
              <button
                type="button"
                onClick={() => setStatusBanner(null)}
                className="text-xs font-medium text-[#0284C7]"
              >
                Dismiss
              </button>
            </div>
          )}

          {errorBanner && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorBanner}
            </div>
          )}

          {(section === 'overview' ||
            section === 'clients' ||
            section === 'projects' ||
            section === 'inquiries' ||
            section === 'messages' ||
            section === 'tasks' ||
            section === 'invoices' ||
            section === 'finance') && (
            <AdminBusinessPanels
              section={section}
              clients={clients}
              projects={projects}
              inquiries={inquiries}
              messages={messages}
              tasks={tasks}
              invoices={invoices}
              payments={payments}
              expenses={expenses}
              activityLogs={activityLogs}
              onCreateClient={async (data) => {
                if (demoPreview && !isAdmin) {
                  setClients((prev) => [{ ...data, id: `demo-${Date.now()}` }, ...prev]);
                  setStatusBanner(`Added client "${data.company}" in Demo Sandbox.`);
                  return;
                }
                const id = await createRecord('clients', data as Record<string, unknown>);
                await recordLog('Created client', 'clients', data.company);
                setStatusBanner(`Client "${data.company}" created (${id}).`);
                await loadWorkspace();
              }}
              onDeleteClient={(c) =>
                setPendingDelete({ label: c.company, collection: 'clients', id: c.id })
              }
              onCreateProject={async (data) => {
                if (demoPreview && !isAdmin) {
                  setProjects((prev) => [{ ...data, id: `demo-${Date.now()}` }, ...prev]);
                  setStatusBanner(`Created project "${data.title}" in Demo Sandbox.`);
                  return;
                }
                await createRecord('projects', data as Record<string, unknown>);
                await recordLog('Created project', 'projects', data.title);
                setStatusBanner(`Project "${data.title}" created.`);
                await loadWorkspace();
              }}
              onUpdateProject={async (id, patch, statusChanged) => {
                if (demoPreview && !isAdmin) {
                  setProjects((prev) =>
                    prev.map((p) => (p.id === id ? { ...p, ...patch } : p))
                  );
                  return;
                }
                await updateRecord('projects', id, patch as Record<string, unknown>);
                await recordLog('Updated project', 'projects', `${id} -> ${JSON.stringify(patch)}`);
                if (statusChanged) {
                  const token = await getIdToken();
                  if (token) {
                    void fetch('/api/n8n/trigger', {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                      },
                      body: JSON.stringify({
                        workflow: 'project_updates',
                        payload: { projectId: id, ...patch },
                      }),
                    });
                  }
                }
                await loadWorkspace();
              }}
              onDeleteProject={(p) =>
                setPendingDelete({ label: p.title, collection: 'projects', id: p.id })
              }
              onUpdateInquiryStatus={async (id, status: InquiryStatus) => {
                if (demoPreview && !isAdmin) {
                  setInquiries((prev) =>
                    prev.map((i) => (i.id === id ? { ...i, status } : i))
                  );
                  return;
                }
                await updateRecord('inquiries', id, { status });
                await recordLog(`Updated inquiry status to ${status}`, 'inquiries', id);
                await loadWorkspace();
              }}
              onConvertInquiry={async (inq) => {
                const company = inq.companyName || `${inq.fullName} Studio`;
                if (demoPreview && !isAdmin) {
                  const newCid = `demo-c-${Date.now()}`;
                  setClients((prev) => [
                    {
                      id: newCid,
                      name: inq.fullName,
                      email: inq.email,
                      company,
                      ownerUid: inq.submittedByUid,
                      status: 'onboarding',
                    },
                    ...prev,
                  ]);
                  setProjects((prev) => [
                    {
                      id: `demo-p-${Date.now()}`,
                      title: `${company} — ${inq.serviceRequired}`,
                      clientId: newCid,
                      clientName: company,
                      serviceType: inq.serviceRequired,
                      status: 'discovery',
                      progress: 10,
                    },
                    ...prev,
                  ]);
                  setInquiries((prev) =>
                    prev.map((i) => (i.id === inq.id ? { ...i, status: 'converted' } : i))
                  );
                  setStatusBanner(`Converted inquiry from ${inq.fullName} into Client & Project.`);
                  return;
                }

                const clientId = await createRecord('clients', {
                  name: inq.fullName,
                  email: inq.email,
                  company,
                  ownerUid: inq.submittedByUid || '',
                  status: 'onboarding',
                });
                await createRecord('projects', {
                  title: `${company} — ${inq.serviceRequired}`,
                  clientId,
                  clientUid: inq.submittedByUid || '',
                  clientName: company,
                  serviceType: inq.serviceRequired,
                  status: 'discovery',
                  progress: 10,
                  deadline: inq.expectedDeadline || '',
                  summary: inq.projectDescription.slice(0, 500),
                });
                await updateRecord('inquiries', inq.id, { status: 'converted' });
                await recordLog('Converted inquiry to client & project', 'inquiries', inq.fullName);
                setStatusBanner(`Converted "${inq.fullName}" into an active Client and Project.`);
                await loadWorkspace();
              }}
              onDeleteInquiry={(inq) =>
                setPendingDelete({ label: inq.fullName, collection: 'inquiries', id: inq.id })
              }
              onSendMessage={async (projectId, clientUid, body) => {
                if (demoPreview && !isAdmin) {
                  setMessages((prev) => [
                    ...prev,
                    {
                      id: `demo-m-${Date.now()}`,
                      projectId,
                      senderUid: 'admin',
                      senderName: 'AQUA STUDIO Admin',
                      senderRole: 'admin',
                      body,
                    },
                  ]);
                  return;
                }
                if (!user) return;
                await sendProjectMessage({
                  projectId,
                  clientUid,
                  senderUid: user.uid,
                  senderName: user.displayName || 'AQUA STUDIO Admin',
                  senderRole: 'admin',
                  body,
                });
                await loadWorkspace();
              }}
              onCreateTask={async (data) => {
                if (demoPreview && !isAdmin) {
                  setTasks((prev) => [{ ...data, id: `demo-t-${Date.now()}` }, ...prev]);
                  return;
                }
                await createRecord('tasks', data as Record<string, unknown>);
                await recordLog('Created task', 'tasks', data.title);
                await loadWorkspace();
              }}
              onUpdateTaskStatus={async (id, status: TaskStatus) => {
                if (demoPreview && !isAdmin) {
                  setTasks((prev) =>
                    prev.map((t) => (t.id === id ? { ...t, status } : t))
                  );
                  return;
                }
                await updateRecord('tasks', id, { status });
                await loadWorkspace();
              }}
              onDeleteTask={(t) =>
                setPendingDelete({ label: t.title, collection: 'tasks', id: t.id })
              }
              onCreateInvoice={async (data) => {
                if (demoPreview && !isAdmin) {
                  setInvoices((prev) => [{ ...data, id: `demo-inv-${Date.now()}` }, ...prev]);
                  return;
                }
                await createRecord('invoices', data as Record<string, unknown>);
                await recordLog('Issued invoice', 'invoices', data.invoiceNumber);
                await loadWorkspace();
              }}
              onUpdateInvoiceStatus={async (id, status: InvoiceStatus) => {
                if (demoPreview && !isAdmin) {
                  setInvoices((prev) =>
                    prev.map((i) => (i.id === id ? { ...i, status } : i))
                  );
                  return;
                }
                await updateRecord('invoices', id, { status });
                await loadWorkspace();
              }}
              onDeleteInvoice={(inv) =>
                setPendingDelete({
                  label: inv.invoiceNumber,
                  collection: 'invoices',
                  id: inv.id,
                })
              }
              onCreateExpense={async (data) => {
                if (demoPreview && !isAdmin) {
                  setExpenses((prev) => [{ ...data, id: `demo-exp-${Date.now()}` }, ...prev]);
                  return;
                }
                await createRecord('expenses', data as Record<string, unknown>, {
                  hasCreatedAt: true,
                });
                await loadWorkspace();
              }}
              onDeleteExpense={(exp) =>
                setPendingDelete({ label: exp.title, collection: 'expenses', id: exp.id })
              }
            />
          )}

          {(section === 'services' ||
            section === 'pricing' ||
            section === 'portfolio' ||
            section === 'content') && (
            <AdminCatalogPanels
              key={`${siteContent.heroTitle}-${siteContent.businessEmail}`}
              section={section}
              services={services}
              pricingPlans={pricingPlans}
              portfolioItems={portfolioItems}
              siteContent={siteContent}
              onSaveService={async (svc) => {
                if (demoPreview && !isAdmin) {
                  setServices((prev) => {
                    const exists = prev.some((s) => s.id === svc.id);
                    return exists
                      ? prev.map((s) => (s.id === svc.id ? svc : s))
                      : [...prev, svc];
                  });
                  setStatusBanner(`Updated service "${svc.title}" in Demo Sandbox.`);
                  return;
                }
                const { id, ...rest } = svc;
                await createRecord('services', rest, {
                  hasCreatedAt: false,
                  customId: id,
                });
                await recordLog('Saved service', 'services', svc.title);
                setStatusBanner(`Service "${svc.title}" saved.`);
                await loadWorkspace();
              }}
              onDeleteService={(svc) =>
                setPendingDelete({ label: svc.title, collection: 'services', id: svc.id })
              }
              onSavePlan={async (plan) => {
                if (demoPreview && !isAdmin) {
                  setPricingPlans((prev) =>
                    prev.map((p) => (p.id === plan.id ? plan : p))
                  );
                  setStatusBanner(`Updated ${plan.name} package in Demo Sandbox.`);
                  return;
                }
                const { id, ...rest } = plan;
                await createRecord('pricing_plans', rest, {
                  hasCreatedAt: false,
                  customId: id,
                });
                await recordLog('Updated pricing plan', 'pricing_plans', plan.name);
                setStatusBanner(`Package "${plan.name}" updated on public Pricing page.`);
                await loadWorkspace();
              }}
              onSavePortfolio={async (item) => {
                if (demoPreview && !isAdmin) {
                  setPortfolioItems((prev) => [...prev, item]);
                  return;
                }
                const { id, ...rest } = item;
                await createRecord('portfolio_items', rest, {
                  hasCreatedAt: false,
                  customId: id,
                });
                await recordLog('Saved portfolio item', 'portfolio_items', item.name);
                setStatusBanner(`Portfolio entry "${item.name}" saved.`);
                await loadWorkspace();
              }}
              onDeletePortfolio={(item) =>
                setPendingDelete({
                  label: item.name,
                  collection: 'portfolio_items',
                  id: item.id,
                })
              }
              onSaveSiteContent={async (content) => {
                if (demoPreview && !isAdmin) {
                  setSiteContent(content);
                  setStatusBanner('Website content updated in Demo Sandbox.');
                  return;
                }
                const { id, ...rest } = content;
                await createRecord('site_content', rest, {
                  hasCreatedAt: false,
                  customId: id || 'main',
                });
                await recordLog('Updated public website content', 'site_content', 'main');
                setStatusBanner('Website content published.');
                await loadWorkspace();
              }}
            />
          )}

          {(section === 'users' ||
            section === 'notifications' ||
            section === 'automations' ||
            section === 'ai' ||
            section === 'settings') && (
            <AdminOperationsPanels
              section={section}
              users={users}
              roles={roles}
              notifications={notifications}
              automations={automations}
              inquiries={inquiries}
              projects={projects}
              tasks={tasks}
              demoPreview={demoPreview && !isAdmin}
              getIdToken={getIdToken}
              onUpdateUserRole={async (uid, newRole: UserRole) => {
                if (demoPreview && !isAdmin) return;
                await updateRecord('users', uid, { role: newRole });
                if (newRole === 'admin') {
                  const target = users.find((u) => u.uid === uid);
                  await createRecord(
                    'admins',
                    {
                      uid,
                      email: target?.email || '',
                      displayName: target?.displayName || 'Admin',
                      role: 'admin',
                    },
                    { hasCreatedAt: true, customId: uid }
                  );
                } else {
                  try {
                    await deleteRecord('admins', uid);
                  } catch {
                    // Ignore if doc did not exist
                  }
                }
                await recordLog(`Updated user role to ${newRole}`, 'users', uid);
                setStatusBanner(`Updated role for ${uid} to ${newRole}.`);
                await loadWorkspace();
              }}
              onMarkNotificationRead={async (id) => {
                if (demoPreview && !isAdmin) {
                  setNotifications((prev) =>
                    prev.map((n) => (n.id === id ? { ...n, read: true } : n))
                  );
                  return;
                }
                await updateRecord('notifications', id, { read: true }, false);
                await loadWorkspace();
              }}
              onCreateNotification={async (title, body, recipientUid) => {
                if (demoPreview && !isAdmin) {
                  setNotifications((prev) => [
                    {
                      id: `demo-n-${Date.now()}`,
                      title,
                      body,
                      recipientUid,
                      audience: recipientUid ? 'user' : 'admin',
                      read: false,
                    },
                    ...prev,
                  ]);
                  return;
                }
                await createRecord('notifications', {
                  title,
                  body,
                  recipientUid: recipientUid || '',
                  audience: recipientUid ? 'user' : 'admin',
                  category: 'studio',
                  read: false,
                });
                setStatusBanner('Notification dispatched.');
                await loadWorkspace();
              }}
              onToggleAutomation={async (auto) => {
                if (demoPreview && !isAdmin) {
                  setAutomations((prev) =>
                    prev.map((a) =>
                      a.id === auto.id ? { ...a, enabled: !a.enabled } : a
                    )
                  );
                  return;
                }
                await createRecord(
                  'automations',
                  { ...auto, enabled: !auto.enabled },
                  { hasCreatedAt: false, customId: auto.id }
                );
                await loadWorkspace();
              }}
              onTriggerAutomationTest={async (key) => {
                const token = await getIdToken();
                const res = await fetch('/api/n8n/trigger', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                  },
                  body: JSON.stringify({
                    workflow: key,
                    payload: { test: true, source: 'admin_dashboard' },
                  }),
                });
                const data = (await res.json()) as {
                  statusText?: string;
                  error?: string;
                };
                return data.statusText || data.error || 'Checked workflow status.';
              }}
              onSeedDatabase={async (includeDemo) => {
                if (demoPreview && !isAdmin) {
                  setStatusBanner('Sign in as verified Admin to seed Firestore.');
                  return;
                }
                await seedInitialDatabase(includeDemo);
                await recordLog(
                  includeDemo ? 'Seeded catalog + demo data' : 'Seeded public catalog',
                  'system'
                );
                setStatusBanner('Firestore database initialized successfully.');
                await loadWorkspace();
              }}
            />
          )}
        </main>
      </div>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Confirm Deletion"
        description={`Are you sure you want to delete "${pendingDelete?.label || ''}"? This action cannot be undone.`}
        confirmLabel="Delete Record"
        busy={busy}
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => void confirmDeleteAction()}
      />
    </div>
  );
}
