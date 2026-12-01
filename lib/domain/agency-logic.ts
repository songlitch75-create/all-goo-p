import type {
  ExpenseRecord,
  InquiryRecord,
  InvoiceLineItem,
  InvoiceRecord,
  PaymentRecord,
  ProjectRecord,
  TaskRecord,
  UserRole,
} from '@/types/agency';

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

export function isValidDocumentId(id: string): boolean {
  return SAFE_ID_REGEX.test(id);
}

export function validateInquiryInput(input: {
  fullName: string;
  email: string;
  companyName?: string;
  serviceRequired: string;
  budget: string;
  projectDescription: string;
  expectedDeadline?: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  const fullName = (input.fullName || '').trim();
  const email = (input.email || '').trim();
  const serviceRequired = (input.serviceRequired || '').trim();
  const budget = (input.budget || '').trim();
  const projectDescription = (input.projectDescription || '').trim();

  if (fullName.length < 2 || fullName.length > 120) {
    errors.fullName = 'Full name must be between 2 and 120 characters.';
  }
  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    errors.email = 'Please enter a valid business email address.';
  }
  if (input.companyName && input.companyName.trim().length > 120) {
    errors.companyName = 'Company name cannot exceed 120 characters.';
  }
  if (serviceRequired.length < 2 || serviceRequired.length > 120) {
    errors.serviceRequired = 'Please select a required service.';
  }
  if (budget.length < 1 || budget.length > 80) {
    errors.budget = 'Please select or enter an estimated budget.';
  }
  if (projectDescription.length < 10 || projectDescription.length > 4000) {
    errors.projectDescription =
      'Project description must be between 10 and 4000 characters.';
  }
  if (input.expectedDeadline && input.expectedDeadline.trim().length > 80) {
    errors.expectedDeadline = 'Expected deadline cannot exceed 80 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function computeInvoiceTotal(items: InvoiceLineItem[]): number {
  if (!Array.isArray(items) || items.length === 0) return 0;
  const sum = items.reduce((acc, item) => {
    const qty = Number.isFinite(item.quantity) && item.quantity > 0 ? item.quantity : 0;
    const price =
      Number.isFinite(item.unitPrice) && item.unitPrice >= 0 ? item.unitPrice : 0;
    return acc + qty * price;
  }, 0);
  return Math.round(sum * 100) / 100;
}

export interface FinancialSummary {
  totalInvoiced: number;
  totalCollected: number;
  outstandingAmount: number;
  overdueAmount: number;
  totalExpenses: number;
  netBalance: number;
}

export function computeFinancialSummary(
  invoices: InvoiceRecord[],
  payments: PaymentRecord[],
  expenses: ExpenseRecord[]
): FinancialSummary {
  const totalInvoiced = invoices.reduce((sum, inv) => sum + (inv.amount || 0), 0);
  const paidFromInvoices = invoices
    .filter((inv) => inv.status === 'paid')
    .reduce((sum, inv) => sum + (inv.amount || 0), 0);
  const recordedPayments = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
  const totalCollected = Math.max(paidFromInvoices, recordedPayments);

  const outstandingAmount = invoices
    .filter((inv) => inv.status === 'sent' || inv.status === 'overdue')
    .reduce((sum, inv) => sum + (inv.amount || 0), 0);

  const overdueAmount = invoices
    .filter((inv) => inv.status === 'overdue')
    .reduce((sum, inv) => sum + (inv.amount || 0), 0);

  const totalExpenses = expenses.reduce((sum, exp) => sum + (exp.amount || 0), 0);
  const netBalance = Math.round((totalCollected - totalExpenses) * 100) / 100;

  return {
    totalInvoiced: Math.round(totalInvoiced * 100) / 100,
    totalCollected: Math.round(totalCollected * 100) / 100,
    outstandingAmount: Math.round(outstandingAmount * 100) / 100,
    overdueAmount: Math.round(overdueAmount * 100) / 100,
    totalExpenses: Math.round(totalExpenses * 100) / 100,
    netBalance,
  };
}

export function findOverdueTasks(tasks: TaskRecord[], todayIso: string): TaskRecord[] {
  return tasks.filter((task) => {
    if (task.status === 'done' || !task.dueDate) return false;
    return task.dueDate < todayIso;
  });
}

export function filterAndSortProjects(
  projects: ProjectRecord[],
  options: {
    query?: string;
    status?: string;
    sortBy?: 'title' | 'progress' | 'deadline';
    sortDir?: 'asc' | 'desc';
  }
): ProjectRecord[] {
  const q = (options.query || '').trim().toLowerCase();
  const statusFilter = options.status || 'all';

  const filtered = projects.filter((p) => {
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      (p.clientName || '').toLowerCase().includes(q) ||
      p.serviceType.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const sortBy = options.sortBy || 'title';
  const dir = options.sortDir === 'desc' ? -1 : 1;

  return [...filtered].sort((a, b) => {
    if (sortBy === 'progress') {
      return (a.progress - b.progress) * dir;
    }
    if (sortBy === 'deadline') {
      return (a.deadline || '').localeCompare(b.deadline || '') * dir;
    }
    return a.title.localeCompare(b.title) * dir;
  });
}

export function canAccessAdminDashboard(role: UserRole | null | undefined): boolean {
  return role === 'admin' || role === 'staff';
}

export function canAccessClientRecord(
  viewerUid: string | null | undefined,
  viewerRole: UserRole | null | undefined,
  recordOwnerUid: string | null | undefined
): boolean {
  if (canAccessAdminDashboard(viewerRole)) return true;
  if (!viewerUid || !recordOwnerUid) return false;
  return viewerUid === recordOwnerUid;
}

export function escapeCsvCell(value: unknown): string {
  const str = String(value ?? '');
  if (str.includes('"') || str.includes(',') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildCsvExport(
  headers: string[],
  rows: Array<Array<string | number | boolean | undefined | null>>
): string {
  const headerLine = headers.map(escapeCsvCell).join(',');
  const dataLines = rows.map((row) => row.map(escapeCsvCell).join(','));
  return [headerLine, ...dataLines].join('\n');
}

export function sanitizeInquiryForSummary(inquiry: InquiryRecord): string {
  return `${inquiry.fullName} (${inquiry.companyName || 'Independent'}) — ${inquiry.serviceRequired} [${inquiry.budget}]`;
}
