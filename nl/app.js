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
    const openLabel = button.getAttribute('aria-label') || 'Menu openen';
    const closeLabel = openLabel.replace(/^Menu openen\b/, 'Menu sluiten');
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
        if (otherButton) otherButton.setAttribute('aria-label', otherButton.dataset.navOpenLabel || 'Menu openen');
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
    const currentLanguage = document.documentElement.lang || 'nl';
    const languageLabels = { en: 'EN', eu: 'EUS', pl: 'PL', de: 'DE', nl: 'NL', fr: 'FR', es: 'ES', it: 'IT', 'zh-Hans': 'ZH', zh: 'ZH' };
    currentLabel.textContent = languageLabels[currentLanguage] || 'NL';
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
    privacy: { title: 'Privacybeleid', template: '#legal-privacy' },
    cookies: { title: 'Cookiebeleid', template: '#legal-cookies' },
    notice: { title: 'Juridische mededeling', template: '#legal-notice' },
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
      code: 'FIG 014 · Schaal 1:35 · Nieuw 2026',
      description: 'Deze gigantische onevenhoevige uit het Oligoceen, verwant aan de moderne neushoorn maar met een uiterlijk dat meer lijkt op dat van een enorm paard, was een van de grootste landzoogdieren. P. grangeri was waarschijnlijk de grootste en zwaarste van de reusachtige hoornloze neushoorns en tegelijkertijd de meest graciele.',
      descriptionHtml: 'Deze gigantische onevenhoevige uit het Oligoceen, verwant aan de moderne neushoorn maar met een uiterlijk dat meer lijkt op dat van een enorm paard, was een van de grootste landzoogdieren. <em>P. grangeri</em> was waarschijnlijk de grootste en zwaarste van de reusachtige hoornloze neushoorns en tegelijkertijd de meest graciele.',
      pageDescription: 'Paraceratherium grangeri was een reusachtige onevenhoevige uit het Oligoceen, verwant aan de moderne neushoorn en een van de grootste bekende landzoogdieren. Deze reconstructie is gebaseerd op AMNH 18650, AMNH 26387 en AMNH 26175, en het model is geschaald naar AMNH 26175, het grootste gedocumenteerde exemplaar. De gecombineerde gegevens van deze exemplaren bepaalden zijn buitengewone hoogte, relatief slanke proporties en paardachtige profiel. Het wetenschappelijk onderbouwde schaalmodel van 1:35 representeert een dier met een geschatte schouderhoogte van 4,4 meter. Het voltooide model meet 23 × 14 cm.',
      pageDescriptionHtml: '<em>Paraceratherium grangeri</em> was een reusachtige onevenhoevige uit het Oligoceen, verwant aan de moderne neushoorn en een van de grootste bekende landzoogdieren. Deze reconstructie is gebaseerd op AMNH 18650, AMNH 26387 en AMNH 26175, en het model is geschaald naar AMNH 26175, het grootste gedocumenteerde exemplaar. De gecombineerde gegevens van deze exemplaren bepaalden zijn buitengewone hoogte, relatief slanke proporties en paardachtige profiel. Het wetenschappelijk onderbouwde schaalmodel van 1:35 representeert een dier met een geschatte schouderhoogte van 4,4 meter. Het voltooide model meet 23 × 14 cm.',
      specimenBasis: 'AMNH 18650; 26387 en 26175 (geschaald naar AMNH 26175, de grootste gerapporteerde)',
      facts: [['Afmetingen van het model', '23 × 14 cm'], ['Geslacht', 'Paraceratherium'], ['Soort', 'P. grangeri'], ['Schouderhoogte', '360–440 cm'], ['Tijdperk', 'Vroeg Oligoceen'], ['Plaats', 'Oost-Azië']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/paraceratherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-3.jpg'],
    },
    'anancus-arvernensis': {
      title: 'Anancus',
      scientific: 'Anancus arvernensis',
      code: 'FIG 013 · Schaal 1:35 · Nieuw 2026',
      description: 'Een sterk gespecialiseerde tetralofodonte gomfotheriër met een hoge, olifantachtige schedelkoepel. De soort kwam van het Laat-Mioceen tot het Vroeg-Pleistoceen in Europa voor en onderscheidde zich door vrijwel rechte bovenste slagtanden die 3,7 meter lang konden worden; onderste slagtanden ontbraken volledig.',
      pageDescription: 'Anancus arvernensis was een sterk gespecialiseerde tetralofodonte gomfotheriër die van het Laat-Mioceen tot het Vroeg-Pleistoceen in Europa voorkwam. Deze reconstructie is gebaseerd op IGF 319 en IGB 276; hun anatomie bepaalde de hoge, olifantachtige schedelkoepel, het robuuste lichaam en de opvallende bovenste slagtanden. Bij het levende dier konden deze vrijwel rechte slagtanden ongeveer 3,7 meter lang worden, terwijl onderste slagtanden volledig ontbraken. Het wetenschappelijk onderbouwde Eofauna-model op schaal 1:35 stelt een dier voor met een geschatte schouderhoogte van 2,35–2,8 meter en meet 21 × 8,5 cm.',
      pageDescriptionHtml: '<em>Anancus arvernensis</em> was een sterk gespecialiseerde tetralofodonte gomfotheriër die van het Laat-Mioceen tot het Vroeg-Pleistoceen in Europa voorkwam. Deze reconstructie is gebaseerd op IGF 319 en IGB 276; hun anatomie bepaalde de hoge, olifantachtige schedelkoepel, het robuuste lichaam en de opvallende bovenste slagtanden. Bij het levende dier konden deze vrijwel rechte slagtanden ongeveer 3,7 meter lang worden, terwijl onderste slagtanden volledig ontbraken. Het wetenschappelijk onderbouwde Eofauna-model op schaal 1:35 stelt een dier voor met een geschatte schouderhoogte van 2,35–2,8 meter en meet 21 × 8,5 cm.',
      specimenBasis: 'IGF 319 en IGB 276',
      facts: [['Afmetingen van het model', '21 × 8,5 cm'], ['Geslacht', 'Anancus'], ['Soort', 'A. arvernensis'], ['Schouderhoogte', '235–280 cm'], ['Tijdperk', 'Laat Mioceen-Vroeg Pleistoceen'], ['Plaats', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/anancus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-3.jpg'],
    },
    'ankylosaurus-magniventris': {
      title: 'Ankylosaurus',
      scientific: 'Ankylosaurus magniventris',
      code: 'FIG 012 · Schaal 1:35',
      description: 'Het was niet alleen de grootste ankylosauride, maar ook de grootste volledig gepantserde dinosaurus die bekend is. Zware osteodermen beschermden zijn lichaam, terwijl zijn enorme staartknots voornamelijk als verdedigingswapen diende.',
      pageDescription: 'Ankylosaurus magniventris was de grootste bekende ankylosauride en een van de zwaarst gepantserde dinosaurussen. Deze reconstructie is gebaseerd op AMNH 5214, dat de best bekende schedel en staartknots van het geslacht bewaart, samen met de grotere schedel CMN 8880. Deze complementaire exemplaren definieerden de brede proporties van het dier, de lage houding, de vorm van de schedel, de osteodermstructuur en de enorme verdedigingsstaart. Het pantser werd gereconstrueerd als onderdeel van de anatomie van het dier, niet slechts als oppervlakteversiering. Het voltooide model, gemaakt op een schaal van 1:35, meet 23 × 6 cm.',
      pageDescriptionHtml: '<em>Ankylosaurus magniventris</em> was de grootste bekende ankylosauride en een van de zwaarst gepantserde dinosaurussen. Deze reconstructie is gebaseerd op AMNH 5214, dat de best bekende schedel en staartknots van het geslacht bewaart, samen met de grotere schedel CMN 8880. Deze complementaire exemplaren definieerden de brede proporties van het dier, de lage houding, de vorm van de schedel, de osteodermstructuur en de enorme verdedigingsstaart. Het pantser werd gereconstrueerd als onderdeel van de anatomie van het dier, niet slechts als oppervlakteversiering. Het voltooide model, gemaakt op een schaal van 1:35, meet 23 × 6 cm.',
      specimenBasis: 'AMNH 5214 en CMN 8880',
      facts: [['Afmetingen van het model', '23 × 6 cm'], ['Geslacht', 'Ankylosaurus'], ['Soort', 'A. magniventris'], ['Lengte', '8,7 m'], ['Tijdperk', 'Boven-Krijt'], ['Plaats', 'Noord-Amerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/ankylosaurus-magniventris',
    },
    'american-mastodon': {
      title: 'Amerikaanse mastodont',
      scientific: 'Mammut americanum',
      code: 'FIG 011 · Schaal 1:35',
      description: 'In 1801 werd dit het eerste fossiele gewervelde dier dat in Noord-Amerika werd gereconstrueerd en voor tentoonstelling opgesteld. Het behoorde tot de robuustste en meest gespecialiseerde mastodonten; westelijke populaties zijn onlangs als Mammut pacificum erkend.',
      descriptionHtml: 'In 1801 werd dit het eerste fossiele gewervelde dier dat in Noord-Amerika werd gereconstrueerd en voor tentoonstelling opgesteld. Het behoorde tot de robuustste en meest gespecialiseerde mastodonten; westelijke populaties zijn onlangs als <em>Mammut pacificum</em> erkend.',
      pageDescription: 'De Amerikaanse mastodont, Mammut americanum, behoorde tot de robuustste en meest gespecialiseerde leden van de familie Mammutidae. De Eofauna-reconstructie is gebaseerd op ISM 71.3.261 en opgeschaald naar de grootste Rancholabreaanse exemplaren. Zo worden een goed gedocumenteerde anatomische referentie en gegevens over de bovengrens van de lichaamsgrootte gecombineerd. De verhoudingen weerspiegelen de krachtige bouw van dit Noord-Amerikaanse slurfdier, dat van het Plioceen tot het Pleistoceen leefde. Westelijke populaties zijn onlangs als Mammut pacificum erkend. Het wetenschappelijk onderbouwde model op schaal 1:35 meet 20 × 9,5 cm.',
      pageDescriptionHtml: 'De Amerikaanse mastodont, <em>Mammut americanum</em>, behoorde tot de robuustste en meest gespecialiseerde leden van de familie Mammutidae. De Eofauna-reconstructie is gebaseerd op ISM 71.3.261 en opgeschaald naar de grootste Rancholabreaanse exemplaren. Zo worden een goed gedocumenteerde anatomische referentie en gegevens over de bovengrens van de lichaamsgrootte gecombineerd. De verhoudingen weerspiegelen de krachtige bouw van dit Noord-Amerikaanse slurfdier, dat van het Plioceen tot het Pleistoceen leefde. Westelijke populaties zijn onlangs als <em>Mammut pacificum</em> erkend. Het wetenschappelijk onderbouwde model op schaal 1:35 meet 20 × 9,5 cm.',
      specimenBasis: 'ISM 71.3.261 (geschaald naar de grootste Rancholabreaanse exemplaren)',
      facts: [['Afmetingen van het model', '20 × 9,5 cm'], ['Geslacht', 'Mammut'], ['Soort', 'M. americanum'], ['Schouderhoogte', '270–320 cm'], ['Tijdperk', 'Plioceen-Pleistoceen'], ['Plaats', 'Noord-Amerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/american-mastodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/american-mastodon',
    },
    'columbian-mammoth': {
      title: 'Colombiaanse mammoet',
      scientific: 'Mammuthus columbi',
      code: 'FIG 010 · Schaal 1:35',
      description: 'Een grote mammoet die endemisch was voor Noord-Amerika. Oud DNA wijst erop dat de Colombiaanse mammoet ongeveer 420.000 jaar geleden is ontstaan door hybridisatie tussen de steppemammoet en de wolharige mammoet.',
      pageDescription: 'De Colombiaanse mammoet, Mammuthus columbi, was een grote mammoet die endemisch was voor Noord-Amerika tijdens het Midden- en Laat-Pleistoceen. Deze reconstructie gebruikt DMNS 1359 als primaire anatomische referentie en is geschaald naar het uitzonderlijk grote exemplaar UNSM 5-9-22, bekend als ‘Archie’. Deze aanpak combineert de anatomie van het referentieskelet met wetenschappelijke gegevens over een grotere lichaamsgrootte bij de soort, geschat op tussen de 3,7 en 4,2 meter schouderhoogte. Oud DNA wijst erop dat Colombiaanse mammoeten zijn ontstaan door hybridisatie tussen de steppemammoet en de wolharige mammoet. Het wetenschappelijk onderbouwde, afgewerkte schaalmodel 1:35 meet 21 × 12 cm.',
      pageDescriptionHtml: 'De Colombiaanse mammoet, <em>Mammuthus columbi</em>, was een grote mammoet die endemisch was voor Noord-Amerika tijdens het Midden- en Laat-Pleistoceen. Deze reconstructie gebruikt DMNS 1359 als primaire anatomische referentie en is geschaald naar het uitzonderlijk grote exemplaar UNSM 5-9-22, bekend als ‘Archie’. Deze aanpak combineert de anatomie van het referentieskelet met wetenschappelijke gegevens over een grotere lichaamsgrootte bij de soort, geschat op tussen de 3,7 en 4,2 meter schouderhoogte. Oud DNA wijst erop dat Colombiaanse mammoeten zijn ontstaan door hybridisatie tussen de steppemammoet en de wolharige mammoet. Het wetenschappelijk onderbouwde, afgewerkte schaalmodel 1:35 meet 21 × 12 cm.',
      specimenBasis: 'DMNS 1359 (geschaald naar UNSM 5-9-22 ‘Archie’)',
      facts: [['Afmetingen van het model', '21 × 12 cm'], ['Geslacht', 'Mammuthus'], ['Soort', 'M. columbi'], ['Schouderhoogte', '370–420 cm'], ['Tijdperk', 'Midden–Laat-Pleistoceen'], ['Plaats', 'Noord-Amerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/columbian-mammoth',
    },
    'tyrannosaurus-sue': {
      title: 'Tyrannosaurus ‘Sue’',
      scientific: 'Tyrannosaurus imperator / rex',
      code: 'FIG 009 · Schaal 1:35',
      description: 'Een van de grootste landroofdieren aller tijden. De reconstructie toont een vroege vorm van het geslacht die mogelijk als Tyrannosaurus imperator kan worden geclassificeerd, al zijn meer gegevens nodig om de taxonomie vast te stellen.',
      descriptionHtml: 'Een van de grootste landroofdieren aller tijden. De reconstructie toont een vroege vorm van het geslacht die mogelijk als <em>Tyrannosaurus imperator</em> kan worden geclassificeerd, al zijn meer gegevens nodig om de taxonomie vast te stellen.',
      pageDescription: 'Deze reconstructie van een van de grootste bekende landroofdieren is gebaseerd op FMNH PR 2081, het uitzonderlijk complete exemplaar dat bekendstaat als SUE. De skeletverhoudingen zijn vertaald naar een wetenschappelijk onderbouwde reconstructie van de spieren, het lichaamsvolume en de uiterlijke vorm, resulterend in een model op schaal 1:35 van 33 × 13 cm. Het model vertegenwoordigt een relatief vroege vorm van het geslacht waarvoor de naam Tyrannosaurus imperator is voorgesteld, hoewel deze taxonomische interpretatie onderwerp van discussie blijft. Eofauna presenteert het daarom voorzichtig als Tyrannosaurus imperator / rex, zonder de voorgestelde classificatie als definitief te beschouwen.',
      pageDescriptionHtml: 'Deze reconstructie van een van de grootste bekende landroofdieren is gebaseerd op FMNH PR 2081, het uitzonderlijk complete exemplaar dat bekendstaat als SUE. De skeletverhoudingen zijn vertaald naar een wetenschappelijk onderbouwde reconstructie van de spieren, het lichaamsvolume en de uiterlijke vorm, resulterend in een model op schaal 1:35 van 33 × 13 cm. Het model vertegenwoordigt een relatief vroege vorm van het geslacht waarvoor de naam <em>Tyrannosaurus imperator</em> is voorgesteld, hoewel deze taxonomische interpretatie onderwerp van discussie blijft. Eofauna presenteert het daarom voorzichtig als <em>Tyrannosaurus imperator / rex</em>, zonder de voorgestelde classificatie als definitief te beschouwen.',
      specimenBasis: 'FMNH PR 2081',
      facts: [['Afmetingen van het model', '33 × 13 cm'], ['Geslacht', 'Tyrannosaurus'], ['Soort', 'T. imperator / rex'], ['Lengte', '12,5 m'], ['Tijdperk', 'Boven-Krijt'], ['Plaats', 'Noord-Amerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/tyrannosaurus-sue',
    },
    konobelodon: {
      title: 'Konobelodon',
      scientific: 'Konobelodon atticus',
      code: 'FIG 008 · Schaal 1:35',
      description: 'Een van de grootste en meest gespecialiseerde amebelodontiden, die de laatste Europese fase vertegenwoordigde van de lijn van slurfdieren met schopvormige slagtanden. Het dier combineerde enorme, rechte bovenste slagtanden met grote, dorsoventraal afgeplatte slagtanden in de onderkaak.',
      pageDescription: 'Konobelodon atticus was een van de grootste en meest gespecialiseerde amebelodontiden en vertegenwoordigde de laatste Europese fase van de lijn van slurfdieren met schopvormige slagtanden. De Eofauna-reconstructie is gebaseerd op materiaal uit Pestszentlőrinc en weerspiegelt de kenmerkende combinatie van enorme, relatief rechte bovenste slagtanden en grote, dorsoventraal afgeplatte slagtanden in de onderkaak. Deze structuren zijn opgenomen in een volledige lichaamsreconstructie van een dier met een schouderhoogte van ongeveer 3,3 meter. Het wetenschappelijk onderbouwde model op schaal 1:35 meet 23 × 11 cm.',
      pageDescriptionHtml: '<em>Konobelodon atticus</em> was een van de grootste en meest gespecialiseerde amebelodontiden en vertegenwoordigde de laatste Europese fase van de lijn van slurfdieren met schopvormige slagtanden. De Eofauna-reconstructie is gebaseerd op materiaal uit Pestszentlőrinc en weerspiegelt de kenmerkende combinatie van enorme, relatief rechte bovenste slagtanden en grote, dorsoventraal afgeplatte slagtanden in de onderkaak. Deze structuren zijn opgenomen in een volledige lichaamsreconstructie van een dier met een schouderhoogte van ongeveer 3,3 meter. Het wetenschappelijk onderbouwde model op schaal 1:35 meet 23 × 11 cm.',
      specimenBasis: 'Pestszentlőrinc',
      facts: [['Afmetingen van het model', '23 × 11 cm'], ['Geslacht', 'Konobelodon'], ['Soort', 'K. atticus'], ['Schouderhoogte', '330 cm'], ['Tijdperk', 'Laat Mioceen–Vroeg-Plioceen'], ['Plaats', 'Europa en waarschijnlijk Noord-Afrika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/konobelodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/konobelodon',
    },
    'diplodocus-carnegii': {
      title: 'Diplodocus',
      scientific: 'Diplodocus carnegii',
      code: 'FIG 007 · Schaal 1:40',
      description: 'Een van de bekendste sauropoden, met een uitzonderlijk lange staart van ongeveer 15,5 meter. Dit was het eerste model dat werd ontwikkeld op basis van een driedimensionale reconstructie van het bewegingsapparaat, gepubliceerd in een peer-reviewed wetenschappelijke studie.',
      descriptionHtml: 'Een van de bekendste sauropoden, met een uitzonderlijk lange staart van ongeveer 15,5 meter. Dit was het eerste model dat werd ontwikkeld op basis van een driedimensionale reconstructie van het bewegingsapparaat, gepubliceerd in een <a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">peer-reviewed wetenschappelijke studie</a>.',
      pageDescription: 'Diplodocus carnegii is een van de bekendste sauropoden en wordt gekenmerkt door een langgerekt lichaam en een uitzonderlijke staart van ongeveer 15,5 meter. De reconstructie van Eofauna is voornamelijk gebaseerd op het holotype CM 84 en werd ontwikkeld vanuit een driedimensionale reconstructie van het bewegingsapparaat, gepubliceerd in een peer-reviewed wetenschappelijke studie. Het proces verliep van een skeletmodel dat bot voor bot werd opgebouwd, via spieren en lichaamsvolume, naar de uiterlijke vorm van het levende dier. Dit wetenschappelijk nauwkeurige model op schaal 1:40 stelt een totale lichaamslengte van ongeveer 26 meter voor en meet 62 × 11 cm.',
      pageDescriptionHtml: '<em>Diplodocus carnegii</em> is een van de bekendste sauropoden en wordt gekenmerkt door een langgerekt lichaam en een uitzonderlijke staart van ongeveer 15,5 meter. De reconstructie van Eofauna is voornamelijk gebaseerd op het holotype CM 84 en werd ontwikkeld vanuit een driedimensionale reconstructie van het bewegingsapparaat, gepubliceerd in een <a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">peer-reviewed wetenschappelijke studie</a>. Het proces verliep van een skeletmodel dat bot voor bot werd opgebouwd, via spieren en lichaamsvolume, naar de uiterlijke vorm van het levende dier. Dit wetenschappelijk nauwkeurige model op schaal 1:40 stelt een totale lichaamslengte van ongeveer 26 meter voor en meet 62 × 11 cm.',
      specimenBasis: 'Grotendeels gebaseerd op het holotype (CM 84)',
      facts: [['Afmetingen van het model', '62 × 11 cm'], ['Geslacht', 'Diplodocus'], ['Soort', 'D. carnegii'], ['Lengte', '26 m'], ['Tijdperk', 'Laat-Jura'], ['Plaats', 'Noord-Amerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/diplodocus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/diplodocus-carnegii',
    },
    'triceratops-sp': {
      title: 'Triceratops',
      scientific: 'Triceratops sp.',
      scientificHtml: '<em>Triceratops</em> <span class="taxon-qualifier">sp.</span>',
      code: 'FIG 006 A/B · Schaal 1:35',
      description: 'Een onbenoemde soort die voorafging aan zowel T. horridus als T. prorsus en tussenliggende kenmerken van beide taxa combineerde. Het dier had een korte snuit, een zeer brede hoorn op de neus, uitzonderlijk goed ontwikkelde wenkbrauwhoorns en een relatief compacte lichaamsbouw.',
      descriptionHtml: 'Een onbenoemde soort die voorafging aan zowel <em>T. horridus</em> als <em>T. prorsus</em> en tussenliggende kenmerken van beide taxa combineerde. Het dier had een korte snuit, een zeer brede hoorn op de neus, uitzonderlijk goed ontwikkelde wenkbrauwhoorns en een relatief compacte lichaamsbouw.',
      pageDescription: 'Dit model stelt een onbenoemde vorm van Triceratops voor die kenmerken van zowel T. horridus als T. prorsus combineert. De reconstructie is gebaseerd op MOR 3027 en UCMP 128561; de totale afmetingen zijn opgeschaald naar UCMP 128561. Gegevens van deze exemplaren bepaalden de korte gezichtsverhoudingen, de brede hoorn op de neus, de goed ontwikkelde wenkbrauwhoorns en de compacte lichaamsbouw. Het resultaat is een wetenschappelijk onderbouwd model op schaal 1:35 dat een kenmerkende morfologie binnen de evolutionaire geschiedenis van Triceratops vertegenwoordigt. Het voltooide model meet 13,5 × 20 cm.',
      pageDescriptionHtml: 'Dit model stelt een onbenoemde vorm van <em>Triceratops</em> voor die kenmerken van zowel <em>T. horridus</em> als <em>T. prorsus</em> combineert. De reconstructie is gebaseerd op MOR 3027 en UCMP 128561; de totale afmetingen zijn opgeschaald naar UCMP 128561. Gegevens van deze exemplaren bepaalden de korte gezichtsverhoudingen, de brede hoorn op de neus, de goed ontwikkelde wenkbrauwhoorns en de compacte lichaamsbouw. Het resultaat is een wetenschappelijk onderbouwd model op schaal 1:35 dat een kenmerkende morfologie binnen de evolutionaire geschiedenis van <em>Triceratops</em> vertegenwoordigt. Het voltooide model meet 13,5 × 20 cm.',
      specimenBasis: 'MOR 3027 en UCMP 128561 (opgeschaald naar UCMP 128561)',
      facts: [['Afmetingen van het model', '13,5 × 20 cm'], ['Geslacht', 'Triceratops'], ['Soort', 'T. sp.'], ['Heuphoogte', '300 cm'], ['Tijdperk', 'Boven-Krijt'], ['Plaats', 'Noord-Amerika']],
      factsHtml: { 'Soort': '<em>T.</em> <span class="taxon-qualifier">sp.</span>' },
      images: ['/eofauna-multilingual-review/assets/products/official-hires/triceratops.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/triceratops-sp',
      note: 'Dit pvc-model is verkrijgbaar in twee kleurvarianten en wordt geleverd met een extra verzamel- of speelkaart.',
    },
    deinotherium: {
      title: 'Deinotherium',
      scientific: 'Deinotherium giganteum',
      code: 'FIG 005 · Schaal 1:35',
      description: 'Een van de grootste leden van zijn familie, die in het Laat-Mioceen in Europa leefde. De neerwaarts gebogen slagtanden in de onderkaak, de relatief korte slurf en verschillende aanpassingen voor een beweeglijke lichaamsbouw onderscheidden hem van moderne olifanten.',
      pageDescription: 'Deinotherium giganteum was een van de grootste leden van zijn familie en leefde in Europa tijdens het Midden- en Laat-Mioceen. Deze reconstructie is gebaseerd op materiaal uit Kettlasbrunn en Eppelsheim, dat de hoge lichaamsverhoudingen en anatomie bepaalde. Anders dan moderne olifanten had Deinotherium karakteristieke, neerwaarts gebogen slagtanden in de onderkaak, onder een relatief korte slurf, en verschillende aanpassingen voor een beweeglijke lichaamsbouw. Het wetenschappelijk onderbouwde model op schaal 1:35 stelt een dier voor met een schouderhoogte van ongeveer 3,7–4,1 meter en meet 13 × 20 cm.',
      pageDescriptionHtml: '<em>Deinotherium giganteum</em> was een van de grootste leden van zijn familie en leefde in Europa tijdens het Midden- en Laat-Mioceen. Deze reconstructie is gebaseerd op materiaal uit Kettlasbrunn en Eppelsheim, dat de hoge lichaamsverhoudingen en anatomie bepaalde. Anders dan moderne olifanten had <em>Deinotherium</em> karakteristieke, neerwaarts gebogen slagtanden in de onderkaak, onder een relatief korte slurf, en verschillende aanpassingen voor een beweeglijke lichaamsbouw. Het wetenschappelijk onderbouwde model op schaal 1:35 stelt een dier voor met een schouderhoogte van ongeveer 3,7–4,1 meter en meet 13 × 20 cm.',
      specimenBasis: 'Kettlasbrunn en Eppelsheim',
      facts: [['Afmetingen van het model', '13 × 20 cm'], ['Geslacht', 'Deinotherium'], ['Soort', 'D. giganteum'], ['Schouderhoogte', '370–410 cm'], ['Tijdperk', 'Midden–Laat-Mioceen'], ['Plaats', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/deinotherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/deinotherium',
    },
    atlasaurus: {
      title: 'Atlasaurus',
      scientific: 'Atlasaurus imelakei',
      code: 'FIG 004 · Schaal 1:40',
      description: 'Een primitieve neosauropode bekend van een enkel, bijna compleet skelet gevonden in Marokko. De nek was ongewoon kort in verhouding tot het lichaam, terwijl de lange, goed geproportioneerde ledematen wijzen op een hogere snelheid dan die van de meeste sauropoden.',
      pageDescription: 'Atlasaurus imelakei was een basale neosauropode uit het Midden-Jura van Noord-Afrika, bekend van één vrijwel compleet skelet dat in Marokko is gevonden. De reconstructie van Eofauna is gebaseerd op dit type-exemplaar en behoudt de ongebruikelijke verhoudingen die het geslacht kenmerken. De nek was relatief kort voor een sauropode, terwijl de lange, goed geproportioneerde ledematen wijzen op een hogere snelheid dan bij veel verwante vormen. Het wetenschappelijk onderbouwde model op schaal 1:40 stelt een dier van ongeveer 15,5 meter lang voor en meet 22,5 × 30 cm.',
      pageDescriptionHtml: '<em>Atlasaurus imelakei</em> was een basale neosauropode uit het Midden-Jura van Noord-Afrika, bekend van één vrijwel compleet skelet dat in Marokko is gevonden. De reconstructie van Eofauna is gebaseerd op dit type-exemplaar en behoudt de ongebruikelijke verhoudingen die het geslacht kenmerken. De nek was relatief kort voor een sauropode, terwijl de lange, goed geproportioneerde ledematen wijzen op een hogere snelheid dan bij veel verwante vormen. Het wetenschappelijk onderbouwde model op schaal 1:40 stelt een dier van ongeveer 15,5 meter lang voor en meet 22,5 × 30 cm.',
      specimenBasis: 'Type-exemplaar',
      facts: [['Afmetingen van het model', '22,5 × 30 cm'], ['Geslacht', 'Atlasaurus'], ['Soort', 'A. imelakei'], ['Lengte', '15,5 m'], ['Tijdperk', 'Midden-Jura'], ['Plaats', 'Noord-Afrika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/atlasaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/atlasaurus',
    },
    giganotosaurus: {
      title: 'Giganotosaurus',
      scientific: 'Giganotosaurus carolinii',
      code: 'FIG 003 · Schaal 1:35',
      description: 'Een van de grootste bekende landroofdieren. Het zwierf tijdens het vroege Laat-Krijt door Argentinië, samen met gigantische titanosauriërs, middelgrote ornithischiërs en kleinere theropoden, en bevond zich aan de top van zijn ecosysteem.',
      pageDescription: 'Een van de grootste bekende landroofdieren. Deze reconstructie gebruikt het holotype MUCPv-CH1 als belangrijkste anatomische basis en is opgeschaald naar het grotere individu MUCPv-95, dat bekend is van een onvolledige onderkaak. Deze aanpak behoudt de anatomie die door het completere exemplaar is gedocumenteerd en houdt tegelijk rekening met gegevens over een grotere lichaamsomvang. Het skelet, de spieren en het uitwendige lichaamsvolume zijn gereconstrueerd volgens het wetenschappelijk onderbouwde proces van Eofauna. Het voltooide model op schaal 1:35 stelt een dier van ongeveer 12–13 meter lang voor en meet 38 × 11 cm.',
      pageDescriptionHtml: 'Een van de grootste bekende landroofdieren. Deze reconstructie gebruikt het holotype MUCPv-CH1 als belangrijkste anatomische basis en is opgeschaald naar het grotere individu MUCPv-95, dat bekend is van een onvolledige onderkaak. Deze aanpak behoudt de anatomie die door het completere exemplaar is gedocumenteerd en houdt tegelijk rekening met gegevens over een grotere lichaamsomvang. Het skelet, de spieren en het uitwendige lichaamsvolume zijn gereconstrueerd volgens het wetenschappelijk onderbouwde proces van Eofauna. Het voltooide model op schaal 1:35 stelt een dier van ongeveer 12–13 meter lang voor en meet 38 × 11 cm.',
      specimenBasis: 'MUCPv-CH1 (opgeschaald naar MUCPv-95)',
      facts: [['Afmetingen van het model', '38 × 11 cm'], ['Geslacht', 'Giganotosaurus'], ['Soort', 'G. carolinii'], ['Lengte', '12–13 m'], ['Tijdperk', 'Vroeg-Laat-Krijt'], ['Plaats', 'Zuid-Amerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/giganotosaurus',
    },
    'straight-tusked-elephant': {
      title: 'Bosolifant',
      scientific: 'Palaeoloxodon antiquus',
      code: 'FIG 002 · Schaal 1:35',
      description: 'De soort werd gekenmerkt door zeer lange, relatief rechte slagtanden, uitzonderlijk krachtige spieren en een opvallende voorhoofdskam. Het was waarschijnlijk een van de robuustste bekende olifantensoorten en is nauw verwant aan de huidige Afrikaanse bosolifant.',
      pageDescription: 'De bosolifant, Palaeoloxodon antiquus, was een van de robuustste bekende olifantensoorten en leefde in Europa tijdens het Midden- en Laat-Pleistoceen. De reconstructie van Eofauna is gebaseerd op de exemplaren 152-E9, 175-E23A en 175-E23B. Hun anatomie bepaalde de massieve lichaamsbouw, de zeer lange en relatief rechte slagtanden en de uitzonderlijk krachtige spieren die verbonden waren met de kenmerkende voorhoofdskam. De soort is nauw verwant aan de huidige Afrikaanse bosolifant. Het wetenschappelijk onderbouwde model op schaal 1:35 stelt een dier met een geschatte schouderhoogte van 4 meter voor en meet 12,5 × 24 cm.',
      pageDescriptionHtml: 'De bosolifant, <em>Palaeoloxodon antiquus</em>, was een van de robuustste bekende olifantensoorten en leefde in Europa tijdens het Midden- en Laat-Pleistoceen. De reconstructie van Eofauna is gebaseerd op de exemplaren 152-E9, 175-E23A en 175-E23B. Hun anatomie bepaalde de massieve lichaamsbouw, de zeer lange en relatief rechte slagtanden en de uitzonderlijk krachtige spieren die verbonden waren met de kenmerkende voorhoofdskam. De soort is nauw verwant aan de huidige Afrikaanse bosolifant. Het wetenschappelijk onderbouwde model op schaal 1:35 stelt een dier met een geschatte schouderhoogte van 4 meter voor en meet 12,5 × 24 cm.',
      specimenBasis: '152-E9 / 175-E23A / 175-E23B',
      facts: [['Afmetingen van het model', '12,5 × 24 cm'], ['Geslacht', 'Palaeoloxodon'], ['Soort', 'P. antiquus'], ['Schouderhoogte', '400–420 cm'], ['Tijdperk', 'Midden–Laat-Pleistoceen'], ['Plaats', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/straight-tusked-elephant',
    },
    'steppe-mammoth': {
      title: 'Steppemammoet',
      scientific: 'Mammuthus trogontherii',
      code: 'FIG 001 · Schaal 1:40',
      description: 'De steppemammoet was de eerste mammoet die een dichte vacht ontwikkelde als reactie op koude klimaatomstandigheden en had ook een zeer korte staart. Hij ging de bekende wolharige mammoet voor, hoewel hij een aanzienlijk grotere omvang bereikte.',
      pageDescription: 'De steppemammoet, Mammuthus trogontherii, ging de wolharige mammoet voor en bereikte een aanzienlijk grotere lichaamsgrootte. Deze reconstructie is gebaseerd op MNHM PW1947/23, een uitzonderlijk groot exemplaar dat gebruikt werd om de verhoudingen van het model vast te stellen. Het dier combineerde een geschatte schouderhoogte van 4–4,5 meter met aanpassingen aan koude klimaten, zoals een dichte vacht en een zeer korte staart. Deze kenmerken onderscheiden het als een belangrijke fase in de evolutie van mammoeten in het Pleistoceen in Eurazië. Het wetenschappelijk onderbouwde, afgewerkte schaalmodel 1:40 meet 15,5 × 19 cm.',
      pageDescriptionHtml: 'De steppemammoet, <em>Mammuthus trogontherii</em>, ging de wolharige mammoet voor en bereikte een aanzienlijk grotere lichaamsgrootte. Deze reconstructie is gebaseerd op MNHM PW1947/23, een uitzonderlijk groot exemplaar dat gebruikt werd om de verhoudingen van het model vast te stellen. Het dier combineerde een geschatte schouderhoogte van 4–4,5 meter met aanpassingen aan koude klimaten, zoals een dichte vacht en een zeer korte staart. Deze kenmerken onderscheiden het als een belangrijke fase in de evolutie van mammoeten in het Pleistoceen in Eurazië. Het wetenschappelijk onderbouwde, afgewerkte schaalmodel 1:40 meet 15,5 × 19 cm.',
      specimenBasis: 'MNHM PW1947/23 (de grootste mammoet ooit gevonden)',
      facts: [['Afmetingen van het model', '15,5 × 19 cm'], ['Geslacht', 'Mammuthus'], ['Soort', 'M. trogontherii'], ['Schouderhoogte', '400–450 cm'], ['Tijdperk', 'Midden–Laat-Pleistoceen'], ['Plaats', 'Eurazië']],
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
        mainImage.alt = `${data.title}, officiële weergave ${resolvedIndex + 1} van het model`;
        galleryLabel.textContent = `Officiële productfoto · Weergave ${resolvedIndex + 1} van ${data.images.length}`;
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
      previousFigure?.setAttribute('aria-label', `Vorig model bekijken: ${figureData[previousTrigger.dataset.figureId]?.title || 'vorig model'}`);
      nextFigure?.setAttribute('aria-label', `Volgend model bekijken: ${figureData[nextTrigger.dataset.figureId]?.title || 'volgend model'}`);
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
      note.textContent = data.note || 'Dit pvc-model wordt geleverd met een extra verzamel- of speelkaart.';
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
        if (term === 'Geslacht' || term === 'Soort') dd.classList.add('is-taxonomic');
        item.append(dt, dd);
        return item;
      }));
      thumbs.replaceChildren(...data.images.map((image, index) => {
        const button = document.createElement('button');
        const thumbnail = document.createElement('img');
        button.className = 'figure-dialog__thumb';
        button.type = 'button';
        button.setAttribute('aria-label', `Weergave ${index + 1} van ${data.title} tonen`);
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
      galleryLabel.textContent = `Officiële productfoto · Weergave 1 van ${data.images.length}`;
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
        zoomImage.alt = `${activeFigure.title}, officiële weergave ${resolvedIndex + 1} van het model`;
        zoomCaption.textContent = `${activeFigure.scientific || activeFigure.title} · Weergave ${resolvedIndex + 1} van ${activeFigure.images.length} · Laden…`;
      };
      zoomButton.addEventListener('click', () => {
        if (!mainImage.src) return;
        showZoomImage(activeImageIndex);
        zoomDialog.showModal();
      });
      zoomImage.addEventListener('load', () => {
        zoomCaption.textContent = `${activeFigure?.scientific || activeFigure?.title || 'Model'} · Weergave ${activeImageIndex + 1} van ${activeFigure?.images?.length || 1} · ${zoomImage.naturalWidth} × ${zoomImage.naturalHeight} px`;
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
        kicker: 'Eofauna-publicaties · Boeken en peer-reviewed onderzoek',
        title: 'Wetenschap,<br><em>gepubliceerd.</em>',
        lede: 'Van peer-reviewed onderzoek tot schitterend geïllustreerde naslagwerken documenteert ons werk de anatomie, evolutie en afmetingen van uitgestorven dieren.',
        primaryLabel: 'Bekijk publicaties',
        primaryHref: pageHref('publications'),
        foot: 'Boeken × peer-reviewed artikelen × paleontologie',
        footLabel: 'Publicaties openen ↘',
        footHref: pageHref('publications'),
        showRelease: true,
        showFigureRelease: false,
      },
      {
        kicker: 'Wetenschappelijke modellen van Eofauna',
        title: 'Prehistorie,<br><em>gereconstrueerd.</em>',
        lede: 'We zetten actuele paleontologische gegevens om in anatomisch nauwkeurige modellen, onderzoek en visuele ervaringen.',
        primaryLabel: 'Bekijk onze methode',
        primaryHref: pageHref('method'),
        secondaryLabel: 'Bekijk alle modellen',
        secondaryHref: pageHref('figures'),
        foot: 'Wetenschap × anatomie × sculptuur',
        footLabel: 'Bekijk het proces ↘',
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
