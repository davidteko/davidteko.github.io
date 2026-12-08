// Skills, each mapped to where David actually used it. Only "shown" projects get screenshots/links;
// company work (Roscode Tech) is named in text only, as agreed.
(function () {
  const B = 'assets/icons/brand/';
  window.PROJ = {
    pos:   { name:'Caisse Monaco Luxe', kind:'Client · 2025–26', color:'#B08D3E', link:'#work' },
    shop:  { name:'monacoluxe.co.za', kind:'Client · boutique en ligne · 2026', color:'#C2185B', link:'https://monacoluxe.co.za' },
    trip:  { name:'StockTrip', kind:'Ma propre application · 2026', color:'#B5532A', link:'#apps' },
    team:  { name:'Roscode Tech', kind:'En équipe · Flutter · 2025', color:'#0F766E', link:'#experience' },
  };
  // g: group, s: short symbol (for K2), u: projects used in, n: one line of real evidence
  window.SKILLS = [
    { k:'C#', g:'Backend', s:'C#', u:['pos'], n:'16 contrôleurs dans la caisse Monaco Luxe', icon:B + 'dotnet.svg' },
    { k:'ASP.NET Core · .NET 9', g:'Backend', s:'.Nt', u:['pos'], n:'Application MVC qui gère ventes, stocks et personnel de quatre boutiques' },
    { k:'Entity Framework Core', g:'Backend', s:'Ef', u:['pos'], n:'24 tables, 26 versions du schéma' },
    { k:'SQL Server', g:'Données', s:'Sq', u:['pos'], n:'Mises à jour du stock atomiques dans des transactions' },
    { k:'PostgreSQL', g:'Données', s:'Pg', u:['shop', 'trip'], n:'Règles de prix et de stock appliquées dans la base de données' },
    { k:'Supabase', g:'Données', s:'Sb', u:['shop', 'trip'], n:'Authentification, stockage et sécurité au niveau des lignes dans deux produits' },
    { k:'Sécurité au niveau des lignes', g:'Données', s:'Rl', u:['shop', 'trip'], n:'Chaque utilisateur ne voit que ce que son rôle permet' },
    { k:'TypeScript', g:'Web', s:'Ts', u:['shop', 'trip'], n:'La boutique en ligne et StockTrip' },
    { k:'Next.js', g:'Web', s:'Nx', u:['shop'], n:'29 pages et 9 routes d’API sur la boutique en ligne', icon:B + 'nextdotjs.svg' },
    { k:'React', g:'Web', s:'Re', u:['shop', 'trip'], n:'Interface de la vitrine et de l’application' },
    { k:'Tailwind CSS', g:'Web', s:'Tw', u:['shop'], n:'Le design system de la boutique en ligne' },
    { k:'Paiements et webhooks', g:'Web', s:'Pa', u:['shop'], n:'Paiements par carte iKhokha, webhooks signés' },
    { k:'React Native · Expo', g:'Mobile', s:'Rn', u:['trip'], n:'StockTrip sur Android et le web' },
    { k:'Synchronisation hors ligne', g:'Mobile', s:'Of', u:['trip', 'pos'], n:'PowerSync dans StockTrip ; caisse IndexedDB dans le logiciel de caisse' },
    { k:'Flutter · Dart', g:'Mobile', s:'Fl', u:['team'], n:'Fonctions d’entraînement et de suivi des progrès dans une application d’équipe', icon:B + 'flutter.svg' },
    { k:'Firebase', g:'Mobile', s:'Fb', u:['team'], n:'Backend de l’application Flutter de l’équipe', icon:B + 'firebase.svg' },
    { k:'Tests automatisés', g:'Qualité', s:'Te', u:['trip'], n:'225 tests, dont des contrôles de cohérence des règles financières' },
    { k:'Renforcement de la sécurité', g:'Qualité', s:'Se', u:['shop'], n:'En-têtes de sécurité, audit RLS, vérifications à temps constant' },
    { k:'API d’IA', g:'Qualité', s:'Ai', u:[], n:'OpenAI et Gemini dans une application de médecin IA, 2e place au hackathon national de Richfield 2024', icon:B + 'openai.svg' },
  ];
  window.ALSO = ['Python', 'MySQL', 'Node.js', 'Git', 'Équipes agiles'];
  window.GROUPS = { Backend:'#185FA5', 'Données':'#0E9F6E', Web:'#C2185B', Mobile:'#B5532A', 'Qualité':'#3A3A3C' };
})();
