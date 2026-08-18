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
    const openLabel = button.getAttribute('aria-label') || 'Apri il menu';
    const closeLabel = openLabel.replace(/^Apri\b/, 'Chiudi');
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
        if (otherButton) otherButton.setAttribute('aria-label', otherButton.dataset.navOpenLabel || 'Apri il menu');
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
    const currentLanguage = document.documentElement.lang || 'it';
    const languageLabels = { en: 'EN', eu: 'EUS', pl: 'PL', de: 'DE', nl: 'NL', fr: 'FR', es: 'ES', it: 'IT', 'zh-Hans': 'ZH', zh: 'ZH' };
    currentLabel.textContent = languageLabels[currentLanguage] || 'IT';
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
    privacy: { title: 'Informativa sulla privacy', template: '#legal-privacy' },
    cookies: { title: 'Informativa sui cookie', template: '#legal-cookies' },
    notice: { title: 'Note legali', template: '#legal-notice' },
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
      code: 'FIG 014 · Scala 1:35 · Novità 2026',
      description: 'Questo gigantesco perissodattilo dell’Oligocene, imparentato con i rinoceronti moderni ma con un aspetto esterno più simile a quello di un enorme cavallo, era uno dei più grandi mammiferi terrestri. P. grangeri fu probabilmente il più alto e pesante tra i rinoceronti giganti privi di corna e, allo stesso tempo, quello dalla corporatura più gracile.',
      descriptionHtml: 'Questo gigantesco perissodattilo dell’Oligocene, imparentato con i rinoceronti moderni ma con un aspetto esterno più simile a quello di un enorme cavallo, era uno dei più grandi mammiferi terrestri. <em>P. grangeri</em> fu probabilmente il più alto e pesante tra i rinoceronti giganti privi di corna e, allo stesso tempo, quello dalla corporatura più gracile.',
      pageDescription: 'Paraceratherium grangeri era un gigantesco perissodattilo dell\'Oligocene, imparentato con i rinoceronti moderni e uno dei più grandi mammiferi terrestri conosciuti. Questa ricostruzione si basa sugli esemplari AMNH 18650, AMNH 26387 e AMNH 26175, e il modello è in scala rispetto all\'AMNH 26175, il più grande esemplare documentato. I dati combinati provenienti da questi esemplari hanno permesso di definire la sua straordinaria altezza, le proporzioni relativamente gracili e il profilo equino. Il modello in scala 1:35, scientificamente fondato, rappresenta un animale con un\'altezza al garrese stimata di 4,4 metri. Il modello finito misura 23 × 14 cm.',
      pageDescriptionHtml: '<em>Paraceratherium grangeri</em> era un gigantesco perissodattilo dell\'Oligocene, imparentato con i rinoceronti moderni e uno dei più grandi mammiferi terrestri conosciuti. Questa ricostruzione si basa sugli esemplari AMNH 18650, AMNH 26387 e AMNH 26175, e il modello è in scala rispetto all\'AMNH 26175, il più grande esemplare documentato. I dati combinati provenienti da questi esemplari hanno permesso di definire la sua straordinaria altezza, le proporzioni relativamente gracili e il profilo equino. Il modello in scala 1:35, scientificamente fondato, rappresenta un animale con un\'altezza al garrese stimata di 4,4 metri. Il modello finito misura 23 × 14 cm.',
      specimenBasis: 'AMNH 18650; 26387 e 26175 (scalato rispetto ad AMNH 26175, il più grande mai segnalato)',
      facts: [['Dimensioni del modello', '23 × 14 cm'], ['Genere', 'Paraceratherium'], ['Specie', 'P. grangeri'], ['Altezza al garrese', '360–440 cm'], ['Epoca', 'Oligocene inferiore'], ['Luogo', 'Asia orientale']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/paraceratherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-3.jpg'],
    },
    'anancus-arvernensis': {
      title: 'Anancus',
      scientific: 'Anancus arvernensis',
      code: 'FIG 013 · Scala 1:35 · Novità 2026',
      description: 'Un gomfotero tetralofodonte altamente evoluto con una volta cranica alta, simile a quella di un elefante. Diffuso in tutta Europa dal Miocene superiore al Pleistocene inferiore, si distingue per le sue spettacolari zanne superiori, quasi dritte, che raggiungevano i 3,7 metri di lunghezza, mentre era completamente privo di zanne inferiori.',
      pageDescription: 'Anancus arvernensis era un gomfotere tetralofodonte altamente specializzato, diffuso in Europa dal Miocene superiore al Pleistocene inferiore. Questa ricostruzione si basa sugli esemplari IGF 319 e IGB 276; la loro anatomia ha permesso di ricostruire l’alta volta cranica simile a quella degli elefanti, il corpo robusto e le spettacolari zanne superiori. In vita, queste zanne quasi dritte potevano raggiungere circa 3,7 metri di lunghezza, mentre quelle inferiori erano del tutto assenti. Il modello Eofauna in scala 1:35, scientificamente fondato, rappresenta un animale con un’altezza al garrese stimata di 2,35–2,8 metri e misura 21 × 8,5 cm.',
      pageDescriptionHtml: '<em>Anancus arvernensis</em> era un gomfotere tetralofodonte altamente specializzato, diffuso in Europa dal Miocene superiore al Pleistocene inferiore. Questa ricostruzione si basa sugli esemplari IGF 319 e IGB 276; la loro anatomia ha permesso di ricostruire l’alta volta cranica simile a quella degli elefanti, il corpo robusto e le spettacolari zanne superiori. In vita, queste zanne quasi dritte potevano raggiungere circa 3,7 metri di lunghezza, mentre quelle inferiori erano del tutto assenti. Il modello Eofauna in scala 1:35, scientificamente fondato, rappresenta un animale con un’altezza al garrese stimata di 2,35–2,8 metri e misura 21 × 8,5 cm.',
      specimenBasis: 'IGF 319 e IGB 276',
      facts: [['Dimensioni del modello', '21 × 8,5 cm'], ['Genere', 'Anancus'], ['Specie', 'A. arvernensis'], ['Altezza al garrese', '235–280 cm'], ['Epoca', 'Miocene superiore-Pleistocene inferiore'], ['Luogo', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/anancus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-3.jpg'],
    },
    'ankylosaurus-magniventris': {
      title: 'Ankylosaurus',
      scientific: 'Ankylosaurus magniventris',
      code: 'FIG 012 · Scala 1:35',
      description: 'Non era solo il più grande anchilosauride, ma anche il più grande dinosauro completamente corazzato conosciuto. Pesanti osteodermi proteggevano il suo corpo, mentre la sua enorme mazza caudale fungeva principalmente da arma difensiva.',
      pageDescription: 'Ankylosaurus magniventris era il più grande anchilosauride conosciuto e uno dei dinosauri più corazzati. Questa ricostruzione si basa sull\'esemplare AMNH 5214, che conserva il cranio e la mazza caudale più noti del genere, insieme al cranio più grande CMN 8880. Questi esemplari complementari hanno permesso di definire le ampie proporzioni dell\'animale, la postura bassa, la forma del cranio, la disposizione degli osteodermi e l\'enorme coda difensiva. La corazza è stata ricostruita come parte integrante dell\'anatomia dell\'animale, non semplicemente come decorazione superficiale. Il modello finito, realizzato in scala 1:35, misura 23 × 6 cm.',
      pageDescriptionHtml: '<em>Ankylosaurus magniventris</em> era il più grande anchilosauride conosciuto e uno dei dinosauri più corazzati. Questa ricostruzione si basa sull\'esemplare AMNH 5214, che conserva il cranio e la mazza caudale più noti del genere, insieme al cranio più grande CMN 8880. Questi esemplari complementari hanno permesso di definire le ampie proporzioni dell\'animale, la postura bassa, la forma del cranio, la disposizione degli osteodermi e l\'enorme coda difensiva. La corazza è stata ricostruita come parte integrante dell\'anatomia dell\'animale, non semplicemente come decorazione superficiale. Il modello finito, realizzato in scala 1:35, misura 23 × 6 cm.',
      specimenBasis: 'AMNH 5214 e CMN 8880',
      facts: [['Dimensioni del modello', '23 × 6 cm'], ['Genere', 'Ankylosaurus'], ['Specie', 'A. magniventris'], ['Lunghezza', '8,7 m'], ['Epoca', 'Cretaceo superiore'], ['Luogo', 'Nord America']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/ankylosaurus-magniventris',
    },
    'american-mastodon': {
      title: 'Mastodonte americano',
      scientific: 'Mammut americanum',
      code: 'FIG 011 · Scala 1:35',
      description: 'Nel 1801 divenne il primo vertebrato fossile ricostruito e assemblato per essere esposto in Nord America. Era uno dei mastodonti più robusti e specializzati; le popolazioni occidentali sono state recentemente riconosciute come Mammut pacificum.',
      descriptionHtml: 'Nel 1801 divenne il primo vertebrato fossile ricostruito e assemblato per essere esposto in Nord America. Era uno dei mastodonti più robusti e specializzati; le popolazioni occidentali sono state recentemente riconosciute come <em>Mammut pacificum</em>.',
      pageDescription: 'Il mastodonte americano, Mammut americanum, era uno dei membri più robusti e specializzati del lignaggio dei mammutidi. La ricostruzione di Eofauna si basa su ISM 71.3.261 ed è scalata rispetto ai più grandi esemplari del Rancholabreano, combinando riferimenti anatomici ben documentati con dati sulle dimensioni massime raggiunte dalla specie. Le sue proporzioni riflettono la possente struttura corporea di questo proboscidato nordamericano, vissuto dal Pliocene al Pleistocene. Le popolazioni occidentali sono state recentemente riconosciute come Mammut pacificum. Il modello in scala 1:35, scientificamente rigoroso, misura 20 × 9,5 cm.',
      pageDescriptionHtml: 'Il mastodonte americano, <em>Mammut americanum</em>, era uno dei membri più robusti e specializzati del lignaggio dei mammutidi. La ricostruzione di Eofauna si basa su ISM 71.3.261 ed è scalata rispetto ai più grandi esemplari del Rancholabreano, combinando riferimenti anatomici ben documentati con dati sulle dimensioni massime raggiunte dalla specie. Le sue proporzioni riflettono la possente struttura corporea di questo proboscidato nordamericano, vissuto dal Pliocene al Pleistocene. Le popolazioni occidentali sono state recentemente riconosciute come <em>Mammut pacificum</em>. Il modello in scala 1:35, scientificamente rigoroso, misura 20 × 9,5 cm.',
      specimenBasis: 'ISM 71.3.261 (scalato rispetto ai più grandi esemplari di Rancholabreano)',
      facts: [['Dimensioni del modello', '20 × 9,5 cm'], ['Genere', 'Mammut'], ['Specie', 'M. americanum'], ['Altezza al garrese', '270–320 cm'], ['Epoca', 'Pliocene-Pleistocene'], ['Luogo', 'Nord America']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/american-mastodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/american-mastodon',
    },
    'columbian-mammoth': {
      title: 'Mammut colombiano',
      scientific: 'Mammuthus columbi',
      code: 'FIG 010 · Scala 1:35',
      description: 'Un grande mammut endemico del Nord America. Il DNA antico indica che il mammut colombiano si è originato dall\'ibridazione tra i lignaggi del mammut delle steppe e del mammut lanoso circa 420.000 anni fa.',
      pageDescription: 'Il mammut colombiano, Mammuthus columbi, era un grande mammut endemico del Nord America durante il Pleistocene medio e superiore. Questa ricostruzione utilizza DMNS 1359 come riferimento anatomico principale ed è scalata rispetto all\'esemplare eccezionalmente grande UNSM 5-9-22, noto come «Archie». Questo approccio combina l\'anatomia dello scheletro di riferimento con i dati che indicano dimensioni corporee maggiori nella specie, stimate tra i 3,7 e i 4,2 metri al garrese. Il DNA antico indica che i mammut colombiani hanno avuto origine dall\'ibridazione tra i lignaggi del mammut delle steppe e del mammut lanoso. Il modello, scientificamente fondato e in scala 1:35, misura 21 × 12 cm.',
      pageDescriptionHtml: 'Il mammut colombiano, <em>Mammuthus columbi</em>, era un grande mammut endemico del Nord America durante il Pleistocene medio e superiore. Questa ricostruzione utilizza DMNS 1359 come riferimento anatomico principale ed è scalata rispetto all\'esemplare eccezionalmente grande UNSM 5-9-22, noto come «Archie». Questo approccio combina l\'anatomia dello scheletro di riferimento con i dati che indicano dimensioni corporee maggiori nella specie, stimate tra i 3,7 e i 4,2 metri al garrese. Il DNA antico indica che i mammut colombiani hanno avuto origine dall\'ibridazione tra i lignaggi del mammut delle steppe e del mammut lanoso. Il modello, scientificamente fondato e in scala 1:35, misura 21 × 12 cm.',
      specimenBasis: 'DMNS 1359 (scalato a UNSM 5-9-22 “Archie”)',
      facts: [['Dimensioni del modello', '21 × 12 cm'], ['Genere', 'Mammuthus'], ['Specie', 'M. columbi'], ['Altezza al garrese', '370–420 cm'], ['Epoca', 'Pleistocene medio-superiore'], ['Luogo', 'Nord America']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/columbian-mammoth',
    },
    'tyrannosaurus-sue': {
      title: 'Tyrannosaurus «Sue»',
      scientific: 'Tyrannosaurus imperator / rex',
      code: 'FIG 009 · Scala 1:35',
      description: 'Uno dei più grandi predatori che abbiano mai camminato sulla Terra. La ricostruzione rappresenta una forma primitiva del genere che potrebbe essere classificata come Tyrannosaurus imperator, sebbene siano necessarie ulteriori prove per stabilirne la tassonomia.',
      descriptionHtml: 'Uno dei più grandi predatori che abbiano mai camminato sulla Terra. La ricostruzione rappresenta una forma primitiva del genere che potrebbe essere classificata come <em>Tyrannosaurus imperator</em>, sebbene siano necessarie ulteriori prove per stabilirne la tassonomia.',
      pageDescription: 'Questa ricostruzione rappresenta uno dei più grandi predatori terrestri conosciuti e si basa su FMNH PR 2081, l\'esemplare eccezionalmente completo noto come SUE. Le proporzioni scheletriche hanno guidato la ricostruzione della muscolatura, del volume corporeo e della forma esterna, dando vita a un modello in scala 1:35 di 33 × 13 cm. Il modello rappresenta una forma relativamente antica del genere che è stata proposta come Tyrannosaurus imperator, sebbene questa interpretazione tassonomica rimanga oggetto di dibattito. Pertanto, Eofauna la presenta con cautela come Tyrannosaurus imperator / rex, senza considerare la classificazione proposta come definitiva.',
      pageDescriptionHtml: 'Questa ricostruzione rappresenta uno dei più grandi predatori terrestri conosciuti e si basa su FMNH PR 2081, l\'esemplare eccezionalmente completo noto come SUE. Le proporzioni scheletriche hanno guidato la ricostruzione della muscolatura, del volume corporeo e della forma esterna, dando vita a un modello in scala 1:35 di 33 × 13 cm. Il modello rappresenta una forma relativamente antica del genere che è stata proposta come <em>Tyrannosaurus imperator</em>, sebbene questa interpretazione tassonomica rimanga oggetto di dibattito. Pertanto, Eofauna la presenta con cautela come <em>Tyrannosaurus imperator / rex</em>, senza considerare la classificazione proposta come definitiva.',
      specimenBasis: 'FMNH PR 2081',
      facts: [['Dimensioni del modello', '33 × 13 cm'], ['Genere', 'Tyrannosaurus'], ['Specie', 'T. imperator / rex'], ['Lunghezza', '12,5 m'], ['Epoca', 'Cretaceo superiore'], ['Luogo', 'Nord America']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/tyrannosaurus-sue',
    },
    konobelodon: {
      title: 'Konobelodon',
      scientific: 'Konobelodon atticus',
      code: 'FIG 008 · Scala 1:35',
      description: 'Uno degli amebelodontidi più grandi ed evoluti, rappresenta lo stadio europeo finale del lignaggio dei proboscidati con zanne a pala. Presentava una combinazione di enormi zanne superiori dritte e gigantesche zanne mandibolari appiattite dorsoventralmente.',
      pageDescription: 'Konobelodon atticus era uno degli amebelodontidi più grandi e specializzati e rappresenta lo stadio europeo finale del lignaggio dei proboscidati con zanne a pala. La ricostruzione di Eofauna si basa su materiale proveniente da Pestszentlőrinc e riflette la combinazione distintiva dell\'animale: enormi zanne superiori relativamente dritte e gigantesche zanne mandibolari appiattite dorsoventralmente. Queste strutture distintive sono state integrate in una ricostruzione corporea completa che rappresenta un animale alto circa 3,3 metri al garrese. Il modello, scientificamente fondato e in scala 1:35, misura 23 × 11 cm.',
      pageDescriptionHtml: '<em>Konobelodon atticus</em> era uno degli amebelodontidi più grandi e specializzati e rappresenta lo stadio europeo finale del lignaggio dei proboscidati con zanne a pala. La ricostruzione di Eofauna si basa su materiale proveniente da Pestszentlőrinc e riflette la combinazione distintiva dell\'animale: enormi zanne superiori relativamente dritte e gigantesche zanne mandibolari appiattite dorsoventralmente. Queste strutture distintive sono state integrate in una ricostruzione corporea completa che rappresenta un animale alto circa 3,3 metri al garrese. Il modello, scientificamente fondato e in scala 1:35, misura 23 × 11 cm.',
      specimenBasis: 'Pestszentlőrinc',
      facts: [['Dimensioni del modello', '23 × 11 cm'], ['Genere', 'Konobelodon'], ['Specie', 'K. atticus'], ['Altezza al garrese', '330 cm'], ['Epoca', 'Miocene superiore–Pliocene inferiore'], ['Luogo', 'Europa e probabilmente Nord Africa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/konobelodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/konobelodon',
    },
    'diplodocus-carnegii': {
      title: 'Diplodocus',
      scientific: 'Diplodocus carnegii',
      code: 'FIG 007 · Scala 1:40',
      description: 'Uno dei sauropodi più iconici, noto per la sua coda eccezionalmente lunga di circa 15,5 metri. Questo è stato il primo modello sviluppato a partire da una ricostruzione muscoloscheletrica tridimensionale pubblicata in uno studio scientifico sottoposto a revisione paritaria.',
      descriptionHtml: 'Uno dei sauropodi più iconici, noto per la sua coda eccezionalmente lunga di circa 15,5 metri. Questo è stato il primo modello sviluppato a partire da una ricostruzione muscoloscheletrica tridimensionale pubblicata in uno <a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">studio scientifico sottoposto a revisione paritaria</a>.',
      pageDescription: 'Diplodocus carnegii è uno dei sauropodi più riconoscibili, caratterizzato da un corpo allungato e da una coda eccezionalmente lunga di circa 15,5 metri. La ricostruzione Eofauna si basa principalmente sull\'olotipo CM 84 ed è stata sviluppata a partire da una ricostruzione muscoloscheletrica tridimensionale pubblicata in uno studio scientifico sottoposto a revisione paritaria. Il processo è progredito da un modello scheletrico osso per osso, attraverso la muscolatura e il volume corporeo, fino alla forma esterna dell\'animale in vita. Questo modello in scala 1:40, scientificamente rigoroso, rappresenta una lunghezza totale del corpo di circa 26 metri e misura 62 × 11 cm.',
      pageDescriptionHtml: '<em>Diplodocus carnegii</em> è uno dei sauropodi più riconoscibili, caratterizzato da un corpo allungato e da una coda eccezionalmente lunga di circa 15,5 metri. La ricostruzione Eofauna si basa principalmente sull\'olotipo CM 84 ed è stata sviluppata a partire da una ricostruzione muscoloscheletrica tridimensionale pubblicata in uno <a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">studio scientifico sottoposto a revisione paritaria</a>. Il processo è progredito da un modello scheletrico osso per osso, attraverso la muscolatura e il volume corporeo, fino alla forma esterna dell\'animale in vita. Questo modello in scala 1:40, scientificamente rigoroso, rappresenta una lunghezza totale del corpo di circa 26 metri e misura 62 × 11 cm.',
      specimenBasis: 'Basato in gran parte sull\'olotipo (CM 84)',
      facts: [['Dimensioni del modello', '62 × 11 cm'], ['Genere', 'Diplodocus'], ['Specie', 'D. carnegii'], ['Lunghezza', '26 m'], ['Epoca', 'Giurassico superiore'], ['Luogo', 'Nord America']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/diplodocus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/diplodocus-carnegii',
    },
    'triceratops-sp': {
      title: 'Triceratops',
      scientific: 'Triceratops sp.',
      scientificHtml: '<em>Triceratops</em> <span class="taxon-qualifier">sp.</span>',
      code: 'FIG 006 A/B · Scala 1:35',
      description: 'Una specie non denominata, precedente sia a T. horridus sia a T. prorsus, che combina caratteristiche intermedie di entrambi i taxa. Presentava un muso corto, un corno nasale molto largo, corna sopraorbitali eccezionalmente ben sviluppate e un corpo relativamente compatto.',
      descriptionHtml: 'Una specie non denominata, precedente sia a <em>T. horridus</em> sia a <em>T. prorsus</em>, che combina caratteristiche intermedie di entrambi i taxa. Presentava un muso corto, un corno nasale molto largo, corna sopraorbitali eccezionalmente ben sviluppate e un corpo relativamente compatto.',
      pageDescription: 'Questo modello rappresenta una forma non denominata di Triceratops che combina caratteristiche associate sia a T. horridus sia a T. prorsus. La ricostruzione si basa su MOR 3027 e UCMP 128561, e le sue dimensioni complessive sono scalate rispetto a UCMP 128561. I dati ricavati da questi esemplari hanno guidato la definizione delle proporzioni facciali corte, del corno nasale largo, delle corna sopraorbitali ben sviluppate e del corpo compatto. Il risultato è un modello in scala 1:35 scientificamente fondato che rappresenta una morfologia distintiva nella storia evolutiva di Triceratops. Il modello finito misura 13,5 × 20 cm.',
      pageDescriptionHtml: 'Questo modello rappresenta una forma non denominata di <em>Triceratops</em> che combina caratteristiche associate sia a <em>T. horridus</em> sia a <em>T. prorsus</em>. La ricostruzione si basa su MOR 3027 e UCMP 128561, e le sue dimensioni complessive sono scalate rispetto a UCMP 128561. I dati ricavati da questi esemplari hanno guidato la definizione delle proporzioni facciali corte, del corno nasale largo, delle corna sopraorbitali ben sviluppate e del corpo compatto. Il risultato è un modello in scala 1:35 scientificamente fondato che rappresenta una morfologia distintiva nella storia evolutiva di <em>Triceratops</em>. Il modello finito misura 13,5 × 20 cm.',
      specimenBasis: 'MOR 3027 e UCMP 128561 (scalato a UCMP 128561)',
      facts: [['Dimensioni del modello', '13,5 × 20 cm'], ['Genere', 'Triceratops'], ['Specie', 'T. sp.'], ['Altezza all’anca', '300 cm'], ['Epoca', 'Cretaceo superiore'], ['Luogo', 'Nord America']],
      factsHtml: { 'Specie': '<em>T.</em> <span class="taxon-qualifier">sp.</span>' },
      images: ['/eofauna-multilingual-review/assets/products/official-hires/triceratops.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/triceratops-sp',
      note: 'Questo modello in PVC è disponibile in due varianti cromatiche e include una carta da collezione o da gioco aggiuntiva.',
    },
    deinotherium: {
      title: 'Deinotherium',
      scientific: 'Deinotherium giganteum',
      code: 'FIG 005 · Scala 1:35',
      description: 'Uno dei membri più grandi della sua famiglia, vissuto in Europa durante il Miocene superiore. Le zanne mandibolari incurvate verso il basso, la proboscide relativamente corta e diversi adattamenti legati a una corporatura agile lo distinguevano dagli elefanti moderni.',
      pageDescription: 'Deinotherium giganteum era uno dei membri più grandi della sua famiglia e viveva in Europa durante il Miocene medio e superiore. Questa ricostruzione si basa su materiale proveniente da Kettlasbrunn ed Eppelsheim, che ne ha definito la grande taglia, le proporzioni corporee e l’anatomia. A differenza degli elefanti moderni, Deinotherium possedeva caratteristiche zanne nella mandibola, incurvate verso il basso sotto una proboscide relativamente corta, e mostrava diversi adattamenti associati a una corporatura agile. Il modello in scala 1:35, scientificamente fondato, rappresenta un animale alto circa 3,7–4,1 metri al garrese e misura 13 × 20 cm.',
      pageDescriptionHtml: '<em>Deinotherium giganteum</em> era uno dei membri più grandi della sua famiglia e viveva in Europa durante il Miocene medio e superiore. Questa ricostruzione si basa su materiale proveniente da Kettlasbrunn ed Eppelsheim, che ne ha definito la grande taglia, le proporzioni corporee e l’anatomia. A differenza degli elefanti moderni, <em>Deinotherium</em> possedeva caratteristiche zanne nella mandibola, incurvate verso il basso sotto una proboscide relativamente corta, e mostrava diversi adattamenti associati a una corporatura agile. Il modello in scala 1:35, scientificamente fondato, rappresenta un animale alto circa 3,7–4,1 metri al garrese e misura 13 × 20 cm.',
      specimenBasis: 'Kettlasbrunn ed Eppelsheim',
      facts: [['Dimensioni del modello', '13 × 20 cm'], ['Genere', 'Deinotherium'], ['Specie', 'D. giganteum'], ['Altezza al garrese', '370–410 cm'], ['Epoca', 'Miocene medio-superiore'], ['Luogo', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/deinotherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/deinotherium',
    },
    atlasaurus: {
      title: 'Atlasaurus',
      scientific: 'Atlasaurus imelakei',
      code: 'FIG 004 · Scala 1:40',
      description: 'Un neosauropode primitivo noto grazie a un singolo scheletro quasi completo ritrovato in Marocco. Il suo collo era insolitamente corto rispetto al corpo, mentre gli arti lunghi e ben proporzionati suggeriscono una velocità superiore a quella della maggior parte dei sauropodi.',
      pageDescription: 'Atlasaurus imelakei era un neosauropode primitivo del Giurassico medio del Nord Africa, noto grazie a un singolo scheletro quasi completo scoperto in Marocco. La ricostruzione di Eofauna si basa su questo esemplare tipo, che conserva le proporzioni insolite che contraddistinguono il genere. Il suo collo era relativamente corto per un sauropode, mentre gli arti lunghi e ben proporzionati suggeriscono una maggiore capacità locomotoria rispetto a molte forme affini. Il modello in scala 1:40, scientificamente fondato, rappresenta un animale lungo circa 15,5 metri e misura 22,5 × 30 cm.',
      pageDescriptionHtml: '<em>Atlasaurus imelakei</em> era un neosauropode primitivo del Giurassico medio del Nord Africa, noto grazie a un singolo scheletro quasi completo scoperto in Marocco. La ricostruzione di Eofauna si basa su questo esemplare tipo, che conserva le proporzioni insolite che contraddistinguono il genere. Il suo collo era relativamente corto per un sauropode, mentre gli arti lunghi e ben proporzionati suggeriscono una maggiore capacità locomotoria rispetto a molte forme affini. Il modello in scala 1:40, scientificamente fondato, rappresenta un animale lungo circa 15,5 metri e misura 22,5 × 30 cm.',
      specimenBasis: 'Esemplare tipo',
      facts: [['Dimensioni del modello', '22,5 × 30 cm'], ['Genere', 'Atlasaurus'], ['Specie', 'A. imelakei'], ['Lunghezza', '15,5 m'], ['Epoca', 'Giurassico medio'], ['Luogo', 'Nord Africa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/atlasaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/atlasaurus',
    },
    giganotosaurus: {
      title: 'Giganotosaurus',
      scientific: 'Giganotosaurus carolinii',
      code: 'FIG 003 · Scala 1:35',
      description: 'Uno dei più grandi predatori terrestri conosciuti. All\'inizio del Cretaceo superiore, popolava l\'Argentina insieme a giganteschi titanosauri, ornitischi di medie dimensioni e teropodi più piccoli, occupando il vertice del suo ecosistema.',
      pageDescription: 'Questa ricostruzione rappresenta uno dei più grandi predatori terrestri conosciuti, utilizza l\'olotipo MUCPv-CH1 come base anatomica principale ed è scalata rispetto all\'individuo più grande MUCPv-95, noto da una mandibola incompleta. Questo approccio preserva l\'anatomia documentata dall\'esemplare più completo, e tiene conto dei dati che indicano dimensioni corporee maggiori. Lo scheletro, la muscolatura e i volumi esterni sono stati ricostruiti attraverso il processo di ricostruzione di Eofauna basato sui dati scientifici. Il modello finito in scala 1:35 rappresenta un animale lungo circa 12–13 metri e misura 38 × 11 cm.',
      pageDescriptionHtml: 'Questa ricostruzione rappresenta uno dei più grandi predatori terrestri conosciuti, utilizza l\'olotipo MUCPv-CH1 come base anatomica principale ed è scalata rispetto all\'individuo più grande MUCPv-95, noto da una mandibola incompleta. Questo approccio preserva l\'anatomia documentata dall\'esemplare più completo, e tiene conto dei dati che indicano dimensioni corporee maggiori. Lo scheletro, la muscolatura e i volumi esterni sono stati ricostruiti attraverso il processo di ricostruzione di Eofauna basato sui dati scientifici. Il modello finito in scala 1:35 rappresenta un animale lungo circa 12–13 metri e misura 38 × 11 cm.',
      specimenBasis: 'MUCPv-CH1 (scalato a MUCPv-95)',
      facts: [['Dimensioni del modello', '38 × 11 cm'], ['Genere', 'Giganotosaurus'], ['Specie', 'G. carolinii'], ['Lunghezza', '12–13 m'], ['Epoca', 'Cretaceo superiore iniziale'], ['Luogo', 'Sud America']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/giganotosaurus',
    },
    'straight-tusked-elephant': {
      title: 'Elefante dalle zanne dritte',
      scientific: 'Palaeoloxodon antiquus',
      code: 'FIG 002 · Scala 1:35',
      description: 'Era caratterizzato da zanne molto lunghe e relativamente dritte e da una muscolatura eccezionalmente sviluppata, oltre a una caratteristica cresta sopracciliare. Probabilmente era una delle specie di elefante più robuste conosciute ed è strettamente imparentato con l\'elefante africano di foresta moderno.',
      pageDescription: 'L\'elefante dalle zanne dritte, Palaeoloxodon antiquus, era una delle specie di elefanti più robuste conosciute e abitava l\'Europa durante il Pleistocene medio e superiore. La ricostruzione di Eofauna si basa sugli esemplari 152-E9, 175-E23A e 175-E23B. La loro anatomia ha permesso di definire il corpo massiccio dell\'animale, le sue zanne molto lunghe e relativamente dritte e la straordinaria muscolatura associata alla sua caratteristica cresta frontale. La specie è strettamente imparentata con l\'elefante africano di foresta moderno. Il modello in scala 1:35, scientificamente rigoroso, rappresenta un animale con un\'altezza al garrese stimata di 4 metri e misura 12,5 × 24 cm.',
      pageDescriptionHtml: 'L\'elefante dalle zanne dritte, <em>Palaeoloxodon antiquus</em>, era una delle specie di elefanti più robuste conosciute e abitava l\'Europa durante il Pleistocene medio e superiore. La ricostruzione di Eofauna si basa sugli esemplari 152-E9, 175-E23A e 175-E23B. La loro anatomia ha permesso di definire il corpo massiccio dell\'animale, le sue zanne molto lunghe e relativamente dritte e la straordinaria muscolatura associata alla sua caratteristica cresta frontale. La specie è strettamente imparentata con l\'elefante africano di foresta moderno. Il modello in scala 1:35, scientificamente rigoroso, rappresenta un animale con un\'altezza al garrese stimata di 4 metri e misura 12,5 × 24 cm.',
      specimenBasis: '152-E9 / 175-E23A / 175-E23B',
      facts: [['Dimensioni del modello', '12,5 × 24 cm'], ['Genere', 'Palaeoloxodon'], ['Specie', 'P. antiquus'], ['Altezza al garrese', '400–420 cm'], ['Epoca', 'Pleistocene medio-superiore'], ['Luogo', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/straight-tusked-elephant',
    },
    'steppe-mammoth': {
      title: 'Mammut delle steppe',
      scientific: 'Mammuthus trogontherii',
      code: 'FIG 001 · Scala 1:40',
      description: 'Il mammut delle steppe fu il primo mammut a sviluppare una folta pelliccia in risposta alle fredde condizioni climatiche e aveva anche una coda molto corta. Precedette il ben noto mammut lanoso, sebbene raggiungesse dimensioni considerevolmente maggiori.',
      pageDescription: 'Il mammut delle steppe, Mammuthus trogontherii, precedette il mammut lanoso e raggiunse dimensioni corporee considerevolmente maggiori. Questa ricostruzione si basa su MNHM PW1947/23, un esemplare eccezionalmente grande utilizzato per stabilire le proporzioni del modello. L\'animale raggiungeva un\'altezza al garrese stimata tra i 4 e i 4,5 metri e presentava adattamenti al freddo, come una folta pelliccia e una coda molto corta. Queste caratteristiche lo distinguono come una fase importante nell\'evoluzione dei mammut nell\'Eurasia del Pleistocene. Il modello in scala 1:40, scientificamente fondato, misura 15,5 × 19 cm.',
      pageDescriptionHtml: 'Il mammut delle steppe, <em>Mammuthus trogontherii</em>, precedette il mammut lanoso e raggiunse dimensioni corporee considerevolmente maggiori. Questa ricostruzione si basa su MNHM PW1947/23, un esemplare eccezionalmente grande utilizzato per stabilire le proporzioni del modello. L\'animale raggiungeva un\'altezza al garrese stimata tra i 4 e i 4,5 metri e presentava adattamenti al freddo, come una folta pelliccia e una coda molto corta. Queste caratteristiche lo distinguono come una fase importante nell\'evoluzione dei mammut nell\'Eurasia del Pleistocene. Il modello in scala 1:40, scientificamente fondato, misura 15,5 × 19 cm.',
      specimenBasis: 'MNHM PW1947/23 (il più grande mammut mai ritrovato)',
      facts: [['Dimensioni del modello', '15,5 × 19 cm'], ['Genere', 'Mammuthus'], ['Specie', 'M. trogontherii'], ['Altezza al garrese', '400–450 cm'], ['Epoca', 'Pleistocene medio-superiore'], ['Luogo', 'Eurasia']],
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
        mainImage.alt = `${data.title}, vista ufficiale ${resolvedIndex + 1} del modello`;
        galleryLabel.textContent = `Fotografia ufficiale · Vista ${resolvedIndex + 1} di ${data.images.length}`;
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
      previousFigure?.setAttribute('aria-label', `Visualizza il modello precedente: ${figureData[previousTrigger.dataset.figureId]?.title || 'modello precedente'}`);
      nextFigure?.setAttribute('aria-label', `Visualizza il modello successivo: ${figureData[nextTrigger.dataset.figureId]?.title || 'modello successivo'}`);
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
      note.textContent = data.note || 'Questo modello in PVC include una carta da collezione o da gioco aggiuntiva.';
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
        if (term === 'Genere' || term === 'Specie') dd.classList.add('is-taxonomic');
        item.append(dt, dd);
        return item;
      }));
      thumbs.replaceChildren(...data.images.map((image, index) => {
        const button = document.createElement('button');
        const thumbnail = document.createElement('img');
        button.className = 'figure-dialog__thumb';
        button.type = 'button';
        button.setAttribute('aria-label', `Mostra la vista ${index + 1} di ${data.title}`);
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
      galleryLabel.textContent = `Fotografia ufficiale · Vista 1 di ${data.images.length}`;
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
        zoomImage.alt = `${activeFigure.title}, vista ufficiale ${resolvedIndex + 1} del modello`;
        zoomCaption.textContent = `${activeFigure.scientific || activeFigure.title} · Vista ${resolvedIndex + 1} di ${activeFigure.images.length} · Caricamento…`;
      };
      zoomButton.addEventListener('click', () => {
        if (!mainImage.src) return;
        showZoomImage(activeImageIndex);
        zoomDialog.showModal();
      });
      zoomImage.addEventListener('load', () => {
        zoomCaption.textContent = `${activeFigure?.scientific || activeFigure?.title || 'Modello'} · Vista ${activeImageIndex + 1} di ${activeFigure?.images?.length || 1} · ${zoomImage.naturalWidth} × ${zoomImage.naturalHeight} px`;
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
        kicker: 'Pubblicazioni Eofauna · Libri e ricerca sottoposta a revisione paritaria',
        title: 'Scienza,<br><em>pubblicata.</em>',
        lede: 'Dagli studi sottoposti a revisione paritaria ai libri di consultazione splendidamente illustrati, il nostro lavoro documenta l’anatomia, l’evoluzione e le dimensioni degli animali estinti.',
        primaryLabel: 'Esplora le pubblicazioni',
        primaryHref: pageHref('publications'),
        foot: 'Libri × articoli sottoposti a revisione paritaria × paleontologia',
        footLabel: 'Apri le pubblicazioni ↘',
        footHref: pageHref('publications'),
        showRelease: true,
        showFigureRelease: false,
      },
      {
        kicker: 'Modelli scientifici Eofauna',
        title: 'Preistoria,<br><em>ricostruita.</em>',
        lede: 'Trasformiamo le più recenti evidenze paleontologiche in modelli anatomicamente rigorosi, ricerca ed esperienze visive.',
        primaryLabel: 'Scopri il nostro metodo',
        primaryHref: pageHref('method'),
        secondaryLabel: 'Vedi tutti i modelli',
        secondaryHref: pageHref('figures'),
        foot: 'Scienza × anatomia × scultura',
        footLabel: 'Scopri il processo ↘',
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
