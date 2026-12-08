// Recognition entries — only what is on record. Unknown details show as "…" and are listed for David to fill in.
(function () {
  const I = 'assets/icons/ui/';
  window.REC = [
    { id:'hack', kind:'Award', icon:I + 'trophy.svg', color:'#B08D3E', big:'2nd', title:'National hackathon', sub:'Richfield Institute of Technology · second place with an AI doctor app', year:'2024', org:'Richfield Institute of Technology',
      text:'Second place at the Richfield Institute of Technology Annual National Hackathon 2024 with an AI doctor app: people describe their symptoms and it suggests home remedies.',
      check:{ label:'Details on request', href:'' }, ring:'2ND PLACE · NATIONAL HACKATHON · AI DOCTOR · ' },
    { id:'letter', kind:'Recommendation', icon:I + 'quotes.svg', color:'#185FA5', big:'“', title:'Roscoe Kerby', sub:'Founder, Roscode Tech', year:'2025', org:'Roscode Tech',
      quote:'An invaluable contributor… his drive to learn and ability to support those around him speak volumes about his potential.',
      text:'Written after my time on the LiftT team, building features in an Agile team.',
      check:{ label:'Full letter available on request', href:'' }, ring:'RECOMMENDED · ROSCODE TECH · 2025 · ' },
    { id:'live', kind:'Trusted in production', icon:I + 'seal-check.svg', color:'#12A77A', big:'Live', title:'Monaco Luxe', sub:'Runs on systems I built', year:'2026', org:'Monaco Luxe',
      text:'Their online store has been live since November 2026, and their team used StockTrip on a real buying trip to Türkiye.',
      check:{ label:'Visit monacoluxe.co.za', href:'https://monacoluxe.co.za' }, ring:'LIVE · MONACOLUXE.CO.ZA · SINCE NOV 2026 · ' },
    { id:'cert', kind:'Certificate', icon:I + 'certificate.svg', color:'#185FA5', big:'Cert', title:'AgriTech internship programme', sub:'Darjyo · virtXpro', year:'2024', org:'Darjyo',
      text:'Certificate of completion for an AI-powered AgriTech programme, October to November 2024.',
      check:{ label:'Certificate available on request', href:'' }, ring:'CERTIFIED · AGRITECH PROGRAMME · 2024 · ' },
    { id:'bsc', kind:'Degree', icon:I + 'graduation-cap.svg', color:'#6E6E73', big:'BSc', title:'Information Technology', sub:'Richfield, South Africa · Diploma in IT, then BSc IT', year:'2022 – 2025', org:'Richfield',
      text:'Three-year Diploma in Information Technology (2022–2024), with a final-year project I led for a real company, then one more year for my Bachelor’s in Information Technology in 2025.',
      check:{ label:'Transcript available on request', href:'' }, ring:'BSc INFORMATION TECHNOLOGY · RICHFIELD · ' },
  ];
  window.icon = (src, size = 20, color = 'currentColor') => `<i class="ico" style="width:${size}px;height:${size}px;background:${color};-webkit-mask:url(${src}) center/contain no-repeat;mask:url(${src}) center/contain no-repeat"></i>`;
})();
