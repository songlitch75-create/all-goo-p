export type AdminSection =
  | 'overview'
  | 'clients'
  | 'projects'
  | 'services'
  | 'pricing'
  | 'inquiries'
  | 'messages'
  | 'tasks'
  | 'invoices'
  | 'finance'
  | 'portfolio'
  | 'content'
  | 'users'
  | 'notifications'
  | 'automations'
  | 'ai'
  | 'settings';

export interface AdminNavGroup {
  label: string;
  items: Array<{ id: AdminSection; label: string }>;
}

export const ADMIN_NAV_GROUPS: AdminNavGroup[] = [
  {
    label: 'Workspace',
    items: [
      { id: 'overview', label: 'Overview' },
      { id: 'inquiries', label: 'Orders & Inquiries' },
      { id: 'clients', label: 'Clients' },
      { id: 'projects', label: 'Projects' },
      { id: 'tasks', label: 'Tasks' },
      { id: 'messages', label: 'Messages' },
    ],
  },
  {
    label: 'Finance',
    items: [
      { id: 'invoices', label: 'Invoices' },
      { id: 'finance', label: 'Finance' },
    ],
  },
  {
    label: 'Public Website',
    items: [
      { id: 'services', label: 'Services' },
      { id: 'pricing', label: 'Pricing' },
      { id: 'portfolio', label: 'Portfolio' },
      { id: 'content', label: 'Website Content' },
    ],
  },
  {
    label: 'Platform',
    items: [
      { id: 'users', label: 'Users & Roles' },
      { id: 'notifications', label: 'Notifications' },
      { id: 'automations', label: 'Automations' },
      { id: 'ai', label: 'AI Assistant' },
      { id: 'settings', label: 'Settings' },
    ],
  },
];

export function downloadCsvFile(filename: string, csvContent: string) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
