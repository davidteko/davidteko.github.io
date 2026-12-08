// Recognition entries — only what is on record. Unknown details show as "…" and are listed for David to fill in.
(function () {
  const I = 'assets/icons/ui/';
  window.REC = [
    { id:'hack', kind:'Prix', icon:I + 'trophy.svg', color:'#B08D3E', big:'2nd', title:'Hackathon national', sub:'Richfield Institute of Technology · application de médecin IA', year:'2024', org:'Richfield Institute of Technology',
      text:'Deuxième place au hackathon national annuel du Richfield Institute of Technology 2024 avec une application de médecin IA : on décrit ses symptômes et elle suggère des remèdes maison.',
      check:{ label:'Détails sur demande', href:'' }, ring:'2E PLACE · HACKATHON NATIONAL · MÉDECIN IA · ' },
    { id:'letter', kind:'Recommandation', icon:I + 'quotes.svg', color:'#185FA5', big:'“', title:'Roscoe Kerby', sub:'Fondateur, Roscode Tech', year:'2025', org:'Roscode Tech',
      quote:'Un contributeur précieux… sa soif d’apprendre et sa capacité à soutenir son entourage en disent long sur son potentiel.',
      text:'Rédigée après mon passage dans l’équipe LiftT, où je développais des fonctionnalités en équipe agile.',
      check:{ label:'Lettre complète disponible sur demande', href:'' }, ring:'RECOMMANDÉ · ROSCODE TECH · 2025 · ' },
    { id:'live', kind:'Utilisé en production', icon:I + 'seal-check.svg', color:'#12A77A', big:'En ligne', title:'Monaco Luxe', sub:'Fonctionne sur des systèmes que j’ai créés', year:'2026', org:'Monaco Luxe',
      text:'Leur boutique en ligne est en service depuis novembre 2026, et leur équipe a utilisé StockTrip lors d’un vrai voyage d’achat en Turquie.',
      check:{ label:'Visiter monacoluxe.co.za', href:'https://monacoluxe.co.za' }, ring:'EN LIGNE · MONACOLUXE.CO.ZA · DEPUIS NOV. 2026 · ' },
    { id:'cert', kind:'Certificat', icon:I + 'certificate.svg', color:'#185FA5', big:'Cert', title:'Programme de stage AgriTech', sub:'Darjyo · virtXpro', year:'2024', org:'Darjyo',
      text:'Certificat de réussite d’un programme AgriTech basé sur l’IA, d’octobre à novembre 2024.',
      check:{ label:'Certificat disponible sur demande', href:'' }, ring:'CERTIFIÉ · PROGRAMME AGRITECH · 2024 · ' },
    { id:'bsc', kind:'Licence', icon:I + 'graduation-cap.svg', color:'#6E6E73', big:'Licence', title:'Technologies de l’information', sub:'Richfield, Afrique du Sud · diplôme en informatique, puis licence', year:'2022 – 2025', org:'Richfield',
      text:'Diplôme en technologies de l’information en trois ans (2022–2024), avec un projet de fin d’études que j’ai dirigé pour une vraie entreprise, puis une année de plus pour ma licence en technologies de l’information en 2025.',
      check:{ label:'Relevé de notes disponible sur demande', href:'' }, ring:'LICENCE EN TECHNOLOGIES DE L’INFORMATION · RICHFIELD · ' },
  ];
  window.icon = (src, size = 20, color = 'currentColor') => `<i class="ico" style="width:${size}px;height:${size}px;background:${color};-webkit-mask:url(${src}) center/contain no-repeat;mask:url(${src}) center/contain no-repeat"></i>`;
})();
