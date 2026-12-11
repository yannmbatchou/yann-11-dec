export interface TicketSlip {
  id: string;
  image: string;
  type: 'Simple' | 'Combiné';
  date: string;
  competition: string;
  ticketNumber: string;
  cotes: number | string;
  mise: string;
  gains: string;
  status: 'Payé' | 'Gagné' | 'En cours';
  eventsCount?: number;
  highlightMatch?: string;
  details?: string;
}

export interface Bookmaker {
  id: string;
  name: string;
  tag?: string;
  bonus: string;
  promoCode: string;
  url: string;
  logoBg: string;
  accentColor: string;
  logoText: string;
  logoImage?: string;
  isPopular?: boolean;
}

export interface ApkGame {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  amountFcfa: number;
  oldPrice: string;
  isCombo?: boolean;
  tag?: string;
  icon: string;
  logoImage?: string;
  description: string;
  features: string[];
}

export interface VipPlan {
  id: string;
  title: string;
  price: string;
  amountFcfa: number;
  period: string;
  isPopular?: boolean;
  features: string[];
}

export interface InvoiceInfo {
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

export interface PaymentRecordClient {
  reference: string;
  externalRef?: string;
  paymentLink?: string;
  demoCappedAmount?: number;
  itemId: string;
  itemType: 'vip' | 'apk';
  title: string;
  amount: number;
  operator: 'MTN' | 'ORANGE';
  payerPhone: string;
  clientWhatsapp?: string;
  userEmail?: string;
  status: 'USSD_PUSH_SENT' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  gateway?: 'CAMPAY' | 'CAMPAY_STANDBY';
  ussdCode?: string;
  createdAt: number;
  completedAt?: number;
  invoice?: InvoiceInfo;
}

export interface EntitlementState {
  clientToken: string;
  vipActive: boolean;
  vipPlanId: string | null;
  vipPlanTitle: string | null;
  vipExpiresAt: string | null;
  unlockedApks: string[];
  transactions: PaymentRecordClient[];
}

export interface AuthenticatedClient {
  id: string;
  email: string;
  displayName: string;
  whatsappPhone: string;
  clientToken: string;
  firebaseUid?: string;
}
