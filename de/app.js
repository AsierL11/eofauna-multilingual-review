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
    const openLabel = button.getAttribute('aria-label') || 'Menü öffnen';
    const closeLabel = openLabel.replace(/ öffnen$/, ' schließen');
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
        if (otherButton) otherButton.setAttribute('aria-label', otherButton.dataset.navOpenLabel || 'Menü öffnen');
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
    const currentLanguage = document.documentElement.lang || 'de';
    const languageLabels = { en: 'EN', eu: 'EUS', pl: 'PL', de: 'DE', nl: 'NL', fr: 'FR', es: 'ES', it: 'IT', 'zh-Hans': 'ZH', zh: 'ZH' };
    currentLabel.textContent = languageLabels[currentLanguage] || 'DE';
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
    privacy: { title: 'Datenschutzerklärung', template: '#legal-privacy' },
    cookies: { title: 'Cookie-Richtlinie', template: '#legal-cookies' },
    notice: { title: 'Impressum', template: '#legal-notice' },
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
      code: 'FIG 014 · Maßstab 1:35 · Neu 2026',
      description: 'Dieser riesige Unpaarhufer des Oligozäns war mit heutigen Nashörnern verwandt, ähnelte äußerlich jedoch eher einem großen Pferd und gehörte zu den größten Landsäugetieren überhaupt. P. grangeri war wahrscheinlich die höchste und schwerste, zugleich aber auch die schlankste der riesigen hornlosen Nashornformen.',
      descriptionHtml: 'Dieser riesige Unpaarhufer des Oligozäns war mit heutigen Nashörnern verwandt, ähnelte äußerlich jedoch eher einem großen Pferd und gehörte zu den größten Landsäugetieren überhaupt. <em>P. grangeri</em> war wahrscheinlich die höchste und schwerste, zugleich aber auch die schlankste der riesigen hornlosen Nashornformen.',
      pageDescription: 'Paraceratherium grangeri war ein riesiger Unpaarhufer des Oligozäns, mit heutigen Nashörnern verwandt und eines der größten bekannten Landsäugetiere. Diese Rekonstruktion basiert auf AMNH 18650, AMNH 26387 und AMNH 26175; das Modell wurde auf AMNH 26175, das größte dokumentierte Exemplar, skaliert. Die zusammengeführte Evidenz dieser Exemplare bestimmte die außergewöhnliche Höhe, die relativ schlanken Proportionen und das pferdeähnliche äußere Profil des Tieres. Das wissenschaftlich fundierte Modell im Maßstab 1:35 zeigt ein Tier mit rund 4,4 Metern Schulterhöhe. Die fertige Figur misst 23 × 14 cm.',
      pageDescriptionHtml: '<em>Paraceratherium grangeri</em> war ein riesiger Unpaarhufer des Oligozäns, mit heutigen Nashörnern verwandt und eines der größten bekannten Landsäugetiere. Diese Rekonstruktion basiert auf AMNH 18650, AMNH 26387 und AMNH 26175; das Modell wurde auf AMNH 26175, das größte dokumentierte Exemplar, skaliert. Die zusammengeführte Evidenz dieser Exemplare bestimmte die außergewöhnliche Höhe, die relativ schlanken Proportionen und das pferdeähnliche äußere Profil des Tieres. Das wissenschaftlich fundierte Modell im Maßstab 1:35 zeigt ein Tier mit rund 4,4 Metern Schulterhöhe. Die fertige Figur misst 23 × 14 cm.',
      specimenBasis: 'AMNH 18650, 26387 und 26175 (auf AMNH 26175, das größte dokumentierte Exemplar, skaliert)',
      facts: [['Abmessungen der Figur', '23 × 14 cm'], ['Gattung', 'Paraceratherium'], ['Art', 'P. grangeri'], ['Schulterhöhe', '360–440 cm'], ['Zeitalter', 'Frühes Oligozän'], ['Fundregion', 'Ostasien']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/paraceratherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-3.jpg'],
    },
    'anancus-arvernensis': {
      title: 'Anancus',
      scientific: 'Anancus arvernensis',
      code: 'FIG 013 · Maßstab 1:35 · Neu 2026',
      description: 'Ein stark abgeleiteter tetralophodonter Gomphothere mit einem hohen, elefantenähnlichen Schädeldach. Er war vom späten Miozän bis zum frühen Pleistozän in Europa verbreitet und besaß markante, fast gerade obere Stoßzähne von bis zu 3,7 Metern Länge, jedoch keine unteren Stoßzähne.',
      pageDescription: 'Anancus arvernensis war ein stark abgeleiteter tetralophodonter Gomphothere, der vom späten Miozän bis zum frühen Pleistozän in Europa verbreitet war. Die Rekonstruktion basiert auf IGF 319 und IGB 276. Deren Anatomie bestimmte das hohe, elefantenähnliche Schädeldach, den robusten Körper und die markanten oberen Stoßzähne. Diese fast geraden Stoßzähne konnten zu Lebzeiten etwa 3,7 Meter erreichen, während untere Stoßzähne fehlten. Eofaunas wissenschaftlich fundierte Figur im Maßstab 1:35 stellt ein Tier mit 2,35–2,8 Metern Schulterhöhe dar und misst 21 × 8,5 cm.',
      pageDescriptionHtml: '<em>Anancus arvernensis</em> war ein stark abgeleiteter tetralophodonter Gomphothere, der vom späten Miozän bis zum frühen Pleistozän in Europa verbreitet war. Die Rekonstruktion basiert auf IGF 319 und IGB 276. Deren Anatomie bestimmte das hohe, elefantenähnliche Schädeldach, den robusten Körper und die markanten oberen Stoßzähne. Diese fast geraden Stoßzähne konnten zu Lebzeiten etwa 3,7 Meter erreichen, während untere Stoßzähne fehlten. Eofaunas wissenschaftlich fundierte Figur im Maßstab 1:35 stellt ein Tier mit 2,35–2,8 Metern Schulterhöhe dar und misst 21 × 8,5 cm.',
      specimenBasis: 'IGF 319 und IGB 276',
      facts: [['Abmessungen der Figur', '21 × 8,5 cm'], ['Gattung', 'Anancus'], ['Art', 'A. arvernensis'], ['Schulterhöhe', '235–280 cm'], ['Zeitalter', 'Spätes Miozän–frühes Pleistozän'], ['Fundregion', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/anancus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-3.jpg'],
    },
    'ankylosaurus-magniventris': {
      title: 'Ankylosaurus',
      scientific: 'Ankylosaurus magniventris',
      code: 'FIG 012 · Maßstab 1:35',
      description: 'Er war nicht nur der größte Ankylosauride, sondern auch der größte bekannte vollständig gepanzerte Dinosaurier. Schwere Osteoderme schützten seinen Körper, während die massive Schwanzkeule wahrscheinlich vor allem als Verteidigungswaffe diente.',
      pageDescription: 'Ankylosaurus magniventris war der größte bekannte Ankylosauride und einer der am stärksten gepanzerten Dinosaurier. Die Rekonstruktion basiert auf AMNH 5214 — dem Exemplar mit dem am besten bekannten Schädel und Schwanzkeulenmaterial der Gattung — und wird durch den größeren Schädel CMN 8880 ergänzt. Diese komplementären Exemplare bestimmten die breiten Proportionen, die niedrige Haltung, die Schädelform, die Anordnung der Osteoderme und die massive Verteidigungswaffe am Schwanz. Die Panzerung wurde als Bestandteil der Anatomie und nicht als bloße Oberflächendekoration rekonstruiert. Das Modell im Maßstab 1:35 misst 23 × 6 cm.',
      pageDescriptionHtml: '<em>Ankylosaurus magniventris</em> war der größte bekannte Ankylosauride und einer der am stärksten gepanzerten Dinosaurier. Die Rekonstruktion basiert auf AMNH 5214 — dem Exemplar mit dem am besten bekannten Schädel und Schwanzkeulenmaterial der Gattung — und wird durch den größeren Schädel CMN 8880 ergänzt. Diese komplementären Exemplare bestimmten die breiten Proportionen, die niedrige Haltung, die Schädelform, die Anordnung der Osteoderme und die massive Verteidigungswaffe am Schwanz. Die Panzerung wurde als Bestandteil der Anatomie und nicht als bloße Oberflächendekoration rekonstruiert. Das Modell im Maßstab 1:35 misst 23 × 6 cm.',
      specimenBasis: 'AMNH 5214 und CMN 8880',
      facts: [['Abmessungen der Figur', '23 × 6 cm'], ['Gattung', 'Ankylosaurus'], ['Art', 'A. magniventris'], ['Länge', '8,7 m'], ['Zeitalter', 'Oberkreide'], ['Fundregion', 'Nordamerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/ankylosaurus-magniventris',
    },
    'american-mastodon': {
      title: 'Amerikanisches Mastodon',
      scientific: 'Mammut americanum',
      code: 'FIG 011 · Maßstab 1:35',
      description: 'Im Jahr 1801 wurde es zum ersten fossilen Wirbeltier, das in Nordamerika für eine Ausstellung rekonstruiert und montiert wurde. Es war einer der robustesten und fortschrittlichsten Mammutiden; westliche Populationen wurden jüngst als Mammut pacificum anerkannt.',
      descriptionHtml: 'Im Jahr 1801 wurde es zum ersten fossilen Wirbeltier, das in Nordamerika für eine Ausstellung rekonstruiert und montiert wurde. Es war einer der robustesten und fortschrittlichsten Mammutiden; westliche Populationen wurden jüngst als <em>Mammut pacificum</em> anerkannt.',
      pageDescription: 'Das Amerikanische Mastodon, Mammut americanum, gehörte zu den robustesten und spezialisiertesten Vertretern der Mammutiden. Eofaunas Rekonstruktion basiert auf ISM 71.3.261 und ist auf die größten rancholabreischen Exemplare skaliert. So verbindet sie eine gut dokumentierte anatomische Referenz mit der Evidenz für die obere Größenspanne der Art. Die Proportionen spiegeln den kräftigen Körperbau dieses nordamerikanischen Rüsseltiers wider, das vom Pliozän bis ins Pleistozän lebte. Westliche Populationen wurden jüngst als Mammut pacificum anerkannt. Das wissenschaftlich fundierte Modell im Maßstab 1:35 misst 20 × 9,5 cm.',
      pageDescriptionHtml: 'Das Amerikanische Mastodon, <em>Mammut americanum</em>, gehörte zu den robustesten und spezialisiertesten Vertretern der Mammutiden. Eofaunas Rekonstruktion basiert auf ISM 71.3.261 und ist auf die größten rancholabreischen Exemplare skaliert. So verbindet sie eine gut dokumentierte anatomische Referenz mit der Evidenz für die obere Größenspanne der Art. Die Proportionen spiegeln den kräftigen Körperbau dieses nordamerikanischen Rüsseltiers wider, das vom Pliozän bis ins Pleistozän lebte. Westliche Populationen wurden jüngst als <em>Mammut pacificum</em> anerkannt. Das wissenschaftlich fundierte Modell im Maßstab 1:35 misst 20 × 9,5 cm.',
      specimenBasis: 'ISM 71.3.261 (auf die größten rancholabreischen Exemplare skaliert)',
      facts: [['Abmessungen der Figur', '20 × 9,5 cm'], ['Gattung', 'Mammut'], ['Art', 'M. americanum'], ['Schulterhöhe', '270–320 cm'], ['Zeitalter', 'Pliozän–Pleistozän'], ['Fundregion', 'Nordamerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/american-mastodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/american-mastodon',
    },
    'columbian-mammoth': {
      title: 'Präriemammut',
      scientific: 'Mammuthus columbi',
      code: 'FIG 010 · Maßstab 1:35',
      description: 'Ein großes, in Nordamerika endemisches Mammut. Alte DNA weist darauf hin, dass das Präriemammut vor etwa 420.000 Jahren durch Hybridisierung der Linien von Steppen- und Wollhaarmammut entstand.',
      pageDescription: 'Das Präriemammut, Mammuthus columbi, war ein großes, in Nordamerika endemisches Mammut des mittleren und späten Pleistozäns. Die Rekonstruktion verwendet DMNS 1359 als wichtigste anatomische Referenz und ist auf das besonders große Exemplar UNSM 5-9-22, bekannt als „Archie“, skaliert. Dieser Ansatz verbindet die Anatomie des Referenzskeletts mit der Evidenz für die größere Körperdimension der Art, deren Schulterhöhe zwischen 3,7 und 4,2 Metern lag. Alte DNA weist darauf hin, dass Präriemammuts aus einer Hybridisierung der Linien von Steppen- und Wollhaarmammut hervorgingen. Das wissenschaftlich fundierte Modell im Maßstab 1:35 misst 21 × 12 cm.',
      pageDescriptionHtml: 'Das Präriemammut, <em>Mammuthus columbi</em>, war ein großes, in Nordamerika endemisches Mammut des mittleren und späten Pleistozäns. Die Rekonstruktion verwendet DMNS 1359 als wichtigste anatomische Referenz und ist auf das besonders große Exemplar UNSM 5-9-22, bekannt als „Archie“, skaliert. Dieser Ansatz verbindet die Anatomie des Referenzskeletts mit der Evidenz für die größere Körperdimension der Art, deren Schulterhöhe zwischen 3,7 und 4,2 Metern lag. Alte DNA weist darauf hin, dass Präriemammuts aus einer Hybridisierung der Linien von Steppen- und Wollhaarmammut hervorgingen. Das wissenschaftlich fundierte Modell im Maßstab 1:35 misst 21 × 12 cm.',
      specimenBasis: 'DMNS 1359 (auf UNSM 5-9-22 „Archie“ skaliert)',
      facts: [['Abmessungen der Figur', '21 × 12 cm'], ['Gattung', 'Mammuthus'], ['Art', 'M. columbi'], ['Schulterhöhe', '370–420 cm'], ['Zeitalter', 'Mittleres–spätes Pleistozän'], ['Fundregion', 'Nordamerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/columbian-mammoth',
    },
    'tyrannosaurus-sue': {
      title: 'Tyrannosaurus „Sue“',
      scientific: 'Tyrannosaurus imperator / rex',
      code: 'FIG 009 · Maßstab 1:35',
      description: 'Eines der größten Landraubtiere aller Zeiten. Die Rekonstruktion zeigt eine ursprüngliche Form der Gattung, die möglicherweise als Tyrannosaurus imperator einzuordnen ist; für eine abschließende Taxonomie sind jedoch weitere Belege erforderlich.',
      descriptionHtml: 'Eines der größten Landraubtiere aller Zeiten. Die Rekonstruktion zeigt eine ursprüngliche Form der Gattung, die möglicherweise als <em>Tyrannosaurus imperator</em> einzuordnen ist; für eine abschließende Taxonomie sind jedoch weitere Belege erforderlich.',
      pageDescription: 'Diese Rekonstruktion eines der größten bekannten Landraubtiere basiert auf FMNH PR 2081, dem außergewöhnlich vollständigen Exemplar SUE. Seine Skelettproportionen wurden in eine evidenzbasierte Rekonstruktion von Muskulatur, Körpervolumen und äußerer Form überführt, um ein 33 × 13 cm großes Modell im Maßstab 1:35 zu schaffen. Die Figur stellt eine relativ frühe Form der Gattung dar, für die der Name Tyrannosaurus imperator vorgeschlagen wurde, obwohl diese taxonomische Interpretation weiterhin umstritten ist. Eofauna bezeichnet sie daher vorsichtig als Tyrannosaurus imperator / rex, ohne die vorgeschlagene Klassifikation als endgültig zu behandeln.',
      pageDescriptionHtml: 'Diese Rekonstruktion eines der größten bekannten Landraubtiere basiert auf FMNH PR 2081, dem außergewöhnlich vollständigen Exemplar SUE. Seine Skelettproportionen wurden in eine evidenzbasierte Rekonstruktion von Muskulatur, Körpervolumen und äußerer Form überführt, um ein 33 × 13 cm großes Modell im Maßstab 1:35 zu schaffen. Die Figur stellt eine relativ frühe Form der Gattung dar, für die der Name <em>Tyrannosaurus imperator</em> vorgeschlagen wurde, obwohl diese taxonomische Interpretation weiterhin umstritten ist. Eofauna bezeichnet sie daher vorsichtig als <em>Tyrannosaurus imperator / rex</em>, ohne die vorgeschlagene Klassifikation als endgültig zu behandeln.',
      specimenBasis: 'FMNH PR 2081',
      facts: [['Abmessungen der Figur', '33 × 13 cm'], ['Gattung', 'Tyrannosaurus'], ['Art', 'T. imperator / rex'], ['Länge', '12,5 m'], ['Zeitalter', 'Oberkreide'], ['Fundregion', 'Nordamerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/tyrannosaurus-sue',
    },
    konobelodon: {
      title: 'Konobelodon',
      scientific: 'Konobelodon atticus',
      code: 'FIG 008 · Maßstab 1:35',
      description: 'Einer der größten und fortschrittlichsten Amebelodontiden; er repräsentierte die letzte europäische Phase der Rüsseltierlinie mit schaufelförmigen Stoßzähnen. Er besaß riesige gerade obere und enorm große, dorsoventral abgeflachte untere Stoßzähne.',
      pageDescription: 'Konobelodon atticus war einer der größten und spezialisiertesten Amebelodontiden und repräsentiert die letzte europäische Phase jener Rüsseltierlinie mit schaufelförmigen Stoßzähnen. Eofaunas Rekonstruktion basiert auf Material aus Pestszentlőrinc und zeigt die ungewöhnliche Kombination aus gewaltigen, relativ geraden oberen Stoßzähnen und enormen, dorsoventral abgeflachten Unterkieferstoßzähnen. Diese besonderen Strukturen wurden in eine Ganzkörperrekonstruktion eines Tieres mit rund 3,3 Metern Schulterhöhe integriert. Das wissenschaftlich fundierte Modell im Maßstab 1:35 misst 23 × 11 cm.',
      pageDescriptionHtml: '<em>Konobelodon atticus</em> war einer der größten und spezialisiertesten Amebelodontiden und repräsentiert die letzte europäische Phase jener Rüsseltierlinie mit schaufelförmigen Stoßzähnen. Eofaunas Rekonstruktion basiert auf Material aus Pestszentlőrinc und zeigt die ungewöhnliche Kombination aus gewaltigen, relativ geraden oberen Stoßzähnen und enormen, dorsoventral abgeflachten Unterkieferstoßzähnen. Diese besonderen Strukturen wurden in eine Ganzkörperrekonstruktion eines Tieres mit rund 3,3 Metern Schulterhöhe integriert. Das wissenschaftlich fundierte Modell im Maßstab 1:35 misst 23 × 11 cm.',
      specimenBasis: 'Pestszentlőrinc',
      facts: [['Abmessungen der Figur', '23 × 11 cm'], ['Gattung', 'Konobelodon'], ['Art', 'K. atticus'], ['Schulterhöhe', '330 cm'], ['Zeitalter', 'Spätes Miozän–frühes Pliozän'], ['Fundregion', 'Europa und wahrscheinlich Nordafrika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/konobelodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/konobelodon',
    },
    'diplodocus-carnegii': {
      title: 'Diplodocus',
      scientific: 'Diplodocus carnegii',
      code: 'FIG 007 · Maßstab 1:40',
      description: 'Einer der bekanntesten Sauropoden, berühmt für seinen außergewöhnlich langen, etwa 15,5 Meter messenden Schwanz. Es war die erste Figur, die aus einer in einer begutachteten Studie veröffentlichten dreidimensionalen muskuloskelettalen Rekonstruktion entwickelt wurde.',
      descriptionHtml: 'Einer der bekanntesten Sauropoden, berühmt für seinen außergewöhnlich langen, etwa 15,5 Meter messenden Schwanz. Es war die erste Figur, die aus einer in einer <a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">begutachteten Studie</a> veröffentlichten dreidimensionalen muskuloskelettalen Rekonstruktion entwickelt wurde.',
      pageDescription: 'Diplodocus carnegii ist einer der bekanntesten Sauropoden, geprägt durch seinen langgestreckten Körper und einen außergewöhnlichen, etwa 15,5 Meter langen Schwanz. Eofaunas Rekonstruktion basiert weitgehend auf dem Holotypus CM 84 und wurde aus der dreidimensionalen muskuloskelettalen Rekonstruktion entwickelt, die Asier Larramendi, Gregory S. Paul und Shu-yu Hsu in einer begutachteten Studie veröffentlichten. Der Prozess führte von einem Knochen-für-Knochen-Skelettmodell über Muskulatur und Körpervolumen bis zur lebensechten äußeren Form. Das wissenschaftlich präzise Modell im Maßstab 1:40 stellt eine Körperlänge von etwa 26 Metern dar und misst 62 × 11 cm.',
      pageDescriptionHtml: '<em>Diplodocus carnegii</em> ist einer der bekanntesten Sauropoden, geprägt durch seinen langgestreckten Körper und einen außergewöhnlichen, etwa 15,5 Meter langen Schwanz. Eofaunas Rekonstruktion basiert weitgehend auf dem Holotypus CM 84 und wurde aus der dreidimensionalen muskuloskelettalen Rekonstruktion entwickelt, die Asier Larramendi, Gregory S. Paul und Shu-yu Hsu in einer <a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">begutachteten Studie</a> veröffentlichten. Der Prozess führte von einem Knochen-für-Knochen-Skelettmodell über Muskulatur und Körpervolumen bis zur lebensechten äußeren Form. Das wissenschaftlich präzise Modell im Maßstab 1:40 stellt eine Körperlänge von etwa 26 Metern dar und misst 62 × 11 cm.',
      specimenBasis: 'Weitgehend auf Grundlage des Holotypus (CM 84)',
      facts: [['Abmessungen der Figur', '62 × 11 cm'], ['Gattung', 'Diplodocus'], ['Art', 'D. carnegii'], ['Länge', '26 m'], ['Zeitalter', 'Später Jura'], ['Fundregion', 'Nordamerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/diplodocus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/diplodocus-carnegii',
    },
    'triceratops-sp': {
      title: 'Triceratops',
      scientific: 'Triceratops sp.',
      scientificHtml: '<em>Triceratops</em> <span class="taxon-qualifier">sp.</span>',
      code: 'FIG 006 A/B · Maßstab 1:35',
      description: 'Eine unbenannte Art, die T. horridus und T. prorsus vorausging und Merkmale beider Taxa vereinte. Sie besaß ein kurzes Gesicht, ein sehr breites Nasenhorn, besonders ausgeprägte Überaugenhörner und einen relativ kompakten Körper.',
      descriptionHtml: 'Eine unbenannte Art, die <em>T. horridus</em> und <em>T. prorsus</em> vorausging und Merkmale beider Taxa vereinte. Sie besaß ein kurzes Gesicht, ein sehr breites Nasenhorn, besonders ausgeprägte Überaugenhörner und einen relativ kompakten Körper.',
      pageDescription: 'Diese Figur stellt eine unbenannte Triceratops-Form dar, die Merkmale der mit T. horridus und T. prorsus verbundenen Morphologien vereint. Die Rekonstruktion basiert auf MOR 3027 und UCMP 128561; die Gesamtmaße wurden auf UCMP 128561 skaliert. Die Evidenz dieser Exemplare bestimmte die Proportionen des kurzen Gesichts, das breite Nasenhorn, die stark entwickelten Überaugenhörner und den kompakten Körper. Das Ergebnis ist ein wissenschaftlich fundiertes Modell im Maßstab 1:35, das eine besondere Morphologie innerhalb der Evolutionsgeschichte von Triceratops darstellt. Die fertige Figur misst 13,5 × 20 cm.',
      pageDescriptionHtml: 'Diese Figur stellt eine unbenannte <em>Triceratops</em>-Form dar, die Merkmale der mit <em>T. horridus</em> und <em>T. prorsus</em> verbundenen Morphologien vereint. Die Rekonstruktion basiert auf MOR 3027 und UCMP 128561; die Gesamtmaße wurden auf UCMP 128561 skaliert. Die Evidenz dieser Exemplare bestimmte die Proportionen des kurzen Gesichts, das breite Nasenhorn, die stark entwickelten Überaugenhörner und den kompakten Körper. Das Ergebnis ist ein wissenschaftlich fundiertes Modell im Maßstab 1:35, das eine besondere Morphologie innerhalb der Evolutionsgeschichte von <em>Triceratops</em> darstellt. Die fertige Figur misst 13,5 × 20 cm.',
      specimenBasis: 'MOR 3027 und UCMP 128561 (auf UCMP 128561 skaliert)',
      facts: [['Abmessungen der Figur', '13,5 × 20 cm'], ['Gattung', 'Triceratops'], ['Art', 'T. sp.'], ['Hüfthöhe', '300 cm'], ['Zeitalter', 'Oberkreide'], ['Fundregion', 'Nordamerika']],
      factsHtml: { 'Art': '<em>T.</em> <span class="taxon-qualifier">sp.</span>' },
      images: ['/eofauna-multilingual-review/assets/products/official-hires/triceratops.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/triceratops-sp',
      note: 'Diese PVC-Figur ist in zwei Farbvarianten erhältlich und enthält eine zusätzliche Sammel-/Spielkarte.',
    },
    deinotherium: {
      title: 'Deinotherium',
      scientific: 'Deinotherium giganteum',
      code: 'FIG 005 · Maßstab 1:35',
      description: 'Einer der größten Vertreter seiner Familie, der im späten Miozän Europas lebte. Die nach unten gebogenen Stoßzähne im Unterkiefer, der relativ kurze Rüssel und mehrere Anpassungen an das Laufen unterschieden ihn von heutigen Elefanten.',
      pageDescription: 'Deinotherium giganteum gehörte zu den größten Vertretern seiner Familie und lebte im mittleren bis späten Miozän Europas. Die Rekonstruktion basiert auf Material aus Kettlasbrunn und Eppelsheim, wobei die Evidenz dieser Fossilien die hohen Proportionen und anatomischen Details der Rekonstruktion bestimmte. Anders als heutige Elefanten trug Deinotherium seine charakteristischen, nach unten gebogenen Stoßzähne im Unterkiefer unter einem relativ kurzen Rüssel und besaß mehrere Anpassungen an einen laufbetonten Körperbau. Das wissenschaftlich fundierte Modell im Maßstab 1:35 zeigt ein Tier mit 3,7–4,1 Metern Schulterhöhe und misst 13 × 20 cm.',
      pageDescriptionHtml: '<em>Deinotherium giganteum</em> gehörte zu den größten Vertretern seiner Familie und lebte im mittleren bis späten Miozän Europas. Die Rekonstruktion basiert auf Material aus Kettlasbrunn und Eppelsheim, wobei die Evidenz dieser Fossilien die hohen Proportionen und anatomischen Details der Rekonstruktion bestimmte. Anders als heutige Elefanten trug <em>Deinotherium</em> seine charakteristischen, nach unten gebogenen Stoßzähne im Unterkiefer unter einem relativ kurzen Rüssel und besaß mehrere Anpassungen an einen laufbetonten Körperbau. Das wissenschaftlich fundierte Modell im Maßstab 1:35 zeigt ein Tier mit 3,7–4,1 Metern Schulterhöhe und misst 13 × 20 cm.',
      specimenBasis: 'Kettlasbrunn und Eppelsheim',
      facts: [['Abmessungen der Figur', '13 × 20 cm'], ['Gattung', 'Deinotherium'], ['Art', 'D. giganteum'], ['Schulterhöhe', '370–410 cm'], ['Zeitalter', 'Mittleres–spätes Miozän'], ['Fundregion', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/deinotherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/deinotherium',
    },
    atlasaurus: {
      title: 'Atlasaurus',
      scientific: 'Atlasaurus imelakei',
      code: 'FIG 004 · Maßstab 1:40',
      description: 'Ein ursprünglicher Neosauropode, bekannt durch ein einziges nahezu vollständiges Skelett aus Marokko. Sein Hals war im Verhältnis zum Körper ungewöhnlich kurz; die langen, ausgewogenen Gliedmaßen deuten auf eine höhere Geschwindigkeit als bei den meisten Sauropoden hin.',
      pageDescription: 'Atlasaurus imelakei war ein ursprünglicher Neosauropode des mittleren Jura Nordafrikas, bekannt durch ein einziges, nahezu vollständiges Skelett aus Marokko. Eofaunas Rekonstruktion basiert auf diesem Typusexemplar und bewahrt die ungewöhnlichen Proportionen, die die Gattung kennzeichnen. Der Hals war für einen Sauropoden relativ kurz, während die langen, ausgewogenen Gliedmaßen eine größere Beweglichkeit als bei vielen Verwandten nahelegen. Das wissenschaftlich fundierte Modell im Maßstab 1:40 stellt ein etwa 15,5 Meter langes Tier dar und misst 22,5 × 30 cm.',
      pageDescriptionHtml: '<em>Atlasaurus imelakei</em> war ein ursprünglicher Neosauropode des mittleren Jura Nordafrikas, bekannt durch ein einziges, nahezu vollständiges Skelett aus Marokko. Eofaunas Rekonstruktion basiert auf diesem Typusexemplar und bewahrt die ungewöhnlichen Proportionen, die die Gattung kennzeichnen. Der Hals war für einen Sauropoden relativ kurz, während die langen, ausgewogenen Gliedmaßen eine größere Beweglichkeit als bei vielen Verwandten nahelegen. Das wissenschaftlich fundierte Modell im Maßstab 1:40 stellt ein etwa 15,5 Meter langes Tier dar und misst 22,5 × 30 cm.',
      specimenBasis: 'Typusexemplar',
      facts: [['Abmessungen der Figur', '22,5 × 30 cm'], ['Gattung', 'Atlasaurus'], ['Art', 'A. imelakei'], ['Länge', '15,5 m'], ['Zeitalter', 'Mittlerer Jura'], ['Fundregion', 'Nordafrika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/atlasaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/atlasaurus',
    },
    giganotosaurus: {
      title: 'Giganotosaurus',
      scientific: 'Giganotosaurus carolinii',
      code: 'FIG 003 · Maßstab 1:35',
      description: 'Eines der größten bekannten Landraubtiere. Es lebte in der frühen Oberkreide Argentiniens neben riesigen Titanosauriern, mittelgroßen Ornithischiern und kleineren Theropoden und stand an der Spitze seines Ökosystems.',
      pageDescription: 'Diese Rekonstruktion eines der größten bekannten Landraubtiere verwendet den Holotypus MUCPv-CH1 als wichtigste anatomische Grundlage und ist auf das größere Exemplar MUCPv-95 skaliert, das durch einen unvollständigen Unterkiefer bekannt ist. So bleibt die vom vollständigeren Exemplar dokumentierte Anatomie erhalten, während zugleich die Evidenz für größere Körpermaße berücksichtigt wird. Skelett, Muskulatur und äußere Volumen wurden nach Eofaunas evidenzbasiertem Verfahren rekonstruiert. Das fertige Modell im Maßstab 1:35 zeigt ein 12–13 Meter langes Tier und misst 38 × 11 cm.',
      pageDescriptionHtml: 'Diese Rekonstruktion eines der größten bekannten Landraubtiere verwendet den Holotypus MUCPv-CH1 als wichtigste anatomische Grundlage und ist auf das größere Exemplar MUCPv-95 skaliert, das durch einen unvollständigen Unterkiefer bekannt ist. So bleibt die vom vollständigeren Exemplar dokumentierte Anatomie erhalten, während zugleich die Evidenz für größere Körpermaße berücksichtigt wird. Skelett, Muskulatur und äußere Volumen wurden nach Eofaunas evidenzbasiertem Verfahren rekonstruiert. Das fertige Modell im Maßstab 1:35 zeigt ein 12–13 Meter langes Tier und misst 38 × 11 cm.',
      specimenBasis: 'MUCPv-CH1 (auf MUCPv-95 hochskaliert)',
      facts: [['Abmessungen der Figur', '38 × 11 cm'], ['Gattung', 'Giganotosaurus'], ['Art', 'G. carolinii'], ['Länge', '12–13 m'], ['Zeitalter', 'Frühe Oberkreide'], ['Fundregion', 'Südamerika']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/giganotosaurus',
    },
    'straight-tusked-elephant': {
      title: 'Europäischer Waldelefant',
      scientific: 'Palaeoloxodon antiquus',
      code: 'FIG 002 · Maßstab 1:35',
      description: 'Er besaß sehr lange, relativ gerade Stoßzähne und eine besonders kräftige Muskulatur in Verbindung mit einem markanten Stirnkamm. Wahrscheinlich war er eine der robustesten bekannten Elefantenarten und ist eng mit dem heutigen Afrikanischen Waldelefanten verwandt.',
      pageDescription: 'Der Europäische Waldelefant, Palaeoloxodon antiquus, war eine der robustesten bekannten Elefantenarten und lebte im mittleren und späten Pleistozän Europas. Eofaunas Rekonstruktion basiert auf den Exemplaren 152-E9, 175-E23A und 175-E23B. Ihre Anatomie bestimmte den massigen Körper, die sehr langen und relativ geraden Stoßzähne sowie die besonders kräftige Muskulatur in Verbindung mit dem charakteristischen Stirnkamm. Die Art ist eng mit dem heutigen Afrikanischen Waldelefanten verwandt. Das wissenschaftlich fundierte Modell im Maßstab 1:35 stellt eine Schulterhöhe von rund 4 Metern dar und misst 12,5 × 24 cm.',
      pageDescriptionHtml: 'Der Europäische Waldelefant, <em>Palaeoloxodon antiquus</em>, war eine der robustesten bekannten Elefantenarten und lebte im mittleren und späten Pleistozän Europas. Eofaunas Rekonstruktion basiert auf den Exemplaren 152-E9, 175-E23A und 175-E23B. Ihre Anatomie bestimmte den massigen Körper, die sehr langen und relativ geraden Stoßzähne sowie die besonders kräftige Muskulatur in Verbindung mit dem charakteristischen Stirnkamm. Die Art ist eng mit dem heutigen Afrikanischen Waldelefanten verwandt. Das wissenschaftlich fundierte Modell im Maßstab 1:35 stellt eine Schulterhöhe von rund 4 Metern dar und misst 12,5 × 24 cm.',
      specimenBasis: '152-E9 / 175-E23A / 175-E23B',
      facts: [['Abmessungen der Figur', '12,5 × 24 cm'], ['Gattung', 'Palaeoloxodon'], ['Art', 'P. antiquus'], ['Schulterhöhe', '400–420 cm'], ['Zeitalter', 'Mittleres–spätes Pleistozän'], ['Fundregion', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/straight-tusked-elephant',
    },
    'steppe-mammoth': {
      title: 'Steppenmammut',
      scientific: 'Mammuthus trogontherii',
      code: 'FIG 001 · Maßstab 1:40',
      description: 'Das Steppenmammut war das erste Mammut, das als Reaktion auf kalte Klimabedingungen ein dichtes Fell entwickelte; zudem besaß es einen sehr kurzen Schwanz. Es ging dem bekannten Wollhaarmammut voraus, erreichte aber eine erheblich größere Körpergröße.',
      pageDescription: 'Das Steppenmammut, Mammuthus trogontherii, ging dem Wollhaarmammut voraus und erreichte eine erheblich größere Körpermasse. Die Rekonstruktion basiert auf MNHM PW1947/23, einem außergewöhnlich großen Exemplar, das die Proportionen des Modells bestimmte. Das Tier erreichte eine geschätzte Schulterhöhe von 4–4,5 Metern und besaß Kälteanpassungen wie dichtes Fell und einen sehr kurzen Schwanz. Diese Merkmale kennzeichnen es als wichtige Phase der Mammutevolution im pleistozänen Eurasien. Das wissenschaftlich fundierte Modell im Maßstab 1:40 misst 15,5 × 19 cm.',
      pageDescriptionHtml: 'Das Steppenmammut, <em>Mammuthus trogontherii</em>, ging dem Wollhaarmammut voraus und erreichte eine erheblich größere Körpermasse. Die Rekonstruktion basiert auf MNHM PW1947/23, einem außergewöhnlich großen Exemplar, das die Proportionen des Modells bestimmte. Das Tier erreichte eine geschätzte Schulterhöhe von 4–4,5 Metern und besaß Kälteanpassungen wie dichtes Fell und einen sehr kurzen Schwanz. Diese Merkmale kennzeichnen es als wichtige Phase der Mammutevolution im pleistozänen Eurasien. Das wissenschaftlich fundierte Modell im Maßstab 1:40 misst 15,5 × 19 cm.',
      specimenBasis: 'MNHM PW1947/23 (das größte jemals gefundene Mammut)',
      facts: [['Abmessungen der Figur', '15,5 × 19 cm'], ['Gattung', 'Mammuthus'], ['Art', 'M. trogontherii'], ['Schulterhöhe', '400–450 cm'], ['Zeitalter', 'Mittleres–spätes Pleistozän'], ['Fundregion', 'Eurasien']],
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
        mainImage.alt = `Eofauna-Figur: ${data.title}, offizielle Ansicht ${resolvedIndex + 1}`;
        galleryLabel.textContent = `Offizielle Produktfotografie · Ansicht ${resolvedIndex + 1} von ${data.images.length}`;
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
      previousFigure?.setAttribute('aria-label', `Vorherige Figur ansehen: ${figureData[previousTrigger.dataset.figureId]?.title || 'vorherige Figur'}`);
      nextFigure?.setAttribute('aria-label', `Nächste Figur ansehen: ${figureData[nextTrigger.dataset.figureId]?.title || 'nächste Figur'}`);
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
      note.textContent = data.note || 'Diese PVC-Figur enthält eine zusätzliche Sammel-/Spielkarte.';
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
        if (term === 'Gattung' || term === 'Art') dd.classList.add('is-taxonomic');
        item.append(dt, dd);
        return item;
      }));
      thumbs.replaceChildren(...data.images.map((image, index) => {
        const button = document.createElement('button');
        const thumbnail = document.createElement('img');
        button.className = 'figure-dialog__thumb';
        button.type = 'button';
        button.setAttribute('aria-label', `Ansicht ${index + 1} von ${data.title} anzeigen`);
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
      galleryLabel.textContent = `Offizielle Produktfotografie · Ansicht 1 von ${data.images.length}`;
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
        zoomImage.alt = `Eofauna-Figur: ${activeFigure.title}, offizielle Ansicht ${resolvedIndex + 1}`;
        zoomCaption.textContent = `${activeFigure.scientific || activeFigure.title} · Ansicht ${resolvedIndex + 1} von ${activeFigure.images.length} · Wird geladen…`;
      };
      zoomButton.addEventListener('click', () => {
        if (!mainImage.src) return;
        showZoomImage(activeImageIndex);
        zoomDialog.showModal();
      });
      zoomImage.addEventListener('load', () => {
        zoomCaption.textContent = `${activeFigure?.scientific || activeFigure?.title || 'Figur'} · Ansicht ${activeImageIndex + 1} von ${activeFigure?.images?.length || 1} · ${zoomImage.naturalWidth} × ${zoomImage.naturalHeight} px`;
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
        kicker: 'Eofauna-Publikationen · Bücher & begutachtete Forschung',
        title: 'Wissenschaft,<br><em>publiziert.</em>',
        lede: 'Von begutachteten Studien bis zu reich illustrierten Nachschlagewerken dokumentiert unsere Arbeit Anatomie, Evolution und Dimensionen ausgestorbener Tiere.',
        primaryLabel: 'Publikationen entdecken',
        primaryHref: pageHref('publications'),
        foot: 'Bücher × begutachtete Fachartikel × Paläontologie',
        footLabel: 'Publikationen öffnen ↘',
        footHref: pageHref('publications'),
        showRelease: true,
        showFigureRelease: false,
      },
      {
        kicker: 'Wissenschaftliche Figuren von Eofauna',
        title: 'Urzeit,<br><em>rekonstruiert.</em>',
        lede: 'Wir verwandeln aktuelle paläontologische Evidenz in anatomisch fundierte Figuren, Forschung und visuelle Erlebnisse.',
        primaryLabel: 'Unsere Methode entdecken',
        primaryHref: pageHref('method'),
        secondaryLabel: 'Alle Figuren ansehen',
        secondaryHref: pageHref('figures'),
        foot: 'Wissenschaft × Anatomie × Skulptur',
        footLabel: 'Prozess entdecken ↘',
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
