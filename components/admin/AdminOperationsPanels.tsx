'use client';

import React, { useEffect, useState } from 'react';
import { Send } from 'lucide-react';
import type {
  AutomationConfig,
  InquiryRecord,
  NotificationRecord,
  ProjectRecord,
  RoleDefinition,
  TaskRecord,
  UserProfile,
  UserRole,
} from '@/types/agency';
import { findOverdueTasks } from '@/lib/domain/agency-logic';

interface OperationsPanelsProps {
  section: 'users' | 'notifications' | 'automations' | 'ai' | 'settings';
  users: UserProfile[];
  roles: RoleDefinition[];
  notifications: NotificationRecord[];
  automations: AutomationConfig[];
  inquiries: InquiryRecord[];
  projects: ProjectRecord[];
  tasks: TaskRecord[];
  demoPreview: boolean;
  getIdToken: () => Promise<string | null>;
  onUpdateUserRole: (uid: string, role: UserRole) => Promise<void>;
  onMarkNotificationRead: (id: string) => Promise<void>;
  onCreateNotification: (title: string, body: string, recipientUid?: string) => Promise<void>;
  onToggleAutomation: (item: AutomationConfig) => Promise<void>;
  onTriggerAutomationTest: (key: string) => Promise<string>;
  onSeedDatabase: (includeDemo: boolean) => Promise<void>;
}

export function AdminOperationsPanels({
  section,
  users,
  roles,
  notifications,
  automations,
  inquiries,
  projects,
  tasks,
  demoPreview,
  getIdToken,
  onUpdateUserRole,
  onMarkNotificationRead,
  onCreateNotification,
  onToggleAutomation,
  onTriggerAutomationTest,
  onSeedDatabase,
}: OperationsPanelsProps) {
  const [notifTitle, setNotifTitle] = useState('');
  const [notifBody, setNotifBody] = useState('');
  const [notifRecipient, setNotifRecipient] = useState('');

  const [n8nEnvStatus, setN8nEnvStatus] = useState<
    Record<string, { configured: boolean; envVar: string }>
  >({});
  const [triggerOutput, setTriggerOutput] = useState<string | null>(null);

  const [aiStatus, setAiStatus] = useState<{
    activeProvider: string;
    geminiConfigured: boolean;
    ollamaConfigured: boolean;
    ollamaModel: string | null;
  } | null>(null);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiReply, setAiReply] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiBusy, setAiBusy] = useState(false);

  useEffect(() => {
    if (section === 'automations') {
      void fetch('/api/n8n/trigger')
        .then((r) => r.json())
        .then((d: { workflows?: Record<string, { configured: boolean; envVar: string }> }) => {
          if (d.workflows) setN8nEnvStatus(d.workflows);
        })
        .catch(() => {});
    }
    if (section === 'ai' || section === 'settings') {
      void fetch('/api/ai/assistant')
        .then((r) => r.json())
        .then(setAiStatus)
        .catch(() => {});
    }
  }, [section]);

  if (section === 'users') {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="font-display text-base font-semibold">Registered Users</h2>
            <p className="text-xs text-slate-500">
              Manage role bindings and grant or revoke studio admin privileges.
            </p>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/70">
              <tr>
                <th className="px-5 py-3 font-semibold">Name</th>
                <th className="px-5 py-3 font-semibold">Email</th>
                <th className="px-5 py-3 font-semibold">UID</th>
                <th className="px-5 py-3 font-semibold">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-8 text-center text-slate-500">
                    No registered users recorded yet.
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr key={u.uid}>
                    <td className="px-5 py-3 font-medium">{u.displayName}</td>
                    <td className="px-5 py-3 text-slate-600">{u.email}</td>
                    <td className="px-5 py-3 font-mono text-xs text-slate-500">{u.uid}</td>
                    <td className="px-5 py-3">
                      <select
                        aria-label={`Role for ${u.email}`}
                        value={u.role}
                        onChange={(e) =>
                          void onUpdateUserRole(u.uid, e.target.value as UserRole)
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium"
                      >
                        <option value="client">client</option>
                        <option value="staff">staff</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {roles.map((r) => (
            <div key={r.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
              <h3 className="font-display text-sm font-semibold">{r.name}</h3>
              <p className="text-xs text-slate-600">{r.description}</p>
              <p className="font-mono text-xs text-slate-500 pt-1">
                {r.permissions.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'notifications') {
    return (
      <div className="space-y-6">
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!notifTitle.trim() || !notifBody.trim()) return;
            await onCreateNotification(
              notifTitle.trim(),
              notifBody.trim(),
              notifRecipient.trim() || undefined
            );
            setNotifTitle('');
            setNotifBody('');
            setNotifRecipient('');
          }}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <h2 className="font-display text-base font-semibold">
            Dispatch Notification
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              required
              value={notifTitle}
              onChange={(e) => setNotifTitle(e.target.value)}
              placeholder="Notification title"
              className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
            <input
              value={notifRecipient}
              onChange={(e) => setNotifRecipient(e.target.value)}
              placeholder="Optional Client UID (leave blank for Admin alert)"
              className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
          <textarea
            required
            rows={2}
            value={notifBody}
            onChange={(e) => setNotifBody(e.target.value)}
            placeholder="Alert details..."
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#0284C7] px-4 py-2 text-xs font-medium text-white"
          >
            Send Notification
          </button>
        </form>

        <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No notifications recorded.
            </div>
          ) : (
            notifications.map((n) => (
              <div key={n.id} className="p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold">
                    {n.title}{' '}
                    <span className="font-normal text-xs text-slate-500">
                      · {n.read ? 'Read' : 'Unread'}
                    </span>
                  </p>
                  <p className="text-xs text-slate-600 mt-1">{n.body}</p>
                </div>
                {!n.read && (
                  <button
                    type="button"
                    onClick={() => void onMarkNotificationRead(n.id)}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium hover:bg-slate-50"
                  >
                    Mark Read
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  if (section === 'automations') {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-[#F0F9FF]/60 p-6 space-y-2">
          <h2 className="font-display text-base font-semibold">
            n8n Webhook Integration Architecture
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Configure server-side environment variables (<code className="font-mono text-xs">N8N_INQUIRY_WEBHOOK_URL</code>, <code className="font-mono text-xs">N8N_PROJECT_WEBHOOK_URL</code>, <code className="font-mono text-xs">N8N_TASK_WEBHOOK_URL</code>, and <code className="font-mono text-xs">N8N_WEBHOOK_SECRET</code>) in Settings → Secrets. Workflows report unconfigured status honestly until a live webhook endpoint is supplied.
          </p>
        </div>

        {triggerOutput && (
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-700">
            {triggerOutput}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4">
          {automations.map((auto) => {
            const envInfo = n8nEnvStatus[auto.key];
            const isConfigured = envInfo?.configured ?? auto.configured;
            return (
              <div
                key={auto.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <p className="text-xs font-mono text-slate-500">
                    Event: {auto.triggerEvent} · {isConfigured ? 'Webhook Configured' : 'Not Configured'}
                  </p>
                  <h3 className="font-display text-base font-semibold">{auto.name}</h3>
                  <p className="text-sm text-slate-600">{auto.description}</p>
                  {auto.lastStatus && (
                    <p className="text-xs text-slate-500">Last status: {auto.lastStatus}</p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => void onToggleAutomation(auto)}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium hover:bg-slate-50"
                  >
                    {auto.enabled ? 'Disable' : 'Enable'}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      const msg = await onTriggerAutomationTest(auto.key);
                      setTriggerOutput(msg);
                    }}
                    className="rounded-lg bg-[#0B192C] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#132844]"
                  >
                    Run Dispatch Check
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (section === 'ai') {
    const overdue = findOverdueTasks(tasks, new Date().toISOString().slice(0, 10));
    const workspaceSummary = [
      `Inquiries (${inquiries.length}): ` +
        inquiries
          .slice(0, 8)
          .map((i) => `${i.fullName} [${i.serviceRequired}, ${i.budget}, status:${i.status}]`)
          .join('; '),
      `Projects (${projects.length}): ` +
        projects
          .slice(0, 8)
          .map((p) => `${p.title} (${p.status}, ${p.progress}%)`)
          .join('; '),
      `Overdue Tasks (${overdue.length}): ` +
        overdue.map((t) => `${t.title} (due ${t.dueDate})`).join('; '),
    ].join('\n');

    const runAdminPrompt = async (promptText: string) => {
      if (!promptText.trim()) return;
      setAiBusy(true);
      setAiError(null);
      try {
        const token = await getIdToken();
        if (!token) {
          throw new Error(
            'Admin AI Assistant requires an authenticated Admin session token.'
          );
        }
        const res = await fetch('/api/ai/assistant', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            scope: 'admin',
            message: promptText,
            adminWorkspaceContext: workspaceSummary,
          }),
        });
        const data = (await res.json()) as { reply?: string; error?: string };
        if (!res.ok || !data.reply) {
          throw new Error(data.error || 'Admin AI request failed.');
        }
        setAiReply(data.reply);
      } catch (err) {
        setAiError(err instanceof Error ? err.message : 'Unable to execute AI task.');
      } finally {
        setAiBusy(false);
      }
    };

    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-semibold">
                Admin Operations AI Assistant
              </h2>
              <p className="text-xs text-slate-500">
                Active Provider: {aiStatus?.activeProvider || 'gemini'} · Verified Admin Token Required
              </p>
            </div>
            {demoPreview && (
              <span className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1">
                Sign in as Admin for live AI calls
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              'Summarize current inquiries and recommend top priorities',
              'Summarize active project statuses and flag overdue task risks',
              'Suggest next 5 engineering tasks for our active projects',
              'Draft a concise discovery response email for the latest inquiry',
            ].map((quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => {
                  setAiPrompt(quick);
                  void runAdminPrompt(quick);
                }}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-[#0B192C] hover:bg-[#F0F9FF]"
              >
                {quick}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void runAdminPrompt(aiPrompt);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Ask the Admin Assistant to summarize inquiries, suggest tasks, or draft replies..."
              className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <button
              type="submit"
              disabled={aiBusy || !aiPrompt.trim()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] px-4 py-2.5 text-sm font-medium text-white disabled:bg-slate-300"
            >
              <Send className="w-4 h-4" />
              <span>{aiBusy ? 'Running...' : 'Run'}</span>
            </button>
          </form>

          {aiError && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
              {aiError}
            </div>
          )}

          {aiReply && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 whitespace-pre-wrap text-sm leading-relaxed text-[#0B192C]">
              {aiReply}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="font-display text-base font-semibold">
          Database Catalog & Demo Seeding
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Initialize Firestore collections with AQUA STUDIO&apos;s default services, configurable pricing packages, portfolio items, roles, and automation definitions. Optionally include clearly labeled demo client and project records for training or QA.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => void onSeedDatabase(false)}
            className="rounded-xl bg-[#0B192C] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#132844]"
          >
            Sync Public Catalog Only
          </button>
          <button
            type="button"
            onClick={() => void onSeedDatabase(true)}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-medium text-[#0B192C] hover:bg-slate-50"
          >
            Sync Catalog + Clearly Marked Demo Records
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
        <h2 className="font-display text-base font-semibold">
          AI Provider & Security Architecture
        </h2>
        <p className="text-xs text-slate-600">
          Active AI Provider: <span className="font-mono font-semibold">{aiStatus?.activeProvider || 'gemini'}</span> · Gemini Key Configured: <span className="font-mono">{String(aiStatus?.geminiConfigured ?? false)}</span> · Ollama URL Configured: <span className="font-mono">{String(aiStatus?.ollamaConfigured ?? false)}</span>
        </p>
        <p className="text-xs text-slate-500">
          All private credentials remain strictly server-side in environment secrets. Firestore rules isolate client records per UID.
        </p>
      </div>
    </div>
  );
}
