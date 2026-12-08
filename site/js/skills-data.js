// Skills, each mapped to where David actually used it. Only "shown" projects get screenshots/links;
// company work (Roscode Tech) is named in text only, as agreed.
(function () {
  const B = 'assets/icons/brand/';
  window.PROJ = {
    pos:   { name:'Monaco Luxe POS', kind:'Client · 2025–26', color:'#B08D3E', link:'#work' },
    shop:  { name:'monacoluxe.co.za', kind:'Client · live store · 2026', color:'#C2185B', link:'https://monacoluxe.co.za' },
    trip:  { name:'StockTrip', kind:'My own app · 2026', color:'#B5532A', link:'#apps' },
    team:  { name:'Roscode Tech', kind:'Team role · Flutter · 2025', color:'#0F766E', link:'#experience' },
  };
  // g: group, s: short symbol (for K2), u: projects used in, n: one line of real evidence
  window.SKILLS = [
    { k:'C#', g:'Backend', s:'C#', u:['pos'], n:'16 controllers in the Monaco Luxe POS', icon:B + 'dotnet.svg' },
    { k:'ASP.NET Core · .NET 9', g:'Backend', s:'.Nt', u:['pos'], n:'MVC app running sales, stock and staff for four stores' },
    { k:'Entity Framework Core', g:'Backend', s:'Ef', u:['pos'], n:'24 tables, 26 schema releases' },
    { k:'SQL Server', g:'Data', s:'Sq', u:['pos'], n:'Atomic stock updates inside transactions' },
    { k:'PostgreSQL', g:'Data', s:'Pg', u:['shop', 'trip'], n:'Prices and stock rules enforced in the database' },
    { k:'Supabase', g:'Data', s:'Sb', u:['shop', 'trip'], n:'Auth, storage and row-level security in two products' },
    { k:'Row-level security', g:'Data', s:'Rl', u:['shop', 'trip'], n:'Each user only sees what their role allows' },
    { k:'TypeScript', g:'Web', s:'Ts', u:['shop', 'trip'], n:'Both the live store and StockTrip' },
    { k:'Next.js', g:'Web', s:'Nx', u:['shop'], n:'29 pages and 9 API routes on the live store', icon:B + 'nextdotjs.svg' },
    { k:'React', g:'Web', s:'Re', u:['shop', 'trip'], n:'Storefront and app UI' },
    { k:'Tailwind CSS', g:'Web', s:'Tw', u:['shop'], n:'The live store’s design system' },
    { k:'Payments & webhooks', g:'Web', s:'Pa', u:['shop'], n:'iKhokha card payments, signed webhooks' },
    { k:'React Native · Expo', g:'Mobile', s:'Rn', u:['trip'], n:'StockTrip on Android and web' },
    { k:'Offline sync', g:'Mobile', s:'Of', u:['trip', 'pos'], n:'PowerSync in StockTrip; IndexedDB till in the POS' },
    { k:'Flutter · Dart', g:'Mobile', s:'Fl', u:['team'], n:'Workout and progress features in a team app', icon:B + 'flutter.svg' },
    { k:'Firebase', g:'Mobile', s:'Fb', u:['team'], n:'Backend for the team’s Flutter app', icon:B + 'firebase.svg' },
    { k:'Automated testing', g:'Quality', s:'Te', u:['trip'], n:'225 tests, incl. money-rule parity checks' },
    { k:'Security hardening', g:'Quality', s:'Se', u:['shop'], n:'Security headers, RLS audit, timing-safe checks' },
    { k:'AI APIs', g:'Quality', s:'Ai', u:[], n:'OpenAI and Gemini in an AI doctor app, 2nd place at the Richfield national hackathon 2024', icon:B + 'openai.svg' },
  ];
  window.ALSO = ['Python', 'MySQL', 'Node.js', 'Git', 'Agile teams'];
  window.GROUPS = { Backend:'#185FA5', Data:'#0E9F6E', Web:'#C2185B', Mobile:'#B5532A', Quality:'#3A3A3C' };
})();
