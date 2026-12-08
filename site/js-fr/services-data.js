// Services content, shared by the S1–S3 concepts. Every "proof" points at real, shown work.
(function () {
  const W = 'assets/work/';
  window.SERVICES = [
    { id:'systems', need:'J’ai des boutiques et il me faut un seul système pour les ventes et les stocks.',
      name:'Logiciels de gestion', short:'Caisse · stocks · paiements · rapports',
      what:['Une caisse pour les comptoirs chargés : codes-barres, paiements fractionnés, et elle continue de vendre hors ligne','Stock suivi par boutique, avec transferts entre points de vente','Vos propres règles intégrées : mises de côté, échanges, avoirs et validations','Rapports quotidiens et mensuels, relevés des caissiers, exports PDF'],
      stack:['C# · ASP.NET Core','SQL Server','Web compatible hors ligne'],
      proof:{ label:'Caisse Monaco Luxe', text:'Un système de caisse et de stocks créé pour quatre boutiques de mode.', link:'#work' },
      device:'laptop', img:W + 'monaco/portfolio-export/screenshots/01-multi-store-dashboard.webp', accent:'#B08D3E', tint:'#F4EBDD' },
    { id:'web', need:'Je veux vendre en ligne et accepter les paiements par carte.',
      name:'Boutiques en ligne et applications web', short:'Vitrine · paiement · administration',
      what:['Une vitrine à votre image, pensée d’abord pour le téléphone','Paiement par carte et livraison par coursier ou retrait en boutique','Un espace d’administration pour les produits, tailles, stocks et commandes','Comptes clients, e-mails de commande et demandes d’avis'],
      stack:['Next.js · React','Supabase · Postgres','Passerelles de paiement'],
      proof:{ label:'monacoluxe.co.za', text:'Une boutique en ligne en service, avec paiement par carte, que j’ai créée seul entre octobre et décembre 2026.', link:'https://monacoluxe.co.za' },
      device:'laptop', img:W + 'monaco-shop/portfolio-export/screenshots/07-home-women.webp', accent:'#C2185B', tint:'#F7E9E9' },
    { id:'mobile', need:'J’ai une idée d’application pour Android et iPhone.',
      name:'Applications mobiles', short:'Android · iOS · fonctionne hors ligne',
      what:['De l’idée à l’application prête pour les stores : conception, développement et publication','Fonctionne sans réseau et se synchronise au retour de la connexion','Comptes d’équipe avec rôles et autorisations','Un tableau de bord pour les propriétaires, dans l’application ou sur le web'],
      stack:['React Native · Expo','Flutter','Supabase · Firebase'],
      proof:{ label:'StockTrip, ma propre application', text:'Ma propre application. Monaco Luxe l’a utilisée lors d’un voyage d’achat en Turquie.', link:'#apps' },
      device:'phone', img:W + 'stocktrip/display/01-home.jpg', accent:'#B5532A', tint:'#FBEDE5' },
    { id:'ai', need:'Je veux que l’IA fasse une partie du travail dans mon produit.',
      name:'Fonctions d’IA', short:'Assistants · classement · recommandations',
      what:['Trier et classer automatiquement des données, comme des reçus, des transactions et des produits','Des recommandations dans votre application','Des assistants qui répondent à partir de vos propres données','Vous voyez et validez tout ce que l’IA modifie'],
      stack:['OpenAI API','Gemini API','Votre stack actuelle'],
      proof:{ label:'Hackathon national, 2e place', text:'Deuxième place au hackathon national annuel du Richfield Institute of Technology en 2024, avec une application de médecin IA. On décrit ses symptômes et elle suggère des remèdes maison.', link:'#recognition' },
      device:null, img:null, accent:'#185FA5', tint:'#E6F1FB' },
  ];
  window.HIRE = { title:'Vous recrutez pour une équipe à distance ?', text:'Je rejoins votre équipe comme ingénieur full-stack ou mobile, pour le backend, le web et les applications, et je travaille avec tous les fuseaux horaires depuis Lomé (GMT+0).', cta:'Voir mon CV' };
  window.STEPS = [
    ['Cadrage', 'Nous parlons du problème et du fonctionnement de votre activité, et nous convenons de ce qu’il faut créer.'],
    ['Développement', 'Je crée tout : base de données, backend, web ou application.'],
    ['Tests', 'Je le teste selon le fonctionnement réel de votre activité.'],
    ['Ajustements', 'Je corrige et j’affine tout ce que les tests révèlent.'],
    ['Lancement', 'Il est mis en service pour votre équipe ou vos clients.'],
    ['Amélioration continue', 'Je continue les mises à jour, avant et après le lancement.'],
  ];
  // simple device frames for real screenshots
  window.frame = s => !s.device ? '' : s.device === 'phone'
    ? Device.html(`<img src="${s.img}" alt="${s.proof.label}">`)
    : `<div class="lap"><div class="lid"><i class="cam"></i><div class="lscr"><img src="${s.img}" alt="${s.proof.label}"></div></div><div class="deck"><i></i></div></div>`;
})();
