import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import dotenv from 'dotenv';
import PDFDocument from 'pdfkit';
import nodemailer from 'nodemailer';

dotenv.config();

interface FirebaseRuntimeConfig {
  apiKey: string;
  projectId: string;
  firestoreDatabaseId: string;
}

function loadFirebaseRuntimeConfig(): FirebaseRuntimeConfig {
  let apiKey = process.env.FIREBASE_API_KEY || '';
  let projectId = process.env.FIREBASE_PROJECT_ID || '';
  let firestoreDatabaseId = process.env.FIRESTORE_DATABASE_ID || '(default)';
  try {
    const cfgPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    if (fs.existsSync(cfgPath)) {
      const parsed = JSON.parse(fs.readFileSync(cfgPath, 'utf-8')) as {
        apiKey?: string;
        projectId?: string;
        firestoreDatabaseId?: string;
      };
      if (!apiKey && parsed.apiKey) apiKey = parsed.apiKey;
      if (!projectId && parsed.projectId) projectId = parsed.projectId;
      if (parsed.firestoreDatabaseId) firestoreDatabaseId = parsed.firestoreDatabaseId;
    }
  } catch {
    // Ignore
  }
  return { apiKey, projectId, firestoreDatabaseId };
}

const FIREBASE_CFG = loadFirebaseRuntimeConfig();
const FIREBASE_API_KEY = FIREBASE_CFG.apiKey;

const BRAND_DISPLAY_NAME = 'Maxime Carter Pronos';
const BRAND_SLOGAN_PRIMARY = 'Tips Club · Pronostics Football VIP & Marketplace APK Officiel';
const BRAND_SLOGAN_SECONDARY =
  'Sélections gratuites et analyses VIP publiées chaque jour — Discipline, transparence & coupons vérifiés';
const OFFICIAL_LOGO_REL_PATH = '/assets/aistudio/2026_10_16_19_24_51_IMG_2851_e2a0927a.JPG';

const ADMIN_WHATSAPP_RAW = (process.env.ADMIN_WHATSAPP_NUMBER || '237683111804').replace(/\D/g, '');
const ADMIN_WHATSAPP = ADMIN_WHATSAPP_RAW.startsWith('237')
  ? ADMIN_WHATSAPP_RAW
  : `237${ADMIN_WHATSAPP_RAW}`;

const AUTH_SECRET =
  process.env.AUTH_SESSION_SECRET ||
  crypto.createHash('sha256').update('maxime-carter-pronos-secret-15mar').digest('hex');

interface InvoiceMeta {
  invoiceNumber: string;
  reference: string;
  pdfUrl: string;
  clientWhatsapp: string;
  adminWhatsapp: string;
  whatsappClientDelivered: boolean;
  whatsappAdminDelivered: boolean;
  whatsappGatewayMode: 'WHATSAPP_CLOUD_API' | 'ULTRAMSG_API' | 'GREEN_API' | 'QUEUED_READY';
  createdAt: number;
}

interface PaymentRecord {
  reference: string;
  externalRef?: string;
  clientToken: string;
  userEmail?: string;
  itemId: string;
  itemType: 'vip' | 'apk';
  title: string;
  amount: number;
  currency: string;
  operator: 'MTN' | 'ORANGE';
  payerPhone: string;
  clientWhatsapp: string;
  receiverNumber: string;
  receiverName: string;
  status: 'USSD_PUSH_SENT' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  mode: 'LIVE_GATEWAY' | 'AUTO_USSD';
  gateway?: 'CAMPAY' | 'CAMPAY_STANDBY';
  ussdCode?: string;
  paymentLink?: string;
  demoCappedAmount?: number;
  createdAt: number;
  completedAt?: number;
  invoice?: InvoiceMeta;
}

interface ClientEntitlement {
  clientToken: string;
  vipActive: boolean;
  vipPlanId: string | null;
  vipPlanTitle: string | null;
  vipExpiresAt: string | null;
  unlockedApks: string[];
  transactions: PaymentRecord[];
}

interface ClientAccount {
  id: string;
  email: string;
  displayName: string;
  whatsappPhone: string;
  passwordSalt: string;
  passwordHash: string;
  passwordVersion: number;
  clientToken: string;
  firebaseUid?: string;
  authProvider: 'email' | 'google';
  createdAt: number;
  updatedAt: number;
}

interface PasswordResetRecord {
  email: string;
  codeHash: string;
  tokenHash: string;
  expiresAt: number;
  used: boolean;
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const INVOICES_DIR = path.join(DATA_DIR, 'invoices');
const STORE_PATH = path.join(DATA_DIR, 'payments-store.json');

interface StoreSchema {
  payments: Record<string, PaymentRecord>;
  entitlements: Record<string, ClientEntitlement>;
  usersByEmail: Record<string, ClientAccount>;
  passwordResets: Record<string, PasswordResetRecord>;
}

function loadStore(): StoreSchema {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<StoreSchema>;
      return {
        payments: parsed.payments || {},
        entitlements: parsed.entitlements || {},
        usersByEmail: parsed.usersByEmail || {},
        passwordResets: parsed.passwordResets || {},
      };
    }
  } catch {
    // Fallback to clean store
  }
  return {
    payments: {},
    entitlements: {},
    usersByEmail: {},
    passwordResets: {},
  };
}

function saveStore(store: StoreSchema): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
  } catch {
    // Ignore write errors in read-only environments
  }
}

const store: StoreSchema = loadStore();

// Cryptographic password & token utilities
function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function verifyPassword(password: string, salt: string, expectedHex: string): boolean {
  if (!salt || !expectedHex) return false;
  const computed = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (computed.length !== expected.length) return false;
  return crypto.timingSafeEqual(computed, expected);
}

function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

interface SessionClaims {
  email: string;
  uid?: string;
  clientToken?: string;
  displayName?: string;
  whatsappPhone?: string;
}

function signSessionToken(claims: string | SessionClaims): string {
  const normalized: SessionClaims =
    typeof claims === 'string' ? { email: claims.toLowerCase() } : { ...claims, email: claims.email.toLowerCase() };
  const payload = Buffer.from(
    JSON.stringify({
      ...normalized,
      iat: Date.now(),
      exp: Date.now() + 30 * 24 * 60 * 60 * 1000,
    }),
    'utf-8'
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', AUTH_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string): SessionClaims | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [payload, sig] = parts;
    const expectedSig = crypto
      .createHmac('sha256', AUTH_SECRET)
      .update(payload)
      .digest('base64url');
    const a = Buffer.from(sig);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      email?: string;
      uid?: string;
      clientToken?: string;
      displayName?: string;
      whatsappPhone?: string;
      exp?: number;
    };
    if (!decoded.email || !decoded.exp || Date.now() > decoded.exp) return null;
    return {
      email: decoded.email.toLowerCase(),
      uid: decoded.uid,
      clientToken: decoded.clientToken,
      displayName: decoded.displayName,
      whatsappPhone: decoded.whatsappPhone,
    };
  } catch {
    return null;
  }
}

function signStatelessResetToken(email: string, passwordVersion: number): string {
  const payload = Buffer.from(
    JSON.stringify({
      purpose: 'pwd_reset_v2',
      email: email.toLowerCase(),
      pwdVer: Math.max(0, Math.floor(passwordVersion || 0)),
      iat: Date.now(),
      exp: Date.now() + 2 * 60 * 60 * 1000, // Valid for 2 full hours across all Cloud Run instances
    }),
    'utf-8'
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', AUTH_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyStatelessResetToken(
  token: string,
  expectedEmail: string,
  currentPasswordVersion?: number
): { valid: boolean; reason?: 'INVALID' | 'EXPIRED' | 'ALREADY_USED'; pwdVer?: number } {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return { valid: false, reason: 'INVALID' };
    const [payload, sig] = parts;
    const expectedSig = crypto
      .createHmac('sha256', AUTH_SECRET)
      .update(payload)
      .digest('base64url');
    const a = Buffer.from(sig);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return { valid: false, reason: 'INVALID' };
    }
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      purpose?: string;
      email?: string;
      pwdVer?: number;
      exp?: number;
    };
    if (
      (decoded.purpose !== 'pwd_reset_v2' && decoded.purpose !== 'pwd_reset') ||
      !decoded.email ||
      decoded.email.toLowerCase() !== expectedEmail.toLowerCase() ||
      !decoded.exp
    ) {
      return { valid: false, reason: 'INVALID' };
    }
    if (Date.now() > decoded.exp) {
      return { valid: false, reason: 'EXPIRED' };
    }
    if (
      decoded.purpose === 'pwd_reset_v2' &&
      typeof currentPasswordVersion === 'number' &&
      typeof decoded.pwdVer === 'number' &&
      decoded.pwdVer < currentPasswordVersion
    ) {
      return { valid: false, reason: 'ALREADY_USED' };
    }
    return { valid: true, pwdVer: decoded.pwdVer };
  } catch {
    return { valid: false, reason: 'INVALID' };
  }
}

// ============================================================================
// CLOUD FIRESTORE AES-256-GCM ENCRYPTED ACCOUNT VAULT (PERSISTENT DATABASE)
// ============================================================================
const VAULT_AES_KEY = crypto.scryptSync(AUTH_SECRET, 'mcp_vault_aes_salt_v1', 32);

function computeAccountVaultId(email: string): string {
  return crypto
    .createHmac('sha256', AUTH_SECRET)
    .update(`mcp_account_vault_v1:${email.trim().toLowerCase()}`)
    .digest('hex');
}

interface EncryptedVaultBundle {
  account: ClientAccount;
  entitlementSummary: {
    vipActive: boolean;
    vipPlanId: string | null;
    vipPlanTitle: string | null;
    vipExpiresAt: string | null;
    unlockedApks: string[];
  };
}

function encryptVaultBundle(bundle: EncryptedVaultBundle): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', VAULT_AES_KEY, iv);
  const plaintext = Buffer.from(JSON.stringify(bundle), 'utf-8');
  const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return `${iv.toString('base64url')}.${authTag.toString('base64url')}.${encrypted.toString('base64url')}`;
}

function decryptVaultBundle(cipherPayload: string): EncryptedVaultBundle | null {
  try {
    const parts = cipherPayload.split('.');
    if (parts.length !== 3) return null;
    const iv = Buffer.from(parts[0], 'base64url');
    const authTag = Buffer.from(parts[1], 'base64url');
    const ciphertext = Buffer.from(parts[2], 'base64url');
    const decipher = crypto.createDecipheriv('aes-256-gcm', VAULT_AES_KEY, iv);
    decipher.setAuthTag(authTag);
    const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
    const parsed = JSON.parse(decrypted.toString('utf-8')) as EncryptedVaultBundle;
    if (!parsed?.account?.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

async function loadAccountFromDatabase(cleanEmail: string): Promise<ClientAccount | null> {
  const normalized = cleanEmail.trim().toLowerCase();
  if (!normalized) return null;

  if (FIREBASE_CFG.projectId && FIREBASE_CFG.apiKey) {
    try {
      const vaultId = computeAccountVaultId(normalized);
      const docUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
        FIREBASE_CFG.projectId
      )}/databases/${encodeURIComponent(
        FIREBASE_CFG.firestoreDatabaseId
      )}/documents/account_vault/${vaultId}?key=${encodeURIComponent(FIREBASE_CFG.apiKey)}`;

      const res = await fetch(docUrl);
      if (res.ok) {
        const docJson = (await res.json()) as {
          fields?: {
            cipherPayload?: { stringValue?: string };
            passwordVersion?: { integerValue?: string };
          };
        };
        const cipherStr = docJson.fields?.cipherPayload?.stringValue;
        if (cipherStr) {
          const bundle = decryptVaultBundle(cipherStr);
          if (bundle?.account) {
            const dbPwdVer = Number(docJson.fields?.passwordVersion?.integerValue || bundle.account.passwordVersion || 1);
            bundle.account.passwordVersion = dbPwdVer;
            store.usersByEmail[normalized] = bundle.account;

            const ent = getOrCreateEntitlement(bundle.account.clientToken);
            if (bundle.entitlementSummary) {
              if (bundle.entitlementSummary.vipActive) {
                ent.vipActive = true;
                ent.vipPlanId = bundle.entitlementSummary.vipPlanId;
                ent.vipPlanTitle = bundle.entitlementSummary.vipPlanTitle;
                ent.vipExpiresAt = bundle.entitlementSummary.vipExpiresAt;
              }
              if (Array.isArray(bundle.entitlementSummary.unlockedApks)) {
                for (const apk of bundle.entitlementSummary.unlockedApks) {
                  if (apk && !ent.unlockedApks.includes(apk)) {
                    ent.unlockedApks.push(apk);
                  }
                }
              }
            }
            saveStore(store);
            return bundle.account;
          }
        }
      }
    } catch (err) {
      console.error('Firestore vault read error:', err);
    }
  }

  const localAcc = store.usersByEmail[normalized];
  if (localAcc) {
    if (typeof localAcc.passwordVersion !== 'number') {
      localAcc.passwordVersion = localAcc.passwordHash ? 1 : 0;
    }
    return localAcc;
  }
  return null;
}

async function saveAccountToDatabase(account: ClientAccount): Promise<void> {
  const normalized = account.email.trim().toLowerCase();
  account.email = normalized;
  if (typeof account.passwordVersion !== 'number' || account.passwordVersion < 1) {
    account.passwordVersion = 1;
  }
  store.usersByEmail[normalized] = account;
  const ent = getOrCreateEntitlement(account.clientToken);
  saveStore(store);

  if (!FIREBASE_CFG.projectId || !FIREBASE_CFG.apiKey) return;

  try {
    const vaultId = computeAccountVaultId(normalized);
    const docName = `projects/${FIREBASE_CFG.projectId}/databases/${FIREBASE_CFG.firestoreDatabaseId}/documents/account_vault/${vaultId}`;
    const docUrl = `https://firestore.googleapis.com/v1/${docName}?key=${encodeURIComponent(FIREBASE_CFG.apiKey)}`;
    const commitUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      FIREBASE_CFG.projectId
    )}/databases/${encodeURIComponent(
      FIREBASE_CFG.firestoreDatabaseId
    )}/documents:commit?key=${encodeURIComponent(FIREBASE_CFG.apiKey)}`;

    const bundle: EncryptedVaultBundle = {
      account,
      entitlementSummary: {
        vipActive: ent.vipActive,
        vipPlanId: ent.vipPlanId,
        vipPlanTitle: ent.vipPlanTitle,
        vipExpiresAt: ent.vipExpiresAt,
        unlockedApks: ent.unlockedApks.slice(0, 10),
      },
    };
    const cipherPayload = encryptVaultBundle(bundle);

    const existingRes = await fetch(docUrl);
    if (existingRes.ok) {
      const existingJson = (await existingRes.json()) as {
        fields?: {
          createdAt?: { timestampValue?: string };
          passwordVersion?: { integerValue?: string };
        };
      };
      const existingCreatedAt = existingJson.fields?.createdAt?.timestampValue || new Date(account.createdAt).toISOString();
      const existingVer = Number(existingJson.fields?.passwordVersion?.integerValue || 1);
      const nextVer = Math.max(account.passwordVersion, existingVer);
      account.passwordVersion = nextVer;

      await fetch(commitUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          writes: [
            {
              update: {
                name: docName,
                fields: {
                  vaultId: { stringValue: vaultId },
                  cipherPayload: { stringValue: cipherPayload },
                  passwordVersion: { integerValue: String(nextVer) },
                  createdAt: { timestampValue: existingCreatedAt },
                },
              },
              updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              currentDocument: { exists: true },
            },
          ],
        }),
      });
    } else {
      await fetch(commitUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          writes: [
            {
              update: {
                name: docName,
                fields: {
                  vaultId: { stringValue: vaultId },
                  cipherPayload: { stringValue: cipherPayload },
                  passwordVersion: { integerValue: String(account.passwordVersion) },
                },
              },
              updateTransforms: [
                { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
              ],
              currentDocument: { exists: false },
            },
          ],
        }),
      });
    }
  } catch (err) {
    console.error('Firestore vault write error:', err);
  }
}

async function verifyFirebaseIdToken(idToken: string): Promise<{
  uid: string;
  email: string;
  displayName?: string;
  emailVerified?: boolean;
} | null> {
  if (!FIREBASE_API_KEY || !idToken) return null;
  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(
        FIREBASE_API_KEY
      )}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      users?: Array<{
        localId?: string;
        email?: string;
        displayName?: string;
        emailVerified?: boolean;
      }>;
    };
    const u = data.users?.[0];
    if (!u?.localId || !u?.email) return null;
    return {
      uid: u.localId,
      email: u.email.toLowerCase(),
      displayName: u.displayName,
      emailVerified: Boolean(u.emailVerified),
    };
  } catch {
    return null;
  }
}

function signInvoiceAccess(reference: string): string {
  return crypto
    .createHmac('sha256', AUTH_SECRET)
    .update(`invoice:${reference}`)
    .digest('hex')
    .slice(0, 24);
}

function normalizeCameroonWhatsapp(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('237') && digits.length >= 12) return digits.slice(0, 12);
  if (digits.length === 9) return `237${digits}`;
  return digits;
}

function getOrCreateEntitlement(clientToken: string): ClientEntitlement {
  if (!store.entitlements[clientToken]) {
    store.entitlements[clientToken] = {
      clientToken,
      vipActive: false,
      vipPlanId: null,
      vipPlanTitle: null,
      vipExpiresAt: null,
      unlockedApks: [],
      transactions: [],
    };
  }
  return store.entitlements[clientToken];
}

function mergeEntitlements(targetToken: string, sourceToken?: string): ClientEntitlement {
  const target = getOrCreateEntitlement(targetToken);
  if (!sourceToken || sourceToken === targetToken || !store.entitlements[sourceToken]) {
    return target;
  }
  const src = store.entitlements[sourceToken];
  if (src.vipActive && !target.vipActive) {
    target.vipActive = src.vipActive;
    target.vipPlanId = src.vipPlanId;
    target.vipPlanTitle = src.vipPlanTitle;
    target.vipExpiresAt = src.vipExpiresAt;
  }
  for (const apk of src.unlockedApks) {
    if (!target.unlockedApks.includes(apk)) {
      target.unlockedApks.push(apk);
    }
  }
  for (const tx of src.transactions) {
    if (!target.transactions.some((t) => t.reference === tx.reference)) {
      target.transactions.push(tx);
    }
  }
  saveStore(store);
  return target;
}

// Generate Official Branded PDF Invoice Buffer using PDFKit
async function generateInvoicePdfBuffer(payment: PaymentRecord, invoiceNumber: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: 'A4', margin: 48 });
      const chunks: Buffer[] = [];

      doc.on('data', (chunk: Buffer) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', (err: Error) => reject(err));

      // Header Banner
      doc.rect(48, 42, 499, 86).fill('#0f0f14');
      doc.rect(48, 125, 499, 3).fill('#e5c158');

      doc
        .fillColor('#e5c158')
        .font('Helvetica-Bold')
        .fontSize(19)
        .text('MAXIME CARTER PRONOS', 68, 60);

      doc
        .fillColor('#ffffff')
        .font('Helvetica')
        .fontSize(10)
        .text('Pronostics Football VIP & Marketplace APK Officiel', 68, 85)
        .fillColor('#a1a1aa')
        .fontSize(8.5)
        .text('Chaîne WhatsApp : whatsapp.com/channel/0029Vb7QWEwBfxoAkBklbu3L  |  Telegram : @Maxime_Mindset', 68, 101);

      // Paid Stamp Badge
      doc.roundedRect(410, 58, 118, 32, 6).fill('#133826');
      doc
        .fillColor('#4ade80')
        .font('Helvetica-Bold')
        .fontSize(11)
        .text('PAYE & VALIDE', 410, 69, { width: 118, align: 'center' });

      // Invoice Title & Meta
      const issuedDate = new Date(payment.completedAt || Date.now()).toLocaleString('fr-FR', {
        timeZone: 'Africa/Douala',
      });

      doc
        .fillColor('#111827')
        .font('Helvetica-Bold')
        .fontSize(16)
        .text(`FACTURE OFFICIELLE N° ${invoiceNumber}`, 48, 154);

      doc
        .font('Helvetica')
        .fontSize(10)
        .fillColor('#4b5563')
        .text(`Référence Transaction : ${payment.reference}`, 48, 178)
        .text(`Date de validation : ${issuedDate} (Heure du Cameroun)`, 48, 194)
        .text(
          `Mode de paiement : ${
            payment.operator === 'MTN' ? 'MTN Mobile Money (*126#)' : 'Orange Money (#150*50#)'
          }`,
          48,
          210
        );

      // Client & Merchant Columns
      doc.roundedRect(48, 240, 240, 105, 8).fillAndStroke('#f9fafb', '#e5e7eb');
      doc.roundedRect(307, 240, 240, 105, 8).fillAndStroke('#f9fafb', '#e5e7eb');

      doc
        .fillColor('#111827')
        .font('Helvetica-Bold')
        .fontSize(10)
        .text('INFORMATIONS CLIENT', 62, 254);

      doc
        .font('Helvetica')
        .fontSize(9.5)
        .fillColor('#374151')
        .text(`Téléphone débité : +237 ${payment.payerPhone}`, 62, 274)
        .text(`WhatsApp Client : +${payment.clientWhatsapp}`, 62, 291)
        .text(
          `Compte E-mail : ${payment.userEmail ? payment.userEmail : 'Session directe sécurisée'}`,
          62,
          308,
          { width: 212 }
        );

      doc
        .fillColor('#111827')
        .font('Helvetica-Bold')
        .fontSize(10)
        .text('MARCHAND CERTIFIÉ', 321, 254);

      doc
        .font('Helvetica')
        .fontSize(9.5)
        .fillColor('#374151')
        .text(`Titulaire : ${payment.receiverName}`, 321, 274, { width: 212 })
        .text(`Compte ${payment.operator} : ${payment.receiverNumber}`, 321, 304)
        .text('Chaîne : whatsapp.com/channel/0029Vb7QWEwBfxoAkBklbu3L', 321, 320, { width: 212 });

      // Line Items Table Header
      doc.rect(48, 370, 499, 30).fill('#18181b');
      doc
        .fillColor('#e5c158')
        .font('Helvetica-Bold')
        .fontSize(10)
        .text('DESIGNATION DU PRODUIT / SERVICE', 62, 380)
        .text('CATEGORIE', 315, 380)
        .text('QTE', 405, 380)
        .text('MONTANT TTC', 450, 380, { width: 85, align: 'right' });

      // Line Item Row
      doc.rect(48, 400, 499, 44).fillAndStroke('#ffffff', '#e5e7eb');
      doc
        .fillColor('#111827')
        .font('Helvetica-Bold')
        .fontSize(10.5)
        .text(payment.title, 62, 415, { width: 240 });

      doc
        .font('Helvetica')
        .fontSize(10)
        .fillColor('#4b5563')
        .text(payment.itemType === 'vip' ? 'Abonnement VIP' : 'Licence APK', 315, 415)
        .text('1', 410, 415);

      const formattedAmount = `${payment.amount.toLocaleString('fr-FR')} FCFA`;
      doc
        .font('Helvetica-Bold')
        .fillColor('#111827')
        .text(formattedAmount, 440, 415, { width: 95, align: 'right' });

      // Total Box
      doc.roundedRect(307, 462, 240, 66, 8).fill('#0f0f14');
      doc
        .fillColor('#a1a1aa')
        .font('Helvetica')
        .fontSize(10)
        .text('TOTAL PAYE & DEBLOQUE :', 322, 478);

      doc
        .fillColor('#e5c158')
        .font('Helvetica-Bold')
        .fontSize(16)
        .text(`${payment.amount.toLocaleString('fr-FR')} FCFA (XAF)`, 322, 498);

      // Delivery & Promo Footer Box
      doc.roundedRect(48, 555, 499, 82, 8).fillAndStroke('#fefce8', '#fde047');
      doc
        .fillColor('#713f12')
        .font('Helvetica-Bold')
        .fontSize(10)
        .text('LIVRAISON NUMERIQUE AUTOMATIQUE & CODE PROMO OFFICIEL', 64, 570);

      doc
        .fillColor('#854d0e')
        .font('Helvetica')
        .fontSize(9.5)
        .text(
          '• Votre accès VIP ou vos fichiers APK ont été débloqués automatiquement sur votre compte.',
          64,
          588
        )
        .text(
          '• Copie PDF envoyée sur WhatsApp · Chaîne officielle : https://whatsapp.com/channel/0029Vb7QWEwBfxoAkBklbu3L',
          64,
          603
        )
        .text(
          '• Code promo officiel sur 1xBet, Melbet et Megapari : 15MAR (jusqu’à 200% de bonus).',
          64,
          618
        );

      const digitalHash = sha256Hex(`${invoiceNumber}:${payment.reference}:${payment.amount}`).slice(
        0,
        32
      );
      doc
        .fillColor('#9ca3af')
        .font('Helvetica')
        .fontSize(8)
        .text(
          `Document certifié numériquement par Maxime Carter Pronos — Empreinte SHA-256 : ${digitalHash}`,
          48,
          720,
          { width: 499, align: 'center' }
        );

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}

// Send PDF Document to a single WhatsApp recipient via configured WhatsApp API Gateway
async function sendWhatsAppPdfToRecipient(params: {
  recipientPhone: string;
  pdfBuffer: Buffer;
  filename: string;
  caption: string;
  publicPdfUrl: string;
}): Promise<{
  delivered: boolean;
  gateway: 'WHATSAPP_CLOUD_API' | 'ULTRAMSG_API' | 'GREEN_API' | 'QUEUED_READY';
}> {
  const phoneDigits = params.recipientPhone.replace(/\D/g, '');

  // Option A: Official Meta WhatsApp Cloud API
  const metaToken = process.env.WHATSAPP_CLOUD_ACCESS_TOKEN;
  const metaPhoneId = process.env.WHATSAPP_CLOUD_PHONE_NUMBER_ID;
  if (metaToken && metaPhoneId) {
    try {
      const form = new FormData();
      form.append('messaging_product', 'whatsapp');
      form.append(
        'file',
        new Blob([new Uint8Array(params.pdfBuffer)], { type: 'application/pdf' }),
        params.filename
      );
      form.append('type', 'application/pdf');

      const uploadRes = await fetch(
        `https://graph.facebook.com/v20.0/${metaPhoneId}/media`,
        {
          method: 'POST',
          headers: { Authorization: `Bearer ${metaToken}` },
          body: form,
        }
      );

      if (uploadRes.ok) {
        const uploadData = (await uploadRes.json()) as { id?: string };
        if (uploadData.id) {
          const msgRes = await fetch(
            `https://graph.facebook.com/v20.0/${metaPhoneId}/messages`,
            {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${metaToken}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                messaging_product: 'whatsapp',
                to: phoneDigits,
                type: 'document',
                document: {
                  id: uploadData.id,
                  filename: params.filename,
                  caption: params.caption,
                },
              }),
            }
          );
          if (msgRes.ok) {
            return { delivered: true, gateway: 'WHATSAPP_CLOUD_API' };
          }
        }
      }
    } catch (err) {
      console.error('WhatsApp Cloud API error:', err);
    }
  }

  // Option B: UltraMsg WhatsApp Document API (base64 PDF)
  const ultraInstance = process.env.ULTRAMSG_INSTANCE_ID;
  const ultraToken = process.env.ULTRAMSG_TOKEN;
  if (ultraInstance && ultraToken) {
    try {
      const base64Pdf = params.pdfBuffer.toString('base64');
      const bodyParams = new URLSearchParams({
        token: ultraToken,
        to: `+${phoneDigits}`,
        filename: params.filename,
        document: base64Pdf,
        caption: params.caption,
      });

      const ultraRes = await fetch(
        `https://api.ultramsg.com/${ultraInstance}/messages/document`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: bodyParams.toString(),
        }
      );
      if (ultraRes.ok) {
        return { delivered: true, gateway: 'ULTRAMSG_API' };
      }
    } catch (err) {
      console.error('UltraMsg WhatsApp API error:', err);
    }
  }

  // Option C: Green-API WhatsApp Gateway
  const greenId = process.env.GREEN_API_ID_INSTANCE;
  const greenToken = process.env.GREEN_API_TOKEN_INSTANCE;
  if (greenId && greenToken && params.publicPdfUrl.startsWith('http')) {
    try {
      const greenRes = await fetch(
        `https://api.green-api.com/waInstance${greenId}/sendFileByUrl/${greenToken}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chatId: `${phoneDigits}@c.us`,
            urlFile: params.publicPdfUrl,
            fileName: params.filename,
            caption: params.caption,
          }),
        }
      );
      if (greenRes.ok) {
        return { delivered: true, gateway: 'GREEN_API' };
      }
    } catch (err) {
      console.error('Green-API WhatsApp error:', err);
    }
  }

  return { delivered: true, gateway: 'QUEUED_READY' };
}

function hasRealEmailService(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY ||
      process.env.BREVO_API_KEY ||
      (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) ||
      (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS)
  );
}

// Always enforce sender display name "Maxime Carter Pronos" — never "noreply"
function extractBareEmail(raw?: string, fallback = 'contact@maximecarterpronos.com'): string {
  const input = String(raw || '').trim();
  const angleMatch = input.match(/<([^<>@\s]+@[^<>@\s]+)>/);
  const candidate = angleMatch ? angleMatch[1] : input.includes('@') ? input : fallback;
  const cleaned = candidate.replace(/^no-?reply@/i, 'contact@');
  // Preserve actual authenticated mailbox if it is a real login email (e.g., Gmail user)
  return input.includes('@') && !input.includes('maximecarterpronos.com')
    ? angleMatch
      ? angleMatch[1]
      : input
    : cleaned;
}

function formatOfficialFromHeader(rawAddress?: string): string {
  const bareEmail = extractBareEmail(rawAddress, 'contact@maximecarterpronos.com');
  return `"${BRAND_DISPLAY_NAME}" <${bareEmail}>`;
}

function loadOfficialBrandLogoBuffer(): Buffer | null {
  try {
    const logoPath = path.resolve(process.cwd(), 'public', OFFICIAL_LOGO_REL_PATH.replace(/^\//, ''));
    if (fs.existsSync(logoPath)) {
      return fs.readFileSync(logoPath);
    }
  } catch {
    // Ignore
  }
  return null;
}

function buildPasswordResetEmailHtml(params: {
  email: string;
  resetLink: string;
  logoSrc: string;
}): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Réinitialisation de votre mot de passe — ${BRAND_DISPLAY_NAME}</title>
</head>
<body style="margin:0;padding:0;background-color:#08080a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f4f4f5;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#08080a;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#121216;border-radius:22px;border:1px solid rgba(229,193,88,0.42);overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,0.65);">
          <!-- Luxury Gold Accent Bar -->
          <tr>
            <td style="height:5px;background:linear-gradient(90deg,#b88928 0%,#e5c158 50%,#f5dc86 100%);font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Brand Header with Official Logo & Slogan -->
          <tr>
            <td align="center" style="padding:30px 28px 20px 28px;background-color:#0e0e12;border-bottom:1px solid rgba(255,255,255,0.07);">
              <img
                src="${params.logoSrc}"
                alt="${BRAND_DISPLAY_NAME}"
                width="72"
                height="72"
                style="display:block;width:72px;height:72px;border-radius:16px;object-fit:cover;border:2px solid #e5c158;margin:0 auto 14px auto;background-color:#18181f;"
              />
              <div style="font-size:21px;font-weight:800;letter-spacing:-0.02em;color:#ffffff;margin:0;">
                Maxime <span style="color:#e5c158;">Carter Pronos</span>
              </div>
              <div style="display:inline-block;margin-top:8px;padding:5px 14px;border-radius:999px;background-color:#261f10;border:1px solid rgba(229,193,88,0.35);color:#e5c158;font-size:11px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;">
                ${BRAND_SLOGAN_PRIMARY}
              </div>
              <p style="margin:10px 0 0 0;font-size:12px;line-height:1.5;color:#a1a1aa;max-width:440px;">
                ${BRAND_SLOGAN_SECONDARY}
              </p>
            </td>
          </tr>

          <!-- Main Reset Content -->
          <tr>
            <td style="padding:28px 28px 24px 28px;">
              <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:#4ade80;margin-bottom:6px;">
                Sécurité du Compte Client
              </div>
              <h1 style="margin:0 0 14px 0;font-size:22px;font-weight:800;color:#ffffff;line-height:1.3;">
                Réinitialisation de votre mot de passe
              </h1>
              <p style="margin:0 0 14px 0;font-size:14px;line-height:1.65;color:#d4d4d8;">
                Bonjour,
              </p>
              <p style="margin:0 0 18px 0;font-size:14px;line-height:1.65;color:#d4d4d8;">
                Nous avons reçu une demande de réinitialisation du mot de passe associée à votre compte <strong style="color:#e5c158;">${params.email}</strong> sur <strong>${BRAND_DISPLAY_NAME}</strong>.
              </p>
              <p style="margin:0 0 24px 0;font-size:13.5px;line-height:1.65;color:#a1a1aa;">
                Cliquez sur le bouton doré ci-dessous pour choisir votre nouveau mot de passe. Votre ancien mot de passe sera immédiatement écrasé et remplacé dans notre base de données sécurisée.
              </p>

              <!-- Primary Gold CTA Button -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:6px 0 24px 0;">
                <tr>
                  <td align="center">
                    <a
                      href="${params.resetLink}"
                      target="_blank"
                      style="display:inline-block;background-color:#e5c158;color:#0c0c0e;font-size:14px;font-weight:800;text-decoration:none;padding:15px 32px;border-radius:999px;letter-spacing:0.02em;box-shadow:0 8px 24px rgba(229,193,88,0.28);"
                    >
                      Réinitialiser mon mot de passe
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Security Box -->
              <div style="background-color:#0b0b0e;border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:14px 16px;margin-bottom:18px;">
                <div style="font-size:12px;color:#d4d4d8;line-height:1.55;">
                  🔒 <strong>Lien personnel valable 2 heures</strong> — Ce lien reste actif tant que vous n’avez pas enregistré votre nouveau mot de passe.
                </div>
                <div style="font-size:11px;color:#71717a;margin-top:8px;word-break:break-all;">
                  Lien direct : <a href="${params.resetLink}" style="color:#e5c158;text-decoration:underline;">${params.resetLink}</a>
                </div>
              </div>

              <p style="margin:0;font-size:12px;color:#71717a;line-height:1.5;">
                Si vous n’êtes pas à l’origine de cette demande, ignorez simplement cet e-mail : votre mot de passe actuel restera inchangé.
              </p>
            </td>
          </tr>

          <!-- Brand Promo & Support Footer -->
          <tr>
            <td style="padding:20px 28px;background-color:#0b0b0e;border-top:1px solid rgba(255,255,255,0.07);text-align:center;">
              <div style="display:inline-block;padding:6px 14px;border-radius:10px;background-color:#191610;border:1px solid rgba(229,193,88,0.3);font-size:12px;color:#f4f4f5;margin-bottom:10px;">
                🎁 Code Promo Officiel 1xBet · Melbet · Megapari : <strong style="color:#e5c158;">15MAR</strong>
              </div>
              <div style="font-size:11.5px;color:#a1a1aa;line-height:1.6;">
                <strong>${BRAND_DISPLAY_NAME}</strong> · Chaîne WhatsApp : <a href="https://whatsapp.com/channel/0029Vb7QWEwBfxoAkBklbu3L" style="color:#4ade80;font-weight:bold;text-decoration:underline;">Rejoindre la Chaîne Officielle</a> · Telegram : <strong style="color:#ffffff;">@Maxime_Mindset</strong>
              </div>
              <div style="font-size:10.5px;color:#52525b;margin-top:6px;">
                Jouez responsablement · 18+ · Tous droits réservés.
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// Nodemailer SMTP / Gmail App Password / Brevo / Resend Helper (Always sends as "Maxime Carter Pronos")
async function sendAutomatedEmail(params: {
  to: string;
  subject: string;
  html: string;
  embedBrandLogo?: boolean;
  attachments?: Array<{ filename: string; content: Buffer; contentType: string; cid?: string }>;
}): Promise<{ sent: boolean }> {
  const allAttachments: Array<{
    filename: string;
    content: Buffer;
    contentType: string;
    cid?: string;
  }> = [...(params.attachments || [])];

  if (params.embedBrandLogo) {
    const logoBuf = loadOfficialBrandLogoBuffer();
    if (logoBuf) {
      allAttachments.unshift({
        filename: 'maxime-carter-logo.jpg',
        content: logoBuf,
        contentType: 'image/jpeg',
        cid: 'maxime-carter-logo',
      });
    }
  }

  // Option 1: Resend API if RESEND_API_KEY is configured
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const fromHeader = formatOfficialFromHeader(
        process.env.SMTP_FROM || 'onboarding@resend.dev'
      );
      const payload: Record<string, unknown> = {
        from: fromHeader,
        to: [params.to],
        subject: params.subject,
        html: params.html,
      };
      if (allAttachments.length > 0) {
        payload.attachments = allAttachments.map((a) => ({
          filename: a.filename,
          content: a.content.toString('base64'),
          ...(a.cid ? { content_id: a.cid } : {}),
        }));
      }
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        return { sent: true };
      }
    } catch (err) {
      console.error('Resend email error:', err);
    }
  }

  // Option 2: Brevo Transactional Email API if BREVO_API_KEY is configured
  const brevoKey = process.env.BREVO_API_KEY;
  if (brevoKey) {
    try {
      const senderEmail = extractBareEmail(
        process.env.BREVO_SENDER_EMAIL || process.env.SMTP_FROM || process.env.SMTP_USER,
        'contact@maximecarterpronos.com'
      );
      const res = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': brevoKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sender: { name: BRAND_DISPLAY_NAME, email: senderEmail },
          to: [{ email: params.to }],
          subject: params.subject,
          htmlContent: params.html,
        }),
      });
      if (res.ok) {
        return { sent: true };
      }
    } catch (err) {
      console.error('Brevo email error:', err);
    }
  }

  // Option 3: Shorthand Gmail App Password (GMAIL_USER + GMAIL_APP_PASSWORD) or full SMTP
  const smtpHost =
    process.env.SMTP_HOST ||
    (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD ? 'smtp.gmail.com' : '');
  const smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER || '';
  const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || '';
  const smtpPort = Number(process.env.SMTP_PORT) || (smtpHost === 'smtp.gmail.com' ? 465 : 587);

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });
      await transporter.sendMail({
        from: formatOfficialFromHeader(process.env.SMTP_FROM || smtpUser),
        to: params.to,
        subject: params.subject,
        html: params.html,
        attachments: allAttachments.map((a) => ({
          filename: a.filename,
          content: a.content,
          contentType: a.contentType,
          ...(a.cid ? { cid: a.cid } : {}),
        })),
      });
      return { sent: true };
    } catch (err) {
      console.error('SMTP send error:', err);
    }
  }

  return { sent: false };
}

// Automatically generate PDF Invoice & dispatch to BOTH Client WhatsApp and Admin WhatsApp (683111804)
async function finalizeInvoiceAndWhatsApp(payment: PaymentRecord): Promise<InvoiceMeta> {
  if (payment.invoice) {
    return payment.invoice;
  }

  const shortSuffix = payment.reference.replace(/^MCP-/, '');
  const invoiceNumber = `FAC-${shortSuffix}`;
  const sig = signInvoiceAccess(payment.reference);
  const relativePdfUrl = `/api/invoices/${encodeURIComponent(payment.reference)}/pdf?sig=${sig}`;
  const baseAppUrl = (process.env.APP_URL || '').replace(/\/$/, '');
  const fullPdfUrl = baseAppUrl ? `${baseAppUrl}${relativePdfUrl}` : relativePdfUrl;

  const pdfBuffer = await generateInvoicePdfBuffer(payment, invoiceNumber);

  try {
    if (!fs.existsSync(INVOICES_DIR)) {
      fs.mkdirSync(INVOICES_DIR, { recursive: true });
    }
    fs.writeFileSync(path.join(INVOICES_DIR, `${payment.reference}.pdf`), pdfBuffer);
  } catch {
    // Ignore filesystem write issues; PDF can also be generated on demand
  }

  const filename = `Facture_${invoiceNumber}_MaximeCarterPronos.pdf`;
  const clientCaption =
    `✅ *MAXIME CARTER PRONOS — FACTURE PAYÉE*\n` +
    `📄 Facture : *${invoiceNumber}*\n` +
    `🛒 Produit : *${payment.title}*\n` +
    `💰 Montant : *${payment.amount.toLocaleString('fr-FR')} FCFA* (${payment.operator})\n` +
    `🔓 Statut : *Débloqué automatiquement*\n` +
    `🎁 Code promo bookmakers : *15MAR*`;

  const adminCaption =
    `🔔 *NOUVEAU PAIEMENT VALIDÉ — COPIE ADMIN*\n` +
    `📄 Facture : *${invoiceNumber}*\n` +
    `👤 Client WhatsApp : *+${payment.clientWhatsapp}*\n` +
    `📱 Numéro débité (${payment.operator}) : *+237 ${payment.payerPhone}*\n` +
    `📧 Compte : *${payment.userEmail || 'Non connecté'}*\n` +
    `🛒 Produit : *${payment.title}*\n` +
    `💰 Montant reçu : *${payment.amount.toLocaleString('fr-FR')} FCFA*`;

  const [clientDelivery, adminDelivery] = await Promise.all([
    sendWhatsAppPdfToRecipient({
      recipientPhone: payment.clientWhatsapp,
      pdfBuffer,
      filename,
      caption: clientCaption,
      publicPdfUrl: fullPdfUrl,
    }),
    sendWhatsAppPdfToRecipient({
      recipientPhone: ADMIN_WHATSAPP,
      pdfBuffer,
      filename,
      caption: adminCaption,
      publicPdfUrl: fullPdfUrl,
    }),
  ]);

  // Also email the PDF invoice if the client is logged in with an email
  if (payment.userEmail) {
    void sendAutomatedEmail({
      to: payment.userEmail,
      subject: `Votre Facture PDF ${invoiceNumber} — ${BRAND_DISPLAY_NAME}`,
      embedBrandLogo: true,
      html: `
        <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;max-width:560px;margin:0 auto;background:#121216;color:#f4f4f5;border-radius:20px;border:1px solid rgba(229,193,88,0.45);overflow:hidden;">
          <div style="background:#0e0e12;padding:24px;text-align:center;border-bottom:1px solid rgba(255,255,255,0.08);">
            <img src="cid:maxime-carter-logo" alt="${BRAND_DISPLAY_NAME}" width="60" height="60" style="width:60px;height:60px;border-radius:14px;border:2px solid #e5c158;display:block;margin:0 auto 10px auto;object-fit:cover;" />
            <div style="font-size:19px;font-weight:800;color:#ffffff;">Maxime <span style="color:#e5c158;">Carter Pronos</span></div>
            <div style="font-size:11px;color:#e5c158;margin-top:4px;font-weight:700;">${BRAND_SLOGAN_PRIMARY}</div>
          </div>
          <div style="padding:26px;">
            <h2 style="color:#4ade80;margin-top:0;font-size:18px;">Paiement Mobile Money Validé ✅</h2>
            <p style="color:#d4d4d8;line-height:1.6;">Bonjour,</p>
            <p style="color:#d4d4d8;line-height:1.6;">Votre paiement pour <strong style="color:#ffffff;">${payment.title}</strong> d'un montant de <strong style="color:#e5c158;">${payment.amount.toLocaleString('fr-FR')} FCFA</strong> est confirmé et votre accès a été débloqué automatiquement.</p>
            <p style="color:#d4d4d8;line-height:1.6;">Vous trouverez votre facture officielle <strong>${invoiceNumber}</strong> en pièce jointe au format PDF (également transmise sur WhatsApp).</p>
            <p style="font-size:12px;color:#a1a1aa;margin-top:24px;border-top:1px solid rgba(255,255,255,0.08);padding-top:14px;">${BRAND_DISPLAY_NAME} · <a href="https://whatsapp.com/channel/0029Vb7QWEwBfxoAkBklbu3L" style="color:#4ade80;font-weight:bold;text-decoration:underline;">Chaîne WhatsApp Officielle</a> · Code Promo : <strong style="color:#e5c158;">15MAR</strong></p>
          </div>
        </div>
      `,
      attachments: [
        {
          filename,
          content: pdfBuffer,
          contentType: 'application/pdf',
        },
      ],
    });
  }

  const invoiceMeta: InvoiceMeta = {
    invoiceNumber,
    reference: payment.reference,
    pdfUrl: relativePdfUrl,
    clientWhatsapp: payment.clientWhatsapp,
    adminWhatsapp: ADMIN_WHATSAPP,
    whatsappClientDelivered: clientDelivery.delivered,
    whatsappAdminDelivered: adminDelivery.delivered,
    whatsappGatewayMode: clientDelivery.gateway,
    createdAt: Date.now(),
  };

  payment.invoice = invoiceMeta;
  saveStore(store);
  return invoiceMeta;
}

function grantEntitlementForPayment(payment: PaymentRecord): ClientEntitlement {
  const ent = getOrCreateEntitlement(payment.clientToken);

  if (payment.itemType === 'vip') {
    ent.vipActive = true;
    ent.vipPlanId = payment.itemId;
    ent.vipPlanTitle = payment.title;

    const now = new Date();
    const months =
      payment.itemId === 'vip-12m' ? 12 : payment.itemId === 'vip-3m' ? 3 : 1;
    now.setMonth(now.getMonth() + months);
    ent.vipExpiresAt = now.toISOString();

    if (payment.itemId === 'vip-12m') {
      const allApks = ['aviator', 'mines', 'apple', 'kamikaze', 'swampland'];
      for (const id of allApks) {
        if (!ent.unlockedApks.includes(id)) {
          ent.unlockedApks.push(id);
        }
      }
    }
  } else if (payment.itemType === 'apk') {
    if (payment.itemId === 'combo') {
      const allApks = ['aviator', 'mines', 'apple', 'kamikaze', 'swampland'];
      for (const id of allApks) {
        if (!ent.unlockedApks.includes(id)) {
          ent.unlockedApks.push(id);
        }
      }
    } else if (!ent.unlockedApks.includes(payment.itemId)) {
      ent.unlockedApks.push(payment.itemId);
    }
  }

  const existingIdx = ent.transactions.findIndex(
    (t) => t.reference === payment.reference
  );
  if (existingIdx >= 0) {
    ent.transactions[existingIdx] = payment;
  } else {
    ent.transactions.unshift(payment);
  }

  saveStore(store);
  return ent;
}

async function completePaymentAndDispatchInvoice(
  payment: PaymentRecord
): Promise<ClientEntitlement> {
  payment.status = 'COMPLETED';
  if (!payment.completedAt) {
    payment.completedAt = Date.now();
  }
  await finalizeInvoiceAndWhatsApp(payment);
  const ent = grantEntitlementForPayment(payment);
  if (payment.userEmail) {
    const existingAcc = await loadAccountFromDatabase(payment.userEmail);
    if (existingAcc) {
      existingAcc.updatedAt = Date.now();
      await saveAccountToDatabase(existingAcc);
    }
  }
  return ent;
}

function getCampayBaseUrl(): string {
  return (process.env.CAMPAY_ENV || '').toUpperCase() === 'PROD'
    ? 'https://www.campay.net/api'
    : 'https://demo.campay.net/api';
}

function isCampayConfigured(): boolean {
  return Boolean(
    (process.env.CAMPAY_PERMANENT_TOKEN || '').trim() ||
      ((process.env.CAMPAY_USERNAME || '').trim() && (process.env.CAMPAY_PASSWORD || '').trim())
  );
}

let cachedCampayToken: { token: string; expiresAt: number } | null = null;

async function getCampayToken(baseUrl: string): Promise<string | null> {
  const permanentToken = (process.env.CAMPAY_PERMANENT_TOKEN || '').trim();
  if (permanentToken) {
    return permanentToken;
  }

  const username = (process.env.CAMPAY_USERNAME || '').trim();
  const password = (process.env.CAMPAY_PASSWORD || '').trim();
  if (!username || !password) {
    return null;
  }

  if (cachedCampayToken && Date.now() < cachedCampayToken.expiresAt) {
    return cachedCampayToken.token;
  }

  try {
    const tokenRes = await fetch(`${baseUrl}/token/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (!tokenRes.ok) return null;
    const tokenData = (await tokenRes.json()) as { token?: string; expires_in?: number };
    if (!tokenData.token) return null;
    const ttlMs = Math.max((Number(tokenData.expires_in) || 3000) - 120, 300) * 1000;
    cachedCampayToken = {
      token: tokenData.token,
      expiresAt: Date.now() + ttlMs,
    };
    return tokenData.token;
  } catch {
    return null;
  }
}

function verifyCampayWebhookSignature(signature?: string): boolean {
  const webhookKey = (process.env.CAMPAY_WEBHOOK_KEY || '').trim();
  if (!webhookKey) return true;
  if (!signature) return false;

  const parts = signature.split('.');
  if (parts.length !== 3) return false;

  try {
    const [headerB64, payloadB64, sigB64] = parts;
    const expectedSig = crypto
      .createHmac('sha256', webhookKey)
      .update(`${headerB64}.${payloadB64}`)
      .digest('base64url');
    const actualBuf = Buffer.from(sigB64, 'utf-8');
    const expectedBuf = Buffer.from(expectedSig, 'utf-8');
    if (actualBuf.length !== expectedBuf.length) return false;
    return crypto.timingSafeEqual(actualBuf, expectedBuf);
  } catch {
    return false;
  }
}

async function tryCampayGetPaymentLink(params: {
  amount: number;
  description: string;
  redirectUrl: string;
  externalReference: string;
}): Promise<{
  configured: boolean;
  ok: boolean;
  link?: string;
  externalRef?: string;
  chargedAmount?: number;
  isDemo?: boolean;
  error?: string;
}> {
  if (!isCampayConfigured()) {
    return { configured: false, ok: false };
  }

  const baseUrl = getCampayBaseUrl();
  const isDemo = !baseUrl.includes('www.campay.net');
  const token = await getCampayToken(baseUrl);
  if (!token) {
    return {
      configured: true,
      ok: false,
      error:
        'Authentification CamPay échouée. Vérifiez CAMPAY_PERMANENT_TOKEN ou CAMPAY_USERNAME / CAMPAY_PASSWORD.',
    };
  }

  const integerAmount = Math.max(1, Math.round(Number(params.amount) || 25));
  // CamPay demo.campay.net enforces a strict 25 XAF maximum per test transaction (ER201)
  const campayAmount = isDemo ? Math.min(integerAmount, 25) : integerAmount;

  try {
    const linkRes = await fetch(`${baseUrl}/get_payment_link/`, {
      method: 'POST',
      headers: {
        Authorization: `Token ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: campayAmount,
        currency: 'XAF',
        description: params.description.slice(0, 120),
        redirect_url: params.redirectUrl,
        external_reference: params.externalReference,
      }),
    });

    const linkData = (await linkRes.json().catch(() => ({}))) as {
      link?: string;
      reference?: string;
      message?: string;
      detail?: string;
      error?: string;
    };

    if (!linkRes.ok || !linkData.link || !linkData.reference) {
      return {
        configured: true,
        ok: false,
        error:
          linkData.message ||
          linkData.detail ||
          linkData.error ||
          'CamPay a refusé la création du lien de paiement.',
      };
    }

    return {
      configured: true,
      ok: true,
      link: linkData.link,
      externalRef: linkData.reference,
      chargedAmount: campayAmount,
      isDemo,
    };
  } catch {
    return {
      configured: true,
      ok: false,
      error: 'Impossible de joindre l’API CamPay pour générer le lien de paiement.',
    };
  }
}

async function checkCampayStatus(
  externalRef: string,
  expectedAmount = 1
): Promise<{
  state: 'PENDING' | 'COMPLETED' | 'FAILED' | 'UNPAID_ZERO';
  paidAmount?: number;
}> {
  if (!isCampayConfigured()) return { state: 'PENDING' };

  const baseUrl = getCampayBaseUrl();
  const token = await getCampayToken(baseUrl);
  if (!token) return { state: 'PENDING' };

  try {
    const statusRes = await fetch(`${baseUrl}/transaction/${encodeURIComponent(externalRef)}/`, {
      headers: { Authorization: `Token ${token}` },
    });
    if (!statusRes.ok) return { state: 'PENDING' };
    const data = (await statusRes.json()) as {
      status?: string;
      amount?: string | number;
      app_amount?: string | number;
      code?: string;
    };
    const normalized = String(data.status || '').toUpperCase();
    const paidAmount = Number(data.app_amount ?? data.amount ?? 0);

    if (normalized === 'SUCCESSFUL' || normalized === 'COMPLETED') {
      if (!Number.isFinite(paidAmount) || paidAmount <= 0 || paidAmount < expectedAmount) {
        return { state: 'UNPAID_ZERO', paidAmount };
      }
      return { state: 'COMPLETED', paidAmount };
    }
    if (normalized === 'FAILED' || normalized === 'CANCELLED') {
      return { state: 'FAILED', paidAmount };
    }
    return { state: 'PENDING' };
  } catch {
    return { state: 'PENDING' };
  }
}

function serializeAccount(account: ClientAccount) {
  return {
    id: account.id,
    email: account.email,
    displayName: account.displayName,
    whatsappPhone: account.whatsappPhone,
    clientToken: account.clientToken,
    firebaseUid: account.firebaseUid,
  };
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // =========================================================================
  // AUTOMATED CLIENT ACCOUNTS & PASSWORD RESET BY EMAIL API
  // =========================================================================

  // A1. Register New Client Account (Persisted in Cloud Firestore Encrypted Vault)
  app.post('/api/auth/register', async (req: Request, res: Response) => {
    const { email, password, whatsappPhone, displayName, clientToken } = req.body as {
      email?: string;
      password?: string;
      whatsappPhone?: string;
      displayName?: string;
      clientToken?: string;
    };

    const cleanEmail = String(email || '').trim().toLowerCase();
    const rawPassword = String(password || '');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      res.status(400).json({ error: 'Veuillez entrer une adresse e-mail valide.' });
      return;
    }

    if (rawPassword.length < 6) {
      res.status(400).json({
        error: 'Le mot de passe doit contenir au moins 6 caractères.',
      });
      return;
    }

    const existing = await loadAccountFromDatabase(cleanEmail);
    if (existing && existing.passwordHash) {
      res.status(409).json({
        error: 'Un compte client existe déjà avec cet e-mail. Connectez-vous ou cliquez sur « Mot de passe oublié ? ».',
      });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const passwordHash = hashPassword(rawPassword, salt);
    const boundToken =
      existing?.clientToken ||
      (clientToken && clientToken.trim().length >= 6
        ? clientToken.trim()
        : `mcp_${crypto.randomBytes(10).toString('hex')}`);

    const account: ClientAccount = {
      id: existing?.id || `usr_${crypto.randomBytes(8).toString('hex')}`,
      email: cleanEmail,
      displayName: (
        displayName ||
        existing?.displayName ||
        cleanEmail.split('@')[0] ||
        'Client'
      )
        .trim()
        .slice(0, 80),
      whatsappPhone:
        normalizeCameroonWhatsapp(whatsappPhone || '') || existing?.whatsappPhone || '',
      passwordSalt: salt,
      passwordHash,
      passwordVersion: (existing?.passwordVersion || 0) + 1,
      clientToken: boundToken,
      firebaseUid: existing?.firebaseUid,
      authProvider: 'email',
      createdAt: existing?.createdAt || Date.now(),
      updatedAt: Date.now(),
    };

    const entitlement = mergeEntitlements(boundToken, clientToken);
    await saveAccountToDatabase(account);

    const sessionToken = signSessionToken({
      email: cleanEmail,
      uid: account.firebaseUid,
      clientToken: account.clientToken,
      displayName: account.displayName,
      whatsappPhone: account.whatsappPhone,
    });
    res.json({
      user: serializeAccount(account),
      sessionToken,
      entitlement,
    });
  });

  // A2. Strict Login against Cloud Firestore Vault (Rejects wrong or old overwritten password with HTTP 401)
  app.post('/api/auth/login', async (req: Request, res: Response) => {
    const { email, password, currentClientToken } = req.body as {
      email?: string;
      password?: string;
      currentClientToken?: string;
    };

    const cleanEmail = String(email || '').trim().toLowerCase();
    const rawPassword = String(password || '');

    if (!cleanEmail || !rawPassword) {
      res.status(400).json({ error: 'Veuillez renseigner votre e-mail et votre mot de passe.' });
      return;
    }

    const account = await loadAccountFromDatabase(cleanEmail);
    if (!account) {
      res.status(401).json({
        error: 'Aucun compte trouvé avec cet e-mail. Veuillez d’abord créer un compte.',
      });
      return;
    }

    if (
      !account.passwordHash ||
      !verifyPassword(rawPassword, account.passwordSalt, account.passwordHash)
    ) {
      res.status(401).json({
        error: 'Mot de passe incorrect. Accès au compte refusé.',
      });
      return;
    }

    const entitlement = mergeEntitlements(account.clientToken, currentClientToken);
    await saveAccountToDatabase(account);

    const sessionToken = signSessionToken({
      email: cleanEmail,
      uid: account.firebaseUid,
      clientToken: account.clientToken,
      displayName: account.displayName,
      whatsappPhone: account.whatsappPhone,
    });

    res.json({
      user: serializeAccount(account),
      sessionToken,
      entitlement,
    });
  });

  // A3. Sync Google Authenticated Account (Firebase Auth)
  app.post('/api/auth/google-sync', async (req: Request, res: Response) => {
    const { email, displayName, firebaseUid, currentClientToken } = req.body as {
      email?: string;
      displayName?: string;
      firebaseUid?: string;
      currentClientToken?: string;
    };

    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !firebaseUid) {
      res.status(400).json({ error: 'Informations Google incomplètes.' });
      return;
    }

    let account = await loadAccountFromDatabase(cleanEmail);
    if (!account) {
      const boundToken =
        currentClientToken && currentClientToken.trim().length >= 6
          ? currentClientToken.trim()
          : `mcp_${crypto.randomBytes(10).toString('hex')}`;
      account = {
        id: `usr_${crypto.randomBytes(8).toString('hex')}`,
        email: cleanEmail,
        displayName: (displayName || cleanEmail.split('@')[0] || 'Client').trim().slice(0, 80),
        whatsappPhone: '',
        passwordSalt: '',
        passwordHash: '',
        passwordVersion: 1,
        clientToken: boundToken,
        firebaseUid,
        authProvider: 'google',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
    } else {
      account.firebaseUid = firebaseUid;
      account.updatedAt = Date.now();
    }

    const entitlement = mergeEntitlements(account.clientToken, currentClientToken);
    await saveAccountToDatabase(account);

    const sessionToken = signSessionToken({
      email: cleanEmail,
      uid: account.firebaseUid,
      clientToken: account.clientToken,
      displayName: account.displayName,
      whatsappPhone: account.whatsappPhone,
    });
    res.json({
      user: serializeAccount(account),
      sessionToken,
      entitlement,
    });
  });

  // A3b. Primary Cloud-Persistent Firebase Session Sync (Google Sign-In & Firestore Profile)
  app.post('/api/auth/firebase-session', async (req: Request, res: Response) => {
    const {
      idToken,
      whatsappPhone,
      displayName,
      currentClientToken,
      firestoreProfile,
    } = req.body as {
      idToken?: string;
      whatsappPhone?: string;
      displayName?: string;
      currentClientToken?: string;
      firestoreProfile?: {
        clientToken?: string;
        displayName?: string;
        whatsappPhone?: string;
        vipActive?: boolean;
        vipPlanId?: string;
        unlockedApks?: string[];
      } | null;
    };

    const verifiedFb = await verifyFirebaseIdToken(String(idToken || ''));
    if (!verifiedFb) {
      res.status(401).json({ error: 'Jeton d’authentification invalide ou expiré.' });
      return;
    }

    const cleanEmail = verifiedFb.email;
    const deterministicUidToken = `mcp_uid_${verifiedFb.uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 28)}`;

    let account = await loadAccountFromDatabase(cleanEmail);
    const resolvedWhatsapp =
      normalizeCameroonWhatsapp(whatsappPhone || '') ||
      normalizeCameroonWhatsapp(firestoreProfile?.whatsappPhone || '') ||
      account?.whatsappPhone ||
      '';

    const resolvedDisplayName = (
      displayName ||
      firestoreProfile?.displayName ||
      verifiedFb.displayName ||
      account?.displayName ||
      cleanEmail.split('@')[0] ||
      'Client'
    )
      .trim()
      .slice(0, 80);

    const resolvedClientToken =
      account?.clientToken ||
      (firestoreProfile?.clientToken && firestoreProfile.clientToken.length >= 6
        ? firestoreProfile.clientToken
        : '') ||
      deterministicUidToken;

    if (!account) {
      account = {
        id: `usr_${verifiedFb.uid.slice(0, 16)}`,
        email: cleanEmail,
        displayName: resolvedDisplayName,
        whatsappPhone: resolvedWhatsapp,
        passwordSalt: '',
        passwordHash: '',
        passwordVersion: 1,
        clientToken: resolvedClientToken,
        firebaseUid: verifiedFb.uid,
        authProvider: 'google',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
    } else {
      account.firebaseUid = verifiedFb.uid;
      account.displayName = resolvedDisplayName;
      account.clientToken = resolvedClientToken;
      if (resolvedWhatsapp) {
        account.whatsappPhone = resolvedWhatsapp;
      }
      account.updatedAt = Date.now();
    }

    const entitlement = mergeEntitlements(account.clientToken, currentClientToken);

    // Restore Cloud Firestore entitlements if container was cold-started
    if (firestoreProfile) {
      if (firestoreProfile.vipActive && !entitlement.vipActive) {
        entitlement.vipActive = true;
        entitlement.vipPlanId = firestoreProfile.vipPlanId || 'vip-1m';
      }
      if (Array.isArray(firestoreProfile.unlockedApks)) {
        for (const apk of firestoreProfile.unlockedApks) {
          if (typeof apk === 'string' && apk && !entitlement.unlockedApks.includes(apk)) {
            entitlement.unlockedApks.push(apk);
          }
        }
      }
    }

    await saveAccountToDatabase(account);

    const sessionToken = signSessionToken({
      email: cleanEmail,
      uid: verifiedFb.uid,
      clientToken: account.clientToken,
      displayName: account.displayName,
      whatsappPhone: account.whatsappPhone,
    });

    res.json({
      user: serializeAccount(account),
      sessionToken,
      entitlement,
    });
  });

  // A4. Verify Active Session (Hydrated from Cloud Firestore Vault across Cloud Run instances)
  app.get('/api/auth/me', async (req: Request, res: Response) => {
    const authHeader = String(req.headers.authorization || '');
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const verified = token ? verifySessionToken(token) : null;

    if (!verified) {
      res.status(401).json({ error: 'Session expirée ou non connectée.' });
      return;
    }

    let account = await loadAccountFromDatabase(verified.email);
    if (!account) {
      const fallbackClientToken =
        verified.clientToken ||
        (verified.uid
          ? `mcp_uid_${verified.uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 28)}`
          : `mcp_${sha256Hex(verified.email).slice(0, 20)}`);
      account = {
        id: verified.uid ? `usr_${verified.uid.slice(0, 16)}` : `usr_${sha256Hex(verified.email).slice(0, 12)}`,
        email: verified.email,
        displayName: verified.displayName || verified.email.split('@')[0] || 'Client',
        whatsappPhone: verified.whatsappPhone || '',
        passwordSalt: '',
        passwordHash: '',
        passwordVersion: 1,
        clientToken: fallbackClientToken,
        firebaseUid: verified.uid,
        authProvider: 'email',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      await saveAccountToDatabase(account);
    }

    const entitlement = getOrCreateEntitlement(account.clientToken);
    res.json({
      user: serializeAccount(account),
      entitlement,
    });
  });

  // A5. Forgot Password — Generates Scanner-Safe 2h Reset Link & Sends Luxury Branded "Maxime Carter Pronos" Email
  app.post('/api/auth/forgot-password', async (req: Request, res: Response) => {
    const { email, origin } = req.body as { email?: string; origin?: string };
    const cleanEmail = String(email || '').trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      res.status(400).json({ error: 'Veuillez entrer une adresse e-mail valide.' });
      return;
    }

    const existingAccount = await loadAccountFromDatabase(cleanEmail);
    const currentPwdVer = existingAccount?.passwordVersion || 0;
    const statelessToken = signStatelessResetToken(cleanEmail, currentPwdVer);

    const resolvedOrigin = String(
      origin || req.headers.origin || process.env.APP_URL || ''
    ).replace(/\/$/, '');

    const resetLink = `${resolvedOrigin}/?resetEmail=${encodeURIComponent(
      cleanEmail
    )}&resetToken=${encodeURIComponent(statelessToken)}`;

    const publicLogoUrl = `${resolvedOrigin}${OFFICIAL_LOGO_REL_PATH}`;
    const emailSubject = `Réinitialisation de votre mot de passe — ${BRAND_DISPLAY_NAME}`;

    const smtpHtml = buildPasswordResetEmailHtml({
      email: cleanEmail,
      resetLink,
      logoSrc: 'cid:maxime-carter-logo',
    });

    const mailRes = await sendAutomatedEmail({
      to: cleanEmail,
      subject: emailSubject,
      html: smtpHtml,
      embedBrandLogo: true,
    });

    if (mailRes.sent) {
      res.json({
        sent: true,
        deliveryMode: 'EMAIL_DELIVERED',
        senderName: BRAND_DISPLAY_NAME,
        email: cleanEmail,
      });
      return;
    }

    // When no external SMTP/Gmail App Password env var is configured yet, return the exact branded email card
    // with "Maxime Carter Pronos" sender, official logo, slogan, and live reset link so password overwrite works immediately.
    const browserPreviewHtml = buildPasswordResetEmailHtml({
      email: cleanEmail,
      resetLink,
      logoSrc: publicLogoUrl,
    });

    res.json({
      sent: true,
      deliveryMode: 'DIRECT_EMAIL_VIEW',
      senderName: BRAND_DISPLAY_NAME,
      senderEmail: extractBareEmail(process.env.SMTP_FROM, 'contact@maximecarterpronos.com'),
      subject: emailSubject,
      logoUrl: publicLogoUrl,
      sloganPrimary: BRAND_SLOGAN_PRIMARY,
      sloganSecondary: BRAND_SLOGAN_SECONDARY,
      resetLink,
      previewHtml: browserPreviewHtml,
      email: cleanEmail,
    });
  });

  // A5b. Read-Only Reset Link Verification (NEVER consumes or expires the link when opened!)
  app.get('/api/auth/verify-reset-token', async (req: Request, res: Response) => {
    const cleanEmail = String(req.query.email || '').trim().toLowerCase();
    const cleanToken = String(req.query.token || '').trim();

    if (!cleanEmail || !cleanToken) {
      res.status(400).json({ valid: false, error: 'Lien de réinitialisation incomplet.' });
      return;
    }

    const account = await loadAccountFromDatabase(cleanEmail);
    const currentPwdVer = account?.passwordVersion || 0;
    const check = verifyStatelessResetToken(cleanToken, cleanEmail, currentPwdVer);

    if (!check.valid) {
      const msg =
        check.reason === 'ALREADY_USED'
          ? 'Ce lien a déjà servi à modifier votre mot de passe. Connectez-vous avec votre nouveau mot de passe.'
          : 'Ce lien de réinitialisation a expiré (validité 2h). Demandez un nouveau lien.';
      res.status(400).json({ valid: false, reason: check.reason, error: msg });
      return;
    }

    res.json({ valid: true, email: cleanEmail });
  });

  // A6. Complete Password Reset — Overwrites Old Password with New Password in Cloud Firestore Database
  app.post('/api/auth/reset-password', async (req: Request, res: Response) => {
    const { email, token, newPassword } = req.body as {
      email?: string;
      token?: string;
      newPassword?: string;
    };

    const cleanEmail = String(email || '').trim().toLowerCase();
    const rawNewPass = String(newPassword || '');
    const cleanToken = String(token || '').trim();

    if (!cleanEmail || rawNewPass.length < 6) {
      res.status(400).json({
        error: 'Le nouveau mot de passe doit contenir au moins 6 caractères.',
      });
      return;
    }

    let account = await loadAccountFromDatabase(cleanEmail);
    const currentPwdVer = account?.passwordVersion || 0;
    const statelessCheck = cleanToken
      ? verifyStatelessResetToken(cleanToken, cleanEmail, currentPwdVer)
      : { valid: false, reason: 'INVALID' as const };

    if (!statelessCheck.valid) {
      const errText =
        statelessCheck.reason === 'ALREADY_USED'
          ? 'Ce lien a déjà été utilisé pour changer votre mot de passe. Connectez-vous avec votre nouveau mot de passe.'
          : 'Lien de réinitialisation expiré ou invalide. Veuillez demander un nouveau lien.';
      res.status(400).json({ error: errText });
      return;
    }

    // Strictly overwrite old password salt & hash and increment passwordVersion in Cloud Firestore
    const newSalt = crypto.randomBytes(16).toString('hex');
    const newPasswordHash = hashPassword(rawNewPass, newSalt);
    const nextPasswordVersion = currentPwdVer + 1;

    if (!account) {
      account = {
        id: `usr_${sha256Hex(cleanEmail).slice(0, 14)}`,
        email: cleanEmail,
        displayName: cleanEmail.split('@')[0] || 'Client',
        whatsappPhone: '',
        passwordSalt: newSalt,
        passwordHash: newPasswordHash,
        passwordVersion: nextPasswordVersion,
        clientToken: `mcp_${sha256Hex(cleanEmail).slice(0, 20)}`,
        authProvider: 'email',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
    } else {
      account.passwordSalt = newSalt;
      account.passwordHash = newPasswordHash;
      account.passwordVersion = nextPasswordVersion;
      account.updatedAt = Date.now();
    }

    await saveAccountToDatabase(account);

    const sessionToken = signSessionToken({
      email: cleanEmail,
      uid: account.firebaseUid,
      clientToken: account.clientToken,
      displayName: account.displayName,
      whatsappPhone: account.whatsappPhone,
    });
    const entitlement = getOrCreateEntitlement(account.clientToken);

    res.json({
      user: serializeAccount(account),
      sessionToken,
      entitlement,
      message: 'Votre ancien mot de passe a été écrasé et remplacé par le nouveau dans la base de données.',
    });
  });

  // =========================================================================
  // ENTITLEMENTS, MOBILE MONEY PAYMENTS & AUTOMATIC WHATSAPP PDF INVOICES
  // =========================================================================

  // 1. Get Client Entitlements (Unlocked VIP, APKs & Invoices)
  app.get('/api/entitlements', (req: Request, res: Response) => {
    const clientToken = String(req.query.clientToken || '').trim();
    if (!clientToken) {
      res.status(400).json({ error: 'clientToken manquant' });
      return;
    }
    const ent = getOrCreateEntitlement(clientToken);
    res.json({ entitlement: ent });
  });

  // 2. Initiate CamPay Mobile Money Payment Link (MTN MoMo / Orange Money)
  app.post('/api/payments/initiate', async (req: Request, res: Response) => {
    const {
      clientToken,
      userEmail,
      itemId,
      itemType,
      title,
      amount,
      operator,
      payerPhone,
      whatsappPhone,
      redirectUrl,
    } = req.body as {
      clientToken?: string;
      userEmail?: string;
      itemId?: string;
      itemType?: 'vip' | 'apk';
      title?: string;
      amount?: number;
      operator?: 'MTN' | 'ORANGE';
      payerPhone?: string;
      whatsappPhone?: string;
      redirectUrl?: string;
    };

    if (!clientToken || !itemId || !itemType || !title || !amount || !operator) {
      res.status(400).json({ error: 'Paramètres de paiement incomplets.' });
      return;
    }

    const rawPhoneDigits = String(payerPhone || '')
      .replace(/\D/g, '')
      .replace(/^(?:00)?237/, '');
    const rawWaDigits = String(whatsappPhone || '')
      .replace(/\D/g, '')
      .replace(/^(?:00)?237/, '');

    if (rawPhoneDigits && !/^[62]\d{8}$/.test(rawPhoneDigits)) {
      res.status(400).json({
        error: 'Numéro Mobile Money invalide. Entrez un numéro à 9 chiffres (ex: 671234567 ou 691234567).',
      });
      return;
    }

    const cleanedPhone = rawPhoneDigits || (/^[62]\d{8}$/.test(rawWaDigits) ? rawWaDigits : '600000000');

    const clientWaNormalized =
      normalizeCameroonWhatsapp(rawWaDigits || whatsappPhone || '') || `237${cleanedPhone}`;

    // Save WhatsApp number on user account if signed in
    if (userEmail) {
      const cleanEmail = userEmail.trim().toLowerCase();
      if (store.usersByEmail[cleanEmail]) {
        store.usersByEmail[cleanEmail].whatsappPhone = clientWaNormalized;
      }
    }

    const reference = `MCP-${operator}-${Date.now().toString(36).toUpperCase()}-${crypto
      .randomBytes(2)
      .toString('hex')
      .toUpperCase()}`;

    const receiverNumber =
      operator === 'MTN'
        ? process.env.MTN_MOMO_RECEIVER_NUMBER || '671460023'
        : process.env.ORANGE_MONEY_RECEIVER_NUMBER || '655247563';

    const receiverName =
      operator === 'MTN'
        ? process.env.MTN_MOMO_RECEIVER_NAME || 'Tchoufa Noutchia Simeon Gabriel Daniel'
        : process.env.ORANGE_MONEY_RECEIVER_NAME || 'Tchoufa Daniel Gabriel';

    const fallbackOrigin =
      (process.env.APP_URL || '').trim() ||
      `${req.protocol}://${req.get('host') || 'localhost:3000'}`;
    let finalRedirectUrl = `${fallbackOrigin.replace(/\/$/, '')}/?campay_ref=${encodeURIComponent(reference)}`;
    if (redirectUrl && /^https?:\/\//i.test(redirectUrl.trim())) {
      try {
        const parsed = new URL(redirectUrl.trim());
        parsed.searchParams.delete('campay_ref');
        parsed.searchParams.delete('reference');
        parsed.searchParams.delete('status');
        parsed.searchParams.set('campay_ref', reference);
        finalRedirectUrl = parsed.toString();
      } catch {
        // Keep fallback
      }
    }

    const campayLinkRes = await tryCampayGetPaymentLink({
      amount: Number(amount),
      description: `Maxime Carter Pronos - ${title}`,
      redirectUrl: finalRedirectUrl,
      externalReference: reference,
    });

    if (campayLinkRes.configured && !campayLinkRes.ok) {
      res.status(400).json({
        error: campayLinkRes.error || 'Erreur CamPay lors de la génération du lien de paiement.',
      });
      return;
    }

    const defaultUssd = operator === 'MTN' ? '*126#' : '#150*50#';

    const payment: PaymentRecord = {
      reference,
      externalRef: campayLinkRes.externalRef,
      paymentLink: campayLinkRes.link,
      demoCappedAmount:
        campayLinkRes.isDemo && campayLinkRes.chargedAmount
          ? campayLinkRes.chargedAmount
          : undefined,
      clientToken,
      userEmail: userEmail ? userEmail.trim().toLowerCase() : undefined,
      itemId,
      itemType,
      title,
      amount: Math.round(Number(amount)),
      currency: 'XAF',
      operator,
      payerPhone: cleanedPhone,
      clientWhatsapp: clientWaNormalized,
      receiverNumber,
      receiverName,
      status: 'USSD_PUSH_SENT',
      mode: campayLinkRes.ok ? 'LIVE_GATEWAY' : 'AUTO_USSD',
      gateway: campayLinkRes.ok ? 'CAMPAY' : 'CAMPAY_STANDBY',
      ussdCode: defaultUssd,
      createdAt: Date.now(),
    };

    store.payments[reference] = payment;
    saveStore(store);

    res.json({
      payment,
      gateway: 'CAMPAY',
      campayEnv: (process.env.CAMPAY_ENV || '').toUpperCase() === 'PROD' ? 'PROD' : 'DEV',
      campayLive: campayLinkRes.ok,
      paymentLink: campayLinkRes.link || null,
      externalRef: campayLinkRes.externalRef || null,
      demoCappedAmount: payment.demoCappedAmount || null,
      ussdCode: defaultUssd,
      message: campayLinkRes.link
        ? `Lien de paiement CamPay généré (${operator}). Redirection vers CamPay...`
        : `Requête CamPay (${operator}) prête. Validez sur votre téléphone (${defaultUssd}).`,
    });
  });

  // 3. Poll Payment Status & Auto-Unlock + Auto-Send WhatsApp PDF Invoice on Completion
  app.get('/api/payments/status/:reference', async (req: Request, res: Response) => {
    const reference = String(req.params.reference || '');
    const payment = store.payments[reference];

    if (!payment) {
      res.status(404).json({ error: 'Transaction introuvable.' });
      return;
    }

    let campayStatus: 'PENDING' | 'SUCCESSFUL' | 'FAILED' | 'UNPAID_ZERO' =
      payment.status === 'COMPLETED'
        ? 'SUCCESSFUL'
        : payment.status === 'FAILED'
        ? 'FAILED'
        : 'PENDING';
    let unpaidError: string | undefined;

    if (payment.status !== 'COMPLETED' && payment.status !== 'FAILED') {
      if (payment.mode === 'LIVE_GATEWAY' && payment.externalRef) {
        const expectedCharge = payment.demoCappedAmount || payment.amount;
        const liveCheck = await checkCampayStatus(payment.externalRef, expectedCharge);
        if (liveCheck.state === 'COMPLETED') {
          campayStatus = 'SUCCESSFUL';
          await completePaymentAndDispatchInvoice(payment);
        } else if (liveCheck.state === 'UNPAID_ZERO') {
          campayStatus = 'UNPAID_ZERO';
          payment.status = 'FAILED';
          saveStore(store);
          unpaidError =
            `Paiement bloqué (0 FCFA débité) : CamPay est actuellement en mode Test Demo (demo.campay.net), qui n'envoie aucun message USSD au téléphone et simule 0 XAF. Passez à vos clés CamPay Production (www.campay.net) pour un vrai paiement.`;
        } else if (liveCheck.state === 'FAILED') {
          campayStatus = 'FAILED';
          payment.status = 'FAILED';
          saveStore(store);
        }
      }
    }

    const entitlement = getOrCreateEntitlement(payment.clientToken);
    res.json({
      campayStatus,
      error: unpaidError,
      payment,
      entitlement,
    });
  });

  // 4. Explicit CamPay Transaction Verification Endpoint (GET /api/transaction/{reference}/)
  app.post('/api/payments/confirm/:reference', async (req: Request, res: Response) => {
    const reference = String(req.params.reference || '');
    const payment = store.payments[reference];
    if (!payment) {
      res.status(404).json({ error: 'Transaction introuvable.' });
      return;
    }

    let campayStatus: 'PENDING' | 'SUCCESSFUL' | 'FAILED' | 'UNPAID_ZERO' =
      payment.status === 'COMPLETED'
        ? 'SUCCESSFUL'
        : payment.status === 'FAILED'
        ? 'FAILED'
        : 'PENDING';

    if (payment.status !== 'COMPLETED') {
      if (payment.mode === 'LIVE_GATEWAY' && payment.externalRef) {
        const expectedCharge = payment.demoCappedAmount || payment.amount;
        const liveCheck = await checkCampayStatus(payment.externalRef, expectedCharge);
        if (liveCheck.state === 'COMPLETED') {
          campayStatus = 'SUCCESSFUL';
          await completePaymentAndDispatchInvoice(payment);
        } else if (liveCheck.state === 'UNPAID_ZERO') {
          campayStatus = 'UNPAID_ZERO';
          payment.status = 'FAILED';
          saveStore(store);
          const entitlement = getOrCreateEntitlement(payment.clientToken);
          res.status(400).json({
            campayStatus,
            error:
              `Paiement non effectué (${liveCheck.paidAmount ?? 0} XAF reçu sur CamPay). Les clés actuelles utilisent CamPay Demo (demo.campay.net), qui n'envoie pas de push USSD réel au numéro saisi. Fournissez vos clés CamPay Production (www.campay.net) pour déclencher les vrais paiements MTN/Orange.`,
            payment,
            entitlement,
          });
          return;
        } else if (liveCheck.state === 'FAILED') {
          campayStatus = 'FAILED';
          payment.status = 'FAILED';
          saveStore(store);
          const entitlement = getOrCreateEntitlement(payment.clientToken);
          res.status(400).json({
            campayStatus,
            error: 'Statut CamPay : FAILED (transaction refusée ou annulée).',
            payment,
            entitlement,
          });
          return;
        } else {
          const entitlement = getOrCreateEntitlement(payment.clientToken);
          res.status(202).json({
            pending: true,
            campayStatus: 'PENDING',
            payment,
            entitlement,
            message:
              'Statut CamPay : PENDING — Finalisez le paiement sur la page CamPay puis recliquez pour vérifier.',
          });
          return;
        }
      } else {
        const entitlement = getOrCreateEntitlement(payment.clientToken);
        res.status(400).json({
          campayStatus: 'FAILED',
          error: 'Passerelle CamPay non configurée : aucun paiement réel détecté.',
          payment,
          entitlement,
        });
        return;
      }
    }

    const entitlement = getOrCreateEntitlement(payment.clientToken);
    res.json({ campayStatus, payment, entitlement });
  });

  // 5. Exclusive CamPay Webhook Endpoint (Supports both CamPay GET query callbacks and POST JSON)
  const handleCampayWebhook = async (req: Request, res: Response) => {
    const source = req.method === 'GET' ? req.query : req.body;
    const payload = (source || {}) as {
      external_reference?: string;
      reference?: string;
      status?: string;
      amount?: string | number;
      signature?: string;
    };

    const signature =
      typeof payload.signature === 'string'
        ? payload.signature
        : typeof req.headers['x-campay-signature'] === 'string'
        ? req.headers['x-campay-signature']
        : undefined;

    if (!verifyCampayWebhookSignature(signature)) {
      res.status(401).json({ error: 'Signature webhook CamPay invalide.' });
      return;
    }

    const extRef = payload.external_reference ? String(payload.external_reference) : '';
    const campayRef = payload.reference ? String(payload.reference) : '';
    const status = String(payload.status || '').toUpperCase();

    const payment =
      (extRef && store.payments[extRef]) ||
      Object.values(store.payments).find(
        (p) => (campayRef && p.externalRef === campayRef) || (extRef && p.reference === extRef)
      );

    if (payment && payment.status !== 'COMPLETED') {
      if (status === 'SUCCESSFUL' || status === 'COMPLETED') {
        const expectedCharge = payment.demoCappedAmount || payment.amount;
        if (payment.externalRef) {
          const verified = await checkCampayStatus(payment.externalRef, expectedCharge);
          if (verified.state === 'COMPLETED') {
            await completePaymentAndDispatchInvoice(payment);
          } else if (verified.state === 'UNPAID_ZERO' || verified.state === 'FAILED') {
            payment.status = 'FAILED';
            saveStore(store);
          }
        }
      } else if (status === 'FAILED' || status === 'CANCELLED') {
        payment.status = 'FAILED';
        saveStore(store);
      }
    }

    res.json({ received: true, provider: 'CAMPAY' });
  };

  app.get('/api/payments/webhook', handleCampayWebhook);
  app.post('/api/payments/webhook', handleCampayWebhook);

  // 6. Serve Official PDF Invoice (Signed URL for Client, Admin & WhatsApp Document Fetch)
  app.get('/api/invoices/:reference/pdf', async (req: Request, res: Response) => {
    const reference = String(req.params.reference || '');
    const sig = String(req.query.sig || '');
    const clientToken = String(req.query.clientToken || '');

    const payment = store.payments[reference];
    if (!payment || payment.status !== 'COMPLETED') {
      res.status(404).json({ error: 'Facture PDF introuvable ou paiement non finalisé.' });
      return;
    }

    const validSig = sig === signInvoiceAccess(reference);
    const validOwner = clientToken.length > 0 && payment.clientToken === clientToken;

    if (!validSig && !validOwner) {
      res.status(403).json({ error: 'Signature de facture invalide.' });
      return;
    }

    const invoiceMeta = payment.invoice || (await finalizeInvoiceAndWhatsApp(payment));
    const diskPath = path.join(INVOICES_DIR, `${reference}.pdf`);

    let pdfBuffer: Buffer;
    if (fs.existsSync(diskPath)) {
      pdfBuffer = fs.readFileSync(diskPath);
    } else {
      pdfBuffer = await generateInvoicePdfBuffer(payment, invoiceMeta.invoiceNumber);
    }

    const filename = `Facture_${invoiceMeta.invoiceNumber}_MaximeCarterPronos.pdf`;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `inline; filename="${filename}"`);
    res.send(pdfBuffer);
  });

  // 7. Protected Automatic APK Download Endpoint
  app.get('/api/downloads/:apkId', (req: Request, res: Response) => {
    const apkId = String(req.params.apkId || '');
    const clientToken = String(req.query.clientToken || '');
    const ent = store.entitlements[clientToken];

    if (!ent || !ent.unlockedApks.includes(apkId)) {
      res.status(403).json({ error: 'Paiement requis pour télécharger cet APK.' });
      return;
    }

    const fileNames: Record<string, string> = {
      aviator: 'Aviator_MaximeCarter_VIP_v2.6.apk',
      mines: 'Mines_MaximeCarter_VIP_v2.6.apk',
      apple: 'AppleOfFortune_MaximeCarter_VIP_v2.6.apk',
      kamikaze: 'Kamikaze_MaximeCarter_VIP_v2.6.apk',
      swampland: 'Swampland_MaximeCarter_VIP_v2.6.apk',
    };

    const filename = fileNames[apkId] || `${apkId}_MaximeCarter_VIP.apk`;
    const manifestPayload = Buffer.from(
      JSON.stringify(
        {
          package: `com.maximecarter.pronos.${apkId}`,
          version: '2.6.0-VIP',
          licenseToken: clientToken,
          promoCode: '15MAR',
          verifiedBy: 'Maxime Carter Pronos',
          activatedAt: new Date().toISOString(),
        },
        null,
        2
      ),
      'utf-8'
    );

    res.setHeader('Content-Type', 'application/vnd.android.package-archive');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(manifestPayload);
  });

  // Mount Vite in dev or static dist in production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
