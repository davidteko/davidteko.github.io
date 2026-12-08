// Contact details. TODO(David): confirm which email to show. Calls: +228 92 23 02 03 · WhatsApp: +27 63 163 4734.
(function () {
  const B = 'assets/icons/brand/', U = 'assets/icons/ui/';
  window.CONTACT = {
    email:'davidteko15@gmail.com', emailConfirmed:false,
    links:[
      { k:'E-mail', icon:U + 'envelope-simple.svg', href:'mailto:davidteko15@gmail.com', todo:false },
      { k:'LinkedIn', icon:B + 'linkedin.svg', href:'https://www.linkedin.com/in/david-dickson-dovi-teko-agbo/', todo:false },
      { k:'GitHub', icon:B + 'github.svg', href:'https://github.com/davidteko', todo:false },
      { k:'WhatsApp', icon:B + 'whatsapp.svg', href:'https://wa.me/27631634734', todo:false },
      { k:'Appeler le +228 92 23 02 03', icon:U + 'phone.svg', href:'tel:+22892230203', todo:false },
    ],
    tz:'Africa/Lome',
  };
  // opens the visitor's own mail app with the message filled in, no form backend needed
  window.mailto = (subject, body) => `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.icon = (src, size = 20, color = 'currentColor') => `<i class="ico" style="display:inline-block;flex:none;width:${size}px;height:${size}px;background:${color};-webkit-mask:url(${src}) center/contain no-repeat;mask:url(${src}) center/contain no-repeat"></i>`;
  window.lomeTime = () => new Date().toLocaleTimeString('en-GB', { timeZone:'Africa/Lome', hour:'2-digit', minute:'2-digit' });
})();
