// Case study content + illustrative screens for the Client work section variants.
// Content comes from David's CVs. Stacks marked "confirm" need David's confirmation.
(function () {
  const A = 'assets/icons/';
  const tags = (arr) => arr.map(([t, c]) => `<span class="tag ${c}">${t}</span>`).join('');

  const SCREENS = {
    monaco: `<div class="mk"><div class="side"><div class="logo"><i style="background:#000"></i>Monaco POS</div><span class="on">Sell</span><span>Inventory</span><span>Transfers</span><span>Lay-buys</span><span>Reports</span></div>
      <div class="main"><div class="top"><span class="h">New sale</span><span class="pill t-blue">Store 2 · Till 1</span></div>
        <div class="grid">${['#E6F1FB','#FAEEDA','#E1F5EE','#EEEDFE','#FCEBEB','#F1EFE8','#E6F1FB','#FAEEDA'].map((c, i) => `<div class="prod"><i style="background:${c}"></i>${['Watch','Bag','Scarf','Belt','Shoes','Wallet','Ring','Shades'][i]}<br><small>R ${[2499,1899,349,599,1299,449,899,799][i]}</small></div>`).join('')}</div>
        <div class="tbl"><div class="tr hd" style="grid-template-columns:1.4fr 1fr 1fr"><span>Stock transfer</span><span>From → to</span><span>Status</span></div>
          <div class="tr" style="grid-template-columns:1.4fr 1fr 1fr"><span>12 × Scarves</span><span>Store 1 → 2</span>${tags([['In transit','t-amber']])}</div></div></div>
      <div class="cart"><b>Cart</b><div class="line"><span>Watch</span><span>2 499</span></div><div class="line"><span>Belt</span><span>599</span></div><div class="line"><span>Exchange credit</span><span>−349</span></div>
        <div class="total"><span>Total</span><span>R 2 749</span></div><div class="pay">Charge</div><div class="pay" style="background:#F5F5F7;color:#1D1D1F">Start lay-buy</div></div></div>`,
  };

  const ICON = {
    monaco: `<span class="cico" style="background:linear-gradient(180deg,#1E1E1E,#000);color:#D9B76E;font:italic 400 22px 'Instrument Serif',Georgia,serif">ML</span>`,
    'monaco-shop': `<span class="cico" style="background:linear-gradient(180deg,#2A2A2A,#0B0B0B);color:#D9B76E"><i style="display:block;width:22px;height:22px;background:currentColor;-webkit-mask:url(${A}ui/storefront.svg) center/contain no-repeat;mask:url(${A}ui/storefront.svg) center/contain no-repeat"></i></span>`,
  };

  window.WORK = [
    { id:'monaco', client:'Monaco Luxe', title:'Multi-store POS and inventory', sector:'Fashion retail', year:'2025–26', device:'laptop', accent:'#B08D3E',
      real:true,
      oneLiner:'One till and stock system for four boutiques — with lay-buys, exchanges and transfers.',
      problem:'Monaco Luxe needed one system to sell from, and track stock across, four boutiques — one that understands lay-buys, exchanges and trusted customers taking items home on approval.',
      built:['Cashier till: barcode lookup, discounts, split payments and an offline sale queue','Per-store stock with cashier-initiated transfers and an admin transfer log','Exchanges: returned items become credit; the customer pays only the difference','Lay-buys with deposits, top-ups, balance tracking and item swaps','Trust takeaways: items on approval, settled as sales or returned to stock','Live multi-store dashboard, cashier performance and monthly statement PDFs'],
      result:'A complete retail platform delivered over 26 schema releases — 16 controllers, 55 screens and 24 database tables — covering every store\'s sales, stock and staff.',
      highlights:['Atomic stock updates inside a transaction, so two tills can never sell the same last item','Offline till: catalogue cached in IndexedDB, sales queued with a client transaction ID so replays never duplicate','Exchange rule engine: returns become credit; the customer pays only if the new items cost more'],
      metrics:[['4','stores'],['16','controllers'],['55','screens'],['24','tables'],['26','releases']],
      stack:['C#','ASP.NET Core MVC · .NET 9','EF Core 9','SQL Server','IndexedDB offline','QuestPDF'],
      shots:[
        { src:'01-multi-store-dashboard.png', cap:'Live dashboard: takings and profit across four stores' },
        { src:'02-pos-checkout.png', cap:'Cashier till with cart, discounts and four ways to pay' },
        { src:'04-laybuy-details.png', cap:'Lay-buy: deposit, top-ups and balance still owed' },
        { src:'03-store-transfers.png', cap:'Every stock move between stores, by cashier' },
        { src:'05-exchange-details.png', cap:'Exchange: returned item credited, difference paid' },
        { src:'06-cashier-statements.png', cap:'Monthly cashier statements, ranking and PDF export' }] },
    { id:'monaco-shop', client:'Monaco Luxe', title:'Online fashion store', sector:'Fashion e-commerce', year:'2026', device:'laptop', real:true, live:'https://monacoluxe.co.za',
      oneLiner:'A live online store with card payments, courier delivery and its own admin panel.',
      problem:'Monaco Luxe needed its own online store — with card payments, courier and in-store collection, and stock that only goes down once a payment is confirmed.',
      built:['Women and Men storefronts with search, filters, quick view and saved items','Checkout with PostNet, PAXI, The Courier Guy or in-store collection','iKhokha card payments, confirmed by a signed webhook','Customer accounts with order history and pay-again','Admin panel for products, sizes, stock, orders and packing slips','Verified-buyer review requests sent automatically after delivery'],
      result:'Live at monacoluxe.co.za since November 2026, running alongside the POS as its own system. Built solo between October and December: 29 pages, 9 API routes and 11 database tables.',
      highlights:['Prices and delivery fees are recalculated in Postgres, so a shopper’s browser can never change what they pay','Stock is reserved only after the payment is confirmed — all-or-nothing with row locks — and a paid order is still recorded if stock ran out','Hardened: signed webhooks with timing-safe checks, row-level security audit, security headers, order emails built only from saved orders'],
      metrics:[['Live','monacoluxe.co.za'],['29','pages'],['9','API routes'],['11','tables'],['35','commits']],
      stack:['Next.js 16 · React 19','TypeScript','Supabase (Postgres, Auth, RLS)','iKhokha payments','Tailwind CSS 4','Resend · Twilio'],
      capNote:'Live site · real catalogue',
      note:'Screenshots from the live store and from David’s own test checkout. Personal details in the checkout were replaced with demo values.',
      shots:[
        { src:'07-home-women.png', cap:'Home page with department switch and product stories' },
        { src:'09-search-suggestions.png', cap:'Instant search suggestions as you type' },
        { src:'08-shop-filters.png', cap:'Shop page with category tabs and availability filter' },
        { src:'03-product.png', cap:'Product page: sizes, size guide, delivery estimate, WhatsApp help' },
        { src:'06-checkout.png', cap:'Checkout: courier or collection, totals from the server' },
        { src:'11-delivery.png', cap:'Delivery page: couriers, free-delivery threshold, arrival dates' }] },
  ];
  window.WORK.forEach(w => {
    w.icon = ICON[w.id];
    if (w.shots) {
      w.shots.forEach(s => s.src = `${A.replace('icons/', '')}work/${w.id}/portfolio-export/screenshots/${s.src}`);
      // stage shows the first three real screens, cross-fading
      w.screen = `<div class="slides">${(w.slides ? w.slides.map(k => w.shots[k]) : w.shots.slice(0, 3)).map(s => `<img src="${s.src}" alt="${s.cap}" loading="lazy">`).join('')}</div>`;
    } else w.screen = SCREENS[w.id];
  });
})();
