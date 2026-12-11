import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Lock,
  Mail,
  Check,
  AlertCircle,
  Loader2,
  LogOut,
  FileText,
  Download,
  Smartphone,
  ShieldCheck,
  RefreshCw,
  Eye,
  EyeOff,
  ExternalLink,
} from 'lucide-react';
import { CONTACT_INFO, PROMO_CODE } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';
import type { LanguageCode } from '../i18n/translations';
import type { AuthenticatedClient, EntitlementState } from '../types';
import type { User } from 'firebase/auth';
import {
  auth,
  googleProvider,
  signInWithPopup,
  confirmPasswordReset,
  verifyPasswordResetCode,
  signOut,
  fetchUserProfileFromFirestore,
  syncUserProfileToFirestore,
} from '../firebase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenVip: () => void;
  onOpenFiles: () => void;
  currentClientToken: string;
  currentUser: AuthenticatedClient | null;
  entitlement: EntitlementState;
  initialResetParams?: { email?: string; token?: string; oobCode?: string } | null;
  onClearResetParams?: () => void;
  onAuthSession: (
    user: AuthenticatedClient,
    sessionToken: string,
    entitlement: EntitlementState
  ) => void;
  onLogout: () => void;
}

interface DirectEmailPreviewData {
  senderName: string;
  senderEmail: string;
  subject: string;
  logoUrl: string;
  sloganPrimary: string;
  sloganSecondary: string;
  resetLink: string;
  email: string;
}

const AUTH_EXTRA_TEXT: Record<
  LanguageCode,
  {
    emailLabel: string;
    whatsappLabel: string;
    forgotPasswordLink: string;
    forgotTitle: string;
    forgotSub: string;
    sendResetBtn: string;
    linkSentTitle: string;
    linkSentSub: string;
    senderLabel: string;
    subjectLabel: string;
    recipientLabel: string;
    resetEmailCta: string;
    openResetLinkNewTab: string;
    linkSentSteps: [string, string, string];
    resendBtn: string;
    resendWaitPrefix: string;
    resetTitle: string;
    resetSub: string;
    newPasswordLabel: string;
    confirmResetBtn: string;
    backToLogin: string;
    googleBtn: string;
    logoutBtn: string;
    invoicesHeader: string;
    noInvoices: string;
    downloadPdf: string;
    passwordUpdated: string;
    wrongCredentials: string;
    emailInUse: string;
    invalidResetLink: string;
  }
> = {
  fr: {
    emailLabel: 'Adresse e-mail du compte',
    whatsappLabel: 'Numéro WhatsApp (pour recevoir vos factures PDF)',
    forgotPasswordLink: 'Mot de passe oublié ?',
    forgotTitle: 'Mot de passe oublié',
    forgotSub:
      'Saisissez l’adresse e-mail de votre compte pour recevoir votre e-mail officiel Maxime Carter Pronos avec le lien de réinitialisation.',
    sendResetBtn: 'Envoyer l’e-mail de réinitialisation',
    linkSentTitle: 'E-mail de réinitialisation prêt !',
    linkSentSub: 'E-mail officiel envoyé au nom de Maxime Carter Pronos pour :',
    senderLabel: 'De',
    recipientLabel: 'À',
    subjectLabel: 'Objet',
    resetEmailCta: 'Réinitialiser mon mot de passe',
    openResetLinkNewTab: 'Ouvrir le lien direct de réinitialisation',
    linkSentSteps: [
      '1. Ouvrez l’e-mail envoyé par « Maxime Carter Pronos » (vérifiez aussi les Spams / Promotions).',
      '2. Cliquez sur le bouton doré « Réinitialiser mon mot de passe » (valable 2 heures).',
      '3. Saisissez votre nouveau mot de passe : il écrase immédiatement l’ancien dans la base de données.',
    ],
    resendBtn: 'Générer un nouveau lien',
    resendWaitPrefix: 'Nouveau lien disponible dans',
    resetTitle: 'Nouveau mot de passe',
    resetSub:
      'Choisissez votre nouveau mot de passe. Il écrasera immédiatement votre ancien mot de passe dans la base de données pour vos prochaines connexions.',
    newPasswordLabel: 'Nouveau mot de passe (min. 6 caractères)',
    confirmResetBtn: 'Écraser l’ancien et enregistrer le nouveau mot de passe',
    backToLogin: '← Retour à la connexion',
    googleBtn: 'Continuer avec Google',
    logoutBtn: 'Se déconnecter',
    invoicesHeader: 'Mes Factures PDF validées',
    noInvoices: 'Aucune facture PDF enregistrée pour le moment.',
    downloadPdf: 'Facture PDF',
    passwordUpdated: 'Nouveau mot de passe enregistré dans la base de données !',
    wrongCredentials: 'Mot de passe incorrect ou compte introuvable. Accès au compte refusé.',
    emailInUse:
      'Un compte existe déjà avec cet e-mail. Connectez-vous ou cliquez sur « Mot de passe oublié ? ».',
    invalidResetLink:
      'Ce lien a déjà été utilisé ou a expiré. Demandez un nouveau lien ci-dessous.',
  },
  en: {
    emailLabel: 'Account email address',
    whatsappLabel: 'WhatsApp number (for automatic PDF invoices)',
    forgotPasswordLink: 'Forgot password?',
    forgotTitle: 'Reset Password',
    forgotSub:
      'Enter your account email to receive your official Maxime Carter Pronos password reset email.',
    sendResetBtn: 'Send password reset email',
    linkSentTitle: 'Reset email sent!',
    linkSentSub: 'Official email dispatched from Maxime Carter Pronos to:',
    senderLabel: 'From',
    recipientLabel: 'To',
    subjectLabel: 'Subject',
    resetEmailCta: 'Reset my password',
    openResetLinkNewTab: 'Open direct reset link',
    linkSentSteps: [
      '1. Open the email from "Maxime Carter Pronos" (check Spam / Promotions if needed).',
      '2. Click the gold "Reset my password" button (valid for 2 hours).',
      '3. Enter your new password to permanently overwrite your old password in the database.',
    ],
    resendBtn: 'Send a new link',
    resendWaitPrefix: 'Resend available in',
    resetTitle: 'Set New Password',
    resetSub:
      'Choose your new password. It will immediately overwrite your old password in the database.',
    newPasswordLabel: 'New password (min. 6 chars)',
    confirmResetBtn: 'Overwrite old & save new password',
    backToLogin: '← Back to sign in',
    googleBtn: 'Continue with Google',
    logoutBtn: 'Sign out',
    invoicesHeader: 'My Validated PDF Invoices',
    noInvoices: 'No PDF invoices recorded yet.',
    downloadPdf: 'PDF Invoice',
    passwordUpdated: 'New password saved in the database!',
    wrongCredentials: 'Incorrect password or account not found. Access denied.',
    emailInUse: 'An account already exists with this email. Please sign in or reset your password.',
    invalidResetLink: 'This reset link was already used or expired. Request a new link.',
  },
  es: {
    emailLabel: 'Correo electrónico de la cuenta',
    whatsappLabel: 'Número de WhatsApp (para facturas PDF automáticas)',
    forgotPasswordLink: '¿Olvidaste tu contraseña?',
    forgotTitle: 'Recuperar contraseña',
    forgotSub:
      'Ingresa el correo de tu cuenta para recibir el correo oficial de Maxime Carter Pronos con el enlace de restablecimiento.',
    sendResetBtn: 'Enviar correo de restablecimiento',
    linkSentTitle: '¡Correo de restablecimiento enviado!',
    linkSentSub: 'Correo oficial enviado por Maxime Carter Pronos a:',
    senderLabel: 'De',
    recipientLabel: 'Para',
    subjectLabel: 'Asunto',
    resetEmailCta: 'Restablecer mi contraseña',
    openResetLinkNewTab: 'Abrir enlace directo',
    linkSentSteps: [
      '1. Abre el correo enviado por « Maxime Carter Pronos » (revisa también Spam).',
      '2. Haz clic en el botón dorado « Restablecer mi contraseña » (válido 2 horas).',
      '3. Escribe tu nueva contraseña para reemplazar la anterior en la base de datos.',
    ],
    resendBtn: 'Reenviar enlace',
    resendWaitPrefix: 'Reenvío disponible en',
    resetTitle: 'Nueva contraseña',
    resetSub:
      'Introduce tu nueva contraseña para reemplazar inmediatamente la contraseña anterior en la base de datos.',
    newPasswordLabel: 'Nueva contraseña (mín. 6 caracteres)',
    confirmResetBtn: 'Guardar nueva contraseña',
    backToLogin: '← Volver a iniciar sesión',
    googleBtn: 'Continuar con Google',
    logoutBtn: 'Cerrar sesión',
    invoicesHeader: 'Mis Facturas PDF validadas',
    noInvoices: 'Aún no hay facturas PDF registradas.',
    downloadPdf: 'Factura PDF',
    passwordUpdated: '¡Nueva contraseña guardada en la base de datos!',
    wrongCredentials: 'Contraseña incorrecta o cuenta no encontrada. Acceso denegado.',
    emailInUse: 'Ya existe una cuenta con este correo. Inicia sesión o recupera tu contraseña.',
    invalidResetLink: 'Este enlace ya fue utilizado o expiró. Solicita un nuevo enlace.',
  },
  it: {
    emailLabel: 'Indirizzo e-mail dell’account',
    whatsappLabel: 'Numero WhatsApp (per ricevere fatture PDF)',
    forgotPasswordLink: 'Password dimenticata?',
    forgotTitle: 'Recupera password',
    forgotSub:
      'Inserisci la tua e-mail per ricevere il messaggio ufficiale Maxime Carter Pronos con il link di ripristino.',
    sendResetBtn: 'Invia e-mail di ripristino',
    linkSentTitle: 'E-mail di ripristino inviata!',
    linkSentSub: 'Messaggio ufficiale inviato da Maxime Carter Pronos a:',
    senderLabel: 'Da',
    recipientLabel: 'A',
    subjectLabel: 'Oggetto',
    resetEmailCta: 'Reimposta la mia password',
    openResetLinkNewTab: 'Apri link diretto',
    linkSentSteps: [
      '1. Apri l’e-mail inviata da « Maxime Carter Pronos » (controlla anche Spam).',
      '2. Clicca sul pulsante dorato « Reimposta la mia password » (valido 2 ore).',
      '3. Inserisci la nuova password per sovrascrivere quella precedente nel database.',
    ],
    resendBtn: 'Invia un nuovo link',
    resendWaitPrefix: 'Nuovo invio tra',
    resetTitle: 'Nuova password',
    resetSub:
      'Inserisci la nuova password per sovrascrivere immediatamente la vecchia password nel database.',
    newPasswordLabel: 'Nuova password (min. 6 caratteri)',
    confirmResetBtn: 'Salva nuova password',
    backToLogin: '← Torna al login',
    googleBtn: 'Continua con Google',
    logoutBtn: 'Disconnetti',
    invoicesHeader: 'Le mie Fatture PDF',
    noInvoices: 'Nessuna fattura PDF registrata.',
    downloadPdf: 'Fattura PDF',
    passwordUpdated: 'Nuova password salvata nel database!',
    wrongCredentials: 'Password errata o account inesistente. Accesso negato.',
    emailInUse: 'Esiste già un account con questa e-mail. Accedi o reimposta la password.',
    invalidResetLink: 'Questo link è già stato usato o è scaduto. Richiedi un nuovo link.',
  },
  zh: {
    emailLabel: '账户电子邮箱',
    whatsappLabel: 'WhatsApp 号码（用于自动接收 PDF 发票）',
    forgotPasswordLink: '忘记密码？',
    forgotTitle: '找回密码',
    forgotSub: '输入您的账户邮箱，接收来自 Maxime Carter Pronos 官方品牌的密码重置邮件。',
    sendResetBtn: '发送重置邮件',
    linkSentTitle: '密码重置邮件已发送！',
    linkSentSub: 'Maxime Carter Pronos 官方重置邮件已发送至：',
    senderLabel: '发件人',
    recipientLabel: '收件人',
    subjectLabel: '主题',
    resetEmailCta: '立即重置我的密码',
    openResetLinkNewTab: '打开直接重置链接',
    linkSentSteps: [
      '1. 打开来自“Maxime Carter Pronos”的邮件（请同时检查垃圾箱）。',
      '2. 点击金色“立即重置我的密码”按钮（2 小时内有效）。',
      '3. 输入新密码，系统将立即在数据库中覆盖旧密码。',
    ],
    resendBtn: '重新发送链接',
    resendWaitPrefix: '可重新发送倒计时',
    resetTitle: '设置新密码',
    resetSub: '请输入您的新密码，提交后将在数据库中永久覆盖旧密码。',
    newPasswordLabel: '新密码（至少 6 位）',
    confirmResetBtn: '覆盖旧密码并保存新密码',
    backToLogin: '← 返回登录',
    googleBtn: '使用 Google 账号登录',
    logoutBtn: '退出登录',
    invoicesHeader: '我的已验证 PDF 发票',
    noInvoices: '暂无 PDF 发票记录。',
    downloadPdf: '下载 PDF',
    passwordUpdated: '新密码已成功写入数据库！',
    wrongCredentials: '密码错误或账户不存在，拒绝访问。',
    emailInUse: '该邮箱已注册账户，请直接登录或点击忘记密码。',
    invalidResetLink: '此重置链接已使用或已过期，请重新获取。',
  },
  pt: {
    emailLabel: 'E-mail da conta',
    whatsappLabel: 'Número WhatsApp (para faturas PDF automáticas)',
    forgotPasswordLink: 'Esqueceu a palavra-passe?',
    forgotTitle: 'Recuperar palavra-passe',
    forgotSub:
      'Introduza o seu e-mail para receber o e-mail oficial Maxime Carter Pronos com o link de reposição.',
    sendResetBtn: 'Enviar e-mail de reposição',
    linkSentTitle: 'E-mail de reposição enviado!',
    linkSentSub: 'E-mail oficial enviado por Maxime Carter Pronos para:',
    senderLabel: 'De',
    recipientLabel: 'Para',
    subjectLabel: 'Assunto',
    resetEmailCta: 'Repor a minha palavra-passe',
    openResetLinkNewTab: 'Abrir link direto',
    linkSentSteps: [
      '1. Abra o e-mail enviado por « Maxime Carter Pronos » (verifique também Spam).',
      '2. Clique no botão dourado « Repor a minha palavra-passe » (válido por 2 horas).',
      '3. Defina a nova palavra-passe para substituir imediatamente a antiga na base de dados.',
    ],
    resendBtn: 'Reenviar novo link',
    resendWaitPrefix: 'Novo envio disponível em',
    resetTitle: 'Nova palavra-passe',
    resetSub:
      'Escolha a sua nova palavra-passe para substituir imediatamente a antiga na base de dados.',
    newPasswordLabel: 'Nova palavra-passe (mín. 6 caracteres)',
    confirmResetBtn: 'Guardar nova palavra-passe',
    backToLogin: '← Voltar ao login',
    googleBtn: 'Continuar com Google',
    logoutBtn: 'Terminar sessão',
    invoicesHeader: 'Minhas Faturas PDF',
    noInvoices: 'Nenhuma fatura PDF registada ainda.',
    downloadPdf: 'Fatura PDF',
    passwordUpdated: 'Nova palavra-passe guardada na base de dados!',
    wrongCredentials: 'Palavra-passe incorreta ou conta inexistente. Acesso recusado.',
    emailInUse: 'Já existe uma conta com este e-mail. Inicie sessão ou recupere a palavra-passe.',
    invalidResetLink: 'Este link já foi utilizado ou expirou. Peça um novo link.',
  },
  ar: {
    emailLabel: 'البريد الإلكتروني للحساب',
    whatsappLabel: 'رقم واتساب (لاستلام فواتير PDF تلقائياً)',
    forgotPasswordLink: 'نسيت كلمة المرور؟',
    forgotTitle: 'استعادة كلمة المرور',
    forgotSub:
      'أدخل بريدك الإلكتروني لاستلام رسالة رسمية من Maxime Carter Pronos تحتوي على رابط إعادة التعيين.',
    sendResetBtn: 'إرسال بريد إعادة التعيين',
    linkSentTitle: 'تم إرسال بريد إعادة التعيين!',
    linkSentSub: 'تم إرسال رسالة رسمية باسم Maxime Carter Pronos إلى:',
    senderLabel: 'من',
    recipientLabel: 'إلى',
    subjectLabel: 'الموضوع',
    resetEmailCta: 'إعادة تعيين كلمة المرور',
    openResetLinkNewTab: 'فتح الرابط المباشر',
    linkSentSteps: [
      '1. افتح الرسالة المرسلة باسم « Maxime Carter Pronos » (تحقق من Spam أيضاً).',
      '2. اضغط على الزر الذهبي « إعادة تعيين كلمة المرور » (صالح لمدة ساعتين).',
      '3. أدخل كلمة المرور الجديدة ليتم استبدال القديمة فوراً في قاعدة البيانات.',
    ],
    resendBtn: 'إعادة إرسال الرابط',
    resendWaitPrefix: 'إعادة الإرسال متاحة بعد',
    resetTitle: 'تعيين كلمة مرور جديدة',
    resetSub: 'أدخل كلمة المرور الجديدة لاستبدال كلمة المرور القديمة فوراً في قاعدة البيانات.',
    newPasswordLabel: 'كلمة المرور الجديدة (6 أحرف على الأقل)',
    confirmResetBtn: 'حفظ كلمة المرور الجديدة',
    backToLogin: '→ العودة لتسجيل الدخول',
    googleBtn: 'المتابعة باستخدام Google',
    logoutBtn: 'تسجيل الخروج',
    invoicesHeader: 'فواتيري الرسمية بصيغة PDF',
    noInvoices: 'لا توجد فواتير PDF مسجلة حتى الآن.',
    downloadPdf: 'فاتورة PDF',
    passwordUpdated: 'تم حفظ كلمة المرور الجديدة في قاعدة البيانات!',
    wrongCredentials: 'كلمة المرور غير صحيحة أو الحساب غير موجود. تم رفض الدخول.',
    emailInUse: 'يوجد حساب مسجل بهذا البريد بالفعل. قم بتسجيل الدخول أو استعادة كلمة المرور.',
    invalidResetLink: 'هذا الرابط تم استخدامه مسبقاً أو انتهت صلاحيته. اطلب رابطاً جديداً.',
  },
  de: {
    emailLabel: 'Konto-E-Mail-Adresse',
    whatsappLabel: 'WhatsApp-Nummer (für automatische PDF-Rechnungen)',
    forgotPasswordLink: 'Passwort vergessen?',
    forgotTitle: 'Passwort zurücksetzen',
    forgotSub:
      'Gib deine E-Mail-Adresse ein, um die offizielle Maxime Carter Pronos E-Mail zum Zurücksetzen zu erhalten.',
    sendResetBtn: 'E-Mail zum Zurücksetzen senden',
    linkSentTitle: 'E-Mail zum Zurücksetzen gesendet!',
    linkSentSub: 'Offizielle E-Mail von Maxime Carter Pronos gesendet an:',
    senderLabel: 'Von',
    recipientLabel: 'An',
    subjectLabel: 'Betreff',
    resetEmailCta: 'Mein Passwort zurücksetzen',
    openResetLinkNewTab: 'Direkten Link öffnen',
    linkSentSteps: [
      '1. Öffne die E-Mail von „Maxime Carter Pronos“ (prüfe auch den Spam-Ordner).',
      '2. Klicke auf den goldenen Button „Mein Passwort zurücksetzen“ (2 Stunden gültig).',
      '3. Lege dein neues Passwort fest — das alte Passwort wird sofort in der Datenbank überschrieben.',
    ],
    resendBtn: 'Neuen Link senden',
    resendWaitPrefix: 'Erneut senden in',
    resetTitle: 'Neues Passwort festlegen',
    resetSub:
      'Gib dein neues Passwort ein, um das alte Passwort sofort in der Datenbank zu überschreiben.',
    newPasswordLabel: 'Neues Passwort (mind. 6 Zeichen)',
    confirmResetBtn: 'Neues Passwort speichern',
    backToLogin: '← Zurück zur Anmeldung',
    googleBtn: 'Weiter mit Google',
    logoutBtn: 'Abmelden',
    invoicesHeader: 'Meine PDF-Rechnungen',
    noInvoices: 'Noch keine PDF-Rechnungen vorhanden.',
    downloadPdf: 'PDF-Rechnung',
    passwordUpdated: 'Neues Passwort in der Datenbank gespeichert!',
    wrongCredentials: 'Falsches Passwort oder Konto nicht gefunden. Zugriff verweigert.',
    emailInUse:
      'Mit dieser E-Mail existiert bereits ein Konto. Bitte anmelden oder Passwort zurücksetzen.',
    invalidResetLink: 'Dieser Link wurde bereits verwendet oder ist abgelaufen.',
  },
};

type AuthView = 'LOGIN' | 'REGISTER' | 'FORGOT' | 'LINK_SENT' | 'RESET';

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onOpenVip,
  onOpenFiles,
  currentClientToken,
  currentUser,
  entitlement,
  initialResetParams,
  onClearResetParams,
  onAuthSession,
  onLogout,
}) => {
  const { lang, t } = useLanguage();
  const extra = AUTH_EXTRA_TEXT[lang];

  const [view, setView] = useState<AuthView>('LOGIN');
  const [email, setEmail] = useState('');
  const [whatsappPhone, setWhatsappPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [resetToken, setResetToken] = useState('');
  const [oobCode, setOobCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [verifyingLink, setVerifyingLink] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [loggedInSuccess, setLoggedInSuccess] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [directEmailCard, setDirectEmailCard] = useState<DirectEmailPreviewData | null>(null);

  const sendingResetRef = useRef(false);
  const verifiedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResendCooldown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendCooldown]);

  // Handle incoming direct reset URL (?resetEmail=...&resetToken=... or legacy ?oobCode=...)
  useEffect(() => {
    if (!isOpen || !initialResetParams) return;

    if (initialResetParams.email && initialResetParams.token) {
      const targetEmail = initialResetParams.email.trim().toLowerCase();
      const targetToken = initialResetParams.token.trim();
      const checkKey = `token:${targetEmail}:${targetToken}`;

      setEmail(targetEmail);
      setResetToken(targetToken);
      setOobCode('');
      setView('RESET');
      setErrorMsg('');
      setInfoMsg('');

      if (verifiedKeyRef.current !== checkKey) {
        verifiedKeyRef.current = checkKey;
        setVerifyingLink(true);
        fetch(
          `/api/auth/verify-reset-token?email=${encodeURIComponent(
            targetEmail
          )}&token=${encodeURIComponent(targetToken)}`
        )
          .then(async (res) => {
            const data = (await res.json()) as { valid?: boolean; error?: string };
            if (!res.ok || !data.valid) {
              setErrorMsg(data.error || extra.invalidResetLink);
            }
            setVerifyingLink(false);
          })
          .catch(() => {
            setVerifyingLink(false);
          });
      }
      return;
    }

    if (initialResetParams.oobCode) {
      const code = initialResetParams.oobCode;
      const checkKey = `oob:${code}`;
      setOobCode(code);
      setView('RESET');
      setErrorMsg('');
      setInfoMsg('');

      if (verifiedKeyRef.current !== checkKey) {
        verifiedKeyRef.current = checkKey;
        setVerifyingLink(true);
        verifyPasswordResetCode(auth, code)
          .then((verifiedEmail) => {
            setEmail(verifiedEmail.toLowerCase());
            setVerifyingLink(false);
          })
          .catch(() => {
            setOobCode('');
            if (onClearResetParams) onClearResetParams();
            setView('FORGOT');
            setErrorMsg(
              'Cet ancien lien générique n’est plus actif. Entrez votre e-mail ci-dessous pour utiliser le nouveau lien officiel Maxime Carter Pronos.'
            );
            setVerifyingLink(false);
          });
      }
    }
  }, [isOpen, initialResetParams, extra.invalidResetLink, onClearResetParams]);

  if (!isOpen) return null;

  const switchView = (next: AuthView) => {
    setView(next);
    setErrorMsg('');
    setInfoMsg('');
  };

  const establishBackendSessionFromFirebaseUser = async (
    fbUser: User,
    customWhatsapp?: string,
    customDisplayName?: string
  ) => {
    const idToken = await fbUser.getIdToken(true);
    const firestoreProfile = await fetchUserProfileFromFirestore(fbUser.uid);

    const res = await fetch('/api/auth/firebase-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        idToken,
        whatsappPhone: customWhatsapp?.trim() || undefined,
        displayName: customDisplayName?.trim() || undefined,
        currentClientToken,
        firestoreProfile,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Session serveur refusée.');
    }

    await syncUserProfileToFirestore({
      user: fbUser,
      clientToken: data.user.clientToken,
      whatsappPhone: data.user.whatsappPhone,
      entitlement: data.entitlement,
    }).catch(() => {});

    onAuthSession(data.user, data.sessionToken, data.entitlement);
    return data;
  };

  const handleLoginOrRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');
    setLoading(true);

    const cleanEmail = email.trim().toLowerCase();

    try {
      if (view === 'REGISTER') {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: cleanEmail,
            password,
            whatsappPhone: whatsappPhone.trim(),
            displayName: cleanEmail.split('@')[0] || 'Client',
            clientToken: currentClientToken,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          setErrorMsg(
            res.status === 409 ? extra.emailInUse : data.error || extra.wrongCredentials
          );
          setLoading(false);
          return;
        }

        onAuthSession(data.user, data.sessionToken, data.entitlement);
      } else {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: cleanEmail,
            password,
            currentClientToken,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          setErrorMsg(data.error || extra.wrongCredentials);
          setLoading(false);
          return;
        }

        onAuthSession(data.user, data.sessionToken, data.entitlement);
      }

      setLoading(false);
      setLoggedInSuccess(true);
      setPassword('');
      setTimeout(() => {
        setLoggedInSuccess(false);
        onClose();
      }, 950);
    } catch {
      setErrorMsg(extra.wrongCredentials);
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMsg('');
    setLoading(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (!cred.user.email) {
        setErrorMsg('Adresse e-mail Google non disponible.');
        setLoading(false);
        return;
      }

      await establishBackendSessionFromFirebaseUser(
        cred.user,
        undefined,
        cred.user.displayName || cred.user.email.split('@')[0]
      );

      setLoading(false);
      setLoggedInSuccess(true);
      setTimeout(() => {
        setLoggedInSuccess(false);
        onClose();
      }, 900);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (!msg.includes('popup-closed-by-user')) {
        setErrorMsg('Connexion Google interrompue.');
      }
      setLoading(false);
    }
  };

  const triggerResetEmailSend = async (targetEmail: string) => {
    if (sendingResetRef.current || resendCooldown > 0) return;
    sendingResetRef.current = true;
    setErrorMsg('');
    setInfoMsg('');
    setLoading(true);

    const cleanEmail = targetEmail.trim().toLowerCase();

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: cleanEmail,
          origin: window.location.origin,
        }),
      });

      const data = (await res.json()) as {
        sent?: boolean;
        error?: string;
        deliveryMode?: 'EMAIL_DELIVERED' | 'DIRECT_EMAIL_VIEW';
        senderName?: string;
        senderEmail?: string;
        subject?: string;
        logoUrl?: string;
        sloganPrimary?: string;
        sloganSecondary?: string;
        resetLink?: string;
        email?: string;
      };

      if (!res.ok) {
        setErrorMsg(data.error || 'Veuillez entrer une adresse e-mail valide.');
        setLoading(false);
        return;
      }

      if (data.deliveryMode === 'DIRECT_EMAIL_VIEW' && data.resetLink) {
        setDirectEmailCard({
          senderName: data.senderName || 'Maxime Carter Pronos',
          senderEmail: data.senderEmail || 'contact@maximecarterpronos.com',
          subject:
            data.subject ||
            'Réinitialisation de votre mot de passe — Maxime Carter Pronos',
          logoUrl: data.logoUrl || CONTACT_INFO.logo,
          sloganPrimary:
            data.sloganPrimary ||
            'Tips Club · Pronostics Football VIP & Marketplace APK Officiel',
          sloganSecondary:
            data.sloganSecondary ||
            'Sélections gratuites et analyses VIP publiées chaque jour — Discipline, transparence & coupons vérifiés',
          resetLink: data.resetLink,
          email: cleanEmail,
        });
        setResendCooldown(8);
      } else {
        setDirectEmailCard(null);
        setResendCooldown(30);
      }

      setView('LINK_SENT');
      setLoading(false);
    } catch {
      setErrorMsg('Impossible de générer le lien de réinitialisation. Vérifiez votre connexion.');
      setLoading(false);
    } finally {
      sendingResetRef.current = false;
    }
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await triggerResetEmailSend(email);
  };

  const handleOpenResetFromEmailCard = (linkUrl: string) => {
    try {
      const parsed = new URL(linkUrl, window.location.origin);
      const rEmail = parsed.searchParams.get('resetEmail') || email;
      const rToken = parsed.searchParams.get('resetToken') || '';
      if (rEmail && rToken) {
        setEmail(rEmail.toLowerCase());
        setResetToken(rToken);
        setOobCode('');
        setErrorMsg('');
        setInfoMsg('');
        setView('RESET');
        window.history.replaceState(
          {},
          '',
          `/?resetEmail=${encodeURIComponent(rEmail)}&resetToken=${encodeURIComponent(rToken)}`
        );
      }
    } catch {
      // Ignore
    }
  };

  const handleResetPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    const cleanEmail = email.trim().toLowerCase();

    try {
      if (oobCode && !resetToken) {
        await confirmPasswordReset(auth, oobCode, newPassword);
      } else {
        const res = await fetch('/api/auth/reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: cleanEmail,
            token: resetToken.trim(),
            newPassword,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          setErrorMsg(data.error || extra.invalidResetLink);
          setLoading(false);
          return;
        }
        onAuthSession(data.user, data.sessionToken, data.entitlement);
      }

      if (onClearResetParams) {
        onClearResetParams();
      } else {
        try {
          window.history.replaceState({}, '', window.location.pathname);
        } catch {
          // Ignore
        }
      }

      setOobCode('');
      setResetToken('');
      setNewPassword('');
      setDirectEmailCard(null);
      setInfoMsg(extra.passwordUpdated);
      setLoading(false);
      setLoggedInSuccess(true);
      setTimeout(() => {
        setLoggedInSuccess(false);
        onClose();
      }, 1200);
    } catch {
      setErrorMsg(extra.invalidResetLink);
      setLoading(false);
    }
  };

  const handleSignOutClick = async () => {
    await signOut(auth).catch(() => {});
    onLogout();
    onClose();
  };

  const completedTransactions = entitlement.transactions.filter(
    (tx) => tx.status === 'COMPLETED'
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
      <div className="relative w-full max-w-md max-h-[92vh] overflow-y-auto rounded-[24px] bg-[#121216] border border-white/12 p-6 sm:p-7 shadow-2xl text-zinc-100">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white bg-white/5 rounded-full transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {loggedInSuccess ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-14 h-14 bg-[#133826] text-[#4ade80] border border-[#22c55e]/40 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-extrabold text-white">
              {infoMsg || t.modals.auth.loginSuccessTitle}
            </h3>
            <p className="text-xs text-zinc-400">{t.modals.auth.loginSuccessSub}</p>
          </div>
        ) : view === 'RESET' ? (
          /* Direct Password Reset Form — Overwrites Old Password in Cloud Firestore */
          <div>
            <div className="flex items-center gap-3 mb-4 pe-8">
              <img
                src={CONTACT_INFO.logo}
                alt="Maxime Carter Pronos"
                className="w-11 h-11 rounded-xl object-cover border border-[#e5c158]/50 shrink-0"
              />
              <div className="min-w-0">
                <div className="text-sm font-extrabold text-white truncate" dir="ltr">
                  Maxime <span className="text-[#e5c158]">Carter Pronos</span>
                </div>
                <div className="text-[11px] text-zinc-400 truncate">{CONTACT_INFO.tagline}</div>
              </div>
            </div>

            <div className="mb-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#4ade80] block mb-1">
                {t.modals.auth.eyebrow}
              </span>
              <h3 className="text-2xl font-extrabold text-white tracking-tight">
                {extra.resetTitle}
              </h3>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{extra.resetSub}</p>
              {email && (
                <p className="text-xs font-mono text-[#e5c158] mt-1.5 truncate" dir="ltr">
                  {email}
                </p>
              )}
            </div>

            {verifyingLink ? (
              <div className="py-8 flex flex-col items-center justify-center gap-3 text-xs text-zinc-400">
                <Loader2 className="w-6 h-6 animate-spin text-[#e5c158]" />
                <span>Vérification sécurisée du lien...</span>
              </div>
            ) : (
              <form onSubmit={handleResetPasswordSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    {extra.newPasswordLabel}
                  </label>
                  <div className="relative" dir="ltr">
                    <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-[#0b0b0e] border border-white/12 rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#e5c158] transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                    >
                      {showNewPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/35 text-xs text-red-300 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 bg-[#e5c158] hover:bg-[#edd074] disabled:opacity-60 text-[#0c0c0e] font-extrabold text-xs rounded-full flex items-center justify-center gap-2 transition cursor-pointer text-center"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin shrink-0" />}
                  <span>{extra.confirmResetBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOobCode('');
                    setResetToken('');
                    if (onClearResetParams) onClearResetParams();
                    switchView('FORGOT');
                  }}
                  className="w-full text-center text-xs text-zinc-400 hover:text-white font-semibold pt-1 cursor-pointer"
                >
                  {extra.resendBtn}
                </button>
              </form>
            )}
          </div>
        ) : currentUser ? (
          /* Signed-in Member Profile & PDF Invoices View */
          <div className="space-y-5">
            <div className="pe-8">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#4ade80] inline-flex items-center gap-1.5 mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{t.modals.auth.eyebrow}</span>
              </span>
              <h3 className="text-xl font-extrabold text-white truncate">
                {currentUser.displayName}
              </h3>
              <p className="text-xs text-zinc-400 truncate" dir="ltr">
                {currentUser.email}
              </p>
              {currentUser.whatsappPhone && (
                <p className="text-[11px] text-[#e5c158] font-mono mt-0.5" dir="ltr">
                  WhatsApp : +{currentUser.whatsappPhone}
                </p>
              )}
            </div>

            {/* Entitlement Summary */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-2xl bg-[#0b0b0e] border border-white/10">
                <div className="text-[11px] text-zinc-400">Statut VIP</div>
                <div
                  className={`text-sm font-extrabold mt-0.5 ${
                    entitlement.vipActive ? 'text-[#4ade80]' : 'text-zinc-300'
                  }`}
                >
                  {entitlement.vipActive ? t.nav.vipActive : 'Standard'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenFiles();
                }}
                className="p-3 rounded-2xl bg-[#0b0b0e] border border-white/10 hover:border-[#e5c158]/40 text-start transition cursor-pointer"
              >
                <div className="text-[11px] text-zinc-400">{t.nav.myFiles}</div>
                <div className="text-sm font-extrabold text-[#e5c158] mt-0.5">
                  {entitlement.unlockedApks.length} APK
                </div>
              </button>
            </div>

            {/* Validated PDF Invoices List */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-200">
                <FileText className="w-3.5 h-3.5 text-[#e5c158]" />
                <span>{extra.invoicesHeader}</span>
              </div>

              {completedTransactions.length === 0 ? (
                <div className="p-4 rounded-2xl bg-[#0b0b0e] border border-white/10 text-xs text-zinc-500 text-center">
                  {extra.noInvoices}
                </div>
              ) : (
                <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                  {completedTransactions.map((tx) => {
                    const pdfHref =
                      tx.invoice?.pdfUrl ||
                      `/api/invoices/${encodeURIComponent(tx.reference)}/pdf?clientToken=${encodeURIComponent(
                        entitlement.clientToken
                      )}`;

                    return (
                      <div
                        key={tx.reference}
                        className="p-3 rounded-xl bg-[#0b0b0e] border border-white/10 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white truncate">{tx.title}</div>
                          <div className="text-[10.5px] text-zinc-400 font-mono" dir="ltr">
                            {tx.invoice?.invoiceNumber || tx.reference} ·{' '}
                            {tx.amount.toLocaleString('fr-FR')} FCFA
                          </div>
                        </div>
                        <a
                          href={pdfHref}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 rounded-full bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e] text-[11px] font-extrabold inline-flex items-center gap-1 shrink-0 transition"
                        >
                          <Download className="w-3 h-3" />
                          <span>{extra.downloadPdf}</span>
                        </a>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleSignOutClick}
              className="w-full py-2.5 px-4 rounded-full bg-[#191922] hover:bg-red-500/15 border border-white/12 hover:border-red-500/35 text-xs font-bold text-zinc-200 hover:text-red-300 flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{extra.logoutBtn}</span>
            </button>
          </div>
        ) : view === 'LINK_SENT' ? (
          /* Branded Maxime Carter Pronos Reset Email View */
          <div className="space-y-4">
            <div className="pe-8">
              <div className="w-10 h-10 rounded-full bg-[#133826] border border-[#22c55e]/40 text-[#4ade80] flex items-center justify-center mb-2.5">
                <Check className="w-5 h-5 stroke-[2.6]" />
              </div>
              <h3 className="text-xl font-extrabold text-white tracking-tight">
                {extra.linkSentTitle}
              </h3>
              <p className="text-xs text-zinc-400 mt-1">{extra.linkSentSub}</p>
              <p className="text-xs font-bold text-[#e5c158] font-mono mt-0.5 break-all" dir="ltr">
                {email.trim().toLowerCase()}
              </p>
            </div>

            {directEmailCard ? (
              /* Luxury Branded Maxime Carter Pronos Email Card (Logo + Slogan + Sender "Maxime Carter Pronos" + Working Reset Link) */
              <div className="rounded-2xl overflow-hidden border border-[#e5c158]/45 bg-[#0b0b0e] shadow-xl">
                {/* Email Envelope Metadata Header (Sender = Maxime Carter Pronos, NOT noreply) */}
                <div className="px-4 py-2.5 bg-[#16161d] border-b border-white/10 space-y-1 text-[11px]">
                  <div className="flex items-center justify-between gap-2" dir="ltr">
                    <span className="text-zinc-400">{extra.senderLabel} :</span>
                    <span className="font-extrabold text-[#e5c158] truncate">
                      {directEmailCard.senderName} &lt;{directEmailCard.senderEmail}&gt;
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2" dir="ltr">
                    <span className="text-zinc-400">{extra.recipientLabel} :</span>
                    <span className="text-zinc-200 font-mono truncate">
                      {directEmailCard.email}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-zinc-400 shrink-0">{extra.subjectLabel} :</span>
                    <span className="text-white font-semibold truncate">
                      {directEmailCard.subject}
                    </span>
                  </div>
                </div>

                {/* Gold Accent Bar */}
                <div className="h-1 bg-gradient-to-r from-[#b88928] via-[#e5c158] to-[#f5dc86]" />

                {/* Branded Email Body with Logo + Slogan + CTA */}
                <div className="p-4 text-center space-y-3 bg-[#101015]">
                  <img
                    src={CONTACT_INFO.logo}
                    alt="Maxime Carter Pronos"
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-[#e5c158] mx-auto shadow-md"
                  />
                  <div>
                    <div className="text-base font-extrabold text-white tracking-tight" dir="ltr">
                      Maxime <span className="text-[#e5c158]">Carter Pronos</span>
                    </div>
                    <div className="inline-block mt-1 px-3 py-0.5 rounded-full bg-[#261f10] border border-[#e5c158]/35 text-[10px] font-bold uppercase tracking-wide text-[#e5c158]">
                      {directEmailCard.sloganPrimary}
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-1.5 leading-snug">
                      {directEmailCard.sloganSecondary}
                    </p>
                  </div>

                  <div className="pt-1 pb-1">
                    <button
                      type="button"
                      onClick={() => handleOpenResetFromEmailCard(directEmailCard.resetLink)}
                      className="w-full py-3 px-5 rounded-full bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e] text-xs font-extrabold shadow-lg transition cursor-pointer"
                    >
                      {extra.resetEmailCta}
                    </button>
                  </div>

                  <a
                    href={directEmailCard.resetLink}
                    className="inline-flex items-center justify-center gap-1.5 text-[11px] text-[#e5c158] hover:underline font-semibold"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>{extra.openResetLinkNewTab}</span>
                  </a>

                  <div className="pt-2 border-t border-white/10 text-[10.5px] text-zinc-400">
                    Code Promo : <strong className="text-[#e5c158]">{PROMO_CODE}</strong> ·{' '}
                    <a
                      href={CONTACT_INFO.whatsappChannelUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#34d399] font-bold hover:underline"
                    >
                      Chaîne WhatsApp Officielle
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-[#0b0b0e] border border-white/10 space-y-2 text-xs text-zinc-300 leading-relaxed">
                <div className="flex items-center gap-2.5 pb-2 mb-1 border-b border-white/10">
                  <img
                    src={CONTACT_INFO.logo}
                    alt="Maxime Carter Pronos"
                    className="w-9 h-9 rounded-lg object-cover border border-[#e5c158]/50 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-white">
                      {extra.senderLabel} :{' '}
                      <span className="text-[#e5c158]">Maxime Carter Pronos</span>
                    </div>
                    <div className="text-[10.5px] text-zinc-400 truncate">
                      {CONTACT_INFO.tagline}
                    </div>
                  </div>
                </div>
                {extra.linkSentSteps.map((step, i) => (
                  <p key={i}>{step}</p>
                ))}
              </div>
            )}

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/35 text-xs text-red-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <button
                type="button"
                disabled={resendCooldown > 0 || loading}
                onClick={() => void triggerResetEmailSend(email)}
                className="w-full py-2.5 px-4 rounded-full bg-[#18181f] hover:bg-[#22222c] disabled:opacity-50 border border-white/10 text-xs font-semibold text-zinc-300 flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                <span>
                  {resendCooldown > 0
                    ? `${extra.resendWaitPrefix} ${resendCooldown}s`
                    : extra.resendBtn}
                </span>
              </button>

              <button
                type="button"
                onClick={() => switchView('LOGIN')}
                className="w-full text-center text-xs text-zinc-400 hover:text-white font-semibold pt-1 cursor-pointer"
              >
                {extra.backToLogin}
              </button>
            </div>
          </div>
        ) : view === 'FORGOT' ? (
          /* Forgot Password Email Form */
          <div>
            <div className="flex items-center gap-3 mb-4 pe-8">
              <img
                src={CONTACT_INFO.logo}
                alt="Maxime Carter Pronos"
                className="w-11 h-11 rounded-xl object-cover border border-[#e5c158]/50 shrink-0"
              />
              <div className="min-w-0">
                <div className="text-sm font-extrabold text-white truncate" dir="ltr">
                  Maxime <span className="text-[#e5c158]">Carter Pronos</span>
                </div>
                <div className="text-[11px] text-zinc-400 truncate">{CONTACT_INFO.tagline}</div>
              </div>
            </div>

            <div className="mb-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158] block mb-1">
                {t.modals.auth.eyebrow}
              </span>
              <h3 className="text-2xl font-extrabold text-white tracking-tight">
                {extra.forgotTitle}
              </h3>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{extra.forgotSub}</p>
            </div>

            <form onSubmit={handleForgotSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  {extra.emailLabel}
                </label>
                <div className="relative" dir="ltr">
                  <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="exemple@email.com"
                    className="w-full bg-[#0b0b0e] border border-white/12 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#e5c158] transition"
                  />
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/35 text-xs text-red-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || resendCooldown > 0}
                className="w-full py-3 bg-[#e5c158] hover:bg-[#edd074] disabled:opacity-60 text-[#0c0c0e] font-extrabold text-xs rounded-full flex items-center justify-center gap-2 transition cursor-pointer"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>
                  {resendCooldown > 0
                    ? `${extra.resendWaitPrefix} ${resendCooldown}s`
                    : extra.sendResetBtn}
                </span>
              </button>

              <button
                type="button"
                onClick={() => switchView('LOGIN')}
                className="w-full text-center text-xs text-zinc-400 hover:text-white font-semibold pt-1 cursor-pointer"
              >
                {extra.backToLogin}
              </button>
            </form>
          </div>
        ) : (
          /* Standard Login & Register Tabs */
          <div>
            <div className="mb-5 pe-8">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158] block mb-1">
                {t.modals.auth.eyebrow}
              </span>
              <h3 className="text-2xl font-extrabold text-white tracking-tight">
                {view === 'LOGIN' ? t.modals.auth.loginTitle : t.modals.auth.registerTitle}
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                {view === 'LOGIN' ? t.modals.auth.loginSub : t.modals.auth.registerSub}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-1 p-1 bg-[#0b0b0e] rounded-full border border-white/10 mb-5">
              <button
                type="button"
                onClick={() => switchView('LOGIN')}
                className={`py-2 text-xs font-bold rounded-full transition cursor-pointer ${
                  view === 'LOGIN' ? 'bg-[#e5c158] text-[#0c0c0e]' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {t.modals.auth.loginTitle}
              </button>
              <button
                type="button"
                onClick={() => switchView('REGISTER')}
                className={`py-2 text-xs font-bold rounded-full transition cursor-pointer ${
                  view === 'REGISTER'
                    ? 'bg-[#e5c158] text-[#0c0c0e]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {t.modals.auth.registerTitle}
              </button>
            </div>

            <form onSubmit={handleLoginOrRegister} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  {extra.emailLabel}
                </label>
                <div className="relative" dir="ltr">
                  <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="exemple@email.com"
                    className="w-full bg-[#0b0b0e] border border-white/12 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#e5c158] transition"
                  />
                </div>
              </div>

              {view === 'REGISTER' && (
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    {extra.whatsappLabel}
                  </label>
                  <div className="relative" dir="ltr">
                    <Smartphone className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={whatsappPhone}
                      onChange={(e) => setWhatsappPhone(e.target.value.replace(/[^\d+]/g, ''))}
                      placeholder="671234567"
                      className="w-full bg-[#0b0b0e] border border-white/12 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#e5c158] transition"
                    />
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-zinc-300">
                    {t.modals.auth.passwordLabel}
                  </label>
                  {view === 'LOGIN' && (
                    <button
                      type="button"
                      onClick={() => switchView('FORGOT')}
                      className="text-[11px] font-bold text-[#e5c158] hover:underline cursor-pointer"
                    >
                      {extra.forgotPasswordLink}
                    </button>
                  )}
                </div>
                <div className="relative" dir="ltr">
                  <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#0b0b0e] border border-white/12 rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#e5c158] transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {view === 'REGISTER' && (
                <div className="p-3 bg-[#191610] border border-[#e5c158]/30 rounded-xl text-xs text-[#e5c158]">
                  {t.modals.auth.recommendedPromo} <strong>{PROMO_CODE}</strong>
                </div>
              )}

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/35 text-xs text-red-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-[#e5c158] hover:bg-[#edd074] disabled:opacity-60 text-[#0c0c0e] font-extrabold text-xs rounded-full flex items-center justify-center gap-2 transition cursor-pointer"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>
                  {view === 'LOGIN' ? t.modals.auth.loginTitle : t.modals.auth.createAccountBtn}
                </span>
              </button>
            </form>

            <div className="mt-3">
              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleLogin}
                className="w-full py-2.5 px-4 rounded-full bg-[#18181f] hover:bg-[#22222c] border border-white/12 text-xs font-semibold text-white flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <span>G</span>
                <span>{extra.googleBtn}</span>
              </button>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 text-center text-xs text-zinc-400">
              <span>{t.modals.auth.notVipYet} </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenVip();
                }}
                className="text-[#e5c158] font-bold hover:underline cursor-pointer"
              >
                {t.modals.auth.chooseVipPlan}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
