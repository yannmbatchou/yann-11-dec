import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  verifyPasswordResetCode,
  confirmPasswordReset,
  updateProfile,
  signOut,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  onSnapshot,
  serverTimestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import type { EntitlementState, PaymentRecordClient } from './types';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export interface FirestoreSyncedProfile {
  clientToken?: string;
  displayName?: string;
  whatsappPhone?: string;
  vipActive?: boolean;
  vipPlanId?: string;
  unlockedApks?: string[];
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Validate connection to Firestore on application boot
async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

// Sanitize strings strictly according to firebase-blueprint.json bounds
function sanitizeId(raw: string, fallback: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  return cleaned.length >= 1 ? cleaned : fallback;
}

function sanitizeClientToken(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  return cleaned.length >= 6 ? cleaned : `mcp_${Date.now()}`;
}

export async function fetchUserProfileFromFirestore(
  rawUid: string
): Promise<FirestoreSyncedProfile | null> {
  const uid = sanitizeId(rawUid, '');
  if (!uid) return null;

  try {
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);
    if (!userSnap.exists()) {
      return null;
    }
    const pubData = userSnap.data() as Record<string, unknown>;
    let whatsappPhone = '';

    try {
      const privRef = doc(db, 'users', uid, 'private', 'info');
      const privSnap = await getDoc(privRef);
      if (privSnap.exists()) {
        const privData = privSnap.data() as Record<string, unknown>;
        if (typeof privData.whatsappPhone === 'string') {
          whatsappPhone = privData.whatsappPhone;
        }
      }
    } catch {
      // Optional private subdoc
    }

    return {
      clientToken: typeof pubData.clientToken === 'string' ? pubData.clientToken : undefined,
      displayName: typeof pubData.displayName === 'string' ? pubData.displayName : undefined,
      whatsappPhone: whatsappPhone || undefined,
      vipActive: typeof pubData.vipActive === 'boolean' ? pubData.vipActive : false,
      vipPlanId: typeof pubData.vipPlanId === 'string' ? pubData.vipPlanId : undefined,
      unlockedApks: Array.isArray(pubData.unlockedApks)
        ? pubData.unlockedApks.filter((x): x is string => typeof x === 'string')
        : [],
    };
  } catch {
    return null;
  }
}

export async function syncUserProfileToFirestore(params: {
  user: User;
  clientToken: string;
  whatsappPhone?: string;
  entitlement?: EntitlementState;
}): Promise<void> {
  const { user, entitlement } = params;
  if (!user || !user.uid) {
    return;
  }

  const uid = sanitizeId(user.uid, 'invalid_uid');
  const displayName = (
    user.displayName ||
    user.email?.split('@')[0] ||
    'Membre'
  )
    .trim()
    .slice(0, 80) || 'Membre';
  const safeToken = sanitizeClientToken(params.clientToken);
  const safeApks = (entitlement?.unlockedApks || [])
    .filter((a) => typeof a === 'string' && a.length >= 1 && a.length <= 40)
    .slice(0, 10);
  const safePlanId = (entitlement?.vipPlanId || '').slice(0, 40);
  const safeVipActive = Boolean(entitlement?.vipActive);

  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  let existsSnap = false;
  try {
    const snap = await getDoc(userRef);
    existsSnap = snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  if (!existsSnap) {
    try {
      await setDoc(userRef, {
        uid,
        displayName,
        clientToken: safeToken,
        vipActive: safeVipActive,
        vipPlanId: safePlanId,
        unlockedApks: safeApks,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, userPath);
    }
  } else {
    try {
      await updateDoc(userRef, {
        displayName,
        clientToken: safeToken,
        vipActive: safeVipActive,
        vipPlanId: safePlanId,
        unlockedApks: safeApks,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, userPath);
    }
  }

  // Isolated PII Subcollection write (`/users/{uid}/private/info`)
  if (user.email && user.email.length >= 3) {
    const privatePath = `users/${uid}/private/info`;
    const privateRef = doc(db, 'users', uid, 'private', 'info');
    const safeEmail = user.email.trim().slice(0, 160);
    const safeWhatsapp = (params.whatsappPhone || '').trim().slice(0, 30);

    let privateExists = false;
    try {
      const privSnap = await getDoc(privateRef);
      privateExists = privSnap.exists();
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, privatePath);
    }

    if (!privateExists) {
      try {
        await setDoc(privateRef, {
          uid,
          email: safeEmail,
          whatsappPhone: safeWhatsapp,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, privatePath);
      }
    } else {
      const updatePayload: Record<string, unknown> = {
        email: safeEmail,
        updatedAt: serverTimestamp(),
      };
      if (safeWhatsapp) {
        updatePayload.whatsappPhone = safeWhatsapp;
      }
      try {
        await updateDoc(privateRef, updatePayload);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, privatePath);
      }
    }
  }
}

export async function recordInvoiceToFirestore(
  payment: PaymentRecordClient
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.uid || !payment.invoice) {
    return;
  }

  const uid = sanitizeId(user.uid, '');
  if (!uid) return;

  const invoiceId = sanitizeId(payment.invoice.invoiceNumber, '').slice(0, 80);
  const reference = sanitizeId(payment.reference, '').slice(0, 80);
  if (invoiceId.length < 4 || reference.length < 4) return;

  const invoicePath = `invoices/${invoiceId}`;
  const invoiceRef = doc(db, 'invoices', invoiceId);

  let alreadyExists = false;
  try {
    const snap = await getDoc(invoiceRef);
    alreadyExists = snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, invoicePath);
  }

  if (alreadyExists) return;

  const amountNum = Math.min(Math.max(Number(payment.amount) || 100, 100), 10000000);
  const payerPhone = (payment.payerPhone || '237000000').slice(0, 25);
  const clientWhatsapp = (payment.invoice.clientWhatsapp || payerPhone).slice(0, 25);
  const adminWhatsapp = (payment.invoice.adminWhatsapp || '237683111804').slice(0, 25);
  const pdfUrl = (payment.invoice.pdfUrl || `/api/invoices/${reference}/pdf`).slice(0, 300);

  try {
    await setDoc(invoiceRef, {
      invoiceNumber: invoiceId,
      reference,
      ownerId: uid,
      itemId: (payment.itemId || 'item').slice(0, 60),
      itemType: payment.itemType === 'vip' ? 'vip' : 'apk',
      title: (payment.title || 'Maxime Carter Pronos').slice(0, 120),
      amount: amountNum,
      currency: 'XAF',
      operator: payment.operator === 'ORANGE' ? 'ORANGE' : 'MTN',
      payerPhone: payerPhone.length >= 6 ? payerPhone : `237${payerPhone}`,
      clientWhatsapp: clientWhatsapp.length >= 6 ? clientWhatsapp : `237${clientWhatsapp}`,
      adminWhatsapp: adminWhatsapp.length >= 6 ? adminWhatsapp : '237683111804',
      pdfUrl,
      status: 'PAID',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, invoicePath);
  }
}

export function subscribeToUserInvoices(
  uid: string,
  onInvoices: (items: Array<Record<string, unknown>>) => void
): Unsubscribe {
  const q = query(collection(db, 'invoices'), where('ownerId', '==', uid));
  return onSnapshot(
    q,
    (snapshot) => {
      const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      onInvoices(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'invoices');
    }
  );
}

export {
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  verifyPasswordResetCode,
  confirmPasswordReset,
  updateProfile,
  signOut,
};
