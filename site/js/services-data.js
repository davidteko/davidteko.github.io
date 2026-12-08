// Services content, shared by the S1–S3 concepts. Every "proof" points at real, shown work.
(function () {
  const W = 'assets/work/';
  window.SERVICES = [
    { id:'systems', need:'I run shops and need one system for sales and stock.',
      name:'Business systems', short:'POS · inventory · payments · reports',
      what:['A till for busy counters: barcodes, split payments, and it keeps selling offline','Stock tracked per store, with transfers between branches','Your own rules built in: lay-buys, exchanges, credit and approvals','Daily and monthly reports, cashier statements, PDF exports'],
      stack:['C# · ASP.NET Core','SQL Server','Offline-ready web'],
      proof:{ label:'Monaco Luxe POS', text:'One till and stock system built for four fashion boutiques.', link:'#work' },
      device:'laptop', img:W + 'monaco/portfolio-export/screenshots/01-multi-store-dashboard.webp', accent:'#B08D3E', tint:'#F4EBDD' },
    { id:'web', need:'I want to sell online and take card payments.',
      name:'Online stores and web apps', short:'Storefront · checkout · admin',
      what:['A storefront in your brand, designed for phone first','Card payments and courier or in-store collection at checkout','An admin panel for products, sizes, stock and orders','Customer accounts, order emails and review requests'],
      stack:['Next.js · React','Supabase · Postgres','Payment gateways'],
      proof:{ label:'monacoluxe.co.za', text:'A live online store with card payments, which I built alone between October and December 2026.', link:'https://monacoluxe.co.za' },
      device:'laptop', img:W + 'monaco-shop/portfolio-export/screenshots/07-home-women.webp', accent:'#C2185B', tint:'#F7E9E9' },
    { id:'mobile', need:'I have an idea for an app on Android and iPhone.',
      name:'Mobile apps', short:'Android · iOS · works offline',
      what:['From idea to a store-ready app: design, build and release','Works without signal and syncs when back online','Team accounts with roles and permissions','A dashboard for owners, built into the app or on the web'],
      stack:['React Native · Expo','Flutter','Supabase · Firebase'],
      proof:{ label:'StockTrip, my own app', text:'My own app. Monaco Luxe used it on a buying trip to Türkiye.', link:'#apps' },
      device:'phone', img:W + 'stocktrip/display/01-home.jpg', accent:'#B5532A', tint:'#FBEDE5' },
    { id:'ai', need:'I want AI to do some of the work in my product.',
      name:'AI features', short:'Assistants · categorising · recommendations',
      what:['Sort and categorise records automatically, such as receipts, transactions and products','Recommendations inside your app','Assistants that answer from your own data','You see and approve anything the AI changes'],
      stack:['OpenAI API','Gemini API','Your existing stack'],
      proof:{ label:'National hackathon, 2nd place', text:'Second place at the Richfield Institute of Technology Annual National Hackathon 2024 with an AI doctor app. People describe their symptoms and it suggests home remedies.', link:'#recognition' },
      device:null, img:null, accent:'#185FA5', tint:'#E6F1FB' },
  ];
  window.HIRE = { title:'Hiring for a remote team?', text:'I join as a full-stack or mobile engineer for backend, web and apps, and work across time zones from Lomé (GMT+0).', cta:'See my CV' };
  window.STEPS = [
    ['Plan', 'We talk through the problem and how your business works, and agree what to build.'],
    ['Build', 'I build all of it: database, backend, web or app.'],
    ['Test', 'I test it against how your business really runs.'],
    ['Update', 'I fix and refine whatever testing turns up.'],
    ['Launch', 'It goes live for your team or your customers.'],
    ['Keep improving', 'I keep shipping updates, before and after launch.'],
  ];
  // simple device frames for real screenshots
  window.frame = s => !s.device ? '' : s.device === 'phone'
    ? Device.html(`<img src="${s.img}" alt="${s.proof.label}">`)
    : `<div class="lap"><div class="lid"><i class="cam"></i><div class="lscr"><img src="${s.img}" alt="${s.proof.label}"></div></div><div class="deck"><i></i></div></div>`;
})();
