# AQUA STUDIO 2.0 — Firestore Security Specification

## 1. Data Invariants

1. **PII Isolation**: User profiles (`/users/{userId}`), client records (`/clients/{clientId}`), inquiries (`/inquiries/{inquiryId}`), invoices (`/invoices/{invoiceId}`), and payments (`/payments/{paymentId}`) are never readable by unauthenticated users or unrelated clients.
2. **Prevent Privilege Escalation**: A user creating or updating `/users/{userId}` cannot assign themselves `role: "admin"` or `role: "staff"`. Admin privileges require either the verified runtime admin email (`songlitch75@gmail.com` with `email_verified == true`) or membership in `/admins/{uid}`.
3. **Tenant Isolation (Client Portal)**: Clients can only read projects, tasks, messages, files, invoices, and payments where `resource.data.clientUid == request.auth.uid`, and can only post messages inside projects they own (`clientUid == request.auth.uid` and `senderUid == request.auth.uid` and `senderRole == 'client'`).
4. **Public Catalog Integrity**: `services`, `pricing_plans`, `portfolio_items`, and `site_content` are publicly readable (`allow read: if true`) but writable exclusively by verified admins (`isAdmin()`).
5. **Strict Schema & Bounds**: Every write validates exact allowed and required keys (`hasAll` + `hasOnly`), type safety, string length bounds, and server timestamps (`request.time`) on `createdAt` / `updatedAt`.
6. **Immutable Fields & Terminal Locking**: `createdAt`, `uid`, `clientUid`, and `senderUid` cannot be mutated after creation. Paid invoices cannot be modified by non-admins.

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Unverified Email Admin Spoof**: Token has `email: "songlitch75@gmail.com"` with `email_verified: false` attempting write to `/services/s1` -> `PERMISSION_DENIED`.
2. **Self-Assigned Admin Role**: Client UID `u1` creates `/users/u1` with `role: "admin"` -> `PERMISSION_DENIED`.
3. **Shadow Field Injection on Inquiry**: Public visitor submits `/inquiries/inq1` with extra ghost field `isApproved: true` -> `PERMISSION_DENIED`.
4. **Cross-Tenant Project List Scrape**: Client `u1` queries `/projects` without `where('clientUid', '==', 'u1')` -> `PERMISSION_DENIED`.
5. **Cross-Tenant Client Read**: Client `u1` attempts `get(/clients/c2)` where `ownerUid == 'u2'` -> `PERMISSION_DENIED`.
6. **Impersonated Message Sender**: Client `u1` posts to `/messages/m1` with `senderUid: "admin_uid"` or `senderRole: "admin"` -> `PERMISSION_DENIED`.
7. **ID Poisoning**: Authenticated user attempts `create` at `/projects/<200-char-invalid-id!@#>` -> `PERMISSION_DENIED`.
8. **Payload Size Exhaustion**: Visitor submits `/inquiries/inq2` with 20KB `projectDescription` -> `PERMISSION_DENIED`.
9. **Immutable Timestamp Backdating**: Client attempts `/messages/m2` with `createdAt` set to a spoofed past timestamp instead of `request.time` -> `PERMISSION_DENIED`.
10. **Role Escalation Update**: Client `u1` updates `/users/u1` modifying `role` from `"client"` to `"admin"` -> `PERMISSION_DENIED`.
11. **Non-Admin Expense Access**: Signed-in client `u1` attempts `list(/expenses)` -> `PERMISSION_DENIED`.
12. **Non-Admin Automation Mutation**: Signed-in client `u1` attempts `update(/automations/auto1)` -> `PERMISSION_DENIED`.
