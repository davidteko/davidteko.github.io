// Case study content for the Client work section. Real screenshots only.
(function () {
  const A = 'assets/icons/';

  const ICON = {
    monaco: `<span class="cico" style="background:linear-gradient(180deg,#1E1E1E,#000);color:#D9B76E;font:italic 400 22px 'Instrument Serif',Georgia,serif">ML</span>`,
    'monaco-shop': `<span class="cico" style="background:linear-gradient(180deg,#2A2A2A,#0B0B0B);color:#D9B76E"><i style="display:block;width:22px;height:22px;background:currentColor;-webkit-mask:url(${A}ui/storefront.svg) center/contain no-repeat;mask:url(${A}ui/storefront.svg) center/contain no-repeat"></i></span>`,
  };

  window.WORK = [
    { id:'monaco', client:'Monaco Luxe', title:'Multi-store POS and inventory', sector:'Fashion retail', year:'2025–26', device:'laptop', accent:'#B08D3E',
      real:true,
      oneLiner:'One till and stock system for four boutiques, with lay-buys, exchanges and transfers.',
      problem:'Monaco Luxe needed one system to sell from, and track stock across, four boutiques. It had to handle lay-buys, exchanges and trusted customers taking items home on approval.',
      built:['Cashier till: barcode lookup, discounts, split payments and an offline sale queue','Per-store stock with cashier-initiated transfers and an admin transfer log','Exchanges: returned items become credit; the customer pays only the difference','Lay-buys with deposits, top-ups, balance tracking and item swaps','Trust takeaways: items on approval, settled as sales or returned to stock','Live multi-store dashboard, cashier performance and monthly statement PDFs'],
      result:'All four stores run their sales, stock and staff on it. It went live in July 2026 and I still ship updates.',
      highlights:['Atomic stock updates inside a transaction, so two tills can never sell the same last item','Offline till: catalogue cached in IndexedDB, sales queued with a client transaction ID so replays never duplicate','Exchange rule engine: returns become credit; the customer pays only if the new items cost more'],
      stack:['C#','ASP.NET Core MVC · .NET 9','EF Core 9','SQL Server','IndexedDB offline','QuestPDF'],
      shots:[
        { src:'01-multi-store-dashboard.webp', cap:'Live dashboard: takings and profit across four stores' },
        { src:'02-pos-checkout.webp', cap:'Cashier till with cart, discounts and four ways to pay' },
        { src:'04-laybuy-details.webp', cap:'Lay-buy: deposit, top-ups and balance still owed' },
        { src:'03-store-transfers.webp', cap:'Every stock move between stores, by cashier' },
        { src:'05-exchange-details.webp', cap:'Exchange: returned item credited, difference paid' },
        { src:'06-cashier-statements.webp', cap:'Monthly cashier statements, ranking and PDF export' }] },
    { id:'monaco-shop', client:'Monaco Luxe', title:'Online fashion store', sector:'Fashion e-commerce', year:'2026', device:'laptop', real:true, live:'https://monacoluxe.co.za',
      oneLiner:'A live online store with card payments, courier delivery and its own admin panel.',
      problem:'Monaco Luxe needed its own online store, with card payments, courier and in-store collection, and stock that only goes down once a payment is confirmed.',
      built:['Women and Men storefronts with search, filters, quick view and saved items','Checkout with PostNet, PAXI, The Courier Guy or in-store collection','iKhokha card payments, confirmed by a signed webhook','Customer accounts with order history and pay-again','Admin panel for products, sizes, stock, orders and packing slips','Verified-buyer review requests sent automatically after delivery'],
      result:'Live at monacoluxe.co.za since November 2026, running alongside the POS as its own system. I built it alone between October and December 2026.',
      highlights:['Prices and delivery fees are recalculated in Postgres, so a shopper’s browser can never change what they pay','Stock is reserved only after the payment is confirmed, all-or-nothing with row locks, and a paid order is still recorded if stock ran out','Hardened: signed webhooks with timing-safe checks, row-level security audit, security headers, order emails built only from saved orders'],
      stack:['Next.js 16 · React 19','TypeScript','Supabase (Postgres, Auth, RLS)','iKhokha payments','Tailwind CSS 4','Resend · Twilio'],
      capNote:'Live site · real catalogue',
      note:'Screenshots from the live store and from David’s own test checkout. Personal details in the checkout were replaced with demo values.',
      shots:[
        { src:'07-home-women.webp', cap:'Home page with department switch and product stories' },
        { src:'09-search-suggestions.webp', cap:'Instant search suggestions as you type' },
        { src:'08-shop-filters.webp', cap:'Shop page with category tabs and availability filter' },
        { src:'03-product.webp', cap:'Product page: sizes, size guide, delivery estimate, WhatsApp help' },
        { src:'06-checkout.webp', cap:'Checkout: courier or collection, totals from the server' },
        { src:'11-delivery.webp', cap:'Delivery page: couriers, free-delivery threshold, arrival dates' }] },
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
