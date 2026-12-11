export type LanguageCode = 'fr' | 'en' | 'es' | 'it' | 'zh' | 'pt' | 'ar' | 'de';

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeName: string;
  shortCode: string;
  flag: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'fr', label: 'Français', nativeName: 'Français', shortCode: 'FR', flag: '🇫🇷', dir: 'ltr' },
  { code: 'en', label: 'Anglais', nativeName: 'English', shortCode: 'EN', flag: '🇬🇧', dir: 'ltr' },
  { code: 'es', label: 'Espagnol', nativeName: 'Español', shortCode: 'ES', flag: '🇪🇸', dir: 'ltr' },
  { code: 'it', label: 'Italien', nativeName: 'Italiano', shortCode: 'IT', flag: '🇮🇹', dir: 'ltr' },
  { code: 'zh', label: 'Chinois', nativeName: '中文', shortCode: 'ZH', flag: '🇨🇳', dir: 'ltr' },
  { code: 'pt', label: 'Portugais', nativeName: 'Português', shortCode: 'PT', flag: '🇵🇹', dir: 'ltr' },
  { code: 'ar', label: 'Arabe', nativeName: 'العربية', shortCode: 'AR', flag: '🇸🇦', dir: 'rtl' },
  { code: 'de', label: 'Allemand', nativeName: 'Deutsch', shortCode: 'DE', flag: '🇩🇪', dir: 'ltr' },
];

export interface SiteTranslations {
  nav: {
    home: string;
    dailySlip: string;
    winningPicks: string;
    subscriptions: string;
    marketplace: string;
    bookmakers: string;
    contact: string;
    myFiles: string;
    login: string;
    connectedAs: string;
    becomeVip: string;
    vipActive: string;
    viewVipPicks: string;
    officialPromoLabel: string;
    copy: string;
    unlockedLabel: string;
    languageLabel: string;
  };
  ticker: {
    crashLuckyJet: string;
    partnerBookmakersCode: string;
    publicArchives: string;
    playResponsibly: string;
    photoSlip: string;
  };
  hero: {
    liveBadge: string;
    subtitleLine: string;
    description: string;
    vipUnlockedBtn: string;
    becomeVipBtn: string;
    dailySlipBtn: string;
    marketplaceBtn: string;
    bookmakersBtn: string;
    statsHeader: string;
    winRate: string;
    betsWon: string;
    bestStreak: string;
    netRoi: string;
    statsSummary: string;
    verifyLineByLine: string;
  };
  coupons: {
    eyebrow: string;
    title: string;
    verticalWallBtn: string;
    alignedViewBtn: string;
    paidBadge: string;
    eventsWord: string;
    oddsWord: string;
    stakeWord: string;
    prevAria: string;
    nextAria: string;
  };
  matchs: {
    liveBadge: string;
    title: string;
    subtitle: string;
    seeAll: string;
    accumulator: string;
    eventsCount: string;
    completedCount: string;
    oddsLabel: string;
    stakeLabel: string;
    potentialWinnings: string;
    statusLabel: string;
    acceptedStatus: string;
    uclLeague: string;
    pick1: string;
    pick2: string;
    copiedFreeNumber: string;
    copyFreeNumber: string;
    unlockVipTitle: string;
    unlockVipBtn: string;
    vipAutoUnlockedBanner: string;
    vipComboBadge: string;
    vipTicketHeader: string;
    vipHighConfidence: string;
    vipPotentialLabel: string;
    vipPick1: string;
    vipPick2: string;
    vipPick3: string;
    vipCodeCopied: string;
    copyVipCode: string;
    betOn: string;
    vipTelegramChannel: string;
  };
  bot: {
    eyebrow: string;
    title: string;
    subtitle: string;
    recalculateBtn: string;
    reliability: string;
    lockedTitle: string;
    lockedDesc: string;
    unlockWithMomoBtn: string;
    confidenceLabel: string;
    oddsLabel: string;
    optimalPick: string;
    analysisLabel: string;
    officialPromoInfo: string;
    selectionCopied: string;
    copyBotPick: string;
    calcEyebrow: string;
    calcTitle: string;
    totalCombinedOdds: string;
    simulatedStake: string;
    potentialGain: string;
    betOnWithCode: string;
    unlockAllVipSignals: string;
    strategies: {
      safe: {
        name: string;
        badge: string;
        desc: string;
        oddsTarget: string;
        m1Pred: string;
        m1Reason: string;
        m2Pred: string;
        m2Reason: string;
      };
      balanced: {
        name: string;
        badge: string;
        desc: string;
        oddsTarget: string;
        m1Pred: string;
        m1Reason: string;
        m2Pred: string;
        m2Reason: string;
        m3Pred: string;
        m3Reason: string;
      };
      big_odds: {
        name: string;
        badge: string;
        desc: string;
        oddsTarget: string;
        m1Pred: string;
        m1Reason: string;
        m2Pred: string;
        m2Reason: string;
      };
      goals: {
        name: string;
        badge: string;
        desc: string;
        oddsTarget: string;
        m1Pred: string;
        m1Reason: string;
        m2Pred: string;
        m2Reason: string;
      };
    };
  };
  marketplace: {
    title: string;
    subtitle: string;
    openMyFilesBtn: string;
    autoUnlocked: string;
    downloadApkNow: string;
    openPredictorInFiles: string;
    buyAndUnlock: string;
    noAccountRegister: string;
    apkSubtitles: {
      aviator: string;
      mines: string;
      apple: string;
      kamikaze: string;
      swampland: string;
      combo: string;
    };
  };
  bookmakers: {
    eyebrow: string;
    title: string;
    description: string;
    warning: string;
    promoCopied: string;
    copyPromoBtn: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    recommendedHeader: string;
    registerBtn: string;
    legalFooter: string;
    bonuses: {
      xbet: string;
      melbet: string;
      megapari: string;
      starz888: string;
    };
  };
  abonnements: {
    eyebrow: string;
    title: string;
    subtitle: string;
    popularBadge: string;
    noCommitment: string;
    activeSubscription: string;
    subscribeBtn: string;
    plans: {
      vip1m: { title: string; features: string[] };
      vip3m: { title: string; features: string[] };
      vip12m: { title: string; features: string[] };
    };
  };
  footer: {
    quoteTitle: string;
    quoteDisclaimer: string;
    brandDesc: string;
    ourNetworks: string;
    whatsappChannel: string;
    navigationHeader: string;
    archives: string;
    vipPayment: string;
    legalHelpHeader: string;
    faq: string;
    cgu: string;
    responsibleGaming: string;
    allRightsReserved: string;
  };
  floating: {
    onlineSupport: string;
    promptText: string;
    followWhatsappChannel: string;
    telegramChannel: string;
    vipPaymentMomo: string;
    bookmakerPromoLabel: string;
  };
  modals: {
    close: string;
    promoCopiedToast: string;
    payment: {
      eyebrow: string;
      instantAutoUnlock: string;
      chooseOperator: string;
      ussdAutoPush: string;
      phoneToDebit: string;
      certifiedMerchant: string;
      receiverAccount: string;
      connectingApi: string;
      payNow: string;
      invalidPhone: string;
      initError: string;
      networkError: string;
      pushSentMtn: string;
      pushSentOrange: string;
      processingDetected: string;
      txFailed: string;
      txInProgress: string;
      confirmOnPhone: string;
      amountLabel: string;
      directUssdLabel: string;
      unlockAfterPin: string;
      automatic100: string;
      enteredPinBtn: string;
      paymentConfirmed: string;
      unlockedAutoTitle: string;
      vipSuccessDesc: string;
      apkSuccessDesc: string;
      accessVipBtn: string;
      openApkFilesBtn: string;
    };
    auth: {
      eyebrow: string;
      loginTitle: string;
      registerTitle: string;
      loginSub: string;
      registerSub: string;
      emailOrPhone: string;
      passwordLabel: string;
      recommendedPromo: string;
      createAccountBtn: string;
      notVipYet: string;
      chooseVipPlan: string;
      loginSuccessTitle: string;
      loginSuccessSub: string;
    };
    contact: {
      eyebrow: string;
      subtitle: string;
      whatsappDirect: string;
      officialWhatsappChannel: string;
      freePicksDaily: string;
      telegramChannel: string;
      officialPage: string;
      support247: string;
    };
    history: {
      eyebrow: string;
      title: string;
      subtitle: string;
      winRateLabel: string;
      wonWord: string;
      lostWord: string;
    };
    ticket: {
      title: string;
      totalOdds: string;
      stake: string;
      paidWinnings: string;
      keySelections: string;
      registerWithCode: string;
    };
    files: {
      eyebrow: string;
      title: string;
      subtitle: string;
      emptyState: string;
      activeLicense: string;
      livePredictorHeader: string;
      newSignalBtn: string;
      roundWord: string;
      safeCashoutTarget: string;
      stabilityIndex: string;
      openGameOnBookmaker: string;
    };
    legal: {
      faqEyebrow: string;
      faqTitle: string;
      q1: string;
      a1: string;
      q2: string;
      a2: string;
      q3: string;
      a3: string;
      cguEyebrow: string;
      cguTitle: string;
      cgu1: string;
      cgu2: string;
      cgu3: string;
    };
  };
}

export const TRANSLATIONS: Record<LanguageCode, SiteTranslations> = {
  fr: {
    nav: {
      home: 'Accueil',
      dailySlip: 'Coupon du jour',
      winningPicks: 'Pronos gagnants',
      subscriptions: 'Abonnements',
      marketplace: 'Marketplace',
      bookmakers: 'Bookmakers',
      contact: 'Contact',
      myFiles: 'Mes fichiers',
      login: 'Se connecter',
      connectedAs: 'Connecté',
      becomeVip: 'Devenir VIP',
      vipActive: 'VIP Actif',
      viewVipPicks: 'Voir mes pronos VIP',
      officialPromoLabel: 'Code promo officiel bookmakers :',
      copy: 'Copier',
      unlockedLabel: 'débloqués',
      languageLabel: 'Langue du site',
    },
    ticker: {
      crashLuckyJet: 'Crash · Aviator & Lucky Jet',
      partnerBookmakersCode: 'Bookmakers partenaires · code',
      publicArchives: 'Archives publiques · gains et pertes',
      playResponsibly: 'Jouez responsablement · 18+',
      photoSlip: 'Coupon photo',
    },
    hero: {
      liveBadge: 'LIVE · PRONOS DU JOUR',
      subtitleLine: 'tes tickets du jour',
      description:
        'Sélections gratuites et analyses VIP, publiées chaque jour. Tu suis les résultats en direct — y compris quand ça rate. Jouez responsablement, 18+.',
      vipUnlockedBtn: 'Accès VIP Débloqué',
      becomeVipBtn: 'Devenir VIP',
      dailySlipBtn: 'Coupon du jour',
      marketplaceBtn: 'Marketplace',
      bookmakersBtn: 'Bookmakers',
      statsHeader: 'VIP · 14 DERNIERS JOURS',
      winRate: 'TAUX DE RÉUSSITE',
      betsWon: 'PARIS GAGNÉS',
      bestStreak: 'MEILLEURE SÉRIE',
      netRoi: 'ROI NET',
      statsSummary: '10 gagnés · 1 perdus · 11 pronos réglés',
      verifyLineByLine: 'Vérifie ligne par ligne',
    },
    coupons: {
      eyebrow: 'DERNIERS PRONOSTICS GAGNANTS',
      title: 'Coupons gagnés',
      verticalWallBtn: 'Mur coulissant vertical',
      alignedViewBtn: 'Vue alignée',
      paidBadge: 'PAYÉ',
      eventsWord: 'événements',
      oddsWord: 'cote',
      stakeWord: 'mise',
      prevAria: 'Précédent',
      nextAria: 'Suivant',
    },
    matchs: {
      liveBadge: 'LIVE · PRONOS DU JOUR',
      title: 'Les meilleurs matchs du jour',
      subtitle: 'Focus ligues majeures',
      seeAll: 'Voir tout →',
      accumulator: 'Combiné',
      eventsCount: 'Événements : 2',
      completedCount: '0 sur 2 terminés',
      oddsLabel: 'Cotes:',
      stakeLabel: 'Mise:',
      potentialWinnings: 'Gains potentiels:',
      statusLabel: 'Statut:',
      acceptedStatus: 'Accepté',
      uclLeague: "Football . Ligue des champions de l'UEFA",
      pick1: 'Joueur remplacant va marquer. Non',
      pick2: 'Total. (2.5) Moins de',
      copiedFreeNumber: 'Numéro 89164551323 copié',
      copyFreeNumber: 'Copier № coupon gratuit',
      unlockVipTitle: 'Débloquer VIP',
      unlockVipBtn: 'Débloquer VIP',
      vipAutoUnlockedBanner: 'ACCÈS VIP DÉBLOQUÉ AUTOMATIQUEMENT',
      vipComboBadge: 'Combiné VIP Cote 7.85',
      vipTicketHeader: 'TICKET VIP DU JOUR · CERTIFIÉ',
      vipHighConfidence: 'Combiné Haute Confiance',
      vipPotentialLabel: 'Gains potentiels (mise 100 000 F)',
      vipPick1: 'Victoire Real Madrid & Moins de 4.5 buts',
      vipPick2: '1X2 · Victoire Manchester City (V2)',
      vipPick3: 'Deux équipes vont marquer MT1 : Oui',
      vipCodeCopied: 'Code VIP copié !',
      copyVipCode: 'Copier code VIP (894120775)',
      betOn: 'Parier sur',
      vipTelegramChannel: 'Canal Telegram VIP',
    },
    bot: {
      eyebrow: 'BOT PRONOS · ANALYSE STATISTIQUE EN DIRECT',
      title: 'Bot Pronostics Maxime Carter',
      subtitle:
        'Sélectionne ton profil de mise pour obtenir les meilleures combinaisons calculées en temps réel.',
      recalculateBtn: 'Recalculer les cotes',
      reliability: 'Fiabilité',
      lockedTitle: 'Stratégie réservée aux membres VIP',
      lockedDesc:
        'Débloque automatiquement toutes les stratégies VIP du Bot et les scores exacts par paiement Mobile Money instantané.',
      unlockWithMomoBtn: 'Débloquer automatiquement avec Mobile Money',
      confidenceLabel: 'Confiance',
      oddsLabel: 'Cote',
      optimalPick: 'Pronostic optimal :',
      analysisLabel: 'Analyse :',
      officialPromoInfo: 'Code promo officiel bookmakers :',
      selectionCopied: 'Sélection copiée',
      copyBotPick: 'Copier le pronostic du bot',
      calcEyebrow: 'CALCULATEUR DE GAINS',
      calcTitle: 'Simulation du ticket',
      totalCombinedOdds: 'Cote totale combinée',
      simulatedStake: 'Mise simulée',
      potentialGain: 'Gain potentiel',
      betOnWithCode: 'Parier sur',
      unlockAllVipSignals: 'Débloquer tous les signaux VIP',
      strategies: {
        safe: {
          name: 'Ticket Safe Algorithmique',
          badge: 'Gratuit · 94%',
          desc: 'Sélection rigoureuse à probabilité maximale de réussite pour sécuriser et faire croître ta bankroll.',
          oddsTarget: 'Cote 2.31',
          m1Pred: 'Joueur remplaçant va marquer : Non',
          m1Reason: 'Moins de 6% de buts inscrits par des remplaçants lors des 12 derniers matchs européens des deux clubs.',
          m2Pred: 'Total (2.5) Moins de',
          m2Reason: 'Blocs défensifs compacts avec une moyenne de 0.8 but concédé par rencontre.',
        },
        balanced: {
          name: 'Combiné VIP Équilibré',
          badge: 'VIP · Cote Optimale',
          desc: 'L’équilibre idéal entre rendement élevé et maîtrise statistique sur les ligues majeures.',
          oddsTarget: 'Cote 5.93',
          m1Pred: 'Total (2.5) Moins de',
          m1Reason: 'Maîtrise tactique madrilène à domicile limitant les espaces en transition.',
          m2Pred: '1X2 · Victoire Man City (V2)',
          m2Reason: 'Supériorité dans la conservation et réalisme offensif supérieur sur les chocs récents.',
          m3Pred: 'Double chance · 2X',
          m3Reason: 'Séville reste invaincu sur ses 6 dernières confrontations directes face à Levante.',
        },
        big_odds: {
          name: 'Grosses Cotes & Scores',
          badge: 'VIP · Multiplicateur',
          desc: 'Détection des cotes à haute valeur inspirée de nos combinés gagnants à plus de 10 millions FCFA.',
          oddsTarget: 'Cote 143.00',
          m1Pred: 'Score exact : 3-1',
          m1Reason: 'Moyenne constante de 3 buts inscrits à domicile par Al Nassr cette saison.',
          m2Pred: 'Score exact : 3-0',
          m2Reason: 'Pression haute anglaise face à une défense autrichienne fragile à l’extérieur.',
        },
        goals: {
          name: 'Spécial Buts & Mi-Temps',
          badge: 'VIP · Value Bets',
          desc: 'Analyse Expected Goals (xG) ciblant les démarrages rapides dès la 1ère période.',
          oddsTarget: 'Cote 3.58',
          m1Pred: 'Deux équipes vont marquer MT1 : Oui',
          m1Reason: 'Intensité offensive immédiate observée dès les 25 premières minutes.',
          m2Pred: 'Deux équipes vont marquer MT1 : Oui',
          m2Reason: 'Deux attaques prolifiques avec plus de 1.9 xG générés en première mi-temps.',
        },
      },
    },
    marketplace: {
      title: 'Jeux Maxime Carter',
      subtitle: 'Paie en ligne → télécharge tes APK tout de suite dans Mes fichiers.',
      openMyFilesBtn: 'Ouvrir Mes fichiers',
      autoUnlocked: 'Débloqué automatiquement',
      downloadApkNow: "Télécharger l'APK maintenant",
      openPredictorInFiles: 'Ouvrir le prédicteur dans Mes fichiers',
      buyAndUnlock: 'Acheter & débloquer',
      noAccountRegister: "Pas de compte ? S'inscrire",
      apkSubtitles: {
        aviator: 'APK Aviator — prédicteur Crash & accès immédiat après paiement.',
        mines: 'APK Mines — accès immédiat après paiement.',
        apple: 'APK Apple of Fortune — accès immédiat après paiement.',
        kamikaze: 'APK Kamikaze — accès immédiat après paiement.',
        swampland: 'APK Swampland — accès immédiat après paiement.',
        combo: 'Les 5 APK (Aviator, Mines, Apple of Fortune, Kamikaze, Swampland).',
      },
    },
    bookmakers: {
      eyebrow: 'BOOKMAKERS PARTENAIRES',
      title: 'Bookmakers — s’inscrire',
      description:
        'Voici les bookmakers avec lesquels nous travaillons. Ouvre un compte via nos liens ou le code promo : ça nous aide à financer les analyses gratuites, sans rien changer pour toi.',
      warning: "Aucun gain n'est garanti. Ne mise que ce que tu peux perdre. 18+ uniquement.",
      promoCopied: 'copié !',
      copyPromoBtn: 'Copier le code promo',
      step1Title: 'Choisis une plateforme',
      step1Desc: 'Compare les offres et retiens celle qui te convient.',
      step2Title: 'Copie ton code promo',
      step2Desc: 'Un tap sur le code le copie dans le presse-papier.',
      step3Title: 'Crée ton compte avec le code',
      step3Desc:
        "Colle-le dans le champ prévu du formulaire d'inscription. Une fois le compte créé, le code n'est plus modifiable.",
      recommendedHeader: 'NOS PLATEFORMES RECOMMANDÉES',
      registerBtn: 'S’inscrire',
      legalFooter:
        "Les jeux d'argent comportent des risques : endettement, dépendance... Jouez responsablement — 18+. Tous nos sites partenaires honorent le code",
      bonuses: {
        xbet: '200% sur le 1er dépôt jusqu’à 130 000 FCFA avec le code promo 15MAR',
        melbet: '100% jusqu’à 130€ (ou équivalent FCFA) avec le code promo 15MAR',
        megapari: 'Bonus de bienvenue jusqu’à 130€ avec le code promo 15MAR',
        starz888: 'Bonus de bienvenue jusqu’à 130€ avec le code promo 15MAR',
      },
    },
    abonnements: {
      eyebrow: 'ABONNEMENTS',
      title: 'Choisis ton abonnement et devient VIP',
      subtitle: 'Pronostics analysés chaque jour. Déblocage automatique dès paiement Mobile Money.',
      popularBadge: 'Populaire',
      noCommitment: 'Sans engagement',
      activeSubscription: 'Abonnement Actif',
      subscribeBtn: 'Souscrire',
      plans: {
        vip1m: {
          title: 'VIP 1 mois',
          features: ['Pronostics VIP quotidiens', 'Safes + grosses cotes', 'Analyses détaillées', 'Sans engagement'],
        },
        vip3m: {
          title: 'VIP 3 mois',
          features: ['Tout le VIP 1 mois', 'Meilleur rapport qualité/prix', 'Accès prioritaire', 'Sans engagement'],
        },
        vip12m: {
          title: 'VIP 12 mois',
          features: [
            'Accès VIP toute l’année',
            'Économie maximale',
            'Historique VIP complet + Pack 5 APK offert',
            'Support dédié',
          ],
        },
      },
    },
    footer: {
      quoteTitle: 'Chez Maxime Carter Pronos, chaque ticket laisse une trace.',
      quoteDisclaimer:
        "Les paris sportifs restent des jeux de hasard et ne garantissent aucun revenu. Maxime Carter Pronos partage des analyses via un espace gratuit et des abonnements VIP. Aucun gain n'est garanti. Jouez responsablement — 18+.",
      brandDesc: 'Pronostics football experts. Espace gratuit quotidien et analyses VIP exclusives.',
      ourNetworks: 'NOS RÉSEAUX',
      whatsappChannel: 'Chaîne WhatsApp',
      navigationHeader: 'NAVIGATION',
      archives: 'Archives',
      vipPayment: 'Paiement VIP',
      legalHelpHeader: 'LÉGAL & AIDE',
      faq: 'FAQ',
      cgu: 'CGU',
      responsibleGaming: 'Jouez de manière responsable. 18+. Les paris comportent des risques.',
      allRightsReserved: 'Tous droits réservés',
    },
    floating: {
      onlineSupport: 'En ligne · Assistance directe',
      promptText: 'Besoin du coupon du jour ou d’activer ton accès VIP ? Écris-nous directement :',
      followWhatsappChannel: 'Suivre la Chaîne WhatsApp',
      telegramChannel: 'Canal Telegram (@Maxime_Mindset)',
      vipPaymentMomo: 'Paiement VIP (MTN / Orange Money)',
      bookmakerPromoLabel: 'Code promo bookmakers :',
    },
    modals: {
      close: 'Fermer',
      promoCopiedToast: 'copié dans le presse-papier',
      payment: {
        eyebrow: 'API PAIEMENT MOBILE AUTOMATIQUE',
        instantAutoUnlock: 'Déblocage instantané automatique',
        chooseOperator: '1. Choisis ton opérateur Mobile Money',
        ussdAutoPush: 'Push USSD automatique',
        phoneToDebit: '2. Numéro Mobile Money à débiter',
        certifiedMerchant: 'Marchand certifié :',
        receiverAccount: 'Compte récepteur',
        connectingApi: 'Connexion à l’API',
        payNow: 'Payer maintenant',
        invalidPhone: 'Veuillez saisir un numéro Mobile Money valide à 9 chiffres (ex: 671234567 ou 691234567).',
        initError: 'Impossible d’initier le paiement Mobile Money.',
        networkError: 'Erreur réseau lors de la connexion à la passerelle Mobile Money.',
        pushSentMtn: 'Notification Push MTN MoMo envoyée au +237',
        pushSentOrange: 'Notification Push Orange Money envoyée au +237',
        processingDetected: 'Validation Mobile Money détectée, déblocage automatique en cours...',
        txFailed: 'La transaction a été annulée ou refusée par l’opérateur.',
        txInProgress: 'TRANSACTION EN COURS',
        confirmOnPhone: 'Confirme sur ton téléphone',
        amountLabel: 'Montant :',
        directUssdLabel: 'Code direct si invite absente :',
        unlockAfterPin: 'Déblocage après PIN :',
        automatic100: '100% Automatique',
        enteredPinBtn: "J'ai saisi mon code PIN sur mon téléphone",
        paymentConfirmed: 'PAIEMENT CONFIRMÉ',
        unlockedAutoTitle: 'Débloqué automatiquement !',
        vipSuccessDesc:
          'Ton abonnement est actif immédiatement. Tous les coupons VIP et signaux du Bot sont désormais déverrouillés.',
        apkSuccessDesc:
          'Ton achat est disponible immédiatement dans Mes fichiers avec téléchargement direct et prédicteur actif.',
        accessVipBtn: 'Accéder à mes pronos VIP débloqués',
        openApkFilesBtn: 'Ouvrir Mes fichiers APK',
      },
      auth: {
        eyebrow: 'ESPACE MEMBRE',
        loginTitle: 'Se connecter',
        registerTitle: 'S’inscrire',
        loginSub: 'Retrouve tes coupons, Mes fichiers APK et ton abonnement VIP.',
        registerSub: 'Crée ton compte gratuitement pour accéder à ton espace personnel.',
        emailOrPhone: 'E-mail ou numéro de téléphone',
        passwordLabel: 'Mot de passe',
        recommendedPromo: 'Code promo bookmakers recommandé :',
        createAccountBtn: 'Créer mon compte',
        notVipYet: 'Pas encore VIP ?',
        chooseVipPlan: 'Choisir un abonnement VIP',
        loginSuccessTitle: 'Connexion réussie',
        loginSuccessSub: 'Ton espace personnel est synchronisé.',
      },
      contact: {
        eyebrow: 'CONTACT OFFICIEL',
        subtitle: 'Rejoins nos canaux officiels ou écris-nous directement pour toute assistance VIP.',
        whatsappDirect: 'WhatsApp Direct',
        officialWhatsappChannel: 'Chaîne Officielle WhatsApp',
        freePicksDaily: 'Pronostics gratuits & annonces du jour',
        telegramChannel: 'Canal Telegram',
        officialPage: 'Page officielle',
        support247: 'Assistance 7j/7',
      },
      history: {
        eyebrow: 'ARCHIVES PUBLIQUES · 14 DERNIERS JOURS',
        title: 'Vérification ligne par ligne',
        subtitle: '10 gagnés · 1 perdus · 11 pronos réglés (90.9% de réussite).',
        winRateLabel: 'Taux de réussite :',
        wonWord: 'Gagné',
        lostWord: 'Perdu',
      },
      ticket: {
        title: 'Détails du coupon',
        totalOdds: 'Cote totale :',
        stake: 'Mise :',
        paidWinnings: 'Gains payés :',
        keySelections: 'Sélections principales :',
        registerWithCode: "S'inscrire avec le code",
      },
      files: {
        eyebrow: 'MES FICHIERS · ACCÈS DÉBLOQUÉ AUTOMATIQUEMENT',
        title: 'Tes APK & Prédicteurs VIP',
        subtitle: 'Télécharge directement tes fichiers .apk ou utilise le signal en direct ci-dessous avec le code',
        emptyState: 'Aucun fichier APK débloqué pour le moment.',
        activeLicense: 'Licence active',
        livePredictorHeader: 'Signal Prédicteur en direct',
        newSignalBtn: 'Nouveau signal',
        roundWord: 'Tour',
        safeCashoutTarget: 'Objectif de retrait sécurisé recommandé',
        stabilityIndex: 'Indice de stabilité du tour',
        openGameOnBookmaker: 'Ouvrir le jeu sur ton bookmaker :',
      },
      legal: {
        faqEyebrow: 'AIDE & RÉPONSES',
        faqTitle: 'Questions fréquentes (FAQ)',
        q1: 'Comment fonctionne le déblocage VIP et APK ?',
        a1: 'Le paiement s’effectue automatiquement par API Mobile Money (MTN Mobile Money ou Orange Money). Dès validation sur ton téléphone, les coupons VIP ou tes fichiers APK se débloquent instantanément sur ton écran sans attente manuelle.',
        q2: 'Comment utiliser le code promo 15MAR ?',
        a2: 'Lors de la création de ton compte sur 1xBet, Melbet ou Megapari via nos liens officiels, saisis le code promo 15MAR dans le champ dédié pour activer le bonus de bienvenue.',
        q3: 'Où retrouver mes APK achetés ?',
        a3: 'Une fois le paiement confirmé, un bouton Mes fichiers apparaît directement dans l’en-tête et dans la section Marketplace pour télécharger tes APK à tout moment.',
        cguEyebrow: 'INFORMATIONS LÉGALES',
        cguTitle: "Conditions Générales d'Utilisation (CGU)",
        cgu1: '1. Objet : Maxime Carter Pronos propose des analyses sportives gratuites, des sélections VIP par abonnement sans engagement ainsi que des outils logiciels (Marketplace).',
        cgu2: '2. Avertissement 18+ : Les paris sportifs restent des jeux de hasard et comportent des risques financiers. Aucun gain n’est garanti. Accès strictement réservé aux personnes majeures (18+).',
        cgu3: '3. Livraison numérique automatique : Tout abonnement VIP ou produit numérique payé via l’API MTN Mobile Money ou Orange Money est activé automatiquement dès confirmation électronique de la transaction.',
      },
    },
  },

  en: {
    nav: {
      home: 'Home',
      dailySlip: 'Daily Slip',
      winningPicks: 'Winning Picks',
      subscriptions: 'VIP Plans',
      marketplace: 'Marketplace',
      bookmakers: 'Bookmakers',
      contact: 'Contact',
      myFiles: 'My Files',
      login: 'Sign in',
      connectedAs: 'Signed in',
      becomeVip: 'Join VIP',
      vipActive: 'VIP Active',
      viewVipPicks: 'View my VIP picks',
      officialPromoLabel: 'Official bookmaker promo code:',
      copy: 'Copy',
      unlockedLabel: 'unlocked',
      languageLabel: 'Site language',
    },
    ticker: {
      crashLuckyJet: 'Crash · Aviator & Lucky Jet',
      partnerBookmakersCode: 'Partner bookmakers · code',
      publicArchives: 'Public archives · wins & losses',
      playResponsibly: 'Play responsibly · 18+',
      photoSlip: 'Verified slip',
    },
    hero: {
      liveBadge: 'LIVE · TODAY’S PICKS',
      subtitleLine: 'your daily betting slips',
      description:
        'Free selections and VIP analyses published every day. Track live results transparently — including losses. Play responsibly, 18+.',
      vipUnlockedBtn: 'VIP Access Unlocked',
      becomeVipBtn: 'Join VIP',
      dailySlipBtn: 'Daily Slip',
      marketplaceBtn: 'Marketplace',
      bookmakersBtn: 'Bookmakers',
      statsHeader: 'VIP · LAST 14 DAYS',
      winRate: 'WIN RATE',
      betsWon: 'BETS WON',
      bestStreak: 'BEST STREAK',
      netRoi: 'NET ROI',
      statsSummary: '10 won · 1 lost · 11 settled picks',
      verifyLineByLine: 'Verify line by line',
    },
    coupons: {
      eyebrow: 'LATEST WINNING PREDICTIONS',
      title: 'Winning Slips',
      verticalWallBtn: 'Vertical sliding wall',
      alignedViewBtn: 'Row view',
      paidBadge: 'PAID',
      eventsWord: 'events',
      oddsWord: 'odds',
      stakeWord: 'stake',
      prevAria: 'Previous',
      nextAria: 'Next',
    },
    matchs: {
      liveBadge: 'LIVE · TODAY’S PICKS',
      title: 'Best Matches of the Day',
      subtitle: 'Major leagues focus',
      seeAll: 'See all →',
      accumulator: 'Accumulator',
      eventsCount: 'Events: 2',
      completedCount: '0 of 2 finished',
      oddsLabel: 'Odds:',
      stakeLabel: 'Stake:',
      potentialWinnings: 'Potential payout:',
      statusLabel: 'Status:',
      acceptedStatus: 'Accepted',
      uclLeague: 'Football . UEFA Champions League',
      pick1: 'Substitute player to score: No',
      pick2: 'Total Goals Under (2.5)',
      copiedFreeNumber: 'Code 89164551323 copied',
      copyFreeNumber: 'Copy free slip №',
      unlockVipTitle: 'Unlock VIP',
      unlockVipBtn: 'Unlock VIP',
      vipAutoUnlockedBanner: 'VIP ACCESS AUTOMATICALLY UNLOCKED',
      vipComboBadge: 'VIP Combo Odds 7.85',
      vipTicketHeader: 'TODAY’S CERTIFIED VIP SLIP',
      vipHighConfidence: 'High Confidence Accumulator',
      vipPotentialLabel: 'Potential payout (stake 100,000 F)',
      vipPick1: 'Real Madrid Win & Under 4.5 Goals',
      vipPick2: '1X2 · Manchester City Win (W2)',
      vipPick3: 'Both Teams to Score 1st Half: Yes',
      vipCodeCopied: 'VIP code copied!',
      copyVipCode: 'Copy VIP code (894120775)',
      betOn: 'Bet on',
      vipTelegramChannel: 'VIP Telegram Channel',
    },
    bot: {
      eyebrow: 'PRONO BOT · LIVE STATISTICAL ANALYSIS',
      title: 'Maxime Carter Betting Bot',
      subtitle: 'Select your betting profile to get the best real-time calculated combinations.',
      recalculateBtn: 'Recalculate odds',
      reliability: 'Reliability',
      lockedTitle: 'Strategy reserved for VIP members',
      lockedDesc:
        'Automatically unlock all VIP Bot strategies and exact score picks via instant Mobile Money payment.',
      unlockWithMomoBtn: 'Auto-unlock with Mobile Money',
      confidenceLabel: 'Confidence',
      oddsLabel: 'Odds',
      optimalPick: 'Optimal pick:',
      analysisLabel: 'Analysis:',
      officialPromoInfo: 'Official bookmaker promo code:',
      selectionCopied: 'Selection copied',
      copyBotPick: 'Copy bot prediction',
      calcEyebrow: 'PAYOUT CALCULATOR',
      calcTitle: 'Slip Simulation',
      totalCombinedOdds: 'Total combined odds',
      simulatedStake: 'Simulated stake',
      potentialGain: 'Potential payout',
      betOnWithCode: 'Bet on',
      unlockAllVipSignals: 'Unlock all VIP signals',
      strategies: {
        safe: {
          name: 'Algorithmic Safe Slip',
          badge: 'Free · 94%',
          desc: 'Strict high-probability selection designed to protect and steadily grow your bankroll.',
          oddsTarget: 'Odds 2.31',
          m1Pred: 'Substitute player to score: No',
          m1Reason: 'Fewer than 6% of goals scored by substitutes across the last 12 European matches of both clubs.',
          m2Pred: 'Total Under (2.5)',
          m2Reason: 'Compact defensive blocks averaging 0.8 goals conceded per game.',
        },
        balanced: {
          name: 'Balanced VIP Combo',
          badge: 'VIP · Optimal Odds',
          desc: 'Ideal balance between high return and statistical control across major leagues.',
          oddsTarget: 'Odds 5.93',
          m1Pred: 'Total Under (2.5)',
          m1Reason: 'Real Madrid tactical control at home limiting transition spaces.',
          m2Pred: '1X2 · Man City Win (W2)',
          m2Reason: 'Superior ball retention and clinical finishing in big away fixtures.',
          m3Pred: 'Double Chance · 2X',
          m3Reason: 'Sevilla remain unbeaten in their last 6 head-to-head meetings against Levante.',
        },
        big_odds: {
          name: 'High Odds & Exact Scores',
          badge: 'VIP · Multiplier',
          desc: 'High-value odds detection inspired by our winning accumulators over 10 million FCFA.',
          oddsTarget: 'Odds 143.00',
          m1Pred: 'Exact Score: 3-1',
          m1Reason: 'Consistent average of 3 home goals scored by Al Nassr this season.',
          m2Pred: 'Exact Score: 3-0',
          m2Reason: 'High English pressing against a fragile away defense.',
        },
        goals: {
          name: 'Goals & 1st Half Special',
          badge: 'VIP · Value Bets',
          desc: 'Expected Goals (xG) analysis targeting fast starts in the first half.',
          oddsTarget: 'Odds 3.58',
          m1Pred: 'Both Teams to Score 1st Half: Yes',
          m1Reason: 'Immediate attacking tempo observed within the opening 25 minutes.',
          m2Pred: 'Both Teams to Score 1st Half: Yes',
          m2Reason: 'Two prolific attacks generating over 1.9 xG in the first half.',
        },
      },
    },
    marketplace: {
      title: 'Maxime Carter Games',
      subtitle: 'Pay online → download your APKs immediately in My Files.',
      openMyFilesBtn: 'Open My Files',
      autoUnlocked: 'Automatically unlocked',
      downloadApkNow: 'Download APK now',
      openPredictorInFiles: 'Open predictor in My Files',
      buyAndUnlock: 'Buy & unlock',
      noAccountRegister: 'No account? Sign up',
      apkSubtitles: {
        aviator: 'Aviator APK — Crash predictor & instant access right after payment.',
        mines: 'Mines APK — instant access right after payment.',
        apple: 'Apple of Fortune APK — instant access right after payment.',
        kamikaze: 'Kamikaze APK — instant access right after payment.',
        swampland: 'Swampland APK — instant access right after payment.',
        combo: 'All 5 APKs (Aviator, Mines, Apple of Fortune, Kamikaze, Swampland).',
      },
    },
    bookmakers: {
      eyebrow: 'PARTNER BOOKMAKERS',
      title: 'Bookmakers — Register',
      description:
        'Here are our official partner bookmakers. Open an account through our links or promo code: it helps fund free daily picks at no extra cost to you.',
      warning: 'No winnings are guaranteed. Only bet what you can afford to lose. 18+ only.',
      promoCopied: 'copied!',
      copyPromoBtn: 'Copy promo code',
      step1Title: 'Choose a platform',
      step1Desc: 'Compare the welcome offers and pick the one that suits you best.',
      step2Title: 'Copy your promo code',
      step2Desc: 'Tap once on the code to copy it to your clipboard.',
      step3Title: 'Register with the code',
      step3Desc: 'Paste it into the promo field during registration. Once created, the code cannot be changed.',
      recommendedHeader: 'OUR RECOMMENDED PLATFORMS',
      registerBtn: 'Register',
      legalFooter:
        'Gambling involves risks: debt, addiction... Play responsibly — 18+. All partner sites honor code',
      bonuses: {
        xbet: '200% on 1st deposit up to 130,000 FCFA with promo code 15MAR',
        melbet: '100% up to €130 (or FCFA equivalent) with promo code 15MAR',
        megapari: 'Welcome bonus up to €130 with promo code 15MAR',
        starz888: 'Welcome bonus up to €130 with promo code 15MAR',
      },
    },
    abonnements: {
      eyebrow: 'SUBSCRIPTIONS',
      title: 'Choose your plan and become VIP',
      subtitle: 'Analyzed picks every day. Instant automatic unlock upon Mobile Money payment.',
      popularBadge: 'Popular',
      noCommitment: 'Cancel anytime',
      activeSubscription: 'Active Plan',
      subscribeBtn: 'Subscribe',
      plans: {
        vip1m: {
          title: 'VIP 1 Month',
          features: ['Daily VIP predictions', 'Safe picks + high odds', 'Detailed match analysis', 'No commitment'],
        },
        vip3m: {
          title: 'VIP 3 Months',
          features: ['Everything in VIP 1 Month', 'Best value for money', 'Priority VIP access', 'No commitment'],
        },
        vip12m: {
          title: 'VIP 12 Months',
          features: ['Full-year VIP access', 'Maximum savings', 'Full VIP archive + 5 APK Pack included', 'Dedicated support'],
        },
      },
    },
    footer: {
      quoteTitle: 'At Maxime Carter Pronos, every ticket leaves a record.',
      quoteDisclaimer:
        'Sports betting remains a game of chance and guarantees no income. Maxime Carter Pronos shares analyses via a free space and VIP subscriptions. Play responsibly — 18+.',
      brandDesc: 'Expert football predictions. Daily free picks and exclusive VIP analyses.',
      ourNetworks: 'OUR SOCIALS',
      whatsappChannel: 'WhatsApp Channel',
      navigationHeader: 'NAVIGATION',
      archives: 'Archives',
      vipPayment: 'VIP Payment',
      legalHelpHeader: 'LEGAL & HELP',
      faq: 'FAQ',
      cgu: 'Terms of Use',
      responsibleGaming: 'Play responsibly. 18+. Betting involves financial risk.',
      allRightsReserved: 'All rights reserved',
    },
    floating: {
      onlineSupport: 'Online · Direct Support',
      promptText: 'Need today’s slip or help activating your VIP access? Message us directly:',
      followWhatsappChannel: 'Follow WhatsApp Channel',
      telegramChannel: 'Telegram Channel (@Maxime_Mindset)',
      vipPaymentMomo: 'VIP Payment (MTN / Orange Money)',
      bookmakerPromoLabel: 'Bookmaker promo code:',
    },
    modals: {
      close: 'Close',
      promoCopiedToast: 'copied to clipboard',
      payment: {
        eyebrow: 'AUTOMATIC MOBILE MONEY API',
        instantAutoUnlock: 'Instant automatic unlock',
        chooseOperator: '1. Choose your Mobile Money operator',
        ussdAutoPush: 'Automatic USSD Push',
        phoneToDebit: '2. Mobile Money number to debit',
        certifiedMerchant: 'Certified merchant:',
        receiverAccount: 'Receiver account',
        connectingApi: 'Connecting to API',
        payNow: 'Pay now',
        invalidPhone: 'Please enter a valid 9-digit Mobile Money number (e.g. 671234567 or 691234567).',
        initError: 'Unable to initiate Mobile Money payment.',
        networkError: 'Network error connecting to the Mobile Money gateway.',
        pushSentMtn: 'MTN MoMo Push sent to +237',
        pushSentOrange: 'Orange Money Push sent to +237',
        processingDetected: 'Mobile Money approval detected, unlocking automatically...',
        txFailed: 'Transaction was cancelled or declined by the operator.',
        txInProgress: 'TRANSACTION IN PROGRESS',
        confirmOnPhone: 'Confirm on your phone',
        amountLabel: 'Amount:',
        directUssdLabel: 'Direct USSD code if prompt delayed:',
        unlockAfterPin: 'Unlock after PIN:',
        automatic100: '100% Automatic',
        enteredPinBtn: 'I entered my PIN on my phone',
        paymentConfirmed: 'PAYMENT CONFIRMED',
        unlockedAutoTitle: 'Unlocked automatically!',
        vipSuccessDesc:
          'Your VIP subscription is now active. All VIP slips and Bot strategies have been unlocked immediately.',
        apkSuccessDesc:
          'Your purchase is immediately available in My Files with direct APK download and live predictor.',
        accessVipBtn: 'Access my unlocked VIP picks',
        openApkFilesBtn: 'Open My APK Files',
      },
      auth: {
        eyebrow: 'MEMBER AREA',
        loginTitle: 'Sign in',
        registerTitle: 'Sign up',
        loginSub: 'Access your slips, My APK Files, and your VIP plan.',
        registerSub: 'Create a free account to synchronize your personal space.',
        emailOrPhone: 'Email or phone number',
        passwordLabel: 'Password',
        recommendedPromo: 'Recommended bookmaker promo code:',
        createAccountBtn: 'Create my account',
        notVipYet: 'Not VIP yet?',
        chooseVipPlan: 'Choose a VIP plan',
        loginSuccessTitle: 'Signed in successfully',
        loginSuccessSub: 'Your member profile is synchronized.',
      },
      contact: {
        eyebrow: 'OFFICIAL CONTACT',
        subtitle: 'Join our official channels or message us directly for VIP support.',
        whatsappDirect: 'Direct WhatsApp',
        officialWhatsappChannel: 'Official WhatsApp Channel',
        freePicksDaily: 'Free daily picks & announcements',
        telegramChannel: 'Telegram Channel',
        officialPage: 'Official page',
        support247: '24/7 Support',
      },
      history: {
        eyebrow: 'PUBLIC ARCHIVES · LAST 14 DAYS',
        title: 'Line-by-line verification',
        subtitle: '10 won · 1 lost · 11 settled picks (90.9% win rate).',
        winRateLabel: 'Win rate:',
        wonWord: 'Won',
        lostWord: 'Lost',
      },
      ticket: {
        title: 'Slip Details',
        totalOdds: 'Total odds:',
        stake: 'Stake:',
        paidWinnings: 'Paid winnings:',
        keySelections: 'Main selections:',
        registerWithCode: 'Register with code',
      },
      files: {
        eyebrow: 'MY FILES · AUTOMATICALLY UNLOCKED',
        title: 'Your VIP APKs & Predictors',
        subtitle: 'Download your .apk files directly or use the live predictor below with code',
        emptyState: 'No APK files unlocked yet.',
        activeLicense: 'Active license',
        livePredictorHeader: 'Live Signal Predictor',
        newSignalBtn: 'New signal',
        roundWord: 'Round',
        safeCashoutTarget: 'Recommended safe cashout target',
        stabilityIndex: 'Round stability index',
        openGameOnBookmaker: 'Open game on your bookmaker:',
      },
      legal: {
        faqEyebrow: 'HELP & ANSWERS',
        faqTitle: 'Frequently Asked Questions (FAQ)',
        q1: 'How does VIP and APK unlocking work?',
        a1: 'Payments are processed automatically via Mobile Money API (MTN MoMo or Orange Money). As soon as you confirm on your phone, VIP slips or APK files unlock immediately on screen.',
        q2: 'How do I use promo code 15MAR?',
        a2: 'When registering on 1xBet, Melbet, or Megapari via our official links, enter promo code 15MAR to activate your welcome bonus.',
        q3: 'Where can I find my purchased APKs?',
        a3: 'Once confirmed, a My Files button appears in the top bar and Marketplace section so you can download your APKs anytime.',
        cguEyebrow: 'LEGAL INFORMATION',
        cguTitle: 'Terms and Conditions of Use',
        cgu1: '1. Purpose: Maxime Carter Pronos provides free sports analyses, non-binding VIP subscriptions, and digital software tools (Marketplace).',
        cgu2: '2. 18+ Warning: Sports betting involves financial risk and no winnings are guaranteed. Strictly restricted to adults 18+.',
        cgu3: '3. Automatic Digital Delivery: Every VIP plan or APK paid via MTN Mobile Money or Orange Money API is activated automatically upon electronic confirmation.',
      },
    },
  },

  es: {
    nav: {
      home: 'Inicio',
      dailySlip: 'Cupón del día',
      winningPicks: 'Pronósticos ganadores',
      subscriptions: 'Suscripciones',
      marketplace: 'Marketplace',
      bookmakers: 'Casas de apuestas',
      contact: 'Contacto',
      myFiles: 'Mis archivos',
      login: 'Iniciar sesión',
      connectedAs: 'Conectado',
      becomeVip: 'Hacerse VIP',
      vipActive: 'VIP Activo',
      viewVipPicks: 'Ver mis pronósticos VIP',
      officialPromoLabel: 'Código promocional oficial:',
      copy: 'Copiar',
      unlockedLabel: 'desbloqueados',
      languageLabel: 'Idioma del sitio',
    },
    ticker: {
      crashLuckyJet: 'Crash · Aviator & Lucky Jet',
      partnerBookmakersCode: 'Casas asociadas · código',
      publicArchives: 'Archivos públicos · ganancias y pérdidas',
      playResponsibly: 'Juega con responsabilidad · 18+',
      photoSlip: 'Cupón verificado',
    },
    hero: {
      liveBadge: 'EN VIVO · PRONÓSTICOS DEL DÍA',
      subtitleLine: 'tus boletos del día',
      description:
        'Selecciones gratuitas y análisis VIP publicados cada día. Sigues los resultados en directo — incluso cuando falla. Juega con responsabilidad, 18+.',
      vipUnlockedBtn: 'Acceso VIP Desbloqueado',
      becomeVipBtn: 'Hacerse VIP',
      dailySlipBtn: 'Cupón del día',
      marketplaceBtn: 'Marketplace',
      bookmakersBtn: 'Casas de apuestas',
      statsHeader: 'VIP · ÚLTIMOS 14 DÍAS',
      winRate: 'TASA DE ACIERTO',
      betsWon: 'APUESTAS GANADAS',
      bestStreak: 'MEJOR RACHA',
      netRoi: 'ROI NETO',
      statsSummary: '10 ganadas · 1 perdida · 11 pronósticos cerrados',
      verifyLineByLine: 'Verificar línea por línea',
    },
    coupons: {
      eyebrow: 'ÚLTIMOS PRONÓSTICOS GANADORES',
      title: 'Cupones ganados',
      verticalWallBtn: 'Muro deslizante vertical',
      alignedViewBtn: 'Vista alineada',
      paidBadge: 'PAGADO',
      eventsWord: 'eventos',
      oddsWord: 'cuota',
      stakeWord: 'apuesta',
      prevAria: 'Anterior',
      nextAria: 'Siguiente',
    },
    matchs: {
      liveBadge: 'EN VIVO · PRONÓSTICOS DEL DÍA',
      title: 'Los mejores partidos del día',
      subtitle: 'Enfoque en grandes ligas',
      seeAll: 'Ver todo →',
      accumulator: 'Combinada',
      eventsCount: 'Eventos: 2',
      completedCount: '0 de 2 finalizados',
      oddsLabel: 'Cuota:',
      stakeLabel: 'Apuesta:',
      potentialWinnings: 'Ganancia potencial:',
      statusLabel: 'Estado:',
      acceptedStatus: 'Aceptado',
      uclLeague: 'Fútbol . UEFA Champions League',
      pick1: 'Jugador suplente marcará: No',
      pick2: 'Total (2.5) Menos de',
      copiedFreeNumber: 'Número 89164551323 copiado',
      copyFreeNumber: 'Copiar № cupón gratis',
      unlockVipTitle: 'Desbloquear VIP',
      unlockVipBtn: 'Desbloquear VIP',
      vipAutoUnlockedBanner: 'ACCESO VIP DESBLOQUEADO AUTOMÁTICAMENTE',
      vipComboBadge: 'Combinada VIP Cuota 7.85',
      vipTicketHeader: 'BOLETO VIP DEL DÍA · CERTIFICADO',
      vipHighConfidence: 'Combinada Alta Confianza',
      vipPotentialLabel: 'Ganancia potencial (apuesta 100 000 F)',
      vipPick1: 'Victoria Real Madrid y Menos de 4.5 goles',
      vipPick2: '1X2 · Victoria Manchester City (V2)',
      vipPick3: 'Ambos equipos anotan 1ª mitad: Sí',
      vipCodeCopied: '¡Código VIP copiado!',
      copyVipCode: 'Copiar código VIP (894120775)',
      betOn: 'Apostar en',
      vipTelegramChannel: 'Canal Telegram VIP',
    },
    bot: {
      eyebrow: 'BOT PRONOS · ANÁLISIS ESTADÍSTICO EN VIVO',
      title: 'Bot de Pronósticos Maxime Carter',
      subtitle: 'Selecciona tu perfil de apuesta para obtener las mejores combinaciones en tiempo real.',
      recalculateBtn: 'Recalcular cuotas',
      reliability: 'Fiabilidad',
      lockedTitle: 'Estrategia exclusiva para miembros VIP',
      lockedDesc:
        'Desbloquea automáticamente todas las estrategias VIP del Bot y marcadores exactos mediante pago Mobile Money instantáneo.',
      unlockWithMomoBtn: 'Desbloquear automáticamente con Mobile Money',
      confidenceLabel: 'Confianza',
      oddsLabel: 'Cuota',
      optimalPick: 'Pronóstico óptimo:',
      analysisLabel: 'Análisis:',
      officialPromoInfo: 'Código promocional oficial:',
      selectionCopied: 'Selección copiada',
      copyBotPick: 'Copiar pronóstico del bot',
      calcEyebrow: 'CALCULADORA DE GANANCIAS',
      calcTitle: 'Simulación del boleto',
      totalCombinedOdds: 'Cuota total combinada',
      simulatedStake: 'Apuesta simulada',
      potentialGain: 'Ganancia potencial',
      betOnWithCode: 'Apostar en',
      unlockAllVipSignals: 'Desbloquear todas las señales VIP',
      strategies: {
        safe: {
          name: 'Cupón Seguro Algorítmico',
          badge: 'Gratis · 94%',
          desc: 'Selección rigurosa de máxima probabilidad para asegurar y hacer crecer tu bankroll.',
          oddsTarget: 'Cuota 2.31',
          m1Pred: 'Jugador suplente marcará: No',
          m1Reason: 'Menos del 6% de goles anotados por suplentes en los últimos 12 partidos europeos.',
          m2Pred: 'Total (2.5) Menos de',
          m2Reason: 'Bloques defensivos compactos con media de 0.8 goles encajados por partido.',
        },
        balanced: {
          name: 'Combinada VIP Equilibrada',
          badge: 'VIP · Cuota Óptima',
          desc: 'Equilibrio ideal entre alto rendimiento y control estadístico en grandes ligas.',
          oddsTarget: 'Cuota 5.93',
          m1Pred: 'Total (2.5) Menos de',
          m1Reason: 'Control táctico del Real Madrid en casa limitando espacios.',
          m2Pred: '1X2 · Victoria Man City (V2)',
          m2Reason: 'Superioridad en posesión y eficacia ofensiva en duelos directos.',
          m3Pred: 'Doble oportunidad · 2X',
          m3Reason: 'El Sevilla sigue invicto en sus últimos 6 enfrentamientos ante el Levante.',
        },
        big_odds: {
          name: 'Cuotas Altas y Marcadores',
          badge: 'VIP · Multiplicador',
          desc: 'Detección de cuotas de alto valor inspirada en nuestros boletos de más de 10 millones FCFA.',
          oddsTarget: 'Cuota 143.00',
          m1Pred: 'Marcador exacto: 3-1',
          m1Reason: 'Promedio constante de 3 goles en casa de Al Nassr esta temporada.',
          m2Pred: 'Marcador exacto: 3-0',
          m2Reason: 'Presión alta inglesa frente a una defensa visitante frágil.',
        },
        goals: {
          name: 'Especial Goles y 1ª Mitad',
          badge: 'VIP · Value Bets',
          desc: 'Análisis Expected Goals (xG) enfocado en inicios rápidos desde el primer tiempo.',
          oddsTarget: 'Cuota 3.58',
          m1Pred: 'Ambos marcan en 1ª Mitad: Sí',
          m1Reason: 'Alta intensidad ofensiva en los primeros 25 minutos.',
          m2Pred: 'Ambos marcan en 1ª Mitad: Sí',
          m2Reason: 'Dos ataques prolíficos con más de 1.9 xG en la primera mitad.',
        },
      },
    },
    marketplace: {
      title: 'Juegos Maxime Carter',
      subtitle: 'Paga en línea → descarga tus APK al instante en Mis archivos.',
      openMyFilesBtn: 'Abrir Mis archivos',
      autoUnlocked: 'Desbloqueado automáticamente',
      downloadApkNow: 'Descargar APK ahora',
      openPredictorInFiles: 'Abrir predictor en Mis archivos',
      buyAndUnlock: 'Comprar y desbloquear',
      noAccountRegister: '¿Sin cuenta? Registrarse',
      apkSubtitles: {
        aviator: 'APK Aviator — predictor Crash y acceso inmediato tras el pago.',
        mines: 'APK Mines — acceso inmediato tras el pago.',
        apple: 'APK Apple of Fortune — acceso inmediato tras el pago.',
        kamikaze: 'APK Kamikaze — acceso inmediato tras el pago.',
        swampland: 'APK Swampland — acceso inmediato tras el pago.',
        combo: 'Los 5 APK (Aviator, Mines, Apple of Fortune, Kamikaze, Swampland).',
      },
    },
    bookmakers: {
      eyebrow: 'CASAS DE APUESTAS ASOCIADAS',
      title: 'Casas de apuestas — Registrarse',
      description:
        'Estas son las plataformas oficiales con las que trabajamos. Abre tu cuenta con nuestros enlaces o código promocional para activar tu bono.',
      warning: 'Ninguna ganancia está garantizada. Apuesta solo lo que puedas permitirte perder. 18+.',
      promoCopied: '¡copiado!',
      copyPromoBtn: 'Copiar código promocional',
      step1Title: 'Elige una plataforma',
      step1Desc: 'Compara las ofertas y elige la que mejor se adapte a ti.',
      step2Title: 'Copia tu código promocional',
      step2Desc: 'Un toque copia el código en tu portapapeles.',
      step3Title: 'Crea tu cuenta con el código',
      step3Desc: 'Pégalo en el formulario de registro. Una vez creada la cuenta, no se puede cambiar.',
      recommendedHeader: 'PLATAFORMAS RECOMENDADAS',
      registerBtn: 'Registrarse',
      legalFooter:
        'El juego conlleva riesgos: endeudamiento, adicción... Juega con responsabilidad — 18+. Todos nuestros socios aceptan el código',
      bonuses: {
        xbet: '200% en el 1er depósito hasta 130 000 FCFA con el código 15MAR',
        melbet: '100% hasta 130€ (o equivalente FCFA) con el código 15MAR',
        megapari: 'Bono de bienvenida hasta 130€ con el código 15MAR',
        starz888: 'Bono de bienvenida hasta 130€ con el código 15MAR',
      },
    },
    abonnements: {
      eyebrow: 'SUSCRIPCIONES',
      title: 'Elige tu plan y conviértete en VIP',
      subtitle: 'Pronósticos analizados cada día. Desbloqueo automático al pagar con Mobile Money.',
      popularBadge: 'Popular',
      noCommitment: 'Sin permanencia',
      activeSubscription: 'Suscripción Activa',
      subscribeBtn: 'Suscribirse',
      plans: {
        vip1m: {
          title: 'VIP 1 mes',
          features: ['Pronósticos VIP diarios', 'Seguros + cuotas altas', 'Análisis detallados', 'Sin permanencia'],
        },
        vip3m: {
          title: 'VIP 3 meses',
          features: ['Todo lo de VIP 1 mes', 'Mejor relación calidad/precio', 'Acceso prioritario', 'Sin permanencia'],
        },
        vip12m: {
          title: 'VIP 12 meses',
          features: ['Acceso VIP todo el año', 'Máximo ahorro', 'Historial completo + Pack 5 APK gratis', 'Soporte dedicado'],
        },
      },
    },
    footer: {
      quoteTitle: 'En Maxime Carter Pronos, cada boleto deja huella.',
      quoteDisclaimer:
        'Las apuestas deportivas son juegos de azar y no garantizan ingresos. Maxime Carter Pronos ofrece análisis gratuitos y suscripciones VIP. Juega con responsabilidad — 18+.',
      brandDesc: 'Pronósticos expertos de fútbol. Espacio gratuito diario y análisis VIP exclusivos.',
      ourNetworks: 'NUESTRAS REDES',
      whatsappChannel: 'Canal de WhatsApp',
      navigationHeader: 'NAVEGACIÓN',
      archives: 'Archivos',
      vipPayment: 'Pago VIP',
      legalHelpHeader: 'LEGAL Y AYUDA',
      faq: 'Preguntas frecuentes',
      cgu: 'Términos de uso',
      responsibleGaming: 'Juega de manera responsable. 18+. Apostar implica riesgos.',
      allRightsReserved: 'Todos los derechos reservados',
    },
    floating: {
      onlineSupport: 'En línea · Soporte directo',
      promptText: '¿Necesitas el cupón del día o activar tu acceso VIP? Escríbenos directamente:',
      followWhatsappChannel: 'Seguir Canal de WhatsApp',
      telegramChannel: 'Canal de Telegram (@Maxime_Mindset)',
      vipPaymentMomo: 'Pago VIP (MTN / Orange Money)',
      bookmakerPromoLabel: 'Código promocional:',
    },
    modals: {
      close: 'Cerrar',
      promoCopiedToast: 'copiado al portapapeles',
      payment: {
        eyebrow: 'API DE PAGO MÓVIL AUTOMÁTICO',
        instantAutoUnlock: 'Desbloqueo instantáneo automático',
        chooseOperator: '1. Elige tu operador Mobile Money',
        ussdAutoPush: 'Push USSD automático',
        phoneToDebit: '2. Número Mobile Money a debitar',
        certifiedMerchant: 'Comercio certificado:',
        receiverAccount: 'Cuenta receptora',
        connectingApi: 'Conectando a la API',
        payNow: 'Pagar ahora',
        invalidPhone: 'Introduce un número Mobile Money válido de 9 dígitos.',
        initError: 'No se pudo iniciar el pago Mobile Money.',
        networkError: 'Error de red al conectar con la pasarela Mobile Money.',
        pushSentMtn: 'Notificación Push MTN MoMo enviada al +237',
        pushSentOrange: 'Notificación Push Orange Money enviada al +237',
        processingDetected: 'Validación Mobile Money detectada, desbloqueando automáticamente...',
        txFailed: 'La transacción fue cancelada o rechazada por el operador.',
        txInProgress: 'TRANSACCIÓN EN CURSO',
        confirmOnPhone: 'Confirma en tu teléfono',
        amountLabel: 'Importe:',
        directUssdLabel: 'Código directo si no aparece aviso:',
        unlockAfterPin: 'Desbloqueo tras PIN:',
        automatic100: '100% Automático',
        enteredPinBtn: 'Ya ingresé mi código PIN en mi teléfono',
        paymentConfirmed: 'PAGO CONFIRMADO',
        unlockedAutoTitle: '¡Desbloqueado automáticamente!',
        vipSuccessDesc:
          'Tu suscripción está activa de inmediato. Todos los cupones VIP y estrategias del Bot están desbloqueados.',
        apkSuccessDesc:
          'Tu compra ya está disponible en Mis archivos con descarga directa y predictor en vivo.',
        accessVipBtn: 'Acceder a mis pronósticos VIP',
        openApkFilesBtn: 'Abrir Mis archivos APK',
      },
      auth: {
        eyebrow: 'ÁREA DE MIEMBROS',
        loginTitle: 'Iniciar sesión',
        registerTitle: 'Registrarse',
        loginSub: 'Encuentra tus cupones, Mis archivos APK y tu suscripción VIP.',
        registerSub: 'Crea tu cuenta gratis para acceder a tu espacio personal.',
        emailOrPhone: 'Correo electrónico o teléfono',
        passwordLabel: 'Contraseña',
        recommendedPromo: 'Código promocional recomendado:',
        createAccountBtn: 'Crear mi cuenta',
        notVipYet: '¿Aún no eres VIP?',
        chooseVipPlan: 'Elegir suscripción VIP',
        loginSuccessTitle: 'Sesión iniciada',
        loginSuccessSub: 'Tu espacio personal está sincronizado.',
      },
      contact: {
        eyebrow: 'CONTACTO OFICIAL',
        subtitle: 'Únete a nuestros canales oficiales o escríbenos para soporte VIP.',
        whatsappDirect: 'WhatsApp Directo',
        officialWhatsappChannel: 'Canal Oficial de WhatsApp',
        freePicksDaily: 'Pronósticos gratis y anuncios del día',
        telegramChannel: 'Canal de Telegram',
        officialPage: 'Página oficial',
        support247: 'Soporte 24/7',
      },
      history: {
        eyebrow: 'ARCHIVOS PÚBLICOS · ÚLTIMOS 14 DÍAS',
        title: 'Verificación línea por línea',
        subtitle: '10 ganadas · 1 perdida · 11 pronósticos cerrados (90.9% de acierto).',
        winRateLabel: 'Tasa de acierto:',
        wonWord: 'Ganado',
        lostWord: 'Perdido',
      },
      ticket: {
        title: 'Detalles del cupón',
        totalOdds: 'Cuota total:',
        stake: 'Apuesta:',
        paidWinnings: 'Ganancia pagada:',
        keySelections: 'Selecciones principales:',
        registerWithCode: 'Registrarse con el código',
      },
      files: {
        eyebrow: 'MIS ARCHIVOS · ACCESO DESBLOQUEADO AUTOMÁTICAMENTE',
        title: 'Tus APK y Predictores VIP',
        subtitle: 'Descarga tus archivos .apk o utiliza la señal en vivo con el código',
        emptyState: 'Aún no hay archivos APK desbloqueados.',
        activeLicense: 'Licencia activa',
        livePredictorHeader: 'Predictor en vivo',
        newSignalBtn: 'Nueva señal',
        roundWord: 'Ronda',
        safeCashoutTarget: 'Objetivo de retiro seguro recomendado',
        stabilityIndex: 'Índice de estabilidad de ronda',
        openGameOnBookmaker: 'Abrir juego en tu casa de apuestas:',
      },
      legal: {
        faqEyebrow: 'AYUDA Y RESPUESTAS',
        faqTitle: 'Preguntas Frecuentes (FAQ)',
        q1: '¿Cómo funciona el desbloqueo VIP y APK?',
        a1: 'El pago se procesa automáticamente por API Mobile Money (MTN o Orange Money). En cuanto validas en tu móvil, el acceso se desbloquea al instante.',
        q2: '¿Cómo usar el código promocional 15MAR?',
        a2: 'Al registrarte en 1xBet, Melbet o Megapari mediante nuestros enlaces oficiales, introduce el código 15MAR para activar tu bono de bienvenida.',
        q3: '¿Dónde encuentro mis APK comprados?',
        a3: 'Tras confirmar el pago, aparece el botón Mis archivos en el encabezado y en Marketplace para descargarlos cuando quieras.',
        cguEyebrow: 'INFORMACIÓN LEGAL',
        cguTitle: 'Términos y Condiciones de Uso',
        cgu1: '1. Objeto: Maxime Carter Pronos ofrece análisis deportivos gratuitos, suscripciones VIP sin compromiso y herramientas digitales (Marketplace).',
        cgu2: '2. Aviso 18+: Las apuestas conllevan riesgos financieros y ninguna ganancia está garantizada. Exclusivo para mayores de 18 años.',
        cgu3: '3. Entrega digital automática: Toda suscripción VIP o APK pagado vía API Mobile Money se activa automáticamente tras la confirmación electrónica.',
      },
    },
  },

  it: {
    nav: {
      home: 'Home',
      dailySlip: 'Schedina del giorno',
      winningPicks: 'Pronostici vincenti',
      subscriptions: 'Abbonamenti',
      marketplace: 'Marketplace',
      bookmakers: 'Bookmakers',
      contact: 'Contatto',
      myFiles: 'I miei file',
      login: 'Accedi',
      connectedAs: 'Connesso',
      becomeVip: 'Diventa VIP',
      vipActive: 'VIP Attivo',
      viewVipPicks: 'Vedi pronostici VIP',
      officialPromoLabel: 'Codice promo ufficiale bookmaker:',
      copy: 'Copia',
      unlockedLabel: 'sbloccati',
      languageLabel: 'Lingua del sito',
    },
    ticker: {
      crashLuckyJet: 'Crash · Aviator & Lucky Jet',
      partnerBookmakersCode: 'Bookmaker partner · codice',
      publicArchives: 'Archivi pubblici · vincite e perdite',
      playResponsibly: 'Gioca responsabilmente · 18+',
      photoSlip: 'Schedina verificata',
    },
    hero: {
      liveBadge: 'LIVE · PRONOSTICI DEL GIORNO',
      subtitleLine: 'le tue schedine del giorno',
      description:
        'Selezioni gratuite e analisi VIP pubblicate ogni giorno. Segui i risultati in diretta — anche quando non entra. Gioca responsabilmente, 18+.',
      vipUnlockedBtn: 'Accesso VIP Sbloccato',
      becomeVipBtn: 'Diventa VIP',
      dailySlipBtn: 'Schedina del giorno',
      marketplaceBtn: 'Marketplace',
      bookmakersBtn: 'Bookmakers',
      statsHeader: 'VIP · ULTIMI 14 GIORNI',
      winRate: 'TASSO DI VITTORIA',
      betsWon: 'SCOMMESSE VINTE',
      bestStreak: 'MIGLIOR SERIE',
      netRoi: 'ROI NETTO',
      statsSummary: '10 vinte · 1 persa · 11 pronostici refertati',
      verifyLineByLine: 'Verifica riga per riga',
    },
    coupons: {
      eyebrow: 'ULTIMI PRONOSTICI VINCENTI',
      title: 'Schedine vinte',
      verticalWallBtn: 'Muro scorrevole verticale',
      alignedViewBtn: 'Vista allineata',
      paidBadge: 'PAGATO',
      eventsWord: 'eventi',
      oddsWord: 'quota',
      stakeWord: 'puntata',
      prevAria: 'Precedente',
      nextAria: 'Successivo',
    },
    matchs: {
      liveBadge: 'LIVE · PRONOSTICI DEL GIORNO',
      title: 'Le migliori partite del giorno',
      subtitle: 'Focus campionati principali',
      seeAll: 'Vedi tutto →',
      accumulator: 'Multipla',
      eventsCount: 'Eventi: 2',
      completedCount: '0 su 2 terminati',
      oddsLabel: 'Quota:',
      stakeLabel: 'Puntata:',
      potentialWinnings: 'Vincita potenziale:',
      statusLabel: 'Stato:',
      acceptedStatus: 'Accettata',
      uclLeague: 'Calcio . UEFA Champions League',
      pick1: 'Giocatore subentrato segna: No',
      pick2: 'Totale (2.5) Under',
      copiedFreeNumber: 'Codice 89164551323 copiato',
      copyFreeNumber: 'Copia № schedina gratuita',
      unlockVipTitle: 'Sblocca VIP',
      unlockVipBtn: 'Sblocca VIP',
      vipAutoUnlockedBanner: 'ACCESSO VIP SBLOCCATO AUTOMATICAMENTE',
      vipComboBadge: 'Multipla VIP Quota 7.85',
      vipTicketHeader: 'SCHEDINA VIP DEL GIORNO · CERTIFICATA',
      vipHighConfidence: 'Multipla Alta Affidabilità',
      vipPotentialLabel: 'Vincita potenziale (puntata 100 000 F)',
      vipPick1: 'Vittoria Real Madrid & Under 4.5 gol',
      vipPick2: '1X2 · Vittoria Manchester City (2)',
      vipPick3: 'Entrambe segnano 1° Tempo: Sì',
      vipCodeCopied: 'Codice VIP copiato!',
      copyVipCode: 'Copia codice VIP (894120775)',
      betOn: 'Scommetti su',
      vipTelegramChannel: 'Canale Telegram VIP',
    },
    bot: {
      eyebrow: 'PRONO BOT · ANALISI STATISTICA LIVE',
      title: 'Bot Pronostici Maxime Carter',
      subtitle: 'Seleziona il tuo profilo di puntata per ottenere le migliori combinazioni in tempo reale.',
      recalculateBtn: 'Ricalcola quote',
      reliability: 'Affidabilità',
      lockedTitle: 'Strategia riservata ai membri VIP',
      lockedDesc:
        'Sblocca automaticamente tutte le strategie VIP del Bot e i risultati esatti tramite pagamento istantaneo Mobile Money.',
      unlockWithMomoBtn: 'Sblocca automaticamente con Mobile Money',
      confidenceLabel: 'Fiducia',
      oddsLabel: 'Quota',
      optimalPick: 'Pronostico ottimale:',
      analysisLabel: 'Analisi:',
      officialPromoInfo: 'Codice promo ufficiale bookmaker:',
      selectionCopied: 'Selezione copiata',
      copyBotPick: 'Copia pronostico del bot',
      calcEyebrow: 'CALCOLATORE VINCITE',
      calcTitle: 'Simulazione schedina',
      totalCombinedOdds: 'Quota totale multipla',
      simulatedStake: 'Puntata simulata',
      potentialGain: 'Vincita potenziale',
      betOnWithCode: 'Scommetti su',
      unlockAllVipSignals: 'Sblocca tutti i segnali VIP',
      strategies: {
        safe: {
          name: 'Schedina Safe Algoritmica',
          badge: 'Gratis · 94%',
          desc: 'Selezione ad alta probabilità per proteggere e far crescere il tuo bankroll.',
          oddsTarget: 'Quota 2.31',
          m1Pred: 'Subentrato segna: No',
          m1Reason: 'Meno del 6% di gol segnati da panchinari nelle ultime 12 gare europee.',
          m2Pred: 'Totale Under (2.5)',
          m2Reason: 'Difese compatte con media di 0.8 reti subite a partita.',
        },
        balanced: {
          name: 'Multipla VIP Bilanciata',
          badge: 'VIP · Quota Ottimale',
          desc: 'Equilibrio ideale tra rendimento elevato e controllo statistico.',
          oddsTarget: 'Quota 5.93',
          m1Pred: 'Totale Under (2.5)',
          m1Reason: 'Controllo tattico del Real Madrid in casa.',
          m2Pred: '1X2 · Vittoria Man City (2)',
          m2Reason: 'Superiorità nel possesso palla e concretezza offensiva.',
          m3Pred: 'Doppia Chance · X2',
          m3Reason: 'Il Siviglia è imbattuto negli ultimi 6 scontri diretti contro il Levante.',
        },
        big_odds: {
          name: 'Quote Alte & Risultati Esatti',
          badge: 'VIP · Moltiplicatore',
          desc: 'Rilevamento quote di valore ispirato alle nostre vincite oltre 10 milioni FCFA.',
          oddsTarget: 'Quota 143.00',
          m1Pred: 'Risultato esatto: 3-1',
          m1Reason: 'Media costante di 3 gol casalinghi per Al Nassr.',
          m2Pred: 'Risultato esatto: 3-0',
          m2Reason: 'Pressing alto inglese contro una difesa fragile in trasferta.',
        },
        goals: {
          name: 'Speciale Gol & 1° Tempo',
          badge: 'VIP · Value Bets',
          desc: 'Analisi Expected Goals (xG) mirata alle partenze veloci nel primo tempo.',
          oddsTarget: 'Quota 3.58',
          m1Pred: 'Goal 1° Tempo: Sì',
          m1Reason: 'Ritmo offensivo immediato nei primi 25 minuti.',
          m2Pred: 'Goal 1° Tempo: Sì',
          m2Reason: 'Due attacchi prolifici con oltre 1.9 xG nel primo tempo.',
        },
      },
    },
    marketplace: {
      title: 'Giochi Maxime Carter',
      subtitle: 'Paga online → scarica subito i tuoi APK in I miei file.',
      openMyFilesBtn: 'Apri I miei file',
      autoUnlocked: 'Sbloccato automaticamente',
      downloadApkNow: 'Scarica APK ora',
      openPredictorInFiles: 'Apri predittore in I miei file',
      buyAndUnlock: 'Acquista e sblocca',
      noAccountRegister: 'Nessun account? Registrati',
      apkSubtitles: {
        aviator: 'APK Aviator — predittore Crash e accesso immediato dopo il pagamento.',
        mines: 'APK Mines — accesso immediato dopo il pagamento.',
        apple: 'APK Apple of Fortune — accesso immediato dopo il pagamento.',
        kamikaze: 'APK Kamikaze — accesso immediato dopo il pagamento.',
        swampland: 'APK Swampland — accesso immediato dopo il pagamento.',
        combo: 'Tutti i 5 APK (Aviator, Mines, Apple of Fortune, Kamikaze, Swampland).',
      },
    },
    bookmakers: {
      eyebrow: 'BOOKMAKER PARTNER',
      title: 'Bookmakers — Registrati',
      description:
        'Ecco i bookmaker ufficiali con cui collaboriamo. Apri un conto tramite i nostri link o codice promo per ottenere il bonus.',
      warning: 'Nessuna vincita è garantita. Scommetti solo ciò che puoi permetterti di perdere. 18+.',
      promoCopied: 'copiato!',
      copyPromoBtn: 'Copia codice promo',
      step1Title: 'Scegli una piattaforma',
      step1Desc: 'Confronta le offerte e scegli quella adatta a te.',
      step2Title: 'Copia il codice promo',
      step2Desc: 'Un tocco sul codice lo copia negli appunti.',
      step3Title: 'Crea il conto con il codice',
      step3Desc: 'Incollalo nel modulo di registrazione. Una volta creato il conto, non è più modificabile.',
      recommendedHeader: 'LE NOSTRE PIATTAFORME CONSIGLIATE',
      registerBtn: 'Registrati',
      legalFooter:
        'Il gioco comporta rischi finanziari. Gioca responsabilmente — 18+. Tutti i partner accettano il codice',
      bonuses: {
        xbet: '200% sul 1° deposito fino a 130 000 FCFA con codice promo 15MAR',
        melbet: '100% fino a 130€ (o equivalente FCFA) con codice promo 15MAR',
        megapari: 'Bonus di benvenuto fino a 130€ con codice promo 15MAR',
        starz888: 'Bonus di benvenuto fino a 130€ con codice promo 15MAR',
      },
    },
    abonnements: {
      eyebrow: 'ABBONAMENTI',
      title: 'Scegli il tuo abbonamento e diventa VIP',
      subtitle: 'Pronostici analizzati ogni giorno. Sblocco automatico al pagamento Mobile Money.',
      popularBadge: 'Popolare',
      noCommitment: 'Senza vincoli',
      activeSubscription: 'Abbonamento Attivo',
      subscribeBtn: 'Abbonati',
      plans: {
        vip1m: {
          title: 'VIP 1 mese',
          features: ['Pronostici VIP giornalieri', 'Safe + quote alte', 'Analisi dettagliate', 'Senza vincoli'],
        },
        vip3m: {
          title: 'VIP 3 mesi',
          features: ['Tutto il VIP 1 mese', 'Miglior rapporto qualità/prezzo', 'Accesso prioritario', 'Senza vincoli'],
        },
        vip12m: {
          title: 'VIP 12 mesi',
          features: ['Accesso VIP tutto l’anno', 'Massimo risparmio', 'Storico VIP + Pack 5 APK incluso', 'Supporto dedicato'],
        },
      },
    },
    footer: {
      quoteTitle: 'Da Maxime Carter Pronos, ogni schedina lascia una traccia.',
      quoteDisclaimer:
        'Le scommesse sportive sono giochi d’azzardo e non garantiscono guadagni. Gioca responsabilmente — 18+.',
      brandDesc: 'Pronostici calcio esperti. Area gratuita giornaliera e analisi VIP esclusive.',
      ourNetworks: 'I NOSTRI SOCIAL',
      whatsappChannel: 'Canale WhatsApp',
      navigationHeader: 'NAVIGAZIONE',
      archives: 'Archivi',
      vipPayment: 'Pagamento VIP',
      legalHelpHeader: 'LEGALE & AIUTO',
      faq: 'FAQ',
      cgu: 'Termini d’uso',
      responsibleGaming: 'Gioca responsabilmente. 18+. Le scommesse comportano rischi.',
      allRightsReserved: 'Tutti i diritti riservati',
    },
    floating: {
      onlineSupport: 'Online · Assistenza diretta',
      promptText: 'Vuoi la schedina del giorno o attivare l’accesso VIP? Scrivici direttamente:',
      followWhatsappChannel: 'Segui il Canale WhatsApp',
      telegramChannel: 'Canale Telegram (@Maxime_Mindset)',
      vipPaymentMomo: 'Pagamento VIP (MTN / Orange Money)',
      bookmakerPromoLabel: 'Codice promo bookmaker:',
    },
    modals: {
      close: 'Chiudi',
      promoCopiedToast: 'copiato negli appunti',
      payment: {
        eyebrow: 'API PAGAMENTO MOBILE AUTOMATICO',
        instantAutoUnlock: 'Sblocco istantaneo automatico',
        chooseOperator: '1. Scegli il tuo operatore Mobile Money',
        ussdAutoPush: 'Push USSD automatico',
        phoneToDebit: '2. Numero Mobile Money da addebitare',
        certifiedMerchant: 'Commerciante certificato:',
        receiverAccount: 'Conto destinatario',
        connectingApi: 'Connessione API',
        payNow: 'Paga ora',
        invalidPhone: 'Inserisci un numero Mobile Money valido di 9 cifre.',
        initError: 'Impossibile avviare il pagamento Mobile Money.',
        networkError: 'Errore di rete durante la connessione al gateway Mobile Money.',
        pushSentMtn: 'Notifica Push MTN MoMo inviata a +237',
        pushSentOrange: 'Notifica Push Orange Money inviata a +237',
        processingDetected: 'Conferma rilevata, sblocco automatico in corso...',
        txFailed: 'Transazione annullata o rifiutata dall’operatore.',
        txInProgress: 'TRANSAZIONE IN CORSO',
        confirmOnPhone: 'Conferma sul tuo telefono',
        amountLabel: 'Importo:',
        directUssdLabel: 'Codice diretto se non appare l’avviso:',
        unlockAfterPin: 'Sblocco dopo PIN:',
        automatic100: '100% Automatico',
        enteredPinBtn: 'Ho inserito il codice PIN sul mio telefono',
        paymentConfirmed: 'PAGAMENTO CONFERMATO',
        unlockedAutoTitle: 'Sbloccato automaticamente!',
        vipSuccessDesc:
          'Il tuo abbonamento è subito attivo. Tutte le schedine VIP e i segnali del Bot sono sbloccati.',
        apkSuccessDesc:
          'Il tuo acquisto è subito disponibile in I miei file con download diretto e predittore attivo.',
        accessVipBtn: 'Accedi ai pronostici VIP sbloccati',
        openApkFilesBtn: 'Apri I miei file APK',
      },
      auth: {
        eyebrow: 'AREA MEMBRI',
        loginTitle: 'Accedi',
        registerTitle: 'Registrati',
        loginSub: 'Trova le tue schedine, I miei file APK e il tuo abbonamento VIP.',
        registerSub: 'Crea il tuo account gratuito per sincronizzare il tuo spazio.',
        emailOrPhone: 'Email o numero di telefono',
        passwordLabel: 'Password',
        recommendedPromo: 'Codice promo consigliato:',
        createAccountBtn: 'Crea il mio account',
        notVipYet: 'Non sei ancora VIP?',
        chooseVipPlan: 'Scegli un abbonamento VIP',
        loginSuccessTitle: 'Accesso effettuato',
        loginSuccessSub: 'Il tuo profilo è sincronizzato.',
      },
      contact: {
        eyebrow: 'CONTATTO UFFICIALE',
        subtitle: 'Unisciti ai nostri canali ufficiali o scrivici per assistenza VIP.',
        whatsappDirect: 'WhatsApp Diretto',
        officialWhatsappChannel: 'Canale Ufficiale WhatsApp',
        freePicksDaily: 'Pronostici gratuiti e annunci del giorno',
        telegramChannel: 'Canale Telegram',
        officialPage: 'Pagina ufficiale',
        support247: 'Assistenza 7g/7',
      },
      history: {
        eyebrow: 'ARCHIVI PUBBLICI · ULTIMI 14 GIORNI',
        title: 'Verifica riga per riga',
        subtitle: '10 vinte · 1 persa · 11 pronostici refertati (90.9% di successo).',
        winRateLabel: 'Tasso di successo:',
        wonWord: 'Vinto',
        lostWord: 'Perso',
      },
      ticket: {
        title: 'Dettagli schedina',
        totalOdds: 'Quota totale:',
        stake: 'Puntata:',
        paidWinnings: 'Vincita pagata:',
        keySelections: 'Selezioni principali:',
        registerWithCode: 'Registrati con il codice',
      },
      files: {
        eyebrow: 'I MIEI FILE · ACCESSO SBLOCCATO AUTOMATICAMENTE',
        title: 'I tuoi APK & Predittori VIP',
        subtitle: 'Scarica direttamente i file .apk o usa il segnale live qui sotto con il codice',
        emptyState: 'Nessun file APK sbloccato al momento.',
        activeLicense: 'Licenza attiva',
        livePredictorHeader: 'Segnale Predittore Live',
        newSignalBtn: 'Nuovo segnale',
        roundWord: 'Turno',
        safeCashoutTarget: 'Obiettivo di incasso sicuro consigliato',
        stabilityIndex: 'Indice di stabilità turno',
        openGameOnBookmaker: 'Apri il gioco sul tuo bookmaker:',
      },
      legal: {
        faqEyebrow: 'AIUTO & RISPOSTE',
        faqTitle: 'Domande Frequenti (FAQ)',
        q1: 'Come funziona lo sblocco VIP e APK?',
        a1: 'Il pagamento avviene automaticamente tramite API Mobile Money (MTN o Orange Money). Appena confermi sul telefono, i contenuti si sbloccano all’istante.',
        q2: 'Come usare il codice promo 15MAR?',
        a2: 'Durante la registrazione su 1xBet, Melbet o Megapari tramite i nostri link ufficiali, inserisci 15MAR per attivare il bonus.',
        q3: 'Dove trovo gli APK acquistati?',
        a3: 'Dopo il pagamento appare il pulsante I miei file nella barra superiore e nella sezione Marketplace.',
        cguEyebrow: 'INFORMAZIONI LEGALI',
        cguTitle: 'Termini e Condizioni d’Uso',
        cgu1: '1. Oggetto: Maxime Carter Pronos offre analisi sportive gratuite, abbonamenti VIP senza vincoli e strumenti digitali (Marketplace).',
        cgu2: '2. Avviso 18+: Le scommesse comportano rischi finanziari e nessuna vincita è garantita. Riservato ai maggiorenni (18+).',
        cgu3: '3. Consegna digitale automatica: Ogni abbonamento VIP o APK pagato tramite API Mobile Money viene attivato immediatamente alla conferma.',
      },
    },
  },

  zh: {
    nav: {
      home: '首页',
      dailySlip: '今日投注单',
      winningPicks: '中奖实单',
      subscriptions: 'VIP会员',
      marketplace: '应用商城',
      bookmakers: '博彩平台',
      contact: '联系我们',
      myFiles: '我的文件',
      login: '登录',
      connectedAs: '已登录',
      becomeVip: '开通 VIP',
      vipActive: 'VIP 已激活',
      viewVipPicks: '查看 VIP 推荐',
      officialPromoLabel: '官方优惠码：',
      copy: '复制',
      unlockedLabel: '已解锁',
      languageLabel: '网站语言',
    },
    ticker: {
      crashLuckyJet: 'Crash · Aviator & Lucky Jet',
      partnerBookmakersCode: '官方合作平台 · 优惠码',
      publicArchives: '公开战绩档案 · 盈亏透明',
      playResponsibly: '理性投注 · 仅限18+',
      photoSlip: '实单截图',
    },
    hero: {
      liveBadge: '实时 · 今日精选推介',
      subtitleLine: '每日精选投注单',
      description:
        '每日发布免费精选与 VIP 深度分析。实时公开追踪所有赛果——无论红黑完全透明。请理性娱乐，仅限 18+。',
      vipUnlockedBtn: 'VIP 权限已自动解锁',
      becomeVipBtn: '开通 VIP',
      dailySlipBtn: '今日投注单',
      marketplaceBtn: '应用商城',
      bookmakersBtn: '博彩平台',
      statsHeader: 'VIP · 最近 14 天战绩',
      winRate: '胜率',
      betsWon: '命中场次',
      bestStreak: '最高连红',
      netRoi: '净投资回报率',
      statsSummary: '10 红 · 1 黑 · 共结算 11 单',
      verifyLineByLine: '逐条核验战绩',
    },
    coupons: {
      eyebrow: '最新高额中奖实单',
      title: '中奖投注单',
      verticalWallBtn: '垂直滑动展示墙',
      alignedViewBtn: '横向排列视图',
      paidBadge: '已派彩',
      eventsWord: '场赛事',
      oddsWord: '赔率',
      stakeWord: '本金',
      prevAria: '上一页',
      nextAria: '下一页',
    },
    matchs: {
      liveBadge: '实时 · 今日精选推介',
      title: '今日最佳焦点赛事',
      subtitle: '聚焦欧洲顶级联赛',
      seeAll: '查看全部 →',
      accumulator: '串关组合',
      eventsCount: '赛事数量：2',
      completedCount: '0 / 2 已完赛',
      oddsLabel: '总赔率：',
      stakeLabel: '投注本金：',
      potentialWinnings: '预计返还：',
      statusLabel: '状态：',
      acceptedStatus: '已受理',
      uclLeague: '足球 · 欧洲冠军联赛',
      pick1: '替补球员进球：否',
      pick2: '总进球数 小于 (2.5)',
      copiedFreeNumber: '单号 89164551323 已复制',
      copyFreeNumber: '复制免费投注单号',
      unlockVipTitle: '解锁 VIP 专享单',
      unlockVipBtn: '立即解锁 VIP',
      vipAutoUnlockedBanner: 'VIP 权限已自动解锁',
      vipComboBadge: 'VIP 串关 赔率 7.85',
      vipTicketHeader: '今日认证 VIP 核心单',
      vipHighConfidence: '高信心精选串关',
      vipPotentialLabel: '预计派彩（本金 100,000 F）',
      vipPick1: '皇家马德里胜 & 总进球小于 4.5',
      vipPick2: '独赢 1X2 · 曼城客胜 (V2)',
      vipPick3: '上半场双方均进球：是',
      vipCodeCopied: 'VIP 单号已复制！',
      copyVipCode: '复制 VIP 单号 (894120775)',
      betOn: '前往投注',
      vipTelegramChannel: 'VIP Telegram 频道',
    },
    bot: {
      eyebrow: '智能预测机器人 · 实时数据模型',
      title: 'Maxime Carter 智能预测机器人',
      subtitle: '选择您的投注策略，实时计算最优串关组合与期望收益。',
      recalculateBtn: '重新计算赔率',
      reliability: '稳定度',
      lockedTitle: 'VIP 会员专属策略',
      lockedDesc: '通过 Mobile Money 自动支付，即时解锁全部 VIP 智能策略与波胆比分推荐。',
      unlockWithMomoBtn: '使用 Mobile Money 自动解锁',
      confidenceLabel: '信心指数',
      oddsLabel: '赔率',
      optimalPick: '最佳推荐：',
      analysisLabel: '数据分析：',
      officialPromoInfo: '官方注册优惠码：',
      selectionCopied: '推荐组合已复制',
      copyBotPick: '复制机器人推荐',
      calcEyebrow: '收益计算器',
      calcTitle: '投注收益模拟',
      totalCombinedOdds: '串关总赔率',
      simulatedStake: '模拟本金',
      potentialGain: '预计收益',
      betOnWithCode: '前往投注',
      unlockAllVipSignals: '解锁全部 VIP 信号',
      strategies: {
        safe: {
          name: '算法稳健安全单',
          badge: '免费 · 94%',
          desc: '高概率严选方案，专注于稳健保护并持续增长您的资金池。',
          oddsTarget: '赔率 2.31',
          m1Pred: '替补球员进球：否',
          m1Reason: '两队近12场欧战中替补进球占比低于6%。',
          m2Pred: '总进球 小于 (2.5)',
          m2Reason: '双方防线紧凑，场均失球仅0.8球。',
        },
        balanced: {
          name: 'VIP 均衡高回报串关',
          badge: 'VIP · 最优赔率',
          desc: '兼顾高回报率与顶级联赛数据稳定性的理想组合。',
          oddsTarget: '赔率 5.93',
          m1Pred: '总进球 小于 (2.5)',
          m1Reason: '皇马主场战术控制力极强，限制对手反击空间。',
          m2Pred: '独赢 · 曼城胜 (V2)',
          m2Reason: '控球率与强强对话终结能力明显占优。',
          m3Pred: '双重机会 · 客胜或平 (2X)',
          m3Reason: '塞维利亚近6次交锋保持不败。',
        },
        big_odds: {
          name: '高倍波胆与冷门捕捉',
          badge: 'VIP · 超高倍',
          desc: '源自千万级 FCFA 中奖实单的高价值波胆算法。',
          oddsTarget: '赔率 143.00',
          m1Pred: '精准比分：3-1',
          m1Reason: '利雅得胜利本赛季主场场均稳定打入3球。',
          m2Pred: '精准比分：3-0',
          m2Reason: '英超前场高压逼抢克制客队脆弱防线。',
        },
        goals: {
          name: '进球数与半场精选',
          badge: 'VIP · 价值投注',
          desc: '基于预期进球 (xG) 模型捕捉上半场快速破门机会。',
          oddsTarget: '赔率 3.58',
          m1Pred: '上半场双方进球：是',
          m1Reason: '开场前25分钟进攻节奏极快。',
          m2Pred: '上半场双方进球：是',
          m2Reason: '双方上半场合计预期进球超过 1.9 xG。',
        },
      },
    },
    marketplace: {
      title: 'Maxime Carter 游戏工具',
      subtitle: '在线自动支付 → 立即在“我的文件”中下载 APK 与开启预测器。',
      openMyFilesBtn: '打开我的文件',
      autoUnlocked: '已自动解锁',
      downloadApkNow: '立即下载 APK',
      openPredictorInFiles: '在“我的文件”中打开预测器',
      buyAndUnlock: '购买并自动解锁',
      noAccountRegister: '还没有账号？立即注册',
      apkSubtitles: {
        aviator: 'Aviator 飞行员 APK — 实时倍率预测，付款后立即自动解锁。',
        mines: 'Mines 扫雷 APK — 付款后立即自动解锁。',
        apple: 'Apple of Fortune 幸运苹果 APK — 付款后立即自动解锁。',
        kamikaze: 'Kamikaze 神风 APK — 付款后立即自动解锁。',
        swampland: 'Swampland 沼泽 APK — 付款后立即自动解锁。',
        combo: '五合一全套礼包（Aviator、Mines、Apple of Fortune、Kamikaze、Swampland）。',
      },
    },
    bookmakers: {
      eyebrow: '官方合作伙伴',
      title: '合作博彩平台 — 立即注册',
      description:
        '以下是我们的官方合作平台。通过专属链接并使用优惠码注册即可激活最高首存红利。',
      warning: '博彩不保证稳赚不赔，请量力而行。仅限 18 岁以上成年人。',
      promoCopied: '已复制！',
      copyPromoBtn: '复制优惠码',
      step1Title: '选择平台',
      step1Desc: '对比各平台首存优惠，选择最适合您的平台。',
      step2Title: '复制专属优惠码',
      step2Desc: '点击即可一键复制优惠码到剪贴板。',
      step3Title: '填写优惠码完成注册',
      step3Desc: '在注册表单优惠码栏粘贴使用，注册完成后无法补填。',
      recommendedHeader: '官方推荐平台',
      registerBtn: '立即注册',
      legalFooter: '博彩存在财务与成瘾风险，请理性参与 — 18+。所有合作平台均支持优惠码',
      bonuses: {
        xbet: '使用优惠码 15MAR 享首存 200% 奖励，最高 130,000 FCFA',
        melbet: '使用优惠码 15MAR 享首存 100% 奖励，最高 130€',
        megapari: '使用优惠码 15MAR 享最高 130€ 欢迎红利',
        starz888: '使用优惠码 15MAR 享最高 130€ 欢迎红利',
      },
    },
    abonnements: {
      eyebrow: 'VIP 会员套餐',
      title: '选择您的套餐并立即成为 VIP',
      subtitle: '每日精选深度分析，Mobile Money 支付后全自动秒速解锁。',
      popularBadge: '最受欢迎',
      noCommitment: '无捆绑合约',
      activeSubscription: '当前已激活',
      subscribeBtn: '立即订阅',
      plans: {
        vip1m: {
          title: 'VIP 1个月',
          features: ['每日 VIP 核心推荐', '稳胆 + 高倍串关', '详细数据分析', '随时自由续订'],
        },
        vip3m: {
          title: 'VIP 3个月',
          features: ['包含月卡全部权益', '超高性价比首选', '优先获取内幕信号', '无捆绑合约'],
        },
        vip12m: {
          title: 'VIP 12个月（年卡）',
          features: ['全年无限制 VIP 权限', '最大幅度节省费用', '完整历史档案 + 免费赠送全部5款 APK', '专属客服支持'],
        },
      },
    },
    footer: {
      quoteTitle: '在 Maxime Carter Pronos，每一张实单都有迹可循。',
      quoteDisclaimer:
        '体育博彩属于概率游戏，不承诺固定收益。请理性投注 — 仅限 18+。',
      brandDesc: '专业足球赛事分析，每日免费公推与 VIP 独家实单。',
      ourNetworks: '官方社交媒体',
      whatsappChannel: 'WhatsApp 频道',
      navigationHeader: '网站导航',
      archives: '历史战绩',
      vipPayment: 'VIP 开通支付',
      legalHelpHeader: '法律与帮助',
      faq: '常见问题 (FAQ)',
      cgu: '服务条款',
      responsibleGaming: '理性博彩 · 18+ · 投注有风险。',
      allRightsReserved: '保留所有权利',
    },
    floating: {
      onlineSupport: '在线 · 官方直连客服',
      promptText: '需要今日推介或开通 VIP 权限？直接联系我们：',
      followWhatsappChannel: '关注 WhatsApp 官方频道',
      telegramChannel: 'Telegram 频道 (@Maxime_Mindset)',
      vipPaymentMomo: 'VIP 自动支付 (MTN / Orange Money)',
      bookmakerPromoLabel: '官方优惠码：',
    },
    modals: {
      close: '关闭',
      promoCopiedToast: '已复制到剪贴板',
      payment: {
        eyebrow: '全自动移动支付 API',
        instantAutoUnlock: '付款后秒速自动解锁',
        chooseOperator: '1. 选择您的 Mobile Money 运营商',
        ussdAutoPush: '自动发送 USSD 支付推送',
        phoneToDebit: '2. 输入扣款手机号码',
        certifiedMerchant: '认证商户：',
        receiverAccount: '收款账户',
        connectingApi: '正在连接支付接口',
        payNow: '立即支付',
        invalidPhone: '请输入有效的 9 位 Mobile Money 手机号码。',
        initError: '无法发起移动支付请求。',
        networkError: '连接移动支付网关时发生网络错误。',
        pushSentMtn: 'MTN MoMo 支付推送已发送至 +237',
        pushSentOrange: 'Orange Money 支付推送已发送至 +237',
        processingDetected: '已检测到付款确认，正在自动解锁权限...',
        txFailed: '交易已取消或被运营商拒绝。',
        txInProgress: '交易处理中',
        confirmOnPhone: '请在手机上输入密码确认',
        amountLabel: '支付金额：',
        directUssdLabel: '若未收到弹窗请拨打：',
        unlockAfterPin: '确认后解锁方式：',
        automatic100: '100% 全自动解锁',
        enteredPinBtn: '我已在手机上完成 PIN 码确认',
        paymentConfirmed: '支付已确认',
        unlockedAutoTitle: '已自动解锁！',
        vipSuccessDesc: '您的 VIP 会员已即时生效，所有 VIP 串关与机器人策略现已全部开放。',
        apkSuccessDesc: '您购买的应用已自动解锁至“我的文件”，可立即下载 APK 并使用实时预测器。',
        accessVipBtn: '立即查看已解锁 VIP 推荐',
        openApkFilesBtn: '打开我的 APK 文件',
      },
      auth: {
        eyebrow: '会员中心',
        loginTitle: '登录账号',
        registerTitle: '免费注册',
        loginSub: '查看您的专属实单、已解锁 APK 文件与 VIP 状态。',
        registerSub: '免费创建个人账户以同步您的已购内容。',
        emailOrPhone: '电子邮箱或手机号',
        passwordLabel: '密码',
        recommendedPromo: '合作平台推荐优惠码：',
        createAccountBtn: '创建账户',
        notVipYet: '还不是 VIP 会员？',
        chooseVipPlan: '选择 VIP 套餐',
        loginSuccessTitle: '登录成功',
        loginSuccessSub: '您的个人空间已同步。',
      },
      contact: {
        eyebrow: '官方联系方式',
        subtitle: '加入我们的官方频道或直接联系客服获取 VIP 协助。',
        whatsappDirect: 'WhatsApp 在线直连',
        officialWhatsappChannel: 'WhatsApp 官方频道',
        freePicksDaily: '每日免费公推与最新动态',
        telegramChannel: 'Telegram 官方频道',
        officialPage: '官方主页',
        support247: '7×24小时全天候支持',
      },
      history: {
        eyebrow: '公开战绩档案 · 最近 14 天',
        title: '逐条赛果核验',
        subtitle: '10 红 · 1 黑 · 共结算 11 场（胜率 90.9%）。',
        winRateLabel: '总胜率：',
        wonWord: '命中',
        lostWord: '未中',
      },
      ticket: {
        title: '投注单详情',
        totalOdds: '总赔率：',
        stake: '投注本金：',
        paidWinnings: '实付奖金：',
        keySelections: '核心精选赛事：',
        registerWithCode: '使用优惠码注册',
      },
      files: {
        eyebrow: '我的文件 · 已自动解锁访问',
        title: '您的 VIP APK 与实时预测器',
        subtitle: '直接下载 .apk 安装包或在下方使用实时信号，配合官方优惠码',
        emptyState: '暂无已解锁的 APK 文件。',
        activeLicense: '授权已激活',
        livePredictorHeader: '实时信号预测器',
        newSignalBtn: '生成新信号',
        roundWord: '轮次',
        safeCashoutTarget: '建议安全提现倍率',
        stabilityIndex: '本轮稳定指数',
        openGameOnBookmaker: '在博彩平台打开游戏：',
      },
      legal: {
        faqEyebrow: '帮助与解答',
        faqTitle: '常见问题解答 (FAQ)',
        q1: 'VIP 和 APK 自动解锁如何运作？',
        a1: '付款通过 MTN Mobile Money 或 Orange Money API 全自动处理。手机确认付款后，网页端立即自动解锁，无需人工等待。',
        q2: '如何使用优惠码 15MAR？',
        a2: '通过本站官方链接注册 1xBet、Melbet 或 Megapari 时，在优惠码栏输入 15MAR 即可激活欢迎奖金。',
        q3: '购买后的 APK 在哪里下载？',
        a3: '付款确认后，顶部导航栏和商城区域会显示“我的文件”按钮，随时点击即可下载 APK。',
        cguEyebrow: '法律声明',
        cguTitle: '服务条款与使用协议',
        cgu1: '1. 服务内容：Maxime Carter Pronos 提供免费赛事分析、无捆绑 VIP 会员订阅以及数字软件工具。',
        cgu2: '2. 18+ 风险提示：体育博彩具有财务风险，不保证任何收益，严禁未满 18 周岁人士参与。',
        cgu3: '3. 自动数字交付：通过移动支付 API 完成付款的所有 VIP 套餐或 APK 产品均在电子确认后自动激活。',
      },
    },
  },

  pt: {
    nav: {
      home: 'Início',
      dailySlip: 'Bilhete do dia',
      winningPicks: 'Bilhetes ganhos',
      subscriptions: 'Assinaturas',
      marketplace: 'Marketplace',
      bookmakers: 'Casas de apostas',
      contact: 'Contacto',
      myFiles: 'Meus ficheiros',
      login: 'Entrar',
      connectedAs: 'Conectado',
      becomeVip: 'Tornar-se VIP',
      vipActive: 'VIP Ativo',
      viewVipPicks: 'Ver prognósticos VIP',
      officialPromoLabel: 'Código promocional oficial:',
      copy: 'Copiar',
      unlockedLabel: 'desbloqueados',
      languageLabel: 'Idioma do site',
    },
    ticker: {
      crashLuckyJet: 'Crash · Aviator & Lucky Jet',
      partnerBookmakersCode: 'Casas parceiras · código',
      publicArchives: 'Arquivos públicos · ganhos e perdas',
      playResponsibly: 'Jogue com responsabilidade · 18+',
      photoSlip: 'Bilhete verificado',
    },
    hero: {
      liveBadge: 'AO VIVO · PROGNÓSTICOS DO DIA',
      subtitleLine: 'os teus bilhetes do dia',
      description:
        'Seleções gratuitas e análises VIP publicadas todos os dias. Acompanha os resultados ao vivo — incluindo quando falha. Jogue com responsabilidade, 18+.',
      vipUnlockedBtn: 'Acesso VIP Desbloqueado',
      becomeVipBtn: 'Tornar-se VIP',
      dailySlipBtn: 'Bilhete do dia',
      marketplaceBtn: 'Marketplace',
      bookmakersBtn: 'Casas de apostas',
      statsHeader: 'VIP · ÚLTIMOS 14 DIAS',
      winRate: 'TAXA DE ACERTO',
      betsWon: 'APOSTAS GANHAS',
      bestStreak: 'MELHOR SÉRIE',
      netRoi: 'ROI LÍQUIDO',
      statsSummary: '10 ganhas · 1 perdida · 11 prognósticos resolvidos',
      verifyLineByLine: 'Verificar linha por linha',
    },
    coupons: {
      eyebrow: 'ÚLTIMOS PROGNÓSTICOS VENCEDORES',
      title: 'Bilhetes ganhos',
      verticalWallBtn: 'Muro deslizante vertical',
      alignedViewBtn: 'Vista alinhada',
      paidBadge: 'PAGO',
      eventsWord: 'eventos',
      oddsWord: 'odd',
      stakeWord: 'aposta',
      prevAria: 'Anterior',
      nextAria: 'Seguinte',
    },
    matchs: {
      liveBadge: 'AO VIVO · PROGNÓSTICOS DO DIA',
      title: 'Os melhores jogos do dia',
      subtitle: 'Foco nas principais ligas',
      seeAll: 'Ver tudo →',
      accumulator: 'Múltipla',
      eventsCount: 'Eventos: 2',
      completedCount: '0 de 2 terminados',
      oddsLabel: 'Odds:',
      stakeLabel: 'Aposta:',
      potentialWinnings: 'Ganhos potenciais:',
      statusLabel: 'Estado:',
      acceptedStatus: 'Aceite',
      uclLeague: 'Futebol . Liga dos Campeões da UEFA',
      pick1: 'Jogador suplente vai marcar: Não',
      pick2: 'Total (2.5) Menos de',
      copiedFreeNumber: 'Número 89164551323 copiado',
      copyFreeNumber: 'Copiar № bilhete grátis',
      unlockVipTitle: 'Desbloquear VIP',
      unlockVipBtn: 'Desbloquear VIP',
      vipAutoUnlockedBanner: 'ACESSO VIP DESBLOQUEADO AUTOMATICAMENTE',
      vipComboBadge: 'Múltipla VIP Odd 7.85',
      vipTicketHeader: 'BILHETE VIP DO DIA · CERTIFICADO',
      vipHighConfidence: 'Múltipla de Alta Confiança',
      vipPotentialLabel: 'Ganhos potenciais (aposta 100 000 F)',
      vipPick1: 'Vitória Real Madrid e Menos de 4.5 golos',
      vipPick2: '1X2 · Vitória Manchester City (V2)',
      vipPick3: 'Ambas marcam na 1ª Parte: Sim',
      vipCodeCopied: 'Código VIP copiado!',
      copyVipCode: 'Copiar código VIP (894120775)',
      betOn: 'Apostar na',
      vipTelegramChannel: 'Canal Telegram VIP',
    },
    bot: {
      eyebrow: 'BOT PRONOS · ANÁLISE ESTATÍSTICA AO VIVO',
      title: 'Bot de Prognósticos Maxime Carter',
      subtitle: 'Seleciona o teu perfil de aposta para obter as melhores combinações em tempo real.',
      recalculateBtn: 'Recalcular odds',
      reliability: 'Fiabilidade',
      lockedTitle: 'Estratégia reservada a membros VIP',
      lockedDesc:
        'Desbloqueia automaticamente todas as estratégias VIP do Bot e resultados exatos por pagamento Mobile Money instantâneo.',
      unlockWithMomoBtn: 'Desbloquear automaticamente com Mobile Money',
      confidenceLabel: 'Confiança',
      oddsLabel: 'Odd',
      optimalPick: 'Prognóstico ideal:',
      analysisLabel: 'Análise:',
      officialPromoInfo: 'Código promocional oficial:',
      selectionCopied: 'Seleção copiada',
      copyBotPick: 'Copiar prognóstico do bot',
      calcEyebrow: 'CALCULADORA DE GANHOS',
      calcTitle: 'Simulação do bilhete',
      totalCombinedOdds: 'Odd total combinada',
      simulatedStake: 'Aposta simulada',
      potentialGain: 'Ganho potencial',
      betOnWithCode: 'Apostar na',
      unlockAllVipSignals: 'Desbloquear todos os sinais VIP',
      strategies: {
        safe: {
          name: 'Bilhete Seguro Algorítmico',
          badge: 'Grátis · 94%',
          desc: 'Seleção rigorosa de alta probabilidade para proteger e aumentar a tua banca.',
          oddsTarget: 'Odd 2.31',
          m1Pred: 'Suplente marca: Não',
          m1Reason: 'Menos de 6% dos golos marcados por suplentes nos últimos 12 jogos europeus.',
          m2Pred: 'Total Menos de (2.5)',
          m2Reason: 'Defesas sólidas com média de 0.8 golos sofridos por jogo.',
        },
        balanced: {
          name: 'Múltipla VIP Equilibrada',
          badge: 'VIP · Odd Ideal',
          desc: 'Equilíbrio perfeito entre retorno elevado e domínio estatístico.',
          oddsTarget: 'Odd 5.93',
          m1Pred: 'Total Menos de (2.5)',
          m1Reason: 'Controlo tático do Real Madrid em casa.',
          m2Pred: '1X2 · Vitória Man City (V2)',
          m2Reason: 'Superioridade na posse de bola e eficácia ofensiva.',
          m3Pred: 'Hipótese Dupla · 2X',
          m3Reason: 'Sevilha invicto nos últimos 6 confrontos diretos frente ao Levante.',
        },
        big_odds: {
          name: 'Odds Altas & Resultados Exatos',
          badge: 'VIP · Multiplicador',
          desc: 'Deteção de odds de alto valor inspirada nos nossos bilhetes acima de 10 milhões FCFA.',
          oddsTarget: 'Odd 143.00',
          m1Pred: 'Resultado exato: 3-1',
          m1Reason: 'Média constante de 3 golos marcados em casa pelo Al Nassr.',
          m2Pred: 'Resultado exato: 3-0',
          m2Reason: 'Pressão alta inglesa contra uma defesa visitante frágil.',
        },
        goals: {
          name: 'Especial Golos & 1ª Parte',
          badge: 'VIP · Value Bets',
          desc: 'Análise Expected Goals (xG) focada em inícios rápidos logo na 1ª parte.',
          oddsTarget: 'Odd 3.58',
          m1Pred: 'Ambas marcam 1ª Parte: Sim',
          m1Reason: 'Intensidade ofensiva imediata nos primeiros 25 minutos.',
          m2Pred: 'Ambas marcam 1ª Parte: Sim',
          m2Reason: 'Dois ataques fortes com mais de 1.9 xG gerados na primeira parte.',
        },
      },
    },
    marketplace: {
      title: 'Jogos Maxime Carter',
      subtitle: 'Paga online → descarrega os teus APK imediatamente em Meus ficheiros.',
      openMyFilesBtn: 'Abrir Meus ficheiros',
      autoUnlocked: 'Desbloqueado automaticamente',
      downloadApkNow: 'Baixar APK agora',
      openPredictorInFiles: 'Abrir preditor em Meus ficheiros',
      buyAndUnlock: 'Comprar e desbloquear',
      noAccountRegister: 'Sem conta? Registar-se',
      apkSubtitles: {
        aviator: 'APK Aviator — preditor Crash e acesso imediato após pagamento.',
        mines: 'APK Mines — acesso imediato após pagamento.',
        apple: 'APK Apple of Fortune — acesso imediato após pagamento.',
        kamikaze: 'APK Kamikaze — acesso imediato após pagamento.',
        swampland: 'APK Swampland — acesso imediato após pagamento.',
        combo: 'Os 5 APK (Aviator, Mines, Apple of Fortune, Kamikaze, Swampland).',
      },
    },
    bookmakers: {
      eyebrow: 'CASAS DE APOSTAS PARCEIRAS',
      title: 'Casas de apostas — Registar-se',
      description:
        'Aqui estão as casas de apostas com que trabalhamos. Abre conta pelos nossos links ou código promocional para receberes o bónus.',
      warning: 'Nenhum ganho é garantido. Aposta apenas o que podes perder. Apenas 18+.',
      promoCopied: 'copiado!',
      copyPromoBtn: 'Copiar código promocional',
      step1Title: 'Escolhe uma plataforma',
      step1Desc: 'Compara as ofertas e escolhe a ideal para ti.',
      step2Title: 'Copia o teu código promocional',
      step2Desc: 'Um toque copia o código para a área de transferência.',
      step3Title: 'Cria a tua conta com o código',
      step3Desc: 'Cola no campo indicado no registo. Após criar a conta, o código não pode ser alterado.',
      recommendedHeader: 'PLATAFORMAS RECOMENDADAS',
      registerBtn: 'Registar-se',
      legalFooter:
        'Os jogos a dinheiro envolvem riscos. Jogue com responsabilidade — 18+. Todos os parceiros aceitam o código',
      bonuses: {
        xbet: '200% no 1º depósito até 130 000 FCFA com o código promocional 15MAR',
        melbet: '100% até 130€ (ou equivalente FCFA) com o código promocional 15MAR',
        megapari: 'Bónus de boas-vindas até 130€ com o código promocional 15MAR',
        starz888: 'Bónus de boas-vindas até 130€ com o código promocional 15MAR',
      },
    },
    abonnements: {
      eyebrow: 'ASSINATURAS',
      title: 'Escolhe o teu plano e torna-te VIP',
      subtitle: 'Prognósticos analisados todos os dias. Desbloqueio automático após pagamento Mobile Money.',
      popularBadge: 'Popular',
      noCommitment: 'Sem fidelização',
      activeSubscription: 'Assinatura Ativa',
      subscribeBtn: 'Subscrever',
      plans: {
        vip1m: {
          title: 'VIP 1 mês',
          features: ['Prognósticos VIP diários', 'Seguros + odds altas', 'Análises detalhadas', 'Sem fidelização'],
        },
        vip3m: {
          title: 'VIP 3 meses',
          features: ['Tudo do VIP 1 mês', 'Melhor custo-benefício', 'Acesso prioritário', 'Sem fidelização'],
        },
        vip12m: {
          title: 'VIP 12 meses',
          features: ['Acesso VIP todo o ano', 'Poupança máxima', 'Histórico VIP + Pack 5 APK incluído', 'Suporte dedicado'],
        },
      },
    },
    footer: {
      quoteTitle: 'Na Maxime Carter Pronos, cada bilhete deixa registo.',
      quoteDisclaimer:
        'As apostas desportivas são jogos de sorte e não garantem rendimentos. Jogue com responsabilidade — 18+.',
      brandDesc: 'Prognósticos de futebol especializados. Espaço gratuito diário e análises VIP exclusivas.',
      ourNetworks: 'NOSSAS REDES',
      whatsappChannel: 'Canal WhatsApp',
      navigationHeader: 'NAVEGAÇÃO',
      archives: 'Arquivos',
      vipPayment: 'Pagamento VIP',
      legalHelpHeader: 'LEGAL & AJUDA',
      faq: 'FAQ',
      cgu: 'Termos de Uso',
      responsibleGaming: 'Jogue com responsabilidade. 18+. Apostar envolve riscos.',
      allRightsReserved: 'Todos os direitos reservados',
    },
    floating: {
      onlineSupport: 'Online · Suporte direto',
      promptText: 'Precisas do bilhete do dia ou de ativar o teu VIP? Fala connosco diretamente:',
      followWhatsappChannel: 'Seguir Canal WhatsApp',
      telegramChannel: 'Canal Telegram (@Maxime_Mindset)',
      vipPaymentMomo: 'Pagamento VIP (MTN / Orange Money)',
      bookmakerPromoLabel: 'Código promocional:',
    },
    modals: {
      close: 'Fechar',
      promoCopiedToast: 'copiado para a área de transferência',
      payment: {
        eyebrow: 'API DE PAGAMENTO MÓVEL AUTOMÁTICO',
        instantAutoUnlock: 'Desbloqueio instantâneo automático',
        chooseOperator: '1. Escolhe a tua operadora Mobile Money',
        ussdAutoPush: 'Push USSD automático',
        phoneToDebit: '2. Número Mobile Money a debitar',
        certifiedMerchant: 'Comerciante certificado:',
        receiverAccount: 'Conta recetora',
        connectingApi: 'Conectando à API',
        payNow: 'Pagar agora',
        invalidPhone: 'Introduza um número Mobile Money válido de 9 dígitos.',
        initError: 'Não foi possível iniciar o pagamento Mobile Money.',
        networkError: 'Erro de rede ao ligar ao gateway Mobile Money.',
        pushSentMtn: 'Notificação Push MTN MoMo enviada para +237',
        pushSentOrange: 'Notificação Push Orange Money enviada para +237',
        processingDetected: 'Validação detetada, desbloqueio automático em curso...',
        txFailed: 'A transação foi cancelada ou recusada pela operadora.',
        txInProgress: 'TRANSAÇÃO EM CURSO',
        confirmOnPhone: 'Confirma no teu telemóvel',
        amountLabel: 'Montante:',
        directUssdLabel: 'Código direto se não surgir aviso:',
        unlockAfterPin: 'Desbloqueio após PIN:',
        automatic100: '100% Automático',
        enteredPinBtn: 'Já introduzi o meu código PIN no telemóvel',
        paymentConfirmed: 'PAGAMENTO CONFIRMADO',
        unlockedAutoTitle: 'Desbloqueado automaticamente!',
        vipSuccessDesc:
          'A tua assinatura VIP está ativa imediatamente. Todos os bilhetes VIP e sinais do Bot estão desbloqueados.',
        apkSuccessDesc:
          'A tua compra está disponível imediatamente em Meus ficheiros com download direto e preditor ativo.',
        accessVipBtn: 'Aceder aos meus prognósticos VIP',
        openApkFilesBtn: 'Abrir Meus ficheiros APK',
      },
      auth: {
        eyebrow: 'ÁREA DE MEMBROS',
        loginTitle: 'Entrar',
        registerTitle: 'Registar-se',
        loginSub: 'Encontra os teus bilhetes, Meus ficheiros APK e assinatura VIP.',
        registerSub: 'Cria a tua conta gratuita para sincronizar o teu espaço.',
        emailOrPhone: 'E-mail ou número de telefone',
        passwordLabel: 'Palavra-passe',
        recommendedPromo: 'Código promocional recomendado:',
        createAccountBtn: 'Criar a minha conta',
        notVipYet: 'Ainda não és VIP?',
        chooseVipPlan: 'Escolher plano VIP',
        loginSuccessTitle: 'Sessão iniciada',
        loginSuccessSub: 'O teu espaço pessoal está sincronizado.',
      },
      contact: {
        eyebrow: 'CONTACTO OFICIAL',
        subtitle: 'Junta-te aos nossos canais oficiais ou escreve-nos diretamente.',
        whatsappDirect: 'WhatsApp Direto',
        officialWhatsappChannel: 'Canal Oficial WhatsApp',
        freePicksDaily: 'Prognósticos grátis e anúncios diários',
        telegramChannel: 'Canal Telegram',
        officialPage: 'Página oficial',
        support247: 'Suporte 24/7',
      },
      history: {
        eyebrow: 'ARQUIVOS PÚBLICOS · ÚLTIMOS 14 DIAS',
        title: 'Verificação linha por linha',
        subtitle: '10 ganhas · 1 perdida · 11 prognósticos resolvidos (90.9% de acerto).',
        winRateLabel: 'Taxa de acerto:',
        wonWord: 'Ganho',
        lostWord: 'Perdido',
      },
      ticket: {
        title: 'Detalhes do bilhete',
        totalOdds: 'Odd total:',
        stake: 'Aposta:',
        paidWinnings: 'Ganhos pagos:',
        keySelections: 'Seleções principais:',
        registerWithCode: 'Registar com o código',
      },
      files: {
        eyebrow: 'MEUS FICHEIROS · ACESSO DESBLOQUEADO AUTOMATICAMENTE',
        title: 'Os teus APK & Preditores VIP',
        subtitle: 'Baixa diretamente os ficheiros .apk ou usa o sinal ao vivo abaixo com o código',
        emptyState: 'Nenhum ficheiro APK desbloqueado no momento.',
        activeLicense: 'Licença ativa',
        livePredictorHeader: 'Sinal Preditor ao Vivo',
        newSignalBtn: 'Novo sinal',
        roundWord: 'Ronda',
        safeCashoutTarget: 'Objetivo de levantamento seguro recomendado',
        stabilityIndex: 'Índice de estabilidade da ronda',
        openGameOnBookmaker: 'Abrir jogo na tua casa de apostas:',
      },
      legal: {
        faqEyebrow: 'AJUDA & RESPOSTAS',
        faqTitle: 'Perguntas Frequentes (FAQ)',
        q1: 'Como funciona o desbloqueio VIP e APK?',
        a1: 'O pagamento é processado automaticamente via API Mobile Money (MTN ou Orange Money). Assim que confirmas no telemóvel, o acesso é libertado imediatamente.',
        q2: 'Como usar o código promocional 15MAR?',
        a2: 'Ao criar conta na 1xBet, Melbet ou Megapari pelos nossos links oficiais, insere 15MAR para ativar o bónus.',
        q3: 'Onde encontro os meus APK comprados?',
        a3: 'Após confirmação, o botão Meus ficheiros aparece no topo e na secção Marketplace.',
        cguEyebrow: 'INFORMAÇÃO LEGAL',
        cguTitle: 'Termos e Condições de Utilização',
        cgu1: '1. Objeto: Maxime Carter Pronos disponibiliza análises desportivas gratuitas, assinaturas VIP sem fidelização e ferramentas digitais.',
        cgu2: '2. Aviso 18+: Apostas desportivas envolvem riscos financeiros. Reservado a maiores de 18 anos.',
        cgu3: '3. Entrega digital automática: Qualquer assinatura VIP ou APK pago via API Mobile Money é ativado automaticamente.',
      },
    },
  },

  ar: {
    nav: {
      home: 'الرئيسية',
      dailySlip: 'قسيمة اليوم',
      winningPicks: 'التوقعات الرابحة',
      subscriptions: 'الاشتراكات',
      marketplace: 'المتجر',
      bookmakers: 'شركات المراهنة',
      contact: 'اتصل بنا',
      myFiles: 'ملفاتي',
      login: 'تسجيل الدخول',
      connectedAs: 'متصل',
      becomeVip: 'اشترك VIP',
      vipActive: 'VIP مفعل',
      viewVipPicks: 'عرض توقعات VIP',
      officialPromoLabel: 'الرمز الترويجي الرسمي:',
      copy: 'نسخ',
      unlockedLabel: 'مفتوح',
      languageLabel: 'لغة الموقع',
    },
    ticker: {
      crashLuckyJet: 'Crash · Aviator & Lucky Jet',
      partnerBookmakersCode: 'شركات المراهنة الشريكة · الرمز',
      publicArchives: 'الأرشيف العام · الأرباح والخسائر',
      playResponsibly: 'العب بمسؤولية · +18',
      photoSlip: 'قسيمة موثقة',
    },
    hero: {
      liveBadge: 'مباشر · توقعات اليوم',
      subtitleLine: 'قسائمك اليومية المختارة',
      description:
        'توقعات مجانية وتحليلات VIP تُنشر يومياً. تابع النتائج مباشرة بشفافية تامة. العب بمسؤولية، +18.',
      vipUnlockedBtn: 'تم تفعيل حساب VIP',
      becomeVipBtn: 'اشترك في VIP',
      dailySlipBtn: 'قسيمة اليوم',
      marketplaceBtn: 'المتجر',
      bookmakersBtn: 'شركات المراهنة',
      statsHeader: 'VIP · آخر 14 يوماً',
      winRate: 'نسبة النجاح',
      betsWon: 'رهانات رابحة',
      bestStreak: 'أفضل سلسلة فوز',
      netRoi: 'صافي العائد ROI',
      statsSummary: '10 فوز · 1 خسارة · 11 توقعاً محسوماً',
      verifyLineByLine: 'تحقق سطراً بسطر',
    },
    coupons: {
      eyebrow: 'أحدث التوقعات الرابحة',
      title: 'القسائم الرابحة',
      verticalWallBtn: 'عرض عمودي متحرك',
      alignedViewBtn: 'عرض أفقي',
      paidBadge: 'مدفوع',
      eventsWord: 'مباريات',
      oddsWord: 'المعامل',
      stakeWord: 'الرهان',
      prevAria: 'السابق',
      nextAria: 'التالي',
    },
    matchs: {
      liveBadge: 'مباشر · توقعات اليوم',
      title: 'أفضل مباريات اليوم',
      subtitle: 'تركيز على الدوريات الكبرى',
      seeAll: 'عرض الكل ←',
      accumulator: 'تراكمي (كومبو)',
      eventsCount: 'الأحداث: 2',
      completedCount: '0 من 2 انتهت',
      oddsLabel: 'المعامل:',
      stakeLabel: 'مبلغ الرهان:',
      potentialWinnings: 'الأرباح المحتملة:',
      statusLabel: 'الحالة:',
      acceptedStatus: 'مقبول',
      uclLeague: 'كرة القدم . دوري أبطال أوروبا',
      pick1: 'لاعب بديل يسجل هدفاً: لا',
      pick2: 'المجموع أقل من (2.5)',
      copiedFreeNumber: 'تم نسخ الرقم 89164551323',
      copyFreeNumber: 'نسخ رقم القسيمة المجانية',
      unlockVipTitle: 'فتح قسيمة VIP',
      unlockVipBtn: 'فتح VIP الآن',
      vipAutoUnlockedBanner: 'تم فتح اشتراك VIP تلقائياً',
      vipComboBadge: 'كومبو VIP بمعامل 7.85',
      vipTicketHeader: 'قسيمة VIP اليومية · معتمدة',
      vipHighConfidence: 'كومبو عالي الثقة',
      vipPotentialLabel: 'الربح المحتمل (رهان 100,000 F)',
      vipPick1: 'فوز ريال مدريد وأقل من 4.5 أهداف',
      vipPick2: '1X2 · فوز مانشستر سيتي (V2)',
      vipPick3: 'كلا الفريقين يسجلان في الشوط الأول: نعم',
      vipCodeCopied: 'تم نسخ كود VIP!',
      copyVipCode: 'نسخ كود VIP (894120775)',
      betOn: 'راهن عبر',
      vipTelegramChannel: 'قناة تيليجرام VIP',
    },
    bot: {
      eyebrow: 'روبوت التوقعات · تحليل إحصائي مباشر',
      title: 'روبوت توقعات Maxime Carter',
      subtitle: 'اختر استراتيجية الرهان للحصول على أفضل التوليفات المحسوبة لحظياً.',
      recalculateBtn: 'إعادة حساب المعاملات',
      reliability: 'الموثوقية',
      lockedTitle: 'استراتيجية مخصصة لأعضاء VIP',
      lockedDesc: 'افتح تلقائياً جميع استراتيجيات روبوت VIP والنتائج الدقيقة عبر الدفع الفوري بـ Mobile Money.',
      unlockWithMomoBtn: 'فتح تلقائي عبر Mobile Money',
      confidenceLabel: 'الثقة',
      oddsLabel: 'المعامل',
      optimalPick: 'التوقع الأمثل:',
      analysisLabel: 'التحليل:',
      officialPromoInfo: 'الرمز الترويجي الرسمي:',
      selectionCopied: 'تم نسخ التوقع',
      copyBotPick: 'نسخ توقع الروبوت',
      calcEyebrow: 'حاسبة الأرباح',
      calcTitle: 'محاكاة القسيمة',
      totalCombinedOdds: 'إجمالي المعامل المركب',
      simulatedStake: 'مبلغ الرهان الافتراضي',
      potentialGain: 'الربح المحتمل',
      betOnWithCode: 'راهن على',
      unlockAllVipSignals: 'فتح جميع إشارات VIP',
      strategies: {
        safe: {
          name: 'قسيمة آمنة خوارزمية',
          badge: 'مجاني · 94%',
          desc: 'اختيارات دقيقة بأعلى احتمالية نجاح لحماية وتنمية رأس مالك.',
          oddsTarget: 'معامل 2.31',
          m1Pred: 'لاعب بديل يسجل: لا',
          m1Reason: 'أقل من 6% من الأهداف سجلها بدلاء في آخر 12 مباراة أوروبية.',
          m2Pred: 'المجموع أقل من (2.5)',
          m2Reason: 'دفاع متماسك بمعدل 0.8 هدف فقط في المباراة.',
        },
        balanced: {
          name: 'كومبو VIP متوازن',
          badge: 'VIP · معامل مثالي',
          desc: 'التوازن المثالي بين العائد المرتفع والانضباط الإحصائي.',
          oddsTarget: 'معامل 5.93',
          m1Pred: 'المجموع أقل من (2.5)',
          m1Reason: 'سيطرة تكتيكية لريال مدريد على أرضه تغلق المساحات.',
          m2Pred: '1X2 · فوز مانشستر سيتي (V2)',
          m2Reason: 'تفوق واضح في الاستحواذ والفعالية الهجومية.',
          m3Pred: 'فرصة مزدوجة · 2X',
          m3Reason: 'إشبيلية لم يخسر في آخر 6 مواجهات مباشرة ضد ليفانتي.',
        },
        big_odds: {
          name: 'معاملات كبرى ونتائج دقيقة',
          badge: 'VIP · مضاعف عالي',
          desc: 'رصد المعاملات العالية المستوحاة من قسائمنا الرابحة بأكثر من 10 ملايين فرنك.',
          oddsTarget: 'معامل 143.00',
          m1Pred: 'النتيجة الدقيقة: 3-1',
          m1Reason: 'معدل ثابت بـ 3 أهداف للنصر على ملعبه هذا الموسم.',
          m2Pred: 'النتيجة الدقيقة: 3-0',
          m2Reason: 'ضغط إنجليزي عالٍ أمام دفاع ضعيف خارج أرضه.',
        },
        goals: {
          name: 'خاص بالأهداف والشوط الأول',
          badge: 'VIP · رهانات قيمة',
          desc: 'تحليل الأهداف المتوقعة (xG) لاستهداف البدايات الهجومية السريعة.',
          oddsTarget: 'معامل 3.58',
          m1Pred: 'كلا الفريقين يسجل في الشوط 1: نعم',
          m1Reason: 'نسق هجومي مرتفع منذ أول 25 دقيقة.',
          m2Pred: 'كلا الفريقين يسجل في الشوط 1: نعم',
          m2Reason: 'هجوم قوي يولد أكثر من 1.9 xG في الشوط الأول.',
        },
      },
    },
    marketplace: {
      title: 'ألعاب وتطبيقات Maxime Carter',
      subtitle: 'ادفع أونلاين ← حمّل تطبيقات APK فوراً في قسم ملفاتي.',
      openMyFilesBtn: 'فتح ملفاتي',
      autoUnlocked: 'تم الفتح تلقائياً',
      downloadApkNow: 'تحميل ملف APK الآن',
      openPredictorInFiles: 'فتح المتوقع داخل ملفاتي',
      buyAndUnlock: 'شراء وفتح فوري',
      noAccountRegister: 'ليس لديك حساب؟ سجل الآن',
      apkSubtitles: {
        aviator: 'تطبيق Aviator APK — متوقع الطائرة وتفعيل فوري بعد الدفع.',
        mines: 'تطبيق Mines APK — تفعيل فوري بعد الدفع.',
        apple: 'تطبيق Apple of Fortune APK — تفعيل فوري بعد الدفع.',
        kamikaze: 'تطبيق Kamikaze APK — تفعيل فوري بعد الدفع.',
        swampland: 'تطبيق Swampland APK — تفعيل فوري بعد الدفع.',
        combo: 'باقة الـ 5 تطبيقات كاملة (Aviator, Mines, Apple of Fortune, Kamikaze, Swampland).',
      },
    },
    bookmakers: {
      eyebrow: 'شركاؤنا الرسميون',
      title: 'شركات المراهنة — التسجيل',
      description:
        'إليك منصات المراهنة المعتمدة لدينا. افتح حسابك عبر روابطنا أو الرمز الترويجي لتفعيل مكافأة الترحيب.',
      warning: 'لا توجد أرباح مضمونة. راهن فقط بما يمكنك تحمل خسارته. +18 فقط.',
      promoCopied: 'تم النسخ!',
      copyPromoBtn: 'نسخ الرمز الترويجي',
      step1Title: 'اختر منصة',
      step1Desc: 'قارن العروض واختر المنصة الأنسب لك.',
      step2Title: 'انسخ الرمز الترويجي',
      step2Desc: 'بنقرة واحدة يتم نسخ الرمز إلى الحافظة.',
      step3Title: 'أنشئ حسابك بالرمز',
      step3Desc: 'الصق الرمز في خانة التسجيل المخصصة قبل إتمام الحساب.',
      recommendedHeader: 'المنصات الموصى بها',
      registerBtn: 'تسجيل',
      legalFooter: 'المراهنة تنطوي على مخاطر مالية. العب بمسؤولية — +18. جميع شركائنا يقبلون الرمز',
      bonuses: {
        xbet: 'مكافأة 200% على الإيداع الأول حتى 130,000 فرنك بالرمز 15MAR',
        melbet: 'مكافأة 100% حتى 130€ بالرمز الترويجي 15MAR',
        megapari: 'مكافأة ترحيبية حتى 130€ بالرمز الترويجي 15MAR',
        starz888: 'مكافأة ترحيبية حتى 130€ بالرمز الترويجي 15MAR',
      },
    },
    abonnements: {
      eyebrow: 'الاشتراكات',
      title: 'اختر باقتك وانضم إلى VIP',
      subtitle: 'توقعات محللة يومياً. تفعيل تلقائي فوري بمجرد الدفع عبر Mobile Money.',
      popularBadge: 'الأكثر طلباً',
      noCommitment: 'بدون التزام',
      activeSubscription: 'اشتراك نشط',
      subscribeBtn: 'اشترك الآن',
      plans: {
        vip1m: {
          title: 'VIP لمدة شهر',
          features: ['توقعات VIP يومية', 'اختيارات آمنة + معاملات عالية', 'تحليلات مفصلة', 'بدون التزام'],
        },
        vip3m: {
          title: 'VIP لمدة 3 أشهر',
          features: ['كل مزايا باقة الشهر', 'أفضل قيمة مقابل السعر', 'وصول ذو أولوية', 'بدون التزام'],
        },
        vip12m: {
          title: 'VIP لمدة 12 شهراً',
          features: ['وصول VIP طوال العام', 'توفير أقصى', 'الأرشيف الكامل + باقة 5 تطبيقات APK مجاناً', 'دعم مخصص'],
        },
      },
    },
    footer: {
      quoteTitle: 'في Maxime Carter Pronos، كل قسيمة تترك أثراً موثقاً.',
      quoteDisclaimer:
        'المراهنات الرياضية ألعاب حظ ولا تضمن دخلاً ثابتاً. العب بمسؤولية — +18.',
      brandDesc: 'توقعات كرة قدم احترافية. مساحة مجانية يومية وتحليلات VIP حصرية.',
      ourNetworks: 'شبكاتنا الرسمية',
      whatsappChannel: 'قناة واتساب',
      navigationHeader: 'التنقل',
      archives: 'الأرشيف',
      vipPayment: 'دفع VIP',
      legalHelpHeader: 'قانوني ومساعدة',
      faq: 'الأسئلة الشائعة',
      cgu: 'شروط الاستخدام',
      responsibleGaming: 'العب بمسؤولية. +18. المراهنة تنطوي على مخاطر.',
      allRightsReserved: 'جميع الحقوق محفوظة',
    },
    floating: {
      onlineSupport: 'متصل الآن · دعم مباشر',
      promptText: 'هل تحتاج قسيمة اليوم أو تفعيل اشتراك VIP؟ راسلنا مباشرة:',
      followWhatsappChannel: 'متابعة قناة واتساب',
      telegramChannel: 'قناة تيليجرام (@Maxime_Mindset)',
      vipPaymentMomo: 'دفع VIP (MTN / Orange Money)',
      bookmakerPromoLabel: 'الرمز الترويجي:',
    },
    modals: {
      close: 'إغلاق',
      promoCopiedToast: 'تم نسخه إلى الحافظة',
      payment: {
        eyebrow: 'بوابة الدفع التلقائي عبر الهاتف',
        instantAutoUnlock: 'فتح فوري وتلقائي',
        chooseOperator: '1. اختر مشغل Mobile Money',
        ussdAutoPush: 'إشعار USSD تلقائي',
        phoneToDebit: '2. رقم الهاتف المراد الخصم منه',
        certifiedMerchant: 'تاجر معتمد:',
        receiverAccount: 'حساب المستلم',
        connectingApi: 'جاري الاتصال بالبوابة',
        payNow: 'ادفع الآن',
        invalidPhone: 'يرجى إدخال رقم Mobile Money صحيح مكون من 9 أرقام.',
        initError: 'تعذر بدء عملية الدفع.',
        networkError: 'خطأ في الشبكة أثناء الاتصال ببوابة الدفع.',
        pushSentMtn: 'تم إرسال طلب الدفع MTN MoMo إلى +237',
        pushSentOrange: 'تم إرسال طلب الدفع Orange Money إلى +237',
        processingDetected: 'تم رصد التأكيد، جاري فتح المحتوى تلقائياً...',
        txFailed: 'تم إلغاء المعاملة أو رفضها من قبل المشغل.',
        txInProgress: 'المعاملة قيد التنفيذ',
        confirmOnPhone: 'أكّد العملية على هاتفك',
        amountLabel: 'المبلغ:',
        directUssdLabel: 'الرمز المباشر في حال تأخر الإشعار:',
        unlockAfterPin: 'التفعيل بعد الرقم السري:',
        automatic100: 'تلقائي 100%',
        enteredPinBtn: 'لقد أدخلت الرمز السري PIN على هاتفي',
        paymentConfirmed: 'تم تأكيد الدفع',
        unlockedAutoTitle: 'تم الفتح تلقائياً!',
        vipSuccessDesc: 'اشتراكك مفعل الآن فوراً. تم فتح جميع قسائم VIP واستراتيجيات الروبوت.',
        apkSuccessDesc: 'مشترياتك متاحة فوراً في قسم ملفاتي مع تحميل مباشر ومتوقع حي.',
        accessVipBtn: 'الدخول إلى توقعات VIP المفتوحة',
        openApkFilesBtn: 'فتح ملفات APK الخاصة بي',
      },
      auth: {
        eyebrow: 'مساحة الأعضاء',
        loginTitle: 'تسجيل الدخول',
        registerTitle: 'إنشاء حساب',
        loginSub: 'استرجع قسائمك وملفات APK واشتراك VIP الخاص بك.',
        registerSub: 'أنشئ حساباً مجانياً لمزامنة مساحتك الشخصية.',
        emailOrPhone: 'البريد الإلكتروني أو رقم الهاتف',
        passwordLabel: 'كلمة المرور',
        recommendedPromo: 'الرمز الترويجي الموصى به:',
        createAccountBtn: 'إنشاء حسابي',
        notVipYet: 'لست عضو VIP بعد؟',
        chooseVipPlan: 'اختر باقة VIP',
        loginSuccessTitle: 'تم تسجيل الدخول بنجاح',
        loginSuccessSub: 'تمت مزامنة حسابك الشخصي.',
      },
      contact: {
        eyebrow: 'التواصل الرسمي',
        subtitle: 'انضم إلى قنواتنا الرسمية أو راسلنا مباشرة لدعم VIP.',
        whatsappDirect: 'واتساب مباشر',
        officialWhatsappChannel: 'قناة واتساب الرسمية',
        freePicksDaily: 'توقعات مجانية وإعلانات يومية',
        telegramChannel: 'قناة تيليجرام',
        officialPage: 'الصفحة الرسمية',
        support247: 'دعم طوال الأسبوع 24/7',
      },
      history: {
        eyebrow: 'الأرشيف العام · آخر 14 يوماً',
        title: 'التحقق سطراً بسطر',
        subtitle: '10 فوز · 1 خسارة · 11 توقعاً محسوماً (نسبة نجاح 90.9%).',
        winRateLabel: 'نسبة النجاح:',
        wonWord: 'فوز',
        lostWord: 'خسارة',
      },
      ticket: {
        title: 'تفاصيل القسيمة',
        totalOdds: 'المعامل الإجمالي:',
        stake: 'مبلغ الرهان:',
        paidWinnings: 'الأرباح المدفوعة:',
        keySelections: 'الاختيارات الرئيسية:',
        registerWithCode: 'سجل باستخدام الرمز',
      },
      files: {
        eyebrow: 'ملفاتي · تم فتح الوصول تلقائياً',
        title: 'تطبيقات APK والمتوقعات الحية',
        subtitle: 'حمّل ملفات .apk مباشرة أو استخدم الإشارة الحية أدناه مع الرمز',
        emptyState: 'لا توجد ملفات APK مفتوحة حالياً.',
        activeLicense: 'ترخيص نشط',
        livePredictorHeader: 'متوقع الإشارات المباشر',
        newSignalBtn: 'إشارة جديدة',
        roundWord: 'جولة',
        safeCashoutTarget: 'هدف السحب الآمن الموصى به',
        stabilityIndex: 'مؤشر استقرار الجولة',
        openGameOnBookmaker: 'افتح اللعبة على منصة المراهنة:',
      },
      legal: {
        faqEyebrow: 'المساعدة والإجابات',
        faqTitle: 'الأسئلة الشائعة (FAQ)',
        q1: 'كيف يعمل الفتح التلقائي لـ VIP وتطبيقات APK؟',
        a1: 'يتم الدفع تلقائياً عبر بوابة Mobile Money (MTN أو Orange Money). بمجرد التأكيد على هاتفك، يتم فتح المحتوى فوراً على الشاشة.',
        q2: 'كيف أستخدم الرمز الترويجي 15MAR؟',
        a2: 'عند إنشاء حسابك على 1xBet أو Melbet أو Megapari عبر روابطنا الرسمية، أدخل الرمز 15MAR لتفعيل المكافأة.',
        q3: 'أين أجد تطبيقات APK التي اشتريتها؟',
        a3: 'بعد تأكيد الدفع يظهر زر "ملفاتي" في الشريط العلوي وفي قسم المتجر لتحميل ملفاتك في أي وقت.',
        cguEyebrow: 'معلومات قانونية',
        cguTitle: 'الشروط والأحكام العامة للاستخدام',
        cgu1: '1. الغرض: يقدم Maxime Carter Pronos تحليلات رياضية مجانية واشتراكات VIP بدون التزام وأدوات رقمية.',
        cgu2: '2. تنبيه +18: المراهنات الرياضية تنطوي على مخاطر مالية ولا توجد أرباح مضمونة. مخصص للبالغين +18 فقط.',
        cgu3: '3. التسليم الرقمي التلقائي: يتم تفعيل أي اشتراك VIP أو تطبيق APK تلقائياً فور التأكيد الإلكتروني للدفع.',
      },
    },
  },

  de: {
    nav: {
      home: 'Startseite',
      dailySlip: 'Tagesticket',
      winningPicks: 'Gewonnene Scheine',
      subscriptions: 'VIP-Abos',
      marketplace: 'Marketplace',
      bookmakers: 'Buchmacher',
      contact: 'Kontakt',
      myFiles: 'Meine Dateien',
      login: 'Anmelden',
      connectedAs: 'Angemeldet',
      becomeVip: 'VIP werden',
      vipActive: 'VIP Aktiv',
      viewVipPicks: 'Meine VIP-Tipps ansehen',
      officialPromoLabel: 'Offizieller Buchmacher-Promocode:',
      copy: 'Kopieren',
      unlockedLabel: 'freigeschaltet',
      languageLabel: 'Website-Sprache',
    },
    ticker: {
      crashLuckyJet: 'Crash · Aviator & Lucky Jet',
      partnerBookmakersCode: 'Partner-Buchmacher · Code',
      publicArchives: 'Öffentliches Archiv · Gewinne & Verluste',
      playResponsibly: 'Verantwortungsvoll spielen · 18+',
      photoSlip: 'Verifizierter Schein',
    },
    hero: {
      liveBadge: 'LIVE · TIPPS DES TAGES',
      subtitleLine: 'deine täglichen Wettscheine',
      description:
        'Kostenlose Tipps und VIP-Analysen, täglich veröffentlicht. Verfolge alle Ergebnisse live und transparent — auch bei Fehlgriffen. Spiele verantwortungsvoll, 18+.',
      vipUnlockedBtn: 'VIP-Zugang Freigeschaltet',
      becomeVipBtn: 'VIP werden',
      dailySlipBtn: 'Tagesticket',
      marketplaceBtn: 'Marketplace',
      bookmakersBtn: 'Buchmacher',
      statsHeader: 'VIP · LETZTE 14 TAGE',
      winRate: 'TREFFERQUOTE',
      betsWon: 'GEWONNENE WETTEN',
      bestStreak: 'BESTE SERIE',
      netRoi: 'NETTO-ROI',
      statsSummary: '10 gewonnen · 1 verloren · 11 abgerechnete Tipps',
      verifyLineByLine: 'Zeile für Zeile prüfen',
    },
    coupons: {
      eyebrow: 'AKTUELLE GEWINNSCHEINE',
      title: 'Gewonnene Wettscheine',
      verticalWallBtn: 'Vertikale Gleitwand',
      alignedViewBtn: 'Reihenansicht',
      paidBadge: 'AUSGEZAHLT',
      eventsWord: 'Spiele',
      oddsWord: 'Quote',
      stakeWord: 'Einsatz',
      prevAria: 'Zurück',
      nextAria: 'Weiter',
    },
    matchs: {
      liveBadge: 'LIVE · TIPPS DES TAGES',
      title: 'Die besten Spiele des Tages',
      subtitle: 'Fokus auf Top-Ligen',
      seeAll: 'Alle ansehen →',
      accumulator: 'Kombiwette',
      eventsCount: 'Ereignisse: 2',
      completedCount: '0 von 2 beendet',
      oddsLabel: 'Quote:',
      stakeLabel: 'Einsatz:',
      potentialWinnings: 'Möglicher Gewinn:',
      statusLabel: 'Status:',
      acceptedStatus: 'Angenommen',
      uclLeague: 'Fußball . UEFA Champions League',
      pick1: 'Einwechselspieler trifft: Nein',
      pick2: 'Tore Unter (2.5)',
      copiedFreeNumber: 'Schein-Nr. 89164551323 kopiert',
      copyFreeNumber: 'Gratis-Scheinnummer kopieren',
      unlockVipTitle: 'VIP freischalten',
      unlockVipBtn: 'VIP freischalten',
      vipAutoUnlockedBanner: 'VIP-ZUGANG AUTOMATISCH FREIGESCHALTET',
      vipComboBadge: 'VIP-Kombi Quote 7.85',
      vipTicketHeader: 'ZERTIFIZIERTES VIP-TAGESTICKET',
      vipHighConfidence: 'High-Confidence Kombiwette',
      vipPotentialLabel: 'Möglicher Gewinn (Einsatz 100.000 F)',
      vipPick1: 'Sieg Real Madrid & Unter 4.5 Tore',
      vipPick2: '1X2 · Sieg Manchester City (2)',
      vipPick3: 'Beide Teams treffen 1. HZ: Ja',
      vipCodeCopied: 'VIP-Code kopiert!',
      copyVipCode: 'VIP-Code kopieren (894120775)',
      betOn: 'Wetten bei',
      vipTelegramChannel: 'VIP Telegram-Kanal',
    },
    bot: {
      eyebrow: 'PRONO BOT · LIVE-STATISTIKANALYSE',
      title: 'Maxime Carter Wett-Bot',
      subtitle: 'Wähle dein Einsatzprofil für in Echtzeit berechnete Top-Kombinationen.',
      recalculateBtn: 'Quoten neu berechnen',
      reliability: 'Zuverlässigkeit',
      lockedTitle: 'Strategie exklusiv für VIP-Mitglieder',
      lockedDesc:
        'Schalte alle VIP-Bot-Strategien und exakten Ergebnisse sofort automatisch per Mobile Money frei.',
      unlockWithMomoBtn: 'Automatisch per Mobile Money freischalten',
      confidenceLabel: 'Vertrauen',
      oddsLabel: 'Quote',
      optimalPick: 'Optimaler Tipp:',
      analysisLabel: 'Analyse:',
      officialPromoInfo: 'Offizieller Buchmacher-Code:',
      selectionCopied: 'Auswahl kopiert',
      copyBotPick: 'Bot-Tipp kopieren',
      calcEyebrow: 'GEWINNRECHNER',
      calcTitle: 'Wettschein-Simulation',
      totalCombinedOdds: 'Gesamtquote',
      simulatedStake: 'Simulierter Einsatz',
      potentialGain: 'Möglicher Gewinn',
      betOnWithCode: 'Wetten bei',
      unlockAllVipSignals: 'Alle VIP-Signale freischalten',
      strategies: {
        safe: {
          name: 'Algorithmisches Safe-Ticket',
          badge: 'Gratis · 94%',
          desc: 'Strenge Auswahl mit maximaler Trefferwahrscheinlichkeit zum sicheren Bankroll-Aufbau.',
          oddsTarget: 'Quote 2.31',
          m1Pred: 'Einwechselspieler trifft: Nein',
          m1Reason: 'Weniger als 6% Jokertore in den letzten 12 Europapokalspielen beider Teams.',
          m2Pred: 'Gesamttore Unter (2.5)',
          m2Reason: 'Kompakte Abwehrreihen mit durchschnittlich nur 0,8 Gegentoren.',
        },
        balanced: {
          name: 'Ausgewogene VIP-Kombi',
          badge: 'VIP · Top-Quote',
          desc: 'Ideales Gleichgewicht zwischen hoher Rendite und statistischer Kontrolle.',
          oddsTarget: 'Quote 5.93',
          m1Pred: 'Gesamttore Unter (2.5)',
          m1Reason: 'Taktische Heimdominanz von Real Madrid minimiert Konterräume.',
          m2Pred: '1X2 · Sieg Man City (2)',
          m2Reason: 'Überlegener Ballbesitz und Chancenverwertung in Topspielen.',
          m3Pred: 'Doppelte Chance · X2',
          m3Reason: 'Sevilla ist seit 6 direkten Duellen gegen Levante ungeschlagen.',
        },
        big_odds: {
          name: 'Hohe Quoten & Exakte Ergebnisse',
          badge: 'VIP · Multiplikator',
          desc: 'Value-Erkennung inspiriert von unseren Gewinnscheinen über 10 Mio. FCFA.',
          oddsTarget: 'Quote 143.00',
          m1Pred: 'Exaktes Ergebnis: 3:1',
          m1Reason: 'Konstanter Schnitt von 3 Heimtoren für Al Nassr in dieser Saison.',
          m2Pred: 'Exaktes Ergebnis: 3:0',
          m2Reason: 'Starkes englisches Pressing gegen eine anfällige Auswärtsabwehr.',
        },
        goals: {
          name: 'Tore & 1. Halbzeit Spezial',
          badge: 'VIP · Value Bets',
          desc: 'Expected-Goals-Analyse (xG) für schnelle Tore in der ersten Halbzeit.',
          oddsTarget: 'Quote 3.58',
          m1Pred: 'Beide treffen 1. HZ: Ja',
          m1Reason: 'Hohes Offensivtempo bereits in den ersten 25 Minuten.',
          m2Pred: 'Beide treffen 1. HZ: Ja',
          m2Reason: 'Zwei starke Offensivreihen mit über 1,9 xG in Halbzeit eins.',
        },
      },
    },
    marketplace: {
      title: 'Maxime Carter Spiele-Tools',
      subtitle: 'Online bezahlen → APKs sofort unter Meine Dateien herunterladen.',
      openMyFilesBtn: 'Meine Dateien öffnen',
      autoUnlocked: 'Automatisch freigeschaltet',
      downloadApkNow: 'APK jetzt herunterladen',
      openPredictorInFiles: 'Predictor in Meine Dateien öffnen',
      buyAndUnlock: 'Kaufen & freischalten',
      noAccountRegister: 'Kein Konto? Registrieren',
      apkSubtitles: {
        aviator: 'Aviator APK — Crash-Predictor & sofortiger Zugriff direkt nach Zahlung.',
        mines: 'Mines APK — sofortiger Zugriff direkt nach Zahlung.',
        apple: 'Apple of Fortune APK — sofortiger Zugriff direkt nach Zahlung.',
        kamikaze: 'Kamikaze APK — sofortiger Zugriff direkt nach Zahlung.',
        swampland: 'Swampland APK — sofortiger Zugriff direkt nach Zahlung.',
        combo: 'Alle 5 APKs im Paket (Aviator, Mines, Apple of Fortune, Kamikaze, Swampland).',
      },
    },
    bookmakers: {
      eyebrow: 'PARTNER-BUCHMACHER',
      title: 'Buchmacher — Registrieren',
      description:
        'Hier sind unsere offiziellen Partner-Buchmacher. Eröffne dein Konto über unsere Links oder mit dem Promocode für den vollen Willkommensbonus.',
      warning: 'Kein Gewinn ist garantiert. Setze nur, was du verlieren kannst. Nur 18+.',
      promoCopied: 'kopiert!',
      copyPromoBtn: 'Promocode kopieren',
      step1Title: 'Plattform wählen',
      step1Desc: 'Vergleiche die Bonusangebote und wähle deinen Favoriten.',
      step2Title: 'Promocode kopieren',
      step2Desc: 'Ein Klick kopiert den Code direkt in deine Zwischenablage.',
      step3Title: 'Konto mit Code erstellen',
      step3Desc: 'Füge den Code bei der Registrierung ein. Nachträglich kann er nicht mehr geändert werden.',
      recommendedHeader: 'UNSERE EMPFOHLENEN PLATTFORMEN',
      registerBtn: 'Registrieren',
      legalFooter:
        'Glücksspiel birgt Risiken. Spiele verantwortungsvoll — 18+. Alle Partner akzeptieren den Code',
      bonuses: {
        xbet: '200% auf die 1. Einzahlung bis zu 130.000 FCFA mit Code 15MAR',
        melbet: '100% bis zu 130€ (oder FCFA-Gegenwert) mit Code 15MAR',
        megapari: 'Willkommensbonus bis zu 130€ mit Promocode 15MAR',
        starz888: 'Willkommensbonus bis zu 130€ mit Promocode 15MAR',
      },
    },
    abonnements: {
      eyebrow: 'ABONNEMENTS',
      title: 'Wähle dein Abo und werde VIP',
      subtitle: 'Täglich analysierte Prognosen. Sofortige automatische Freischaltung nach Mobile-Money-Zahlung.',
      popularBadge: 'Beliebt',
      noCommitment: 'Jederzeit kündbar',
      activeSubscription: 'Aktives Abo',
      subscribeBtn: 'Abonnieren',
      plans: {
        vip1m: {
          title: 'VIP 1 Monat',
          features: ['Tägliche VIP-Prognosen', 'Safe-Tipps + hohe Quoten', 'Detaillierte Analysen', 'Ohne Bindung'],
        },
        vip3m: {
          title: 'VIP 3 Monate',
          features: ['Alles aus VIP 1 Monat', 'Bestes Preis-Leistungs-Verhältnis', 'Prioritätszugang', 'Ohne Bindung'],
        },
        vip12m: {
          title: 'VIP 12 Monate',
          features: ['Ganzjähriger VIP-Zugang', 'Maximale Ersparnis', 'Vollständiges Archiv + 5er APK-Paket gratis', 'Persönlicher Support'],
        },
      },
    },
    footer: {
      quoteTitle: 'Bei Maxime Carter Pronos hinterlässt jedes Ticket eine Spur.',
      quoteDisclaimer:
        'Sportwetten sind Glücksspiele und garantieren kein Einkommen. Spiele verantwortungsvoll — 18+.',
      brandDesc: 'Experten-Fußballprognosen. Täglicher Gratisbereich und exklusive VIP-Analysen.',
      ourNetworks: 'UNSERE NETZWERKE',
      whatsappChannel: 'WhatsApp-Kanal',
      navigationHeader: 'NAVIGATION',
      archives: 'Archiv',
      vipPayment: 'VIP-Zahlung',
      legalHelpHeader: 'RECHTLICHES & HILFE',
      faq: 'FAQ',
      cgu: 'AGB',
      responsibleGaming: 'Spiele verantwortungsvoll. 18+. Wetten bergen finanzielle Risiken.',
      allRightsReserved: 'Alle Rechte vorbehalten',
    },
    floating: {
      onlineSupport: 'Online · Direkter Support',
      promptText: 'Brauchst du das Tagesticket oder Hilfe beim VIP-Zugang? Schreib uns direkt:',
      followWhatsappChannel: 'WhatsApp-Kanal folgen',
      telegramChannel: 'Telegram-Kanal (@Maxime_Mindset)',
      vipPaymentMomo: 'VIP-Zahlung (MTN / Orange Money)',
      bookmakerPromoLabel: 'Buchmacher-Promocode:',
    },
    modals: {
      close: 'Schließen',
      promoCopiedToast: 'in die Zwischenablage kopiert',
      payment: {
        eyebrow: 'AUTOMATISCHE MOBILE-MONEY-API',
        instantAutoUnlock: 'Sofortige automatische Freischaltung',
        chooseOperator: '1. Mobile-Money-Anbieter wählen',
        ussdAutoPush: 'Automatischer USSD-Push',
        phoneToDebit: '2. Zu belastende Mobile-Money-Nummer',
        certifiedMerchant: 'Zertifizierter Händler:',
        receiverAccount: 'Empfängerkonto',
        connectingApi: 'Verbinde mit API',
        payNow: 'Jetzt bezahlen',
        invalidPhone: 'Bitte gib eine gültige 9-stellige Mobile-Money-Nummer ein.',
        initError: 'Mobile-Money-Zahlung konnte nicht gestartet werden.',
        networkError: 'Netzwerkfehler bei der Verbindung zum Zahlungs-Gateway.',
        pushSentMtn: 'MTN MoMo Push gesendet an +237',
        pushSentOrange: 'Orange Money Push gesendet an +237',
        processingDetected: 'Bestätigung erkannt, automatische Freischaltung läuft...',
        txFailed: 'Transaktion wurde abgebrochen oder vom Anbieter abgelehnt.',
        txInProgress: 'TRANSAKTION LÄUFT',
        confirmOnPhone: 'Auf deinem Telefon bestätigen',
        amountLabel: 'Betrag:',
        directUssdLabel: 'Direktcode falls kein Popup erscheint:',
        unlockAfterPin: 'Freischaltung nach PIN:',
        automatic100: '100% Automatisch',
        enteredPinBtn: 'Ich habe meine PIN am Telefon eingegeben',
        paymentConfirmed: 'ZAHLUNG BESTÄTIGT',
        unlockedAutoTitle: 'Automatisch freigeschaltet!',
        vipSuccessDesc:
          'Dein VIP-Abo ist sofort aktiv. Alle VIP-Scheine und Bot-Signale sind jetzt freigeschaltet.',
        apkSuccessDesc:
          'Dein Kauf ist sofort unter Meine Dateien mit direktem Download und Live-Predictor verfügbar.',
        accessVipBtn: 'Zu meinen freigeschalteten VIP-Tipps',
        openApkFilesBtn: 'Meine APK-Dateien öffnen',
      },
      auth: {
        eyebrow: 'MITGLIEDERBEREICH',
        loginTitle: 'Anmelden',
        registerTitle: 'Registrieren',
        loginSub: 'Greife auf deine Scheine, Meine APK-Dateien und dein VIP-Abo zu.',
        registerSub: 'Erstelle kostenlos ein Konto für deinen persönlichen Bereich.',
        emailOrPhone: 'E-Mail oder Telefonnummer',
        passwordLabel: 'Passwort',
        recommendedPromo: 'Empfohlener Buchmacher-Code:',
        createAccountBtn: 'Konto erstellen',
        notVipYet: 'Noch kein VIP?',
        chooseVipPlan: 'VIP-Abo wählen',
        loginSuccessTitle: 'Erfolgreich angemeldet',
        loginSuccessSub: 'Dein persönlicher Bereich ist synchronisiert.',
      },
      contact: {
        eyebrow: 'OFFIZIELLER KONTAKT',
        subtitle: 'Tritt unseren offiziellen Kanälen bei oder schreibe uns direkt für VIP-Support.',
        whatsappDirect: 'WhatsApp Direkt',
        officialWhatsappChannel: 'Offizieller WhatsApp-Kanal',
        freePicksDaily: 'Tägliche Gratis-Tipps & Ankündigungen',
        telegramChannel: 'Telegram-Kanal',
        officialPage: 'Offizielle Seite',
        support247: '24/7 Support',
      },
      history: {
        eyebrow: 'ÖFFENTLICHES ARCHIV · LETZTE 14 TAGE',
        title: 'Überprüfung Zeile für Zeile',
        subtitle: '10 gewonnen · 1 verloren · 11 abgerechnete Tipps (90.9% Trefferquote).',
        winRateLabel: 'Trefferquote:',
        wonWord: 'Gewonnen',
        lostWord: 'Verloren',
      },
      ticket: {
        title: 'Schein-Details',
        totalOdds: 'Gesamtquote:',
        stake: 'Einsatz:',
        paidWinnings: 'Ausgezahlter Gewinn:',
        keySelections: 'Hauptauswahl:',
        registerWithCode: 'Registrieren mit Code',
      },
      files: {
        eyebrow: 'MEINE DATEIEN · AUTOMATISCH FREIGESCHALTET',
        title: 'Deine VIP-APKs & Live-Predictors',
        subtitle: 'Lade deine .apk-Dateien direkt herunter oder nutze das Live-Signal mit Code',
        emptyState: 'Noch keine APK-Dateien freigeschaltet.',
        activeLicense: 'Aktive Lizenz',
        livePredictorHeader: 'Live-Signal-Predictor',
        newSignalBtn: 'Neues Signal',
        roundWord: 'Runde',
        safeCashoutTarget: 'Empfohlenes sicheres Cashout-Ziel',
        stabilityIndex: 'Stabilitätsindex Runde',
        openGameOnBookmaker: 'Spiel beim Buchmacher öffnen:',
      },
      legal: {
        faqEyebrow: 'HILFE & ANTWORTEN',
        faqTitle: 'Häufige Fragen (FAQ)',
        q1: 'Wie funktioniert die automatische VIP- und APK-Freischaltung?',
        a1: 'Die Zahlung erfolgt automatisch über die Mobile-Money-API (MTN oder Orange Money). Nach Bestätigung auf deinem Handy werden alle Inhalte sofort freigeschaltet.',
        q2: 'Wie nutze ich den Promocode 15MAR?',
        a2: 'Gib bei der Registrierung auf 1xBet, Melbet oder Megapari über unsere offiziellen Links den Code 15MAR ein, um den Willkommensbonus zu aktivieren.',
        q3: 'Wo finde ich meine gekauften APKs?',
        a3: 'Nach bestätigter Zahlung erscheint oben und im Marketplace die Schaltfläche Meine Dateien zum direkten Download.',
        cguEyebrow: 'RECHTLICHE HINWEISE',
        cguTitle: 'Allgemeine Nutzungsbedingungen (AGB)',
        cgu1: '1. Gegenstand: Maxime Carter Pronos bietet kostenlose Sportanalysen, unverbindliche VIP-Abonnements und Software-Tools.',
        cgu2: '2. 18+ Hinweis: Sportwetten sind mit finanziellen Risiken verbunden. Teilnahme strikt ab 18 Jahren.',
        cgu3: '3. Automatische digitale Bereitstellung: Jedes über Mobile Money bezahlte VIP-Abo oder APK wird unmittelbar nach elektronischer Zahlungsbestätigung aktiviert.',
      },
    },
  },
};
