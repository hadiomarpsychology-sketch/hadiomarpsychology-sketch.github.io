(() => {
  const legacyAnchors = ['business-overview', 'tiers', 'explore', 'cards', 'information', 'question', 'ask', 'answer', 'support'];
  if (legacyAnchors.includes(location.hash.slice(1))) {
    location.replace('/platform.html' + location.search + location.hash);
    return;
  }
  const keys = ['skip','projects','intro','rates','contact','explore','journal','library','music','au','privacy','platform'];
  const labels = {
    en: ['Skip to content','All projects','Psychology, teaching, research and music.','Services & prices','Enquire about a service','Explore Psyché','Research journal','Library & reading','Ästora · Music & production','AU · Work / Rest offer (21+, PDF)','Ethics & privacy','Platform overview'],
    ar: ['انتقل إلى المحتوى','جميع المشاريع','علم النفس والتدريس والبحث والموسيقى.','الخدمات والأسعار','استفسر عن خدمة','اكتشف Psyché','مجلة الأبحاث','المكتبة والقراءة','Ästora · الموسيقى والإنتاج','AU · عرض العمل والراحة (‎21+، PDF)','الأخلاقيات والخصوصية','نظرة عامة على المنصة'],
    es: ['Saltar al contenido','Todos los proyectos','Psicología, enseñanza, investigación y música.','Servicios y precios','Consultar un servicio','Explora Psyché','Revista de investigación','Biblioteca y lectura','Ästora · Música y producción','AU · Oferta de trabajo y descanso (21+, PDF)','Ética y privacidad','Vista general'],
    fr: ['Aller au contenu','Tous les projets','Psychologie, enseignement, recherche et musique.','Services et tarifs','Se renseigner sur un service','Explorer Psyché','Revue de recherche','Bibliothèque et lecture','Ästora · Musique et production','AU · Offre travail et repos (21+, PDF)','Éthique et confidentialité','Présentation de la plateforme'],
    de: ['Zum Inhalt','Alle Projekte','Psychologie, Lehre, Forschung und Musik.','Leistungen und Preise','Leistung anfragen','Psyché entdecken','Forschungsjournal','Bibliothek und Lektüre','Ästora · Musik und Produktion','AU · Angebot für Arbeit und Freizeit (21+, PDF)','Ethik und Datenschutz','Plattformübersicht'],
    'zh-CN': ['跳至正文','所有项目','心理学、教学、研究与音乐。','服务与价格','咨询服务','探索 Psyché','研究期刊','图书馆与阅读','Ästora · 音乐与制作','AU · 工作与休闲服装方案（21+，PDF）','伦理与隐私','平台概览'],
    ja: ['本文へ','すべてのプロジェクト','心理学、教育、研究、音楽。','サービスと料金','サービスに関するお問い合わせ','Psyché を見る','研究ジャーナル','図書館と読書','Ästora · 音楽と制作','AU · 仕事着と休息着のご案内（21歳以上、PDF）','倫理とプライバシー','プラットフォーム概要']
  };
  const menu = document.getElementById('language');
  function display(code) {
    const text = Object.fromEntries(keys.map((key, i) => [key, labels[code][i]]));
    document.documentElement.lang = code;
    document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-key]').forEach(node => { node.textContent = text[node.dataset.key]; });
    menu.value = code;
  }
  let saved;
  try { saved = localStorage.getItem('px-global-language'); } catch {}
  const choices = [saved, ...(navigator.languages || [navigator.language])].filter(Boolean);
  const code = choices.map(value => value.startsWith('zh') ? 'zh-CN' : value.split('-')[0]).find(value => Object.hasOwn(labels, value));
  display(code || 'en');
  menu.addEventListener('change', () => {
    display(menu.value);
    try { localStorage.setItem('px-global-language', menu.value); } catch {}
  });
})();
