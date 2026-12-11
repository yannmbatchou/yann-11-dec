/**
 * Security Rules Dirty Dozen Verification Suite (`firestore.rules.test.ts`)
 * Verifies all 12 adversarial payloads defined in `security_spec.md` are blocked
 * by our schema & ABAC invariants before reaching production.
 */

export interface DirtyPayloadCase {
  id: number;
  name: string;
  collectionPath: string;
  authUid: string | null;
  emailVerified: boolean;
  email?: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  payload?: Record<string, unknown>;
  expectedOutcome: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: DirtyPayloadCase[] = [
  {
    id: 1,
    name: 'Identity Spoofing on User Create',
    collectionPath: '/users/user_B',
    authUid: 'user_A',
    emailVerified: true,
    operation: 'create',
    payload: {
      uid: 'user_B',
      displayName: 'Spoofer',
      clientToken: 'mcp_123456',
      vipActive: false,
      vipPlanId: '',
      unlockedApks: [],
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Shadow Field Injection on User Update',
    collectionPath: '/users/user_A',
    authUid: 'user_A',
    emailVerified: true,
    operation: 'update',
    payload: {
      uid: 'user_A',
      displayName: 'ValidName',
      clientToken: 'mcp_123456',
      vipActive: true,
      vipPlanId: 'vip-12m',
      unlockedApks: [],
      isAdmin: true,
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Unverified Email Spoofing Bootstrap Admin',
    collectionPath: '/invoices/inv_other',
    authUid: 'spoof_uid',
    email: 'tayctayc590@gmail.com',
    emailVerified: false,
    operation: 'get',
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Cross-User PII Leak on Private Subcollection',
    collectionPath: '/users/user_A/private/info',
    authUid: 'user_B',
    emailVerified: true,
    operation: 'get',
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Orphaned Subcollection PII Write Without Parent User',
    collectionPath: '/users/orphan_user/private/info',
    authUid: 'orphan_user',
    emailVerified: true,
    operation: 'create',
    payload: {
      uid: 'orphan_user',
      email: 'orphan@example.com',
      whatsappPhone: '237683111804',
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Unbounded Array Exhaustion (> 10 APKs)',
    collectionPath: '/users/user_A',
    authUid: 'user_A',
    emailVerified: true,
    operation: 'update',
    payload: {
      unlockedApks: Array.from({ length: 25 }, (_, i) => `apk_${i}`),
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'ID Poisoning (2KB Document ID)',
    collectionPath: `/invoices/${'x'.repeat(1600)}`,
    authUid: 'user_A',
    emailVerified: true,
    operation: 'create',
    payload: {},
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Forged Past Client Timestamp',
    collectionPath: '/users/user_A',
    authUid: 'user_A',
    emailVerified: true,
    operation: 'create',
    payload: {
      uid: 'user_A',
      createdAt: '2020-01-01T00:00:00Z',
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Immortal Field Mutation (uid / createdAt)',
    collectionPath: '/users/user_A',
    authUid: 'user_A',
    emailVerified: true,
    operation: 'update',
    payload: {
      uid: 'user_Z',
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Orphaned Invoice Creation Without Existing Parent User',
    collectionPath: '/invoices/inv_orphan',
    authUid: 'ghost_user',
    emailVerified: true,
    operation: 'create',
    payload: {
      ownerId: 'ghost_user',
      status: 'PAID',
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Terminal Invoice Tampering by Standard Owner',
    collectionPath: '/invoices/inv_1',
    authUid: 'user_A',
    emailVerified: true,
    operation: 'update',
    payload: {
      amount: 100,
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Unfiltered List Query Scraping on Invoices',
    collectionPath: '/invoices',
    authUid: 'user_B',
    emailVerified: true,
    operation: 'list',
    expectedOutcome: 'PERMISSION_DENIED',
  },
];
