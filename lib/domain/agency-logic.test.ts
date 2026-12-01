import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCsvExport,
  canAccessAdminDashboard,
  canAccessClientRecord,
  computeFinancialSummary,
  computeInvoiceTotal,
  filterAndSortProjects,
  findOverdueTasks,
  isValidDocumentId,
  validateInquiryInput,
} from './agency-logic';

test('validateInquiryInput rejects invalid email and short description', () => {
  const res = validateInquiryInput({
    fullName: 'A',
    email: 'not-an-email',
    serviceRequired: 'Landing Page Development',
    budget: '$3,000',
    projectDescription: 'Too short',
  });
  assert.equal(res.valid, false);
  assert.ok(res.errors.fullName);
  assert.ok(res.errors.email);
  assert.ok(res.errors.projectDescription);
});

test('validateInquiryInput accepts valid inquiry payload', () => {
  const res = validateInquiryInput({
    fullName: 'Elena Vance',
    email: 'elena@northbrand.example',
    companyName: 'North Brand',
    serviceRequired: 'E-commerce Website Design',
    budget: '$5,000 - $10,000',
    projectDescription: 'We need a clean editorial storefront with fast checkout.',
    expectedDeadline: '2026-12-20',
  });
  assert.equal(res.valid, true);
  assert.deepEqual(res.errors, {});
});

test('computeInvoiceTotal calculates line item totals accurately', () => {
  const total = computeInvoiceTotal([
    { description: 'Design System', quantity: 1, unitPrice: 1800 },
    { description: 'Frontend Build', quantity: 2, unitPrice: 950.5 },
  ]);
  assert.equal(total, 3701);
});

test('computeFinancialSummary calculates collected, outstanding, overdue, and net balance', () => {
  const summary = computeFinancialSummary(
    [
      {
        id: 'inv1',
        invoiceNumber: 'INV-001',
        clientId: 'c1',
        amount: 3000,
        currency: 'USD',
        status: 'paid',
        dueDate: '2026-11-01',
        items: [],
      },
      {
        id: 'inv2',
        invoiceNumber: 'INV-002',
        clientId: 'c1',
        amount: 1500,
        currency: 'USD',
        status: 'overdue',
        dueDate: '2026-11-10',
        items: [],
      },
      {
        id: 'inv3',
        invoiceNumber: 'INV-003',
        clientId: 'c2',
        amount: 2000,
        currency: 'USD',
        status: 'sent',
        dueDate: '2026-12-01',
        items: [],
      },
    ],
    [{ id: 'p1', invoiceId: 'inv1', amount: 3000, method: 'Bank Transfer', paidAt: '2026-11-02' }],
    [{ id: 'e1', title: 'Cloud Hosting', category: 'Infrastructure', amount: 420, currency: 'USD', date: '2026-11-05' }]
  );

  assert.equal(summary.totalInvoiced, 6500);
  assert.equal(summary.totalCollected, 3000);
  assert.equal(summary.outstandingAmount, 3500);
  assert.equal(summary.overdueAmount, 1500);
  assert.equal(summary.totalExpenses, 420);
  assert.equal(summary.netBalance, 2580);
});

test('findOverdueTasks excludes completed tasks and future due dates', () => {
  const overdue = findOverdueTasks(
    [
      { id: 't1', projectId: 'p1', title: 'QA Audit', status: 'in_progress', priority: 'high', dueDate: '2026-11-15' },
      { id: 't2', projectId: 'p1', title: 'Wireframes', status: 'done', priority: 'medium', dueDate: '2026-11-10' },
      { id: 't3', projectId: 'p1', title: 'Launch Prep', status: 'todo', priority: 'low', dueDate: '2026-12-05' },
    ],
    '2026-11-23'
  );
  assert.equal(overdue.length, 1);
  assert.equal(overdue[0].id, 't1');
});

test('filterAndSortProjects filters by query and status and sorts deterministically', () => {
  const result = filterAndSortProjects(
    [
      { id: 'p1', title: 'Nordic Store', clientId: 'c1', clientName: 'North', serviceType: 'E-commerce', status: 'development', progress: 65 },
      { id: 'p2', title: 'Alpha Landing', clientId: 'c2', clientName: 'Alpha', serviceType: 'Landing Page', status: 'design', progress: 30 },
      { id: 'p3', title: 'Coastal Resort', clientId: 'c3', clientName: 'Aquaria', serviceType: 'Business Website', status: 'development', progress: 85 },
    ],
    { status: 'development', sortBy: 'progress', sortDir: 'desc' }
  );
  assert.deepEqual(result.map((p) => p.id), ['p3', 'p1']);
});

test('RBAC access helpers enforce tenant isolation', () => {
  assert.equal(canAccessAdminDashboard('admin'), true);
  assert.equal(canAccessAdminDashboard('client'), false);
  assert.equal(canAccessClientRecord('uid-1', 'client', 'uid-1'), true);
  assert.equal(canAccessClientRecord('uid-1', 'client', 'uid-2'), false);
  assert.equal(canAccessClientRecord('uid-admin', 'admin', 'uid-2'), true);
  assert.equal(isValidDocumentId('proj_01-alpha'), true);
  assert.equal(isValidDocumentId('../bad/id'), false);
});

test('buildCsvExport escapes commas and quotes properly', () => {
  const csv = buildCsvExport(['Name', 'Notes'], [['Acme, Inc.', 'Said "Ready"']]);
  assert.equal(csv, 'Name,Notes\n"Acme, Inc.","Said ""Ready"""');
});
