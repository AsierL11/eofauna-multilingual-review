const appScriptBase = document.currentScript ? new URL('.', document.currentScript.src) : new URL('.', window.location.href);
const resolveAppAsset = path => new URL(path, appScriptBase).href;
const header=document.querySelector('[data-header]');const menu=document.querySelector('.menu-button');const nav=document.querySelector('#site-nav');
const updateHeaderState=()=>header.classList.toggle('scrolled',window.scrollY>30);window.addEventListener('scroll',updateHeaderState,{passive:true});updateHeaderState();
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
{
  const dropdowns = [...document.querySelectorAll('[data-nav-dropdown]')];
  dropdowns.forEach(dropdown => {
    const button = dropdown.querySelector('[data-nav-dropdown-toggle]');
    const openLabel = button.getAttribute('aria-label') || 'Ireki menua';
    const closeLabel = openLabel.replace(/^Ireki\b/, 'Itxi');
    button.dataset.navOpenLabel = openLabel;
    const close = (restoreFocus = false) => {
      dropdown.classList.remove('is-open');
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-label', openLabel);
      if (restoreFocus) button.focus();
    };
    const open = () => {
      dropdowns.forEach(other => {
        if (other === dropdown) return;
        const otherButton = other.querySelector('[data-nav-dropdown-toggle]');
        other.classList.remove('is-open');
        otherButton?.setAttribute('aria-expanded', 'false');
        if (otherButton) otherButton.setAttribute('aria-label', otherButton.dataset.navOpenLabel || 'Ireki menua');
      });
      dropdown.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
      button.setAttribute('aria-label', closeLabel);
    };

    button.addEventListener('click', event => {
      event.stopPropagation();
      if (dropdown.classList.contains('is-open')) close();
      else open();
    });
    dropdown.addEventListener('keydown', event => {
      if (event.key === 'Escape') close(true);
    });
    document.addEventListener('click', event => {
      if (!dropdown.contains(event.target)) close();
    });
    menu.addEventListener('click', () => {
      if (menu.getAttribute('aria-expanded') === 'false') close();
    });
    window.addEventListener('resize', () => close(), { passive: true });
  });
}
{
  const switcher = document.querySelector('[data-language-switcher]');
  if (switcher) {
    const button = switcher.querySelector('.language-switcher__button');
    const menuPanel = switcher.querySelector('.language-switcher__menu');
    const currentLabel = switcher.querySelector('[data-language-current]');
    const currentLanguage = document.documentElement.lang || 'eu';
    const languageLabels = { en: 'EN', eu: 'EU', pl: 'PL', de: 'DE', nl: 'NL', fr: 'FR', es: 'ES', it: 'IT', 'zh-Hans': 'ZH', zh: 'ZH' };
    currentLabel.textContent = languageLabels[currentLanguage] || 'EU';
    switcher.querySelectorAll('[data-language-option]').forEach(option => {
      const active = option.dataset.languageOption === currentLanguage || (currentLanguage === 'zh' && option.dataset.languageOption === 'zh-Hans');
      option.hidden = active;
      if (active) option.setAttribute('aria-current', 'true');
      else option.removeAttribute('aria-current');
    });
    const closeSwitcher = (restoreFocus = false) => {
      switcher.classList.remove('is-open');
      button.setAttribute('aria-expanded', 'false');
      if (restoreFocus) button.focus();
    };
    button.addEventListener('click', event => {
      event.stopPropagation();
      const opening = !switcher.classList.contains('is-open');
      switcher.classList.toggle('is-open', opening);
      button.setAttribute('aria-expanded', String(opening));
      if (opening) menuPanel.querySelector('a:not([hidden])')?.focus();
    });
    switcher.addEventListener('keydown', event => {
      const options = [...menuPanel.querySelectorAll('a:not([hidden])')];
      const index = options.indexOf(document.activeElement);
      if (event.key === 'Escape') closeSwitcher(true);
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        options[(index + 1 + options.length) % options.length].focus();
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        options[(index - 1 + options.length) % options.length].focus();
      }
    });
    document.addEventListener('click', event => {
      if (!switcher.contains(event.target)) closeSwitcher();
    });
    window.addEventListener('resize', () => closeSwitcher(), { passive: true });
  }
}
{
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const applyFigureFilter = value => {
    filterButtons.forEach(button => button.classList.toggle('active', button.dataset.filter === value));
    document.querySelectorAll('.product-card').forEach(card => { card.hidden = value !== 'all' && card.dataset.group !== value; });
  };
  filterButtons.forEach(button => button.addEventListener('click', () => applyFigureFilter(button.dataset.filter)));
  const requestedGroup = new URLSearchParams(window.location.search).get('group');
  if (requestedGroup && filterButtons.some(button => button.dataset.filter === requestedGroup)) applyFigureFilter(requestedGroup);
}
document.querySelectorAll('[data-pub]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-pub]').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-selected','false')});button.classList.add('active');button.setAttribute('aria-selected','true');document.querySelectorAll('[data-panel]').forEach(panel=>panel.classList.toggle('active',panel.dataset.panel===button.dataset.pub))}));
document.querySelectorAll('[data-open-books]').forEach(link=>link.addEventListener('click',()=>{const booksButton=document.querySelector('[data-pub="books"]');if(booksButton)booksButton.click()}));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

{
  const taggedImages = [...document.querySelectorAll('[data-paleo-tag]')];
  if (taggedImages.length) {
    const tag = document.createElement('div');
    tag.className = 'paleo-cursor-tag';
    tag.setAttribute('aria-hidden', 'true');
    document.body.append(tag);

    const placeTag = (x, y) => {
      const gap = 16;
      const edge = 12;
      const width = tag.offsetWidth;
      const height = tag.offsetHeight;
      let left = x + gap;
      let top = y + gap;
      if (left + width > window.innerWidth - edge) left = x - width - gap;
      if (top + height > window.innerHeight - edge) top = y - height - gap;
      tag.style.left = `${Math.max(edge, left)}px`;
      tag.style.top = `${Math.max(edge, top)}px`;
    };

    const showTag = (target, x, y) => {
      const source = target.querySelector('.paleo-pillar-tag-source');
      if (!source) return;
      tag.innerHTML = source.innerHTML;
      tag.classList.add('is-visible');
      placeTag(x, y);
    };

    const hideTag = () => tag.classList.remove('is-visible');

    taggedImages.forEach(target => {
      target.addEventListener('pointerenter', event => showTag(target, event.clientX, event.clientY));
      target.addEventListener('pointermove', event => placeTag(event.clientX, event.clientY));
      target.addEventListener('pointerleave', hideTag);
      target.addEventListener('focus', () => {
        const rect = target.getBoundingClientRect();
        showTag(target, rect.left + rect.width / 2, rect.bottom - 8);
      });
      target.addEventListener('blur', hideTag);
    });
  }
}

{
  document.querySelectorAll('[data-service-video-preview]').forEach(preview => {
    const video = preview.querySelector('video');
    if (!video) return;

    const stopPreview = () => {
      video.pause();
      video.currentTime = 0;
      video.setAttribute('aria-hidden', 'true');
      preview.classList.remove('is-playing');
    };

    const startPreview = async () => {
      video.pause();
      video.currentTime = 0;
      video.setAttribute('aria-hidden', 'false');
      preview.classList.add('is-playing');
      try {
        await video.play();
      } catch {
        stopPreview();
      }
    };

    preview.addEventListener('mouseenter', startPreview);
    preview.addEventListener('mouseleave', stopPreview);
    preview.addEventListener('focus', startPreview);
    preview.addEventListener('blur', stopPreview);
    video.addEventListener('ended', stopPreview);
  });
}

{
  const video = document.querySelector('[data-diplodocus-video]');
  const section = video?.closest('.case-study');
  const manualStart = document.querySelector('[data-start-diplodocus-video]');
  if (video && section && manualStart) {
    let sectionVisible = false;

    const stopVideo = () => {
      video.pause();
      video.currentTime = 0;
      manualStart.hidden = true;
    };

    const startVideo = async () => {
      if (!sectionVisible) return;
      video.pause();
      video.currentTime = 0;
      video.muted = false;
      video.volume = 1;
      try {
        await video.play();
        manualStart.hidden = true;
      } catch {
        manualStart.hidden = false;
      }
    };

    const videoObserver = new IntersectionObserver(([entry]) => {
      const shouldPlay = entry.isIntersecting && entry.intersectionRatio >= 0.6;
      if (shouldPlay === sectionVisible) return;
      sectionVisible = shouldPlay;
      if (sectionVisible) startVideo();
      else stopVideo();
    }, { threshold: [0, 0.6, 1] });

    manualStart.addEventListener('click', startVideo);
    video.addEventListener('playing', () => { manualStart.hidden = true; });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopVideo();
      else if (sectionVisible) startVideo();
    });
    videoObserver.observe(video);
  }
}

{
  const retailerDialog = document.querySelector('#retailer-dialog');
  const openRetailers = document.querySelectorAll('[data-open-retailers]');
  const closeRetailers = document.querySelector('[data-close-retailers]');
  if (retailerDialog && openRetailers.length && closeRetailers) {
    let returnFocus;
    openRetailers.forEach(button => button.addEventListener('click', () => {
      returnFocus = button;
      retailerDialog.showModal();
    }));
    closeRetailers.addEventListener('click', () => retailerDialog.close());
    retailerDialog.addEventListener('click', event => {
      if (event.target === retailerDialog) retailerDialog.close();
    });
    retailerDialog.querySelectorAll('a[target="_blank"]').forEach(link => link.addEventListener('click', () => retailerDialog.close()));
    retailerDialog.addEventListener('close', () => returnFocus?.focus());
  }
}

{
  const legalDialog = document.querySelector('#legal-dialog');
  const openLegal = document.querySelectorAll('[data-open-legal]');
  const closeLegal = document.querySelector('[data-close-legal]');
  const legalTitle = document.querySelector('#legal-dialog-title');
  const legalContent = document.querySelector('[data-legal-content]');
  const legalSections = {
    privacy: { title: 'Pribatutasun-politika', template: '#legal-privacy' },
    cookies: { title: 'Cookie-politika', template: '#legal-cookies' },
    notice: { title: 'Lege-oharra', template: '#legal-notice' },
  };

  if (legalDialog && openLegal.length && closeLegal && legalTitle && legalContent) {
    let returnFocus;
    openLegal.forEach(button => button.addEventListener('click', () => {
      const section = legalSections[button.dataset.openLegal];
      const template = section && document.querySelector(section.template);
      if (!section || !template) return;
      returnFocus = button;
      legalTitle.textContent = section.title;
      legalContent.replaceChildren(template.content.cloneNode(true));
      legalDialog.showModal();
      legalDialog.querySelector('.retailer-dialog__body')?.scrollTo(0, 0);
    }));
    closeLegal.addEventListener('click', () => legalDialog.close());
    legalDialog.addEventListener('click', event => {
      if (event.target === legalDialog) legalDialog.close();
    });
    legalDialog.addEventListener('close', () => returnFocus?.focus());
  }
}

{
  const figureDialog = document.querySelector('#figure-dialog');
  const figureData = {
    'paraceratherium-grangeri': {
      title: 'Paraceratherium',
      scientific: 'Paraceratherium grangeri',
      code: 'FIG 014 · Eskala 1:35 · Berria 2026',
      description: 'Oligozenoko perisodaktilo erraldoi hau egungo errinozeroen ahaidea zen, baina kanpotik zaldi handi baten antz handiagoa zuen; lehorreko ugaztunik handienetako bat izan zen. P. grangeri adarrik gabeko errinozero erraldoien artean altuena eta astunena izan zen ziurrenik, eta aldi berean lirainena.',
      descriptionHtml: 'Oligozenoko perisodaktilo erraldoi hau egungo errinozeroen ahaidea zen, baina kanpotik zaldi handi baten antz handiagoa zuen; lehorreko ugaztunik handienetako bat izan zen. <em>P. grangeri</em> adarrik gabeko errinozero erraldoien artean altuena eta astunena izan zen ziurrenik, eta aldi berean lirainena.',
      pageDescription: 'Paraceratherium grangeri Oligozenoko perisodaktilo erraldoia izan zen, egungo errinozeroen ahaidea eta ezagutzen diren lehorreko ugaztunik handienetako bat. Berreraikuntza hau AMNH 18650, AMNH 26387 eta AMNH 26175 aleetan oinarritzen da, eta modeloa dokumentatutako alerik handiena den AMNH 26175 alera eskalatu da. Ale horien ebidentzia bateratuak animaliaren aparteko altuera, proportzio nahiko lirainak eta zaldi baten antzeko kanpo-profila definitu zituen. Oinarri zientifikoko 1:35 eskalako modeloak 4,4 metro inguruko sorbaldako altuera zuen animalia irudikatzen du. Amaitutako figurak 23 × 14 cm neurtzen du.',
      pageDescriptionHtml: '<em>Paraceratherium grangeri</em> Oligozenoko perisodaktilo erraldoia izan zen, egungo errinozeroen ahaidea eta ezagutzen diren lehorreko ugaztunik handienetako bat. Berreraikuntza hau AMNH 18650, AMNH 26387 eta AMNH 26175 aleetan oinarritzen da, eta modeloa dokumentatutako alerik handiena den AMNH 26175 alera eskalatu da. Ale horien ebidentzia bateratuak animaliaren aparteko altuera, proportzio nahiko lirainak eta zaldi baten antzeko kanpo-profila definitu zituen. Oinarri zientifikoko 1:35 eskalako modeloak 4,4 metro inguruko sorbaldako altuera zuen animalia irudikatzen du. Amaitutako figurak 23 × 14 cm neurtzen du.',
      specimenBasis: 'AMNH 18650, AMNH 26387 eta AMNH 26175 (dokumentatutako handiena den AMNH 26175 alera eskalatua)',
      facts: [['Figuraren neurriak', '23 × 14 cm'], ['Generoa', 'Paraceratherium'], ['Espeziea', 'P. grangeri'], ['Sorbaldako altuera', '360–440 cm'], ['Aroa', 'Oligozeno goiztiarra'], ['Jatorria', 'Ekialdeko Asia']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/paraceratherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-3.jpg'],
    },
    'anancus-arvernensis': {
      title: 'Anancus',
      scientific: 'Anancus arvernensis',
      code: 'FIG 013 · Eskala 1:35 · Berria 2026',
      description: 'Oso eratorria zen gonfoterio tetralofodontoa, elefanteen antzeko garezur-ganga altua zuena. Europan Miozeno berantiarretik Pleistozeno goiztiarrera hedatu zen, eta ia zuzenak ziren goiko letagin ikusgarriak zituen; 3,7 metrora iristen ziren, beheko letaginik ez bazuen ere.',
      pageDescription: 'Anancus arvernensis oso eratorria zen gonfoterio tetralofodontoa izan zen, Europan Miozeno berantiarretik Pleistozeno goiztiarrera hedatu zena. Berreraikuntza IGF 319 eta IGB 276 aleetan oinarritzen da; haien anatomiak elefanteen antzeko garezur-ganga altua, gorputz sendoa eta goiko letagin ikusgarriak definitu zituen. Bizirik zegoenean, ia zuzenak ziren letagin horiek 3,7 metro ingurura irits zitezkeen, eta beheko letaginik ez zuen. Eofaunaren oinarri zientifikoko 1:35 eskalako figurak 2,35–2,8 metroko sorbaldako altuera zuen animalia irudikatzen du eta 21 × 8,5 cm neurtzen du.',
      pageDescriptionHtml: '<em>Anancus arvernensis</em> oso eratorria zen gonfoterio tetralofodontoa izan zen, Europan Miozeno berantiarretik Pleistozeno goiztiarrera hedatu zena. Berreraikuntza IGF 319 eta IGB 276 aleetan oinarritzen da; haien anatomiak elefanteen antzeko garezur-ganga altua, gorputz sendoa eta goiko letagin ikusgarriak definitu zituen. Bizirik zegoenean, ia zuzenak ziren letagin horiek 3,7 metro ingurura irits zitezkeen, eta beheko letaginik ez zuen. Eofaunaren oinarri zientifikoko 1:35 eskalako figurak 2,35–2,8 metroko sorbaldako altuera zuen animalia irudikatzen du eta 21 × 8,5 cm neurtzen du.',
      specimenBasis: 'IGF 319 eta IGB 276',
      facts: [['Figuraren neurriak', '21 × 8,5 cm'], ['Generoa', 'Anancus'], ['Espeziea', 'A. arvernensis'], ['Sorbaldako altuera', '235–280 cm'], ['Aroa', 'Miozeno berantiarra–Pleistozeno goiztiarra'], ['Jatorria', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/anancus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-3.jpg'],
    },
    'ankylosaurus-magniventris': {
      title: 'Ankylosaurus',
      scientific: 'Ankylosaurus magniventris',
      code: 'FIG 012 · Eskala 1:35',
      description: 'Ankilosauridorik handiena izateaz gain, ezagutzen den dinosauro guztiz korazaturik handiena ere izan zen. Osteodermo astunek gorputza babesten zioten, eta isatseko mailu erraldoia defentsarako arma gisa erabiltzen zuen batez ere.',
      pageDescription: 'Ankylosaurus magniventris ezagutzen den ankilosauridorik handiena eta koraza sendoena zuten dinosauroetako bat izan zen. Berreraikuntza AMNH 5214 alean oinarritzen da —generoan hobekien ezagutzen diren garezurra eta isats-mailua gordetzen baititu—, eta CMN 8880 garezur handiagoarekin osatzen da. Ale osagarri horiek animaliaren proportzio zabalak, jarrera baxua, garezurraren forma, osteodermoen antolaketa eta defentsarako isats erraldoia definitu zituzten. Koraza animaliaren anatomiaren parte gisa berreraiki zen, ez gainazaleko apaingarri huts gisa. 1:35 eskalan egindako modeloak 23 × 6 cm neurtzen du.',
      pageDescriptionHtml: '<em>Ankylosaurus magniventris</em> ezagutzen den ankilosauridorik handiena eta koraza sendoena zuten dinosauroetako bat izan zen. Berreraikuntza AMNH 5214 alean oinarritzen da —generoan hobekien ezagutzen diren garezurra eta isats-mailua gordetzen baititu—, eta CMN 8880 garezur handiagoarekin osatzen da. Ale osagarri horiek animaliaren proportzio zabalak, jarrera baxua, garezurraren forma, osteodermoen antolaketa eta defentsarako isats erraldoia definitu zituzten. Koraza animaliaren anatomiaren parte gisa berreraiki zen, ez gainazaleko apaingarri huts gisa. 1:35 eskalan egindako modeloak 23 × 6 cm neurtzen du.',
      specimenBasis: 'AMNH 5214 eta CMN 8880',
      facts: [['Figuraren neurriak', '23 × 6 cm'], ['Generoa', 'Ankylosaurus'], ['Espeziea', 'A. magniventris'], ['Luzera', '8,7 m'], ['Aroa', 'Goi Kretazeoa'], ['Jatorria', 'Ipar Amerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/ankylosaurus-magniventris',
    },
    'american-mastodon': {
      title: 'Mastodonte amerikarra',
      scientific: 'Mammut americanum',
      code: 'FIG 011 · Eskala 1:35',
      description: '1801ean, Ipar Amerikan erakusketarako berreraiki eta muntatu zen lehen ornodun fosila bihurtu zen. Mamutido sendo eta aurreratuenetako bat izan zen; mendebaldeko populazioak Mammut pacificum gisa aitortu dira berriki.',
      descriptionHtml: '1801ean, Ipar Amerikan erakusketarako berreraiki eta muntatu zen lehen ornodun fosila bihurtu zen. Mamutido sendo eta aurreratuenetako bat izan zen; mendebaldeko populazioak <em>Mammut pacificum</em> gisa aitortu dira berriki.',
      pageDescription: 'Mastodonte amerikarra, Mammut americanum, mamutidoen leinuko kide sendo eta espezializatuenetako bat izan zen. Eofaunaren berreraikuntza ISM 71.3.261 alean oinarritzen da eta Rancholabrearreko ale handienetara eskalatuta dago; horrela, erreferentzia anatomiko ongi dokumentatua eta espeziearen goiko tamaina-mugaren ebidentzia uztartzen dira. Proportzioek Ipar Amerikako proboszideo honen gorputz-plan indartsua islatzen dute; Pliozenotik Pleistozenora bizi izan zen. Mendebaldeko populazioak Mammut pacificum gisa aitortu dira berriki. Oinarri zientifikoko 1:35 eskalako modeloak 20 × 9,5 cm neurtzen du.',
      pageDescriptionHtml: 'Mastodonte amerikarra, <em>Mammut americanum</em>, mamutidoen leinuko kide sendo eta espezializatuenetako bat izan zen. Eofaunaren berreraikuntza ISM 71.3.261 alean oinarritzen da eta Rancholabrearreko ale handienetara eskalatuta dago; horrela, erreferentzia anatomiko ongi dokumentatua eta espeziearen goiko tamaina-mugaren ebidentzia uztartzen dira. Proportzioek Ipar Amerikako proboszideo honen gorputz-plan indartsua islatzen dute; Pliozenotik Pleistozenora bizi izan zen. Mendebaldeko populazioak <em>Mammut pacificum</em> gisa aitortu dira berriki. Oinarri zientifikoko 1:35 eskalako modeloak 20 × 9,5 cm neurtzen du.',
      specimenBasis: 'ISM 71.3.261 (Rancholabrearreko ale handienetara eskalatua)',
      facts: [['Figuraren neurriak', '20 × 9,5 cm'], ['Generoa', 'Mammut'], ['Espeziea', 'M. americanum'], ['Sorbaldako altuera', '270–320 cm'], ['Aroa', 'Pliozenoa–Pleistozenoa'], ['Jatorria', 'Ipar Amerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/american-mastodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/american-mastodon',
    },
    'columbian-mammoth': {
      title: 'Kolonbiar mamuta',
      scientific: 'Mammuthus columbi',
      code: 'FIG 010 · Eskala 1:35',
      description: 'Ipar Amerikako mamut endemiko handia. Antzinako DNAk adierazten du kolonbiar mamuta estepako mamutaren eta mamut iletsuaren leinuen arteko hibridazioaren bidez sortu zela duela 420.000 urte inguru.',
      pageDescription: 'Kolonbiar mamuta, Mammuthus columbi, Ipar Amerikako mamut endemiko handia izan zen Erdi eta Goi Pleistozenoan. Berreraikuntzak DMNS 1359 erabiltzen du erreferentzia anatomiko nagusi gisa eta «Archie» izenez ezagutzen den UNSM 5-9-22 ale bereziki handira eskalatuta dago. Ikuspegi horrek erreferentzia-eskeletoaren anatomia eta espeziearen gorputz-tamaina handiagoaren ebidentzia uztartzen ditu; sorbaldako altuera 3,7 eta 4,2 metro artekoa zen. Antzinako DNAk adierazten du kolonbiar mamutak estepako mamutaren eta mamut iletsuaren leinuen arteko hibridaziotik sortu zirela. Oinarri zientifikoko 1:35 eskalako modeloak 21 × 12 cm neurtzen du.',
      pageDescriptionHtml: 'Kolonbiar mamuta, <em>Mammuthus columbi</em>, Ipar Amerikako mamut endemiko handia izan zen Erdi eta Goi Pleistozenoan. Berreraikuntzak DMNS 1359 erabiltzen du erreferentzia anatomiko nagusi gisa eta «Archie» izenez ezagutzen den UNSM 5-9-22 ale bereziki handira eskalatuta dago. Ikuspegi horrek erreferentzia-eskeletoaren anatomia eta espeziearen gorputz-tamaina handiagoaren ebidentzia uztartzen ditu; sorbaldako altuera 3,7 eta 4,2 metro artekoa zen. Antzinako DNAk adierazten du kolonbiar mamutak estepako mamutaren eta mamut iletsuaren leinuen arteko hibridaziotik sortu zirela. Oinarri zientifikoko 1:35 eskalako modeloak 21 × 12 cm neurtzen du.',
      specimenBasis: 'DMNS 1359 (UNSM 5-9-22 «Archie» alera eskalatua)',
      facts: [['Figuraren neurriak', '21 × 12 cm'], ['Generoa', 'Mammuthus'], ['Espeziea', 'M. columbi'], ['Sorbaldako altuera', '370–420 cm'], ['Aroa', 'Erdi Pleistozenoa–Pleistozeno berantiarra'], ['Jatorria', 'Ipar Amerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/columbian-mammoth',
    },
    'tyrannosaurus-sue': {
      title: 'Tyrannosaurus “Sue”',
      scientific: 'Tyrannosaurus imperator / rex',
      code: 'FIG 009 · Eskala 1:35',
      description: 'Lurra zapaldu duen harraparirik handienetako bat. Berreraikuntzak generoko forma primitibo bat irudikatzen du, Tyrannosaurus imperator gisa sailka litekeena, nahiz eta taxonomia finkatzeko ebidentzia gehiago behar den.',
      descriptionHtml: 'Lurra zapaldu duen harraparirik handienetako bat. Berreraikuntzak generoko forma primitibo bat irudikatzen du, <em>Tyrannosaurus imperator</em> gisa sailka litekeena, nahiz eta taxonomia finkatzeko ebidentzia gehiago behar den.',
      pageDescription: 'Ezagutzen den lehorreko harraparirik handienetako baten berreraikuntza hau FMNH PR 2081 alean oinarritzen da, SUE izenez ezagutzen den aparteko ale osoan. Haren eskeleto-proportzioak ebidentziak gidatutako muskulaturaren, gorputz-bolumenaren eta kanpo-formaren berreraikuntzara eraman ziren, 33 × 13 cm neurtzen duen 1:35 eskalako modeloa sortzeko. Figurak generoaren forma nahiko goiztiar bat irudikatzen du, Tyrannosaurus imperator izendatzea proposatu dena, nahiz eta interpretazio taxonomiko hori eztabaidagai den oraindik. Horregatik, Eofaunak zuhurtziaz aurkezten du Tyrannosaurus imperator / rex gisa, proposatutako sailkapena behin betikotzat hartu gabe.',
      pageDescriptionHtml: 'Ezagutzen den lehorreko harraparirik handienetako baten berreraikuntza hau FMNH PR 2081 alean oinarritzen da, SUE izenez ezagutzen den aparteko ale osoan. Haren eskeleto-proportzioak ebidentziak gidatutako muskulaturaren, gorputz-bolumenaren eta kanpo-formaren berreraikuntzara eraman ziren, 33 × 13 cm neurtzen duen 1:35 eskalako modeloa sortzeko. Figurak generoaren forma nahiko goiztiar bat irudikatzen du, <em>Tyrannosaurus imperator</em> izendatzea proposatu dena, nahiz eta interpretazio taxonomiko hori eztabaidagai den oraindik. Horregatik, Eofaunak zuhurtziaz aurkezten du <em>Tyrannosaurus imperator / rex</em> gisa, proposatutako sailkapena behin betikotzat hartu gabe.',
      specimenBasis: 'FMNH PR 2081',
      facts: [['Figuraren neurriak', '33 × 13 cm'], ['Generoa', 'Tyrannosaurus'], ['Espeziea', 'T. imperator / rex'], ['Luzera', '12,5 m'], ['Aroa', 'Goi Kretazeoa'], ['Jatorria', 'Ipar Amerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/tyrannosaurus-sue',
    },
    konobelodon: {
      title: 'Konobelodon',
      scientific: 'Konobelodon atticus',
      code: 'FIG 008 · Eskala 1:35',
      description: 'Amebelodontidorik handienetako eta aurreratuenetako bat; pala-itxurako letaginak zituzten proboszideoen leinuaren Europako azken etapa ordezkatzen zuen. Goiko letagin zuzen erraldoiak eta dortsobentralki zapaldutako beheko baraila-letagin izugarriak zituen.',
      pageDescription: 'Konobelodon atticus amebelodontidorik handienetako eta espezializatuenetako bat izan zen, eta pala-itxurako letaginak zituzten proboszideoen leinuaren Europako azken etapa ordezkatzen du. Eofaunaren berreraikuntza Pestszentlőrinceko materialean oinarritzen da eta animaliaren konbinazio berezia islatzen du: goiko letagin erraldoi nahiko zuzenak eta dortsobentralki zapaldutako beheko baraila-letagin izugarriak. Egitura berezi horiek gorputz osoko berreraikuntza batean integratu ziren, sorbaldan 3,3 metro inguruko altuera zuen animalia irudikatzeko. Oinarri zientifikoko 1:35 eskalako modeloak 23 × 11 cm neurtzen du.',
      pageDescriptionHtml: '<em>Konobelodon atticus</em> amebelodontidorik handienetako eta espezializatuenetako bat izan zen, eta pala-itxurako letaginak zituzten proboszideoen leinuaren Europako azken etapa ordezkatzen du. Eofaunaren berreraikuntza Pestszentlőrinceko materialean oinarritzen da eta animaliaren konbinazio berezia islatzen du: goiko letagin erraldoi nahiko zuzenak eta dortsobentralki zapaldutako beheko baraila-letagin izugarriak. Egitura berezi horiek gorputz osoko berreraikuntza batean integratu ziren, sorbaldan 3,3 metro inguruko altuera zuen animalia irudikatzeko. Oinarri zientifikoko 1:35 eskalako modeloak 23 × 11 cm neurtzen du.',
      specimenBasis: 'Pestszentlörinc',
      facts: [['Figuraren neurriak', '23 × 11 cm'], ['Generoa', 'Konobelodon'], ['Espeziea', 'K. atticus'], ['Sorbaldako altuera', '330 cm'], ['Aroa', 'Miozeno berantiarra–Pliozeno goiztiarra'], ['Jatorria', 'Europa eta, ziurrenik, Afrikako iparraldea']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/konobelodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/konobelodon',
    },
    'diplodocus-carnegii': {
      title: 'Diplodocus',
      scientific: 'Diplodocus carnegii',
      code: 'FIG 007 · Eskala 1:40',
      description: 'Sauropodorik enblematikoenetako bat, 15,5 metro inguruko aparteko isats luzeagatik ezaguna. Parekoen ebaluazioa gainditutako ikerlan batean argitaratutako muskuluen eta eskeletoaren hiru dimentsioko berreraikuntzatik garatutako lehen figura izan zen.',
      descriptionHtml: 'Sauropodorik enblematikoenetako bat, 15,5 metro inguruko aparteko isats luzeagatik ezaguna. <a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">Parekoen ebaluazioa gainditutako ikerlan batean</a> argitaratutako muskuluen eta eskeletoaren hiru dimentsioko berreraikuntzatik garatutako lehen figura izan zen.',
      pageDescription: 'Diplodocus carnegii sauropodorik ezagunenetako bat da, gorputz luzanga eta 15,5 metro inguruko aparteko isatsa dituena. Eofaunaren berreraikuntza batez ere CM 84 holotipoan oinarritzen da, eta Asier Larramendik, Gregory S. Paulek eta Shu-yu Hsuk argitaratutako muskuluen eta eskeletoaren hiru dimentsioko berreraikuntzatik garatu zen parekoen ebaluazioa gainditutako ikerlan batean. Prozesua hezurrez hezurreko eskeleto-modelotik muskulaturara, gorputz-bolumenera eta animaliak bizirik zuen kanpo-itxurara igaro zen. Zientifikoki zehatza den 1:40 eskalako modeloak 26 metro inguruko gorputz-luzera irudikatzen du eta 62 × 11 cm neurtzen du.',
      pageDescriptionHtml: '<em>Diplodocus carnegii</em> sauropodorik ezagunenetako bat da, gorputz luzanga eta 15,5 metro inguruko aparteko isatsa dituena. Eofaunaren berreraikuntza batez ere CM 84 holotipoan oinarritzen da, eta Asier Larramendik, Gregory S. Paulek eta Shu-yu Hsuk argitaratutako muskuluen eta eskeletoaren hiru dimentsioko berreraikuntzatik garatu zen <a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">parekoen ebaluazioa gainditutako ikerlan batean</a>. Prozesua hezurrez hezurreko eskeleto-modelotik muskulaturara, gorputz-bolumenera eta animaliak bizirik zuen kanpo-itxurara igaro zen. Zientifikoki zehatza den 1:40 eskalako modeloak 26 metro inguruko gorputz-luzera irudikatzen du eta 62 × 11 cm neurtzen du.',
      specimenBasis: 'Batez ere holotipoan oinarritua (CM 84)',
      facts: [['Figuraren neurriak', '62 × 11 cm'], ['Generoa', 'Diplodocus'], ['Espeziea', 'D. carnegii'], ['Luzera', '26 m'], ['Aroa', 'Jurasiko berantiarra'], ['Jatorria', 'Ipar Amerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/diplodocus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/diplodocus-carnegii',
    },
    'triceratops-sp': {
      title: 'Triceratops',
      scientific: 'Triceratops sp.',
      scientificHtml: '<em>Triceratops</em> <span class="taxon-qualifier">sp.</span>',
      code: 'FIG 006 A/B · Eskala 1:35',
      description: 'Izenik gabeko espeziea, T. horridus eta T. prorsus baino lehenagokoa, bi taxonen tarteko ezaugarriak uztartzen zituena. Aurpegi laburra, sudur-adar oso zabala, begi gaineko adar bereziki garatuak eta gorputz nahiko trinkoa zituen.',
      descriptionHtml: 'Izenik gabeko espeziea, <em>T. horridus</em> eta <em>T. prorsus</em> baino lehenagokoa, bi taxonen tarteko ezaugarriak uztartzen zituena. Aurpegi laburra, sudur-adar oso zabala, begi gaineko adar bereziki garatuak eta gorputz nahiko trinkoa zituen.',
      pageDescription: 'Figura honek izenik gabeko Triceratops forma bat irudikatzen du, T. horridus eta T. prorsus espezieekin lotutako ezaugarriak uztartzen dituena. Berreraikuntza MOR 3027 eta UCMP 128561 aleetan oinarritzen da, eta neurri orokorrak UCMP 128561 alera eskalatu dira. Ale horietako ebidentzian oinarrituta zehaztu ziren aurpegi laburraren proportzioak, sudur-adar zabala, begi gaineko adar oso garatuak eta gorputz trinkoa. Emaitza zientifikoki oinarritutako 1:35 eskalako modeloa da, Triceratops generoaren eboluzio-historian morfologia berezia irudikatzen duena. Amaitutako figurak 13,5 × 20 cm neurtzen du.',
      pageDescriptionHtml: 'Figura honek izenik gabeko <em>Triceratops</em> forma bat irudikatzen du, <em>T. horridus</em> eta <em>T. prorsus</em> espezieekin lotutako ezaugarriak uztartzen dituena. Berreraikuntza MOR 3027 eta UCMP 128561 aleetan oinarritzen da, eta neurri orokorrak UCMP 128561 alera eskalatu dira. Ale horietako ebidentzian oinarrituta zehaztu ziren aurpegi laburraren proportzioak, sudur-adar zabala, begi gaineko adar oso garatuak eta gorputz trinkoa. Emaitza zientifikoki oinarritutako 1:35 eskalako modeloa da, <em>Triceratops</em> generoaren eboluzio-historian morfologia berezia irudikatzen duena. Amaitutako figurak 13,5 × 20 cm neurtzen du.',
      specimenBasis: 'MOR 3027 eta UCMP 128561 (UCMP 128561 alera eskalatua)',
      facts: [['Figuraren neurriak', '13,5 × 20 cm'], ['Generoa', 'Triceratops'], ['Espeziea', 'T. sp.'], ['Aldakako altuera', '300 cm'], ['Aroa', 'Goi Kretazeoa'], ['Jatorria', 'Ipar Amerika']],
      factsHtml: { 'Espeziea': '<em>T.</em> <span class="taxon-qualifier">sp.</span>' },
      images: ['/eofauna-multilingual-review/assets/products/official-hires/triceratops.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/triceratops-sp',
      note: 'PVCzko figura hau bi kolore-aldaeratan dago eskuragarri eta bildumako edo jokorako txartel gehigarri bat dakar.',
    },
    deinotherium: {
      title: 'Deinotherium',
      scientific: 'Deinotherium giganteum',
      code: 'FIG 005 · Eskala 1:35',
      description: 'Bere familiako kiderik handienetako bat, Europan Miozeno berantiarrean bizi izan zen. Beheko barailako beherantz okertutako letaginek, tronpa nahiko laburrak eta korrika egiteko hainbat egokitzapenek egungo elefanteetatik bereizten zuten.',
      pageDescription: 'Deinotherium giganteum bere familiako kiderik handienetako bat izan zen eta Europan bizi izan zen Erdi eta Goi Miozenoan. Berreraikuntza Kettlasbrunn eta Eppelsheimeko materialean oinarritzen da; ebidentzia horrek proportzio altuak eta anatomia gidatu zituen. Egungo elefanteek ez bezala, Deinotherium espezieak beheko barailan zituen bere letagin bereizgarriak, beherantz okertuta eta tronpa nahiko labur baten azpian; gainera, korrika egiteko gorputz-planarekin lotutako hainbat egokitzapen zituen. Oinarri zientifikoko 1:35 eskalako modeloak 3,7–4,1 metroko sorbaldako altuera zuen animalia irudikatzen du eta 13 × 20 cm neurtzen du.',
      pageDescriptionHtml: '<em>Deinotherium giganteum</em> bere familiako kiderik handienetako bat izan zen eta Europan bizi izan zen Erdi eta Goi Miozenoan. Berreraikuntza Kettlasbrunn eta Eppelsheimeko materialean oinarritzen da; ebidentzia horrek proportzio altuak eta anatomia gidatu zituen. Egungo elefanteek ez bezala, <em>Deinotherium</em> espezieak beheko barailan zituen bere letagin bereizgarriak, beherantz okertuta eta tronpa nahiko labur baten azpian; gainera, korrika egiteko gorputz-planarekin lotutako hainbat egokitzapen zituen. Oinarri zientifikoko 1:35 eskalako modeloak 3,7–4,1 metroko sorbaldako altuera zuen animalia irudikatzen du eta 13 × 20 cm neurtzen du.',
      specimenBasis: 'Kettlasbrunn eta Eppelsheim',
      facts: [['Figuraren neurriak', '13 × 20 cm'], ['Generoa', 'Deinotherium'], ['Espeziea', 'D. giganteum'], ['Sorbaldako altuera', '370–410 cm'], ['Aroa', 'Erdi Miozenoa–Miozeno berantiarra'], ['Jatorria', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/deinotherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/deinotherium',
    },
    atlasaurus: {
      title: 'Atlasaurus',
      scientific: 'Atlasaurus imelakei',
      code: 'FIG 004 · Eskala 1:40',
      description: 'Marokon aurkitutako ia eskeleto oso bakar batetik ezagutzen den neosauropodo primitiboa. Lepoa ezohiko laburra zen gorputzarekiko, eta gorputz-adar luze eta proportzionatuek sauropodo gehienek baino abiadura handiagoa iradokitzen dute.',
      pageDescription: 'Atlasaurus imelakei Afrikako iparraldeko Erdi Jurasikoko neosauropodo primitiboa izan zen, Marokon aurkitutako ia eskeleto oso bakar batetik ezagutzen dena. Eofaunaren berreraikuntza tipo-ale horretan oinarritzen da, generoa bereizten duten ezohiko proportzioak gordetzen baititu. Lepoa nahiko laburra zen sauropodo batentzat, eta gorputz-adar luze eta proportzionatuek ahaide askok baino mugitzeko gaitasun handiagoa iradokitzen dute. Oinarri zientifikoko 1:40 eskalako modeloak 15,5 metro inguruko animalia irudikatzen du eta 22,5 × 30 cm neurtzen du.',
      pageDescriptionHtml: '<em>Atlasaurus imelakei</em> Afrikako iparraldeko Erdi Jurasikoko neosauropodo primitiboa izan zen, Marokon aurkitutako ia eskeleto oso bakar batetik ezagutzen dena. Eofaunaren berreraikuntza tipo-ale horretan oinarritzen da, generoa bereizten duten ezohiko proportzioak gordetzen baititu. Lepoa nahiko laburra zen sauropodo batentzat, eta gorputz-adar luze eta proportzionatuek ahaide askok baino mugitzeko gaitasun handiagoa iradokitzen dute. Oinarri zientifikoko 1:40 eskalako modeloak 15,5 metro inguruko animalia irudikatzen du eta 22,5 × 30 cm neurtzen du.',
      specimenBasis: 'Tipo-alea',
      facts: [['Figuraren neurriak', '22,5 × 30 cm'], ['Generoa', 'Atlasaurus'], ['Espeziea', 'A. imelakei'], ['Luzera', '15,5 m'], ['Aroa', 'Erdi Jurasikoa'], ['Jatorria', 'Afrikako iparraldea']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/atlasaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/atlasaurus',
    },
    giganotosaurus: {
      title: 'Giganotosaurus',
      scientific: 'Giganotosaurus carolinii',
      code: 'FIG 003 · Eskala 1:35',
      description: 'Ezagutzen den lehorreko harraparirik handienetako bat. Argentinan bizi izan zen Goi Kretazeoaren hasieran, titanosauro erraldoiekin, tamaina ertaineko ornitiskioekin eta teropodo txikiagoekin batera, ekosistemaren gailurrean.',
      pageDescription: 'Ezagutzen den lehorreko harraparirik handienetako baten berreraikuntza honek MUCPv-CH1 holotipoa erabiltzen du oinarri anatomiko nagusi gisa eta beheko baraila osatugabe batetik ezagutzen den MUCPv-95 ale handiagora eskalatuta dago. Ikuspegi horrek ale osoenak dokumentatutako anatomia gordetzen du eta gorputz-tamaina handiagoaren ebidentzia ere islatzen du. Eskeletoa, muskulatura eta kanpo-bolumenak Eofaunaren ebidentziak gidatutako prozesuaren bidez berreraiki ziren. Amaitutako 1:35 eskalako modeloak 12–13 metroko animalia irudikatzen du eta 38 × 11 cm neurtzen du.',
      pageDescriptionHtml: 'Ezagutzen den lehorreko harraparirik handienetako baten berreraikuntza honek MUCPv-CH1 holotipoa erabiltzen du oinarri anatomiko nagusi gisa eta beheko baraila osatugabe batetik ezagutzen den MUCPv-95 ale handiagora eskalatuta dago. Ikuspegi horrek ale osoenak dokumentatutako anatomia gordetzen du eta gorputz-tamaina handiagoaren ebidentzia ere islatzen du. Eskeletoa, muskulatura eta kanpo-bolumenak Eofaunaren ebidentziak gidatutako prozesuaren bidez berreraiki ziren. Amaitutako 1:35 eskalako modeloak 12–13 metroko animalia irudikatzen du eta 38 × 11 cm neurtzen du.',
      specimenBasis: 'MUCPv-CH1 (MUCPv-95 aleraino eskalatua)',
      facts: [['Figuraren neurriak', '38 × 11 cm'], ['Generoa', 'Giganotosaurus'], ['Espeziea', 'G. carolinii'], ['Luzera', '12–13 m'], ['Aroa', 'Goi Kretazeoaren hasiera'], ['Jatorria', 'Hego Amerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/giganotosaurus',
    },
    'straight-tusked-elephant': {
      title: 'Letagin zuzeneko elefantea',
      scientific: 'Palaeoloxodon antiquus',
      code: 'FIG 002 · Eskala 1:35',
      description: 'Oso letagin luze eta nahiko zuzenak eta kopetako gandor bereizgarri bati lotutako muskulatura bereziki garatua zituen. Ezagutzen den elefante-espezierik sendoenetako bat izan zen ziurrenik, eta egungo Afrikako baso-elefantearen ahaide hurbila da.',
      pageDescription: 'Letagin zuzeneko elefantea, Palaeoloxodon antiquus, ezagutzen den elefante-espezierik sendoenetako bat izan zen eta Europan bizi izan zen Erdi eta Goi Pleistozenoan. Eofaunaren berreraikuntza 152-E9, 175-E23A eta 175-E23B aleetan oinarritzen da. Haien anatomiak animaliaren gorputz trinkoa, oso letagin luze eta nahiko zuzenak eta kopetako gandor bereizgarriarekin lotutako muskulatura bereziki garatua definitu zituen. Espeziea egungo Afrikako baso-elefantearen ahaide hurbila da. Oinarri zientifikoko 1:35 eskalako modeloak 4 metro inguruko sorbaldako altuera irudikatzen du eta 12,5 × 24 cm neurtzen du.',
      pageDescriptionHtml: 'Letagin zuzeneko elefantea, <em>Palaeoloxodon antiquus</em>, ezagutzen den elefante-espezierik sendoenetako bat izan zen eta Europan bizi izan zen Erdi eta Goi Pleistozenoan. Eofaunaren berreraikuntza 152-E9, 175-E23A eta 175-E23B aleetan oinarritzen da. Haien anatomiak animaliaren gorputz trinkoa, oso letagin luze eta nahiko zuzenak eta kopetako gandor bereizgarriarekin lotutako muskulatura bereziki garatua definitu zituen. Espeziea egungo Afrikako baso-elefantearen ahaide hurbila da. Oinarri zientifikoko 1:35 eskalako modeloak 4 metro inguruko sorbaldako altuera irudikatzen du eta 12,5 × 24 cm neurtzen du.',
      specimenBasis: '152-E9 / 175-E23A / 175-E23B',
      facts: [['Figuraren neurriak', '12,5 × 24 cm'], ['Generoa', 'Palaeoloxodon'], ['Espeziea', 'P. antiquus'], ['Sorbaldako altuera', '400–420 cm'], ['Aroa', 'Erdi Pleistozenoa–Pleistozeno berantiarra'], ['Jatorria', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/straight-tusked-elephant',
    },
    'steppe-mammoth': {
      title: 'Estepako mamuta',
      scientific: 'Mammuthus trogontherii',
      code: 'FIG 001 · Eskala 1:40',
      description: 'Estepako mamuta izan zen klima hotzei erantzuteko ilaje trinkoa garatu zuen lehen mamuta, eta isats oso laburra ere bazuen. Mamut iletsua baino lehenagokoa izan zen, baina tamaina askoz handiagoa lortu zuen.',
      pageDescription: 'Estepako mamuta, Mammuthus trogontherii, mamut iletsua baino lehenagokoa izan zen eta gorputz-tamaina askoz handiagoa lortu zuen. Berreraikuntza MNHM PW1947/23 alean oinarritzen da, modeloaren proportzioak ezartzeko erabilitako ale bereziki handian. Animaliak 4–4,5 metroko sorbaldako altuera eta hotzera egokitutako ezaugarriak uztartzen zituen, hala nola ilaje trinkoa eta isats oso laburra. Ezaugarri horiek mamuten eboluzioaren etapa garrantzitsu gisa bereizten dute Pleistozenoko Eurasian. Oinarri zientifikoko 1:40 eskalako modeloak 15,5 × 19 cm neurtzen du.',
      pageDescriptionHtml: 'Estepako mamuta, <em>Mammuthus trogontherii</em>, mamut iletsua baino lehenagokoa izan zen eta gorputz-tamaina askoz handiagoa lortu zuen. Berreraikuntza MNHM PW1947/23 alean oinarritzen da, modeloaren proportzioak ezartzeko erabilitako ale bereziki handian. Animaliak 4–4,5 metroko sorbaldako altuera eta hotzera egokitutako ezaugarriak uztartzen zituen, hala nola ilaje trinkoa eta isats oso laburra. Ezaugarri horiek mamuten eboluzioaren etapa garrantzitsu gisa bereizten dute Pleistozenoko Eurasian. Oinarri zientifikoko 1:40 eskalako modeloak 15,5 × 19 cm neurtzen du.',
      specimenBasis: 'MNHM PW1947/23 (orain arte aurkitutako mamutik handiena)',
      facts: [['Figuraren neurriak', '15,5 × 19 cm'], ['Generoa', 'Mammuthus'], ['Espeziea', 'M. trogontherii'], ['Sorbaldako altuera', '400–450 cm'], ['Aroa', 'Erdi Pleistozenoa–Pleistozeno berantiarra'], ['Jatorria', 'Eurasia']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/steppe-mammoth.jpg', '/eofauna-multilingual-review/assets/products/official-hires/steppe-mammoth-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/steppe-mammoth-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/steppe-mammoth',
    },
  };

  Object.values(figureData).forEach(figure => {
    figure.images = figure.images.map(resolveAppAsset);
  });

  if (figureDialog) {
    const title = figureDialog.querySelector('[data-figure-title]');
    const scientific = figureDialog.querySelector('[data-figure-scientific]');
    const specimenBasis = figureDialog.querySelector('[data-figure-specimen-basis]');
    const specimenBasisValue = figureDialog.querySelector('[data-figure-specimen-basis-value]');
    const code = figureDialog.querySelector('[data-figure-code]');
    const description = figureDialog.querySelector('[data-figure-description]');
    const facts = figureDialog.querySelector('[data-figure-facts]');
    const note = figureDialog.querySelector('[data-figure-note]');
    const mainImage = figureDialog.querySelector('[data-figure-main-image]');
    const galleryLabel = figureDialog.querySelector('[data-figure-gallery-label]');
    const thumbs = figureDialog.querySelector('[data-figure-thumbs]');
    const close = figureDialog.querySelector('[data-close-figure]');
    const zoomButton = figureDialog.querySelector('[data-open-image-zoom]');
    const zoomDialog = document.querySelector('#image-lightbox');
    const zoomImage = zoomDialog?.querySelector('[data-image-zoom-image]');
    const zoomCaption = zoomDialog?.querySelector('[data-image-zoom-caption]');
    const zoomViewport = zoomDialog?.querySelector('[data-image-zoom-viewport]');
    const zoomCanvas = zoomDialog?.querySelector('[data-image-zoom-canvas]');
    const zoomClose = zoomDialog?.querySelector('[data-close-image-zoom]');
    const previousFigure = figureDialog.querySelector('[data-previous-figure]');
    const nextFigure = figureDialog.querySelector('[data-next-figure]');
    const previousImage = zoomDialog?.querySelector('[data-previous-image]');
    const nextImage = zoomDialog?.querySelector('[data-next-image]');
    let returnFocus;
    let activeFigure;
    let activeFigureId;
    let activeImageIndex = 0;
    let imageChangeTimer;

    const getFigureTriggers = (visibleOnly = true) => [...document.querySelectorAll('.product-card [data-figure-id]')]
      .filter(trigger => !visibleOnly || !trigger.closest('.product-card')?.hidden);

    const selectImage = (data, index, instant = false) => {
      const resolvedIndex = (index + data.images.length) % data.images.length;
      activeImageIndex = resolvedIndex;
      window.clearTimeout(imageChangeTimer);
      const updateImage = () => {
        mainImage.src = data.images[resolvedIndex];
        mainImage.alt = `${data.title}, figuraren ${resolvedIndex + 1}. ikuspegi ofiziala`;
        galleryLabel.textContent = `Argazki ofizialak · ${resolvedIndex + 1}/${data.images.length} ikuspegia`;
        mainImage.classList.remove('is-changing');
      };
      if (instant) {
        updateImage();
      } else {
        mainImage.classList.add('is-changing');
        imageChangeTimer = window.setTimeout(updateImage, 90);
      }
      thumbs.querySelectorAll('button').forEach((button, buttonIndex) => button.setAttribute('aria-pressed', String(buttonIndex === resolvedIndex)));
    };

    const updateFigureNavigationLabels = () => {
      const triggers = getFigureTriggers();
      const currentIndex = triggers.findIndex(trigger => trigger.dataset.figureId === activeFigureId);
      if (currentIndex < 0 || !triggers.length) return;
      const previousTrigger = triggers[(currentIndex - 1 + triggers.length) % triggers.length];
      const nextTrigger = triggers[(currentIndex + 1) % triggers.length];
      previousFigure?.setAttribute('aria-label', `Ikusi aurreko figura: ${figureData[previousTrigger.dataset.figureId]?.title || 'aurreko figura'}`);
      nextFigure?.setAttribute('aria-label', `Ikusi hurrengo figura: ${figureData[nextTrigger.dataset.figureId]?.title || 'hurrengo figura'}`);
    };

    const openFigure = (data, trigger, figureId = trigger?.dataset.figureId) => {
      const wasOpen = figureDialog.open;
      if (!wasOpen) returnFocus = trigger;
      activeFigure = data;
      activeFigureId = figureId;
      activeImageIndex = 0;
      title.replaceChildren();
      if (data.title === 'Diplodocus') {
        const italicTitle = document.createElement('em');
        italicTitle.textContent = data.title;
        title.append(italicTitle);
      } else {
        title.textContent = data.title;
      }
      if (data.scientificHtml) {
        scientific.innerHTML = data.scientificHtml;
      } else {
        scientific.textContent = data.scientific;
      }
      scientific.classList.toggle('has-specimen-basis', Boolean(data.specimenBasis));
      specimenBasis.hidden = !data.specimenBasis;
      specimenBasisValue.textContent = data.specimenBasis || '';
      code.textContent = data.code;
      if (data.descriptionHtml) {
        description.innerHTML = data.descriptionHtml;
      } else {
        description.textContent = data.description;
      }
      note.textContent = data.note || 'PVCzko figura honek bildumako edo jokorako txartel gehigarri bat dakar.';
      facts.replaceChildren(...data.facts.map(([term, value]) => {
        const item = document.createElement('div');
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dt.textContent = term;
        if (data.factsHtml?.[term]) {
          dd.innerHTML = data.factsHtml[term];
        } else {
          dd.textContent = value;
        }
        if (term === 'Generoa' || term === 'Espeziea') dd.classList.add('is-taxonomic');
        item.append(dt, dd);
        return item;
      }));
      thumbs.replaceChildren(...data.images.map((image, index) => {
        const button = document.createElement('button');
        const thumbnail = document.createElement('img');
        button.className = 'figure-dialog__thumb';
        button.type = 'button';
        button.setAttribute('aria-label', `Erakutsi ${data.title}: ${index + 1}. ikuspegia`);
        button.setAttribute('aria-pressed', String(index === 0));
        thumbnail.src = image;
        thumbnail.alt = '';
        thumbnail.loading = 'lazy';
        button.append(thumbnail);
        button.addEventListener('click', () => selectImage(data, index));
        return button;
      }));
      mainImage.src = data.images[0];
      mainImage.alt = `${data.title}, official figure view 1`;
      galleryLabel.textContent = `Argazki ofizialak · 1/${data.images.length} ikuspegia`;
      updateFigureNavigationLabels();
      if (!wasOpen) figureDialog.showModal();
    };

    const navigateFigure = direction => {
      let triggers = getFigureTriggers();
      let currentIndex = triggers.findIndex(trigger => trigger.dataset.figureId === activeFigureId);
      if (currentIndex < 0) {
        triggers = getFigureTriggers(false);
        currentIndex = triggers.findIndex(trigger => trigger.dataset.figureId === activeFigureId);
      }
      if (currentIndex < 0 || !triggers.length) return;
      const target = triggers[(currentIndex + direction + triggers.length) % triggers.length];
      const targetData = figureData[target.dataset.figureId];
      if (targetData) openFigure(targetData, target, target.dataset.figureId);
    };

    mainImage.addEventListener('load', () => {
      const ratio = mainImage.naturalWidth / mainImage.naturalHeight;
      figureDialog.classList.toggle('is-portrait', ratio < .88);
    });

    if (zoomButton && zoomDialog && zoomImage && zoomCaption && zoomViewport && zoomCanvas && zoomClose) {
      const showZoomImage = index => {
        if (!activeFigure?.images?.length) return;
        const resolvedIndex = (index + activeFigure.images.length) % activeFigure.images.length;
        selectImage(activeFigure, resolvedIndex, true);
        zoomImage.src = activeFigure.images[resolvedIndex];
        zoomImage.alt = `${activeFigure.title}, figuraren ${resolvedIndex + 1}. ikuspegi ofiziala`;
        zoomCaption.textContent = `${activeFigure.scientific || activeFigure.title} · ${resolvedIndex + 1}/${activeFigure.images.length} ikuspegia · Kargatzen…`;
      };
      zoomButton.addEventListener('click', () => {
        if (!mainImage.src) return;
        showZoomImage(activeImageIndex);
        zoomDialog.showModal();
      });
      zoomImage.addEventListener('load', () => {
        zoomCaption.textContent = `${activeFigure?.scientific || activeFigure?.title || 'Figura'} · ${activeImageIndex + 1}/${activeFigure?.images?.length || 1} ikuspegia · ${zoomImage.naturalWidth} × ${zoomImage.naturalHeight} px`;
        window.requestAnimationFrame(() => zoomViewport.scrollTo({
          left: Math.max(0, (zoomViewport.scrollWidth - zoomViewport.clientWidth) / 2),
          top: Math.max(0, (zoomViewport.scrollHeight - zoomViewport.clientHeight) / 2),
        }));
      });
      previousImage?.addEventListener('click', () => showZoomImage(activeImageIndex - 1));
      nextImage?.addEventListener('click', () => showZoomImage(activeImageIndex + 1));
      zoomClose.addEventListener('click', () => zoomDialog.close());
      zoomDialog.addEventListener('click', event => {
        if (event.target === zoomDialog || event.target === zoomCanvas) zoomDialog.close();
      });
      zoomDialog.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          showZoomImage(activeImageIndex - 1);
        }
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          showZoomImage(activeImageIndex + 1);
        }
      });
      zoomDialog.addEventListener('close', () => zoomButton.focus());
    }

    document.querySelectorAll('[data-figure-id]').forEach(trigger => trigger.addEventListener('click', event => {
      const data = figureData[trigger.dataset.figureId];
      if (!data) return;
      event.preventDefault();
      openFigure(data, trigger);
    }));
    previousFigure?.addEventListener('click', () => navigateFigure(-1));
    nextFigure?.addEventListener('click', () => navigateFigure(1));
    close.addEventListener('click', () => figureDialog.close());
    figureDialog.addEventListener('click', event => {
      if (event.target === figureDialog) figureDialog.close();
    });
    figureDialog.addEventListener('keydown', event => {
      if (zoomDialog?.open) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navigateFigure(-1);
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        navigateFigure(1);
      }
    });
    figureDialog.addEventListener('close', () => returnFocus?.focus());
  }
}

{
  const carousel = document.querySelector('[data-hero-carousel]');
  if (carousel) {
    const onEnglishHomepage = /\/en\/(?:index\.html)?$/.test(window.location.pathname);
    const pageHref = (slug) => `${onEnglishHomepage ? '' : 'en/'}${slug}/index.html`;
    const slides = [...carousel.querySelectorAll('[data-hero-slide]')];
    const dots = [...carousel.querySelectorAll('[data-hero-dot]')];
    const content = carousel.querySelector('[data-hero-content]');
    const release = carousel.querySelector('[data-hero-release]');
    const figureRelease = carousel.querySelector('[data-hero-figure-release]');
    const kicker = carousel.querySelector('[data-hero-kicker]');
    const title = carousel.querySelector('[data-hero-title]');
    const lede = carousel.querySelector('[data-hero-lede]');
    const primary = carousel.querySelector('[data-hero-primary]');
    const secondary = carousel.querySelector('[data-hero-secondary]');
    const foot = carousel.querySelector('[data-hero-foot]');
    const footLink = carousel.querySelector('[data-hero-foot-link]');
    const features = [
      {
        kicker: 'Eofaunaren argitalpenak · Liburuak eta parekoek berrikusitako ikerketa',
        title: 'Zientzia,<br><em>argitara emana.</em>',
        lede: 'Parekoen ebaluazioa gainditutako ikerketetatik ilustrazio bikainez hornitutako erreferentzia-liburuetara, gure lanak desagertutako animalien anatomia, eboluzioa eta tamaina dokumentatzen ditu.',
        primaryLabel: 'Arakatu argitalpenak',
        primaryHref: pageHref('publications'),
        foot: 'Liburuak × parekoek berrikusitako artikuluak × paleontologia',
        footLabel: 'Ireki argitalpenak ↘',
        footHref: pageHref('publications'),
        showRelease: true,
        showFigureRelease: false,
      },
      {
        kicker: 'Eofaunaren figura zientifikoak',
        title: 'Historiaurrea,<br><em>berreraikia.</em>',
        lede: 'Egungo ebidentzia paleontologikoa anatomikoki zorrotzak diren figura, ikerketa eta esperientzia bisual bihurtzen dugu.',
        primaryLabel: 'Ezagutu gure metodoa',
        primaryHref: pageHref('method'),
        secondaryLabel: 'Ikusi figura guztiak',
        secondaryHref: pageHref('figures'),
        foot: 'Zientzia × anatomia × eskultura',
        footLabel: 'Arakatu prozesua ↘',
        footHref: pageHref('method'),
        showRelease: false,
        showFigureRelease: true,
      },
    ];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = 0;
    let rotationTimer;
    let copyTimer;

    const scheduleRotation = () => {
      window.clearInterval(rotationTimer);
      if (!reducedMotion && !document.hidden) {
        rotationTimer = window.setInterval(() => showFeature((current + 1) % features.length), 5000);
      }
    };

    const showFeature = (index, resetTimer = false) => {
      if (index === current && !resetTimer) return;
      current = index;
      carousel.classList.toggle('hero--publications', index === 0);
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === index;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
      });
      dots.forEach((dot, dotIndex) => {
        const active = dotIndex === index;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-current', String(active));
      });
      content.classList.add('is-changing');
      window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(() => {
        const feature = features[index];
        kicker.textContent = feature.kicker;
        title.innerHTML = feature.title;
        lede.textContent = feature.lede;
        primary.textContent = feature.primaryLabel;
        primary.href = feature.primaryHref;
        if (feature.secondaryLabel) {
          secondary.innerHTML = `${feature.secondaryLabel} <span>↘</span>`;
          secondary.href = feature.secondaryHref;
          secondary.hidden = false;
          secondary.setAttribute('aria-hidden', 'false');
        } else {
          secondary.hidden = true;
          secondary.setAttribute('aria-hidden', 'true');
        }
        foot.textContent = feature.foot;
        footLink.textContent = feature.footLabel;
        footLink.href = feature.footHref;
        release.classList.toggle('is-hidden', !feature.showRelease);
        release.setAttribute('aria-hidden', String(!feature.showRelease));
        figureRelease.classList.toggle('is-hidden', !feature.showFigureRelease);
        figureRelease.setAttribute('aria-hidden', String(!feature.showFigureRelease));
        content.classList.remove('is-changing');
      }, reducedMotion ? 0 : 230);
      if (resetTimer) scheduleRotation();
    };

    dots.forEach(dot => dot.addEventListener('click', () => showFeature(Number(dot.dataset.heroDot), true)));
    carousel.addEventListener('mouseenter', () => window.clearInterval(rotationTimer));
    carousel.addEventListener('mouseleave', scheduleRotation);
    carousel.addEventListener('focusin', () => window.clearInterval(rotationTimer));
    carousel.addEventListener('focusout', () => window.setTimeout(() => {
      if (!carousel.contains(document.activeElement)) scheduleRotation();
    }, 0));
    document.addEventListener('visibilitychange', scheduleRotation);
    slides.forEach((slide, index) => slide.setAttribute('aria-hidden', String(index !== 0)));
    scheduleRotation();
  }
}
