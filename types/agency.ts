export type UserRole = 'admin' | 'staff' | 'client';

export interface UserProfile {
  id?: string;
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  clientId?: string;
  company?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface RoleDefinition {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  updatedAt?: unknown;
}

export type ClientStatus = 'active' | 'onboarding' | 'paused' | 'archived';

export interface ClientRecord {
  id: string;
  name: string;
  email: string;
  company: string;
  phone?: string;
  country?: string;
  ownerUid?: string;
  status: ClientStatus;
  notes?: string;
  isDemo?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type ProjectStatus =
  | 'discovery'
  | 'design'
  | 'development'
  | 'review'
  | 'launched'
  | 'maintenance';

export interface ProjectRecord {
  id: string;
  title: string;
  clientId: string;
  clientUid?: string;
  clientName?: string;
  serviceType: string;
  status: ProjectStatus;
  progress: number;
  budget?: number;
  deadline?: string;
  summary?: string;
  isDemo?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ServiceOffering {
  id: string;
  slug: string;
  title: string;
  shortDescription?: string;
  description: string;
  features: string[];
  benefits: string[];
  suitableFor: string;
  deliveryEstimate?: string;
  sortOrder?: number;
  isActive: boolean;
  updatedAt?: unknown;
}

export interface PricingPlan {
  id: string;
  code: 'LAUNCH' | 'GROW' | 'SIGNATURE' | string;
  name: string;
  audience: string;
  price: number;
  currency: string;
  billingType?: string;
  deliveryEstimate: string;
  features: string[];
  highlighted?: boolean;
  sortOrder?: number;
  isActive: boolean;
  updatedAt?: unknown;
}

export interface PortfolioItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  previewImage: string;
  technologies: string[];
  status: string;
  isConcept: boolean;
  livePreviewUrl?: string;
  caseStudyChallenge?: string;
  caseStudySolution?: string;
  caseStudyOutcome?: string;
  sortOrder?: number;
  updatedAt?: unknown;
}

export type InquiryStatus =
  | 'new'
  | 'reviewing'
  | 'qualified'
  | 'proposal_sent'
  | 'converted'
  | 'archived';

export interface InquiryRecord {
  id: string;
  fullName: string;
  email: string;
  companyName?: string;
  serviceRequired: string;
  budget: string;
  projectDescription: string;
  expectedDeadline?: string;
  status: InquiryStatus;
  submittedByUid?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface TaskRecord {
  id: string;
  projectId: string;
  clientUid?: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  assignee?: string;
  isDemo?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface MessageRecord {
  id: string;
  projectId: string;
  clientUid?: string;
  senderUid: string;
  senderName: string;
  senderRole: UserRole;
  body: string;
  createdAt?: unknown;
}

export interface SharedFileRecord {
  id: string;
  projectId: string;
  clientUid?: string;
  name: string;
  category: string;
  fileUrl: string;
  sizeLabel?: string;
  uploadedByUid?: string;
  createdAt?: unknown;
}

export interface InvoiceLineItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue';

export interface InvoiceRecord {
  id: string;
  invoiceNumber: string;
  clientId: string;
  clientUid?: string;
  clientName?: string;
  projectId?: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  dueDate: string;
  items: InvoiceLineItem[];
  isDemo?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PaymentRecord {
  id: string;
  invoiceId: string;
  clientUid?: string;
  amount: number;
  method: string;
  paidAt: string;
  reference?: string;
  createdAt?: unknown;
}

export interface ExpenseRecord {
  id: string;
  title: string;
  category: string;
  amount: number;
  currency: string;
  date: string;
  notes?: string;
  createdAt?: unknown;
}

export interface NotificationRecord {
  id: string;
  recipientUid?: string;
  audience: 'admin' | 'user';
  title: string;
  body: string;
  category?: string;
  read: boolean;
  createdAt?: unknown;
}

export interface ActivityLogRecord {
  id: string;
  actorUid?: string;
  actorEmail?: string;
  action: string;
  entityType: string;
  entityId?: string;
  details?: string;
  createdAt?: unknown;
}

export interface AutomationConfig {
  id: string;
  key: 'new_inquiry' | 'project_updates' | 'task_reminders' | string;
  name: string;
  description?: string;
  triggerEvent: string;
  configured: boolean;
  enabled: boolean;
  webhookPath?: string;
  lastTriggeredAt?: string;
  lastStatus?: string;
  updatedAt?: unknown;
}

export interface FaqEntry {
  question: string;
  answer: string;
  category: string;
}

export interface SiteContent {
  id: string;
  heroTitle: string;
  heroSubtitle: string;
  studioIntro?: string;
  mission?: string;
  vision?: string;
  businessEmail: string;
  faqs?: FaqEntry[];
  updatedAt?: unknown;
}
