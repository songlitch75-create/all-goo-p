'use client';

import React, { useMemo, useState } from 'react';
import { Download, Plus, Search, Trash2 } from 'lucide-react';
import {
  buildCsvExport,
  computeFinancialSummary,
  computeInvoiceTotal,
  filterAndSortProjects,
  findOverdueTasks,
} from '@/lib/domain/agency-logic';
import { downloadCsvFile } from '@/components/admin/AdminTypes';
import type {
  ActivityLogRecord,
  ClientRecord,
  ClientStatus,
  ExpenseRecord,
  InquiryRecord,
  InquiryStatus,
  InvoiceRecord,
  InvoiceStatus,
  MessageRecord,
  PaymentRecord,
  ProjectRecord,
  ProjectStatus,
  TaskPriority,
  TaskRecord,
  TaskStatus,
} from '@/types/agency';

interface BusinessPanelsProps {
  section:
    | 'overview'
    | 'clients'
    | 'projects'
    | 'inquiries'
    | 'messages'
    | 'tasks'
    | 'invoices'
    | 'finance';
  clients: ClientRecord[];
  projects: ProjectRecord[];
  inquiries: InquiryRecord[];
  messages: MessageRecord[];
  tasks: TaskRecord[];
  invoices: InvoiceRecord[];
  payments: PaymentRecord[];
  expenses: ExpenseRecord[];
  activityLogs: ActivityLogRecord[];
  onCreateClient: (data: Omit<ClientRecord, 'id'>) => Promise<void>;
  onDeleteClient: (item: ClientRecord) => void;
  onCreateProject: (data: Omit<ProjectRecord, 'id'>) => Promise<void>;
  onUpdateProject: (id: string, patch: Partial<ProjectRecord>, statusChanged?: boolean) => Promise<void>;
  onDeleteProject: (item: ProjectRecord) => void;
  onUpdateInquiryStatus: (id: string, status: InquiryStatus) => Promise<void>;
  onConvertInquiry: (inquiry: InquiryRecord) => Promise<void>;
  onDeleteInquiry: (item: InquiryRecord) => void;
  onSendMessage: (projectId: string, clientUid: string | undefined, body: string) => Promise<void>;
  onCreateTask: (data: Omit<TaskRecord, 'id'>) => Promise<void>;
  onUpdateTaskStatus: (id: string, status: TaskStatus) => Promise<void>;
  onDeleteTask: (item: TaskRecord) => void;
  onCreateInvoice: (data: Omit<InvoiceRecord, 'id'>) => Promise<void>;
  onUpdateInvoiceStatus: (id: string, status: InvoiceStatus) => Promise<void>;
  onDeleteInvoice: (item: InvoiceRecord) => void;
  onCreateExpense: (data: Omit<ExpenseRecord, 'id'>) => Promise<void>;
  onDeleteExpense: (item: ExpenseRecord) => void;
}

export function AdminBusinessPanels({
  section,
  clients,
  projects,
  inquiries,
  messages,
  tasks,
  invoices,
  payments,
  expenses,
  activityLogs,
  onCreateClient,
  onDeleteClient,
  onCreateProject,
  onUpdateProject,
  onDeleteProject,
  onUpdateInquiryStatus,
  onConvertInquiry,
  onDeleteInquiry,
  onSendMessage,
  onCreateTask,
  onUpdateTaskStatus,
  onDeleteTask,
  onCreateInvoice,
  onUpdateInvoiceStatus,
  onDeleteInvoice,
  onCreateExpense,
  onDeleteExpense,
}: BusinessPanelsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'title' | 'progress' | 'deadline'>('title');

  // Client form state
  const [cName, setCName] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cCompany, setCCompany] = useState('');
  const [cOwnerUid, setCOwnerUid] = useState('');

  // Project form state
  const [pTitle, setPTitle] = useState('');
  const [pClientId, setPClientId] = useState('');
  const [pService, setPService] = useState('Business Website Development');
  const [pBudget, setPBudget] = useState(3800);
  const [pDeadline, setPDeadline] = useState('');

  // Task form state
  const [tProjectId, setTProjectId] = useState('');
  const [tTitle, setTTitle] = useState('');
  const [tPriority, setTPriority] = useState<TaskPriority>('medium');
  const [tDue, setTDue] = useState('');

  // Message state
  const [msgProjectId, setMsgProjectId] = useState('');
  const [msgBody, setMsgBody] = useState('');

  // Invoice form state
  const [invNumber, setInvNumber] = useState('');
  const [invClientId, setInvClientId] = useState('');
  const [invDesc, setInvDesc] = useState('Website Design & Development Milestone');
  const [invAmount, setInvAmount] = useState(1900);
  const [invDue, setInvDue] = useState('2026-12-15');

  // Expense form state
  const [expTitle, setExpTitle] = useState('');
  const [expCat, setExpCat] = useState('Infrastructure');
  const [expAmount, setExpAmount] = useState(120);
  const [expDate, setExpDate] = useState('2026-11-23');

  const todayIso = new Date().toISOString().slice(0, 10);
  const overdueTasks = useMemo(() => findOverdueTasks(tasks, todayIso), [tasks, todayIso]);
  const finance = useMemo(
    () => computeFinancialSummary(invoices, payments, expenses),
    [invoices, payments, expenses]
  );

  const visibleProjects = useMemo(
    () =>
      filterAndSortProjects(projects, {
        query: searchQuery,
        status: statusFilter,
        sortBy,
      }),
    [projects, searchQuery, statusFilter, sortBy]
  );

  const filteredClients = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return clients.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q)
    );
  }, [clients, searchQuery]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return inquiries.filter((inq) => {
      const matchesStatus = statusFilter === 'all' || inq.status === statusFilter;
      const matchesQuery =
        !q ||
        inq.fullName.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        inq.serviceRequired.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [inquiries, searchQuery, statusFilter]);

  if (section === 'overview') {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs text-slate-500">New Inquiries</p>
            <p className="mt-2 font-display text-3xl font-semibold tabular-nums">
              {inquiries.filter((i) => i.status === 'new').length}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs text-slate-500">Active Projects</p>
            <p className="mt-2 font-display text-3xl font-semibold tabular-nums">
              {projects.length}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs text-slate-500">Overdue Tasks</p>
            <p className="mt-2 font-display text-3xl font-semibold text-amber-600 tabular-nums">
              {overdueTasks.length}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs text-slate-500">Collected Revenue</p>
            <p className="mt-2 font-display text-3xl font-semibold text-[#0284C7] tabular-nums">
              ${finance.totalCollected.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="font-display text-base font-semibold">Project Progress</h2>
            {projects.length === 0 ? (
              <p className="text-sm text-slate-500">No active projects yet.</p>
            ) : (
              <div className="space-y-4">
                {projects.slice(0, 5).map((p) => (
                  <div key={p.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium truncate">{p.title}</span>
                      <span className="font-mono text-xs tabular-nums text-slate-500">
                        {p.progress}% · {p.status}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-[#0284C7]"
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="font-display text-base font-semibold">Recent Activity</h2>
            {activityLogs.length === 0 ? (
              <p className="text-sm text-slate-500">
                Administrative actions and updates appear here.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 text-sm">
                {activityLogs.slice(0, 6).map((log) => (
                  <li key={log.id} className="py-2.5">
                    <p className="font-medium text-[#0B192C]">{log.action}</p>
                    <p className="text-xs text-slate-500">
                      {log.entityType} {log.details ? `· ${log.details}` : ''}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (section === 'clients') {
    return (
      <div className="space-y-6">
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!cName.trim() || !cEmail.trim() || !cCompany.trim()) return;
            await onCreateClient({
              name: cName.trim(),
              email: cEmail.trim(),
              company: cCompany.trim(),
              ownerUid: cOwnerUid.trim() || undefined,
              status: 'active' as ClientStatus,
            });
            setCName('');
            setCEmail('');
            setCCompany('');
            setCOwnerUid('');
          }}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <h2 className="font-display text-base font-semibold">Add Client Record</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
            <input
              required
              value={cName}
              onChange={(e) => setCName(e.target.value)}
              placeholder="Contact Name"
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <input
              required
              type="email"
              value={cEmail}
              onChange={(e) => setCEmail(e.target.value)}
              placeholder="Email"
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <input
              required
              value={cCompany}
              onChange={(e) => setCCompany(e.target.value)}
              placeholder="Company"
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <input
              value={cOwnerUid}
              onChange={(e) => setCOwnerUid(e.target.value)}
              placeholder="Portal User UID (optional)"
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] px-4 py-2 text-xs font-medium text-white"
          >
            <Plus className="w-4 h-4" />
            <span>Create Client</span>
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search clients..."
              className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm"
            />
          </div>
          <button
            type="button"
            onClick={() =>
              downloadCsvFile(
                'aqua-studio-clients.csv',
                buildCsvExport(
                  ['Name', 'Email', 'Company', 'Status', 'Portal UID'],
                  filteredClients.map((c) => [
                    c.name,
                    c.email,
                    c.company,
                    c.status,
                    c.ownerUid || '',
                  ])
                )
              )
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium hover:bg-slate-50"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/70">
              <tr>
                <th className="px-5 py-3 font-semibold">Client</th>
                <th className="px-5 py-3 font-semibold">Company</th>
                <th className="px-5 py-3 font-semibold">Email</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredClients.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-slate-500">
                    No matching clients found.
                  </td>
                </tr>
              ) : (
                filteredClients.map((c) => (
                  <tr key={c.id}>
                    <td className="px-5 py-3 font-medium">
                      {c.name}{' '}
                      {c.isDemo && (
                        <span className="text-xs text-slate-400">(Demo)</span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-slate-600">{c.company}</td>
                    <td className="px-5 py-3 text-slate-600">{c.email}</td>
                    <td className="px-5 py-3 capitalize">{c.status}</td>
                    <td className="px-5 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteClient(c)}
                        aria-label={`Delete client ${c.name}`}
                        className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (section === 'projects') {
    return (
      <div className="space-y-6">
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const chosenClient = clients.find((c) => c.id === pClientId) || clients[0];
            if (!pTitle.trim() || !chosenClient) return;
            await onCreateProject({
              title: pTitle.trim(),
              clientId: chosenClient.id,
              clientUid: chosenClient.ownerUid,
              clientName: chosenClient.company,
              serviceType: pService,
              status: 'discovery',
              progress: 15,
              budget: Number(pBudget) || 0,
              deadline: pDeadline || undefined,
            });
            setPTitle('');
          }}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <h2 className="font-display text-base font-semibold">Create Project</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
            <input
              required
              value={pTitle}
              onChange={(e) => setPTitle(e.target.value)}
              placeholder="Project Title"
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm sm:col-span-2"
            />
            <select
              value={pClientId || clients[0]?.id || ''}
              onChange={(e) => setPClientId(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.company}
                </option>
              ))}
            </select>
            <input
              type="number"
              min={0}
              value={pBudget}
              onChange={(e) => setPBudget(Number(e.target.value))}
              placeholder="Budget USD"
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono"
            />
            <input
              type="date"
              value={pDeadline}
              onChange={(e) => setPDeadline(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <select
              value={pService}
              onChange={(e) => setPService(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <option>Landing Page Development</option>
              <option>Business Website Development</option>
              <option>E-commerce Website Design</option>
              <option>Website Redesign</option>
              <option>Website Maintenance</option>
            </select>
            <button
              type="submit"
              disabled={clients.length === 0}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] px-4 py-2 text-xs font-medium text-white disabled:bg-slate-300"
            >
              <Plus className="w-4 h-4" />
              <span>Create Project</span>
            </button>
          </div>
        </form>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm"
            />
          </div>
          <select
            aria-label="Filter projects by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
          >
            <option value="all">All Statuses</option>
            <option value="discovery">Discovery</option>
            <option value="design">Design</option>
            <option value="development">Development</option>
            <option value="review">Review</option>
            <option value="launched">Launched</option>
            <option value="maintenance">Maintenance</option>
          </select>
          <select
            aria-label="Sort projects"
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as 'title' | 'progress' | 'deadline')
            }
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
          >
            <option value="title">Sort: Name</option>
            <option value="progress">Sort: Progress</option>
            <option value="deadline">Sort: Deadline</option>
          </select>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
          {visibleProjects.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No projects match your current filters.
            </div>
          ) : (
            visibleProjects.map((p) => (
              <div
                key={p.id}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <p className="font-display text-base font-semibold">
                    {p.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    {p.clientName} · {p.serviceType} · Deadline: {p.deadline || 'TBD'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <select
                    aria-label={`Status for ${p.title}`}
                    value={p.status}
                    onChange={(e) =>
                      void onUpdateProject(
                        p.id,
                        { status: e.target.value as ProjectStatus },
                        true
                      )
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium"
                  >
                    <option value="discovery">discovery</option>
                    <option value="design">design</option>
                    <option value="development">development</option>
                    <option value="review">review</option>
                    <option value="launched">launched</option>
                    <option value="maintenance">maintenance</option>
                  </select>

                  <label className="inline-flex items-center gap-2 text-xs font-mono tabular-nums">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={p.progress}
                      onChange={(e) =>
                        void onUpdateProject(p.id, {
                          progress: Number(e.target.value),
                        })
                      }
                      className="w-24 accent-[#0284C7]"
                    />
                    <span>{p.progress}%</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => onDeleteProject(p)}
                    aria-label={`Delete project ${p.title}`}
                    className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  if (section === 'inquiries') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 flex-1">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search inquiries..."
                className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm"
              />
            </div>
            <select
              aria-label="Filter inquiries"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="reviewing">Reviewing</option>
              <option value="qualified">Qualified</option>
              <option value="proposal_sent">Proposal Sent</option>
              <option value="converted">Converted</option>
            </select>
          </div>
          <button
            type="button"
            onClick={() =>
              downloadCsvFile(
                'aqua-studio-inquiries.csv',
                buildCsvExport(
                  ['Full Name', 'Email', 'Company', 'Service', 'Budget', 'Status'],
                  filteredInquiries.map((i) => [
                    i.fullName,
                    i.email,
                    i.companyName || '',
                    i.serviceRequired,
                    i.budget,
                    i.status,
                  ])
                )
              )
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium hover:bg-slate-50"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>

        <div className="space-y-4">
          {filteredInquiries.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              No inquiries found.
            </div>
          ) : (
            filteredInquiries.map((inq) => (
              <div
                key={inq.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#0284C7] font-medium">
                      {inq.serviceRequired} · {inq.budget}
                    </p>
                    <h3 className="font-display text-base font-semibold">
                      {inq.fullName}{' '}
                      {inq.companyName && (
                        <span className="font-normal text-slate-500">
                          — {inq.companyName}
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {inq.email} · Target Deadline: {inq.expectedDeadline || 'Flexible'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label={`Status for inquiry ${inq.fullName}`}
                      value={inq.status}
                      onChange={(e) =>
                        void onUpdateInquiryStatus(
                          inq.id,
                          e.target.value as InquiryStatus
                        )
                      }
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium"
                    >
                      <option value="new">new</option>
                      <option value="reviewing">reviewing</option>
                      <option value="qualified">qualified</option>
                      <option value="proposal_sent">proposal_sent</option>
                      <option value="converted">converted</option>
                      <option value="archived">archived</option>
                    </select>

                    {inq.status !== 'converted' && (
                      <button
                        type="button"
                        onClick={() => void onConvertInquiry(inq)}
                        className="rounded-lg bg-[#0B192C] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#132844]"
                      >
                        Convert to Client & Project
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onDeleteInquiry(inq)}
                      aria-label={`Delete inquiry from ${inq.fullName}`}
                      className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {inq.projectDescription}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  if (section === 'messages') {
    const activeProj =
      projects.find((p) => p.id === msgProjectId) || projects[0] || null;
    const thread = activeProj
      ? messages.filter((m) => m.projectId === activeProj.id)
      : messages;

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <h2 className="font-display text-base font-semibold">Project Thread</h2>
          <select
            aria-label="Select project thread"
            value={activeProj?.id || ''}
            onChange={(e) => setMsgProjectId(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {thread.length === 0 ? (
            <p className="text-sm text-slate-500 py-8 text-center">
              No messages on this project yet.
            </p>
          ) : (
            thread.map((m) => (
              <div
                key={m.id}
                className={`rounded-xl p-4 text-sm ${
                  m.senderRole === 'admin'
                    ? 'ml-8 bg-[#0B192C] text-white'
                    : 'mr-8 bg-slate-50 border border-slate-200'
                }`}
              >
                <p className="text-xs opacity-75 mb-1">
                  {m.senderName} ({m.senderRole})
                </p>
                <p>{m.body}</p>
              </div>
            ))
          )}
        </div>

        {activeProj && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!msgBody.trim()) return;
              await onSendMessage(activeProj.id, activeProj.clientUid, msgBody.trim());
              setMsgBody('');
            }}
            className="flex gap-2"
          >
            <input
              value={msgBody}
              onChange={(e) => setMsgBody(e.target.value)}
              placeholder="Reply to client in portal..."
              className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#0284C7] px-4 py-2 text-sm font-medium text-white"
            >
              Send
            </button>
          </form>
        )}
      </div>
    );
  }

  if (section === 'tasks') {
    return (
      <div className="space-y-6">
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const proj = projects.find((p) => p.id === tProjectId) || projects[0];
            if (!tTitle.trim() || !proj) return;
            await onCreateTask({
              projectId: proj.id,
              clientUid: proj.clientUid,
              title: tTitle.trim(),
              status: 'todo',
              priority: tPriority,
              dueDate: tDue || undefined,
              assignee: 'Studio Team',
            });
            setTTitle('');
          }}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <h2 className="font-display text-base font-semibold">Add Project Task</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
            <input
              required
              value={tTitle}
              onChange={(e) => setTTitle(e.target.value)}
              placeholder="Task description"
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm sm:col-span-2"
            />
            <select
              value={tProjectId || projects[0]?.id || ''}
              onChange={(e) => setTProjectId(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
            <div className="flex gap-2">
              <select
                value={tPriority}
                onChange={(e) => setTPriority(e.target.value as TaskPriority)}
                className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-sm"
              >
                <option value="low">low</option>
                <option value="medium">medium</option>
                <option value="high">high</option>
              </select>
              <input
                type="date"
                value={tDue}
                onChange={(e) => setTDue(e.target.value)}
                className="rounded-xl border border-slate-200 px-2.5 py-2 text-sm flex-1"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={projects.length === 0}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] px-4 py-2 text-xs font-medium text-white"
          >
            <Plus className="w-4 h-4" />
            <span>Add Task</span>
          </button>
        </form>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/70">
              <tr>
                <th className="px-5 py-3 font-semibold">Task</th>
                <th className="px-5 py-3 font-semibold">Priority</th>
                <th className="px-5 py-3 font-semibold">Due Date</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tasks.map((t) => {
                const isOverdue = Boolean(
                  t.dueDate && t.dueDate < todayIso && t.status !== 'done'
                );
                return (
                  <tr key={t.id}>
                    <td className="px-5 py-3 font-medium">{t.title}</td>
                    <td className="px-5 py-3 capitalize">{t.priority}</td>
                    <td
                      className={`px-5 py-3 font-mono text-xs tabular-nums ${
                        isOverdue ? 'text-red-600 font-semibold' : 'text-slate-600'
                      }`}
                    >
                      {t.dueDate || '—'} {isOverdue ? '(Overdue)' : ''}
                    </td>
                    <td className="px-5 py-3">
                      <select
                        aria-label={`Status for task ${t.title}`}
                        value={t.status}
                        onChange={(e) =>
                          void onUpdateTaskStatus(t.id, e.target.value as TaskStatus)
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs"
                      >
                        <option value="todo">todo</option>
                        <option value="in_progress">in_progress</option>
                        <option value="review">review</option>
                        <option value="done">done</option>
                      </select>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteTask(t)}
                        aria-label={`Delete task ${t.title}`}
                        className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (section === 'invoices') {
    return (
      <div className="space-y-6">
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const chosenClient = clients.find((c) => c.id === invClientId) || clients[0];
            if (!invNumber.trim() || !chosenClient) return;
            const lineItems = [
              {
                description: invDesc.trim() || 'Studio Services',
                quantity: 1,
                unitPrice: Number(invAmount) || 0,
              },
            ];
            await onCreateInvoice({
              invoiceNumber: invNumber.trim(),
              clientId: chosenClient.id,
              clientUid: chosenClient.ownerUid,
              clientName: chosenClient.company,
              amount: computeInvoiceTotal(lineItems),
              currency: 'USD',
              status: 'sent',
              dueDate: invDue,
              items: lineItems,
            });
            setInvNumber('');
          }}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <h2 className="font-display text-base font-semibold">Issue Invoice</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
            <input
              required
              value={invNumber}
              onChange={(e) => setInvNumber(e.target.value)}
              placeholder="AQS-2026-003"
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono"
            />
            <select
              value={invClientId || clients[0]?.id || ''}
              onChange={(e) => setInvClientId(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.company}
                </option>
              ))}
            </select>
            <input
              required
              value={invDesc}
              onChange={(e) => setInvDesc(e.target.value)}
              placeholder="Line item description"
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <input
              required
              type="number"
              min={0}
              value={invAmount}
              onChange={(e) => setInvAmount(Number(e.target.value))}
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono"
            />
            <input
              required
              type="date"
              value={invDue}
              onChange={(e) => setInvDue(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              type="submit"
              disabled={clients.length === 0}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] px-4 py-2 text-xs font-medium text-white"
            >
              <Plus className="w-4 h-4" />
              <span>Create Invoice</span>
            </button>
            <button
              type="button"
              onClick={() =>
                downloadCsvFile(
                  'aqua-studio-invoices.csv',
                  buildCsvExport(
                    ['Invoice #', 'Client', 'Amount', 'Currency', 'Status', 'Due Date'],
                    invoices.map((i) => [
                      i.invoiceNumber,
                      i.clientName || i.clientId,
                      i.amount,
                      i.currency,
                      i.status,
                      i.dueDate,
                    ])
                  )
                )
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium hover:bg-slate-50"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </div>
        </form>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/70">
              <tr>
                <th className="px-5 py-3 font-semibold">Invoice #</th>
                <th className="px-5 py-3 font-semibold">Client</th>
                <th className="px-5 py-3 font-semibold">Due Date</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold text-right">Amount</th>
                <th className="px-5 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((inv) => (
                <tr key={inv.id}>
                  <td className="px-5 py-3 font-mono font-medium">{inv.invoiceNumber}</td>
                  <td className="px-5 py-3">{inv.clientName || inv.clientId}</td>
                  <td className="px-5 py-3 font-mono text-xs tabular-nums">
                    {inv.dueDate}
                  </td>
                  <td className="px-5 py-3">
                    <select
                      aria-label={`Invoice status ${inv.invoiceNumber}`}
                      value={inv.status}
                      onChange={(e) =>
                        void onUpdateInvoiceStatus(
                          inv.id,
                          e.target.value as InvoiceStatus
                        )
                      }
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs"
                    >
                      <option value="draft">draft</option>
                      <option value="sent">sent</option>
                      <option value="paid">paid</option>
                      <option value="overdue">overdue</option>
                    </select>
                  </td>
                  <td className="px-5 py-3 text-right font-mono tabular-nums font-medium">
                    ${inv.amount.toLocaleString()} {inv.currency}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onDeleteInvoice(inv)}
                      aria-label={`Delete invoice ${inv.invoiceNumber}`}
                      className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Total Invoiced</p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums">
            ${finance.totalInvoiced.toLocaleString()}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Collected</p>
          <p className="mt-1 font-display text-2xl font-semibold text-emerald-600 tabular-nums">
            ${finance.totalCollected.toLocaleString()}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Outstanding</p>
          <p className="mt-1 font-display text-2xl font-semibold text-[#0284C7] tabular-nums">
            ${finance.outstandingAmount.toLocaleString()}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Expenses</p>
          <p className="mt-1 font-display text-2xl font-semibold text-slate-700 tabular-nums">
            ${finance.totalExpenses.toLocaleString()}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Net Balance</p>
          <p className="mt-1 font-display text-2xl font-semibold text-[#0B192C] tabular-nums">
            ${finance.netBalance.toLocaleString()}
          </p>
        </div>
      </div>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!expTitle.trim()) return;
          await onCreateExpense({
            title: expTitle.trim(),
            category: expCat,
            amount: Number(expAmount) || 0,
            currency: 'USD',
            date: expDate,
          });
          setExpTitle('');
        }}
        className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
      >
        <h2 className="font-display text-base font-semibold">Log Studio Expense</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
          <input
            required
            value={expTitle}
            onChange={(e) => setExpTitle(e.target.value)}
            placeholder="Expense Title"
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
          <input
            value={expCat}
            onChange={(e) => setExpCat(e.target.value)}
            placeholder="Category"
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
          <input
            type="number"
            min={0}
            value={expAmount}
            onChange={(e) => setExpAmount(Number(e.target.value))}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono"
          />
          <input
            type="date"
            value={expDate}
            onChange={(e) => setExpDate(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B192C] px-4 py-2 text-xs font-medium text-white"
        >
          <Plus className="w-4 h-4" />
          <span>Record Expense</span>
        </button>
      </form>

      <div className="rounded-2xl border border-slate-200 bg-white overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50/70">
            <tr>
              <th className="px-5 py-3 font-semibold">Expense</th>
              <th className="px-5 py-3 font-semibold">Category</th>
              <th className="px-5 py-3 font-semibold">Date</th>
              <th className="px-5 py-3 font-semibold text-right">Amount</th>
              <th className="px-5 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {expenses.map((exp) => (
              <tr key={exp.id}>
                <td className="px-5 py-3 font-medium">{exp.title}</td>
                <td className="px-5 py-3 text-slate-600">{exp.category}</td>
                <td className="px-5 py-3 font-mono text-xs tabular-nums">{exp.date}</td>
                <td className="px-5 py-3 text-right font-mono tabular-nums font-medium">
                  ${exp.amount.toLocaleString()} {exp.currency}
                </td>
                <td className="px-5 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => onDeleteExpense(exp)}
                    aria-label={`Delete expense ${exp.title}`}
                    className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
