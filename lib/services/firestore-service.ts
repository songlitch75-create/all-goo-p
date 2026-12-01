import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase/client';
import {
  DEFAULT_AUTOMATIONS,
  DEFAULT_PORTFOLIO_ITEMS,
  DEFAULT_PRICING_PLANS,
  DEFAULT_ROLES,
  DEFAULT_SERVICES,
  DEFAULT_SITE_CONTENT,
  DEMO_CLIENTS,
  DEMO_EXPENSES,
  DEMO_FILES,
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
  InvoiceRecord,
  MessageRecord,
  NotificationRecord,
  PaymentRecord,
  PortfolioItem,
  PricingPlan,
  ProjectRecord,
  RoleDefinition,
  ServiceOffering,
  SharedFileRecord,
  SiteContent,
  TaskRecord,
  UserProfile,
} from '@/types/agency';

// In-memory TTL cache + promise deduplication for instant client navigation
const CACHE_TTL_MS = 120_000;

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

const publicCache: {
  services?: CacheEntry<ServiceOffering[]>;
  pricing?: CacheEntry<PricingPlan[]>;
  portfolio?: CacheEntry<PortfolioItem[]>;
  siteContent?: CacheEntry<SiteContent>;
} = {};

const inFlight: {
  services?: Promise<ServiceOffering[]>;
  pricing?: Promise<PricingPlan[]>;
  portfolio?: Promise<PortfolioItem[]>;
  siteContent?: Promise<SiteContent>;
} = {};

export function invalidatePublicCatalogCache(colName?: string) {
  if (!colName || colName === 'services') {
    delete publicCache.services;
    delete inFlight.services;
  }
  if (!colName || colName === 'pricing_plans') {
    delete publicCache.pricing;
    delete inFlight.pricing;
  }
  if (!colName || colName === 'portfolio_items') {
    delete publicCache.portfolio;
    delete inFlight.portfolio;
  }
  if (!colName || colName === 'site_content') {
    delete publicCache.siteContent;
    delete inFlight.siteContent;
  }
}

// Public catalog loaders with resilient fallback to defaults when collections are empty
export async function fetchPublicServices(): Promise<ServiceOffering[]> {
  const now = Date.now();
  if (publicCache.services && publicCache.services.expiresAt > now) {
    return publicCache.services.data;
  }
  if (inFlight.services) return inFlight.services;

  inFlight.services = (async () => {
    try {
      const snap = await getDocs(collection(db, 'services'));
      const result = snap.empty
        ? DEFAULT_SERVICES
        : snap.docs
            .map((d) => ({ ...(d.data() as Omit<ServiceOffering, 'id'>), id: d.id }))
            .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
      publicCache.services = { data: result, expiresAt: Date.now() + CACHE_TTL_MS };
      return result;
    } catch {
      return DEFAULT_SERVICES;
    } finally {
      delete inFlight.services;
    }
  })();

  return inFlight.services;
}

export async function fetchPublicPricingPlans(): Promise<PricingPlan[]> {
  const now = Date.now();
  if (publicCache.pricing && publicCache.pricing.expiresAt > now) {
    return publicCache.pricing.data;
  }
  if (inFlight.pricing) return inFlight.pricing;

  inFlight.pricing = (async () => {
    try {
      const snap = await getDocs(collection(db, 'pricing_plans'));
      const result = snap.empty
        ? DEFAULT_PRICING_PLANS
        : snap.docs
            .map((d) => ({ ...(d.data() as Omit<PricingPlan, 'id'>), id: d.id }))
            .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
      publicCache.pricing = { data: result, expiresAt: Date.now() + CACHE_TTL_MS };
      return result;
    } catch {
      return DEFAULT_PRICING_PLANS;
    } finally {
      delete inFlight.pricing;
    }
  })();

  return inFlight.pricing;
}

export async function fetchPublicPortfolioItems(): Promise<PortfolioItem[]> {
  const now = Date.now();
  if (publicCache.portfolio && publicCache.portfolio.expiresAt > now) {
    return publicCache.portfolio.data;
  }
  if (inFlight.portfolio) return inFlight.portfolio;

  inFlight.portfolio = (async () => {
    try {
      const snap = await getDocs(collection(db, 'portfolio_items'));
      const result = snap.empty
        ? DEFAULT_PORTFOLIO_ITEMS
        : snap.docs
            .map((d) => ({ ...(d.data() as Omit<PortfolioItem, 'id'>), id: d.id }))
            .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
      publicCache.portfolio = { data: result, expiresAt: Date.now() + CACHE_TTL_MS };
      return result;
    } catch {
      return DEFAULT_PORTFOLIO_ITEMS;
    } finally {
      delete inFlight.portfolio;
    }
  })();

  return inFlight.portfolio;
}

export async function fetchSiteContent(): Promise<SiteContent> {
  const now = Date.now();
  if (publicCache.siteContent && publicCache.siteContent.expiresAt > now) {
    return publicCache.siteContent.data;
  }
  if (inFlight.siteContent) return inFlight.siteContent;

  inFlight.siteContent = (async () => {
    try {
      const ref = doc(db, 'site_content', 'main');
      const snap = await getDoc(ref);
      const result = !snap.exists()
        ? DEFAULT_SITE_CONTENT
        : ({ ...(snap.data() as Omit<SiteContent, 'id'>), id: snap.id } as SiteContent);
      publicCache.siteContent = { data: result, expiresAt: Date.now() + CACHE_TTL_MS };
      return result;
    } catch {
      return DEFAULT_SITE_CONTENT;
    } finally {
      delete inFlight.siteContent;
    }
  })();

  return inFlight.siteContent;
}

export async function submitPublicInquiry(
  payload: Omit<InquiryRecord, 'id' | 'status' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const path = 'inquiries';
  try {
    const cleanPayload: Record<string, unknown> = {
      fullName: payload.fullName.trim().slice(0, 120),
      email: payload.email.trim().slice(0, 254),
      serviceRequired: payload.serviceRequired.trim().slice(0, 120),
      budget: payload.budget.trim().slice(0, 80),
      projectDescription: payload.projectDescription.trim().slice(0, 4000),
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (payload.companyName?.trim()) {
      cleanPayload.companyName = payload.companyName.trim().slice(0, 120);
    }
    if (payload.expectedDeadline?.trim()) {
      cleanPayload.expectedDeadline = payload.expectedDeadline.trim().slice(0, 80);
    }
    if (payload.submittedByUid?.trim()) {
      cleanPayload.submittedByUid = payload.submittedByUid.trim().slice(0, 128);
    }
    const created = await addDoc(collection(db, path), cleanPayload);
    return created.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// Upsert authenticated user profile without allowing self-elevation
export async function syncUserProfile(params: {
  uid: string;
  email: string;
  displayName: string;
  isBootstrappedAdmin: boolean;
}): Promise<UserProfile> {
  const path = `users/${params.uid}`;
  try {
    const ref = doc(db, 'users', params.uid);
    const snap = await getDoc(ref);
    const desiredRole = params.isBootstrappedAdmin ? 'admin' : 'client';

    if (!snap.exists()) {
      const profileData = {
        uid: params.uid,
        email: params.email.slice(0, 254),
        displayName: (params.displayName || params.email.split('@')[0] || 'User').slice(0, 120),
        role: desiredRole,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(ref, profileData);
      return {
        ...profileData,
        id: params.uid,
      } as UserProfile;
    }

    const existing = snap.data() as UserProfile;
    if (params.isBootstrappedAdmin && existing.role !== 'admin') {
      await updateDoc(ref, {
        role: 'admin',
        updatedAt: serverTimestamp(),
      });
      return { ...existing, id: snap.id, role: 'admin' };
    }
    return { ...existing, id: snap.id };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function isUserInAdminsCollection(uid: string): Promise<boolean> {
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

// Generic admin helpers with structured error tracking
export async function listAdminCollection<T extends { id?: string }>(
  colName: string
): Promise<T[]> {
  try {
    const snap = await getDocs(collection(db, colName));
    return snap.docs.map((d) => ({ ...(d.data() as Omit<T, 'id'>), id: d.id } as T));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colName);
  }
}

export async function createRecord(
  colName: string,
  data: Record<string, unknown>,
  options: { hasCreatedAt?: boolean; customId?: string } = { hasCreatedAt: true }
): Promise<string> {
  try {
    const payload: Record<string, unknown> = { ...data };
    if (options.hasCreatedAt !== false) {
      payload.createdAt = serverTimestamp();
    }
    if (!('updatedAt' in payload) && colName !== 'messages' && colName !== 'files' && colName !== 'payments' && colName !== 'expenses' && colName !== 'notifications' && colName !== 'activity_logs') {
      payload.updatedAt = serverTimestamp();
    }
    if (options.customId) {
      await setDoc(doc(db, colName, options.customId), payload);
      invalidatePublicCatalogCache(colName);
      return options.customId;
    }
    const created = await addDoc(collection(db, colName), payload);
    invalidatePublicCatalogCache(colName);
    return created.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, colName);
  }
}

export async function updateRecord(
  colName: string,
  id: string,
  data: Record<string, unknown>,
  includeUpdatedAt = true
): Promise<void> {
  const path = `${colName}/${id}`;
  try {
    const payload: Record<string, unknown> = { ...data };
    if (includeUpdatedAt) {
      payload.updatedAt = serverTimestamp();
    }
    await updateDoc(doc(db, colName, id), payload);
    invalidatePublicCatalogCache(colName);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteRecord(colName: string, id: string): Promise<void> {
  const path = `${colName}/${id}`;
  try {
    await deleteDoc(doc(db, colName, id));
    invalidatePublicCatalogCache(colName);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function logActivity(params: {
  actorUid?: string;
  actorEmail?: string;
  action: string;
  entityType: string;
  entityId?: string;
  details?: string;
}): Promise<void> {
  try {
    await addDoc(collection(db, 'activity_logs'), {
      actorUid: params.actorUid || '',
      actorEmail: params.actorEmail || '',
      action: params.action.slice(0, 160),
      entityType: params.entityType.slice(0, 60),
      entityId: (params.entityId || '').slice(0, 128),
      details: (params.details || '').slice(0, 500),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'activity_logs');
  }
}

export async function seedInitialDatabase(includeDemoRecords: boolean): Promise<void> {
  try {
    const batch = writeBatch(db);

    for (const s of DEFAULT_SERVICES) {
      const { id, ...rest } = s;
      batch.set(doc(db, 'services', id), { ...rest, updatedAt: serverTimestamp() });
    }
    for (const p of DEFAULT_PRICING_PLANS) {
      const { id, ...rest } = p;
      batch.set(doc(db, 'pricing_plans', id), { ...rest, updatedAt: serverTimestamp() });
    }
    for (const item of DEFAULT_PORTFOLIO_ITEMS) {
      const { id, ...rest } = item;
      batch.set(doc(db, 'portfolio_items', id), { ...rest, updatedAt: serverTimestamp() });
    }
    for (const role of DEFAULT_ROLES) {
      const { id, ...rest } = role;
      batch.set(doc(db, 'roles', id), { ...rest, updatedAt: serverTimestamp() });
    }
    for (const auto of DEFAULT_AUTOMATIONS) {
      const { id, ...rest } = auto;
      batch.set(doc(db, 'automations', id), { ...rest, updatedAt: serverTimestamp() });
    }
    const { id: siteId, ...siteRest } = DEFAULT_SITE_CONTENT;
    batch.set(doc(db, 'site_content', siteId), { ...siteRest, updatedAt: serverTimestamp() });

    if (includeDemoRecords) {
      for (const c of DEMO_CLIENTS) {
        const { id, ...rest } = c;
        batch.set(doc(db, 'clients', id), {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const proj of DEMO_PROJECTS) {
        const { id, ...rest } = proj;
        batch.set(doc(db, 'projects', id), {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const t of DEMO_TASKS) {
        const { id, ...rest } = t;
        batch.set(doc(db, 'tasks', id), {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const inq of DEMO_INQUIRIES) {
        const { id, ...rest } = inq;
        batch.set(doc(db, 'inquiries', id), {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const inv of DEMO_INVOICES) {
        const { id, ...rest } = inv;
        batch.set(doc(db, 'invoices', id), {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const pay of DEMO_PAYMENTS) {
        const { id, ...rest } = pay;
        batch.set(doc(db, 'payments', id), {
          ...rest,
          createdAt: serverTimestamp(),
        });
      }
      for (const exp of DEMO_EXPENSES) {
        const { id, ...rest } = exp;
        batch.set(doc(db, 'expenses', id), {
          ...rest,
          createdAt: serverTimestamp(),
        });
      }
      for (const msg of DEMO_MESSAGES) {
        const { id, ...rest } = msg;
        batch.set(doc(db, 'messages', id), {
          ...rest,
          createdAt: serverTimestamp(),
        });
      }
      for (const f of DEMO_FILES) {
        const { id, ...rest } = f;
        batch.set(doc(db, 'files', id), {
          ...rest,
          createdAt: serverTimestamp(),
        });
      }
      for (const n of DEMO_NOTIFICATIONS) {
        const { id, ...rest } = n;
        batch.set(doc(db, 'notifications', id), {
          ...rest,
          createdAt: serverTimestamp(),
        });
      }
    }

    await batch.commit();
    invalidatePublicCatalogCache();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'seed_batch');
  }
}

// Client Portal scoped queries (strictly filtered by clientUid)
export async function fetchClientPortalData(uid: string) {
  const safeQuery = async <T extends { id: string }>(
    colName: string,
    field: string
  ): Promise<T[]> => {
    try {
      const q = query(collection(db, colName), where(field, '==', uid));
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({ ...(d.data() as Omit<T, 'id'>), id: d.id } as T));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, colName);
    }
  };

  const [clients, projects, tasks, messages, files, invoices, notifications] =
    await Promise.all([
      safeQuery<ClientRecord>('clients', 'ownerUid'),
      safeQuery<ProjectRecord>('projects', 'clientUid'),
      safeQuery<TaskRecord>('tasks', 'clientUid'),
      safeQuery<MessageRecord>('messages', 'clientUid'),
      safeQuery<SharedFileRecord>('files', 'clientUid'),
      safeQuery<InvoiceRecord>('invoices', 'clientUid'),
      safeQuery<NotificationRecord>('notifications', 'recipientUid'),
    ]);

  return {
    client: clients[0] || null,
    projects,
    tasks,
    messages,
    files,
    invoices,
    notifications,
  };
}

export async function fetchAdminSnapshotData() {
  const [
    clients,
    projects,
    services,
    pricingPlans,
    inquiries,
    messages,
    tasks,
    invoices,
    payments,
    expenses,
    portfolioItems,
    users,
    roles,
    notifications,
    activityLogs,
    automations,
    files,
    siteContent,
  ] = await Promise.all([
    listAdminCollection<ClientRecord>('clients'),
    listAdminCollection<ProjectRecord>('projects'),
    listAdminCollection<ServiceOffering>('services'),
    listAdminCollection<PricingPlan>('pricing_plans'),
    listAdminCollection<InquiryRecord>('inquiries'),
    listAdminCollection<MessageRecord>('messages'),
    listAdminCollection<TaskRecord>('tasks'),
    listAdminCollection<InvoiceRecord>('invoices'),
    listAdminCollection<PaymentRecord>('payments'),
    listAdminCollection<ExpenseRecord>('expenses'),
    listAdminCollection<PortfolioItem>('portfolio_items'),
    listAdminCollection<UserProfile>('users'),
    listAdminCollection<RoleDefinition>('roles'),
    listAdminCollection<NotificationRecord>('notifications'),
    listAdminCollection<ActivityLogRecord>('activity_logs'),
    listAdminCollection<AutomationConfig>('automations'),
    listAdminCollection<SharedFileRecord>('files'),
    fetchSiteContent(),
  ]);

  return {
    clients,
    projects,
    services: services.length ? services : DEFAULT_SERVICES,
    pricingPlans: pricingPlans.length ? pricingPlans : DEFAULT_PRICING_PLANS,
    inquiries,
    messages,
    tasks,
    invoices,
    payments,
    expenses,
    portfolioItems: portfolioItems.length ? portfolioItems : DEFAULT_PORTFOLIO_ITEMS,
    users,
    roles: roles.length ? roles : DEFAULT_ROLES,
    notifications,
    activityLogs,
    automations: automations.length ? automations : DEFAULT_AUTOMATIONS,
    files,
    siteContent,
  };
}

export async function sendProjectMessage(params: {
  projectId: string;
  clientUid?: string;
  senderUid: string;
  senderName: string;
  senderRole: 'admin' | 'staff' | 'client';
  body: string;
}): Promise<string> {
  const path = 'messages';
  try {
    const created = await addDoc(collection(db, path), {
      projectId: params.projectId,
      clientUid: params.clientUid || '',
      senderUid: params.senderUid,
      senderName: params.senderName.slice(0, 120),
      senderRole: params.senderRole,
      body: params.body.trim().slice(0, 4000),
      createdAt: serverTimestamp(),
    });
    return created.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export { orderBy };
