// Case study content for the Client work section. Real screenshots only.
(function () {
  const A = 'assets/icons/';

  const ICON = {
    monaco: `<span class="cico" style="background:linear-gradient(180deg,#1E1E1E,#000);color:#D9B76E;font:700 17px 'Inter Tight',system-ui,sans-serif">ML</span>`,
    'monaco-shop': `<span class="cico" style="background:linear-gradient(180deg,#2A2A2A,#0B0B0B);color:#D9B76E"><i style="display:block;width:22px;height:22px;background:currentColor;-webkit-mask:url(${A}ui/storefront.svg) center/contain no-repeat;mask:url(${A}ui/storefront.svg) center/contain no-repeat"></i></span>`,
  };

  window.WORK = [
    { id:'monaco', client:'Monaco Luxe', title:'Caisse et stocks multi-boutiques', sector:'Mode, commerce de détail', year:'2025–26', device:'laptop', accent:'#B08D3E',
      real:true,
      oneLiner:'Un seul système de caisse et de stocks pour quatre boutiques, avec mises de côté, échanges et transferts.',
      problem:'Monaco Luxe avait besoin d’un seul système pour vendre et suivre les stocks de ses quatre boutiques. Il devait gérer les mises de côté, les échanges et les clients de confiance qui emportent des articles à l’essai.',
      built:['Caisse : lecture des codes-barres, remises, paiements fractionnés et file de ventes hors ligne','Stock par boutique, transferts lancés par les caissiers et journal des transferts pour l’administrateur','Échanges : les articles rendus deviennent un avoir ; le client ne paie que la différence','Mises de côté avec acompte, versements, suivi du solde et changement d’articles','Articles à l’essai : emportés en confiance, puis vendus ou remis en stock','Tableau de bord multi-boutiques en direct, performance des caissiers et relevés mensuels en PDF'],
      result:'Les quatre boutiques y gèrent leurs ventes, leurs stocks et leur personnel. Le système est en service depuis juillet 2026 et je continue à le mettre à jour.',
      highlights:['Mises à jour du stock atomiques dans une transaction : deux caisses ne peuvent jamais vendre le même dernier article','Caisse hors ligne : catalogue en cache dans IndexedDB, ventes en file avec un identifiant de transaction pour ne jamais les dupliquer','Moteur de règles d’échange : les retours deviennent un avoir ; le client ne paie que si les nouveaux articles coûtent plus cher'],
      stack:['C#','ASP.NET Core MVC · .NET 9','EF Core 9','SQL Server','IndexedDB hors ligne','QuestPDF'],
      shots:[
        { src:'01-multi-store-dashboard.webp', cap:'Tableau de bord en direct : recettes et bénéfices des quatre boutiques' },
        { src:'02-pos-checkout.webp', cap:'Caisse avec panier, remises et quatre moyens de paiement' },
        { src:'04-laybuy-details.webp', cap:'Mise de côté : acompte, versements et solde restant dû' },
        { src:'03-store-transfers.webp', cap:'Chaque mouvement de stock entre boutiques, par caissier' },
        { src:'05-exchange-details.webp', cap:'Échange : article rendu crédité, différence payée' },
        { src:'06-cashier-statements.webp', cap:'Relevés mensuels des caissiers, classement et export PDF' }] },
    { id:'monaco-shop', client:'Monaco Luxe', title:'Boutique de mode en ligne', sector:'E-commerce de mode', year:'2026', device:'laptop', real:true, live:'https://monacoluxe.co.za',
      oneLiner:'Une boutique en ligne en service, avec paiement par carte, livraison par coursier et son propre espace d’administration.',
      problem:'Monaco Luxe avait besoin de sa propre boutique en ligne, avec paiement par carte, livraison par coursier ou retrait en boutique, et un stock qui ne baisse qu’une fois le paiement confirmé.',
      built:['Rayons Femme et Homme avec recherche, filtres, aperçu rapide et favoris','Paiement avec livraison PostNet, PAXI, The Courier Guy ou retrait en boutique','Paiements par carte iKhokha, confirmés par un webhook signé','Comptes clients avec historique des commandes et nouveau paiement','Espace d’administration pour les produits, tailles, stocks, commandes et bons de livraison','Demandes d’avis d’acheteurs vérifiés envoyées automatiquement après la livraison'],
      result:'En ligne sur monacoluxe.co.za depuis novembre 2026, comme système à part, à côté de la caisse. Je l’ai créée seul entre octobre et décembre 2026.',
      highlights:['Les prix et frais de livraison sont recalculés dans Postgres : le navigateur d’un client ne peut jamais modifier ce qu’il paie','Le stock n’est réservé qu’après confirmation du paiement, en tout-ou-rien avec verrous de lignes, et une commande payée est enregistrée même si le stock est épuisé','Sécurisée : webhooks signés avec vérifications à temps constant, audit de la sécurité au niveau des lignes, en-têtes de sécurité, e-mails de commande générés uniquement à partir des commandes enregistrées'],
      stack:['Next.js 16 · React 19','TypeScript','Supabase (Postgres, Auth, RLS)','Paiements iKhokha','Tailwind CSS 4','Resend · Twilio'],
      capNote:'Site en ligne · vrai catalogue',
      note:'Captures de la boutique en ligne et d’un paiement test effectué par David. Les données personnelles du paiement ont été remplacées par des valeurs de démo.',
      shots:[
        { src:'07-home-women.webp', cap:'Page d’accueil avec choix du rayon et mises en avant produits' },
        { src:'09-search-suggestions.webp', cap:'Suggestions de recherche instantanées pendant la saisie' },
        { src:'08-shop-filters.webp', cap:'Page boutique avec onglets de catégories et filtre de disponibilité' },
        { src:'03-product.webp', cap:'Page produit : tailles, guide des tailles, délai de livraison, aide WhatsApp' },
        { src:'06-checkout.webp', cap:'Paiement : coursier ou retrait, totaux calculés par le serveur' },
        { src:'11-delivery.webp', cap:'Page livraison : coursiers, seuil de livraison gratuite, dates d’arrivée' }] },
  ];
  window.WORK.forEach(w => {
    w.icon = ICON[w.id];
    if (w.shots) {
      w.shots.forEach(s => s.src = `${A.replace('icons/', '')}work/${w.id}/portfolio-export/screenshots/${s.src}`);
      // stage shows the first three real screens, cross-fading
      w.screen = `<div class="slides">${(w.slides ? w.slides.map(k => w.shots[k]) : w.shots.slice(0, 3)).map(s => `<img src="${s.src}" alt="${s.cap}" loading="lazy">`).join('')}</div>`;
    }
  });
})();
