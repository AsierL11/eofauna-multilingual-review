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
    const openLabel = button.getAttribute('aria-label') || 'Ouvrir le menu';
    const closeLabel = openLabel.replace(/^Ouvrir\b/, 'Fermer');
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
        if (otherButton) otherButton.setAttribute('aria-label', otherButton.dataset.navOpenLabel || 'Ouvrir le menu');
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
    const currentLanguage = document.documentElement.lang || 'fr';
    const languageLabels = { en: 'EN', eu: 'EUS', pl: 'PL', de: 'DE', nl: 'NL', fr: 'FR', es: 'ES', it: 'IT', 'zh-Hans': 'ZH', zh: 'ZH' };
    currentLabel.textContent = languageLabels[currentLanguage] || 'FR';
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
    privacy: { title: 'Politique de confidentialité', template: '#legal-privacy' },
    cookies: { title: 'Politique relative aux cookies', template: '#legal-cookies' },
    notice: { title: 'Mentions légales', template: '#legal-notice' },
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
      code: 'FIG 014 · Échelle 1:35 · Nouveau 2026',
      description: 'Ce périssodactyle géant de l’Oligocène était apparenté aux rhinocéros actuels, mais son apparence extérieure évoquait davantage un grand cheval. Il comptait parmi les plus grands mammifères terrestres ayant jamais vécu. Parmi les rhinocéros géants sans corne, P. grangeri était probablement le plus haut et le plus lourd, mais aussi le plus élancé.',
      descriptionHtml: 'Ce périssodactyle géant de l’Oligocène était apparenté aux rhinocéros actuels, mais son apparence extérieure évoquait davantage un grand cheval. Il comptait parmi les plus grands mammifères terrestres ayant jamais vécu. Parmi les rhinocéros géants sans corne, <em>P. grangeri</em> était probablement le plus haut et le plus lourd, mais aussi le plus élancé.',
      pageDescription: 'Paraceratherium grangeri était un périssodactyle géant de l’Oligocène, apparenté aux rhinocéros actuels et comptant parmi les plus grands mammifères terrestres connus. Cette reconstitution repose sur AMNH 18650, AMNH 26387 et AMNH 26175 ; le modèle a été mis à l’échelle d’après AMNH 26175, le plus grand spécimen documenté. Les données combinées de ces spécimens ont déterminé la hauteur exceptionnelle de l’animal, ses proportions relativement élancées et son profil extérieur rappelant celui d’un cheval. Ce modèle scientifiquement fondé à l’échelle 1:35 représente un animal d’environ 4,4 mètres au garrot. La figurine mesure 23 × 14 cm.',
      pageDescriptionHtml: '<em>Paraceratherium grangeri</em> était un périssodactyle géant de l’Oligocène, apparenté aux rhinocéros actuels et comptant parmi les plus grands mammifères terrestres connus. Cette reconstitution repose sur AMNH 18650, AMNH 26387 et AMNH 26175 ; le modèle a été mis à l’échelle d’après AMNH 26175, le plus grand spécimen documenté. Les données combinées de ces spécimens ont déterminé la hauteur exceptionnelle de l’animal, ses proportions relativement élancées et son profil extérieur rappelant celui d’un cheval. Ce modèle scientifiquement fondé à l’échelle 1:35 représente un animal d’environ 4,4 mètres au garrot. La figurine mesure 23 × 14 cm.',
      specimenBasis: 'AMNH 18650, 26387 et 26175 (mis à l’échelle d’après AMNH 26175, le plus grand spécimen documenté)',
      facts: [['Dimensions de la figurine', '23 × 14 cm'], ['Genre', 'Paraceratherium'], ['Espèce', 'P. grangeri'], ['Hauteur à l’épaule', '360–440 cm'], ['Époque', 'Oligocène inférieur'], ['Région', 'Asie de l’Est']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/paraceratherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-3.jpg'],
    },
    'anancus-arvernensis': {
      title: 'Anancus',
      scientific: 'Anancus arvernensis',
      code: 'FIG 013 · Échelle 1:35 · Nouveau 2026',
      description: 'Un gomphothère tétralophodonte très dérivé, doté d’une voûte crânienne haute rappelant celle des éléphants. Présent en Europe du Miocène supérieur au Pléistocène inférieur, il possédait de remarquables défenses supérieures presque droites pouvant atteindre 3,7 mètres, mais aucune défense inférieure.',
      pageDescription: 'Anancus arvernensis était un gomphothère tétralophodonte très dérivé, présent en Europe du Miocène supérieur au Pléistocène inférieur. La reconstitution repose sur IGF 319 et IGB 276 ; leur anatomie a déterminé la voûte crânienne élevée rappelant celle des éléphants, le corps robuste et les remarquables défenses supérieures. Presque droites, celles-ci pouvaient atteindre environ 3,7 mètres chez l’animal vivant, tandis que les défenses inférieures étaient absentes. La figurine Eofauna, scientifiquement fondée et à l’échelle 1:35, représente un animal mesurant de 2,35 à 2,8 mètres au garrot et mesure 21 × 8,5 cm.',
      pageDescriptionHtml: '<em>Anancus arvernensis</em> était un gomphothère tétralophodonte très dérivé, présent en Europe du Miocène supérieur au Pléistocène inférieur. La reconstitution repose sur IGF 319 et IGB 276 ; leur anatomie a déterminé la voûte crânienne élevée rappelant celle des éléphants, le corps robuste et les remarquables défenses supérieures. Presque droites, celles-ci pouvaient atteindre environ 3,7 mètres chez l’animal vivant, tandis que les défenses inférieures étaient absentes. La figurine Eofauna, scientifiquement fondée et à l’échelle 1:35, représente un animal mesurant de 2,35 à 2,8 mètres au garrot et mesure 21 × 8,5 cm.',
      specimenBasis: 'IGF 319 et IGB 276',
      facts: [['Dimensions de la figurine', '21 × 8,5 cm'], ['Genre', 'Anancus'], ['Espèce', 'A. arvernensis'], ['Hauteur à l’épaule', '235–280 cm'], ['Époque', 'Miocène supérieur–Pléistocène inférieur'], ['Région', 'Europe']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/anancus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-3.jpg'],
    },
    'ankylosaurus-magniventris': {
      title: 'Ankylosaurus',
      scientific: 'Ankylosaurus magniventris',
      code: 'FIG 012 · Échelle 1:35',
      description: 'Il était non seulement le plus grand ankylosauridé, mais aussi le plus grand dinosaure entièrement cuirassé connu. De lourds ostéodermes protégeaient son corps, tandis que l’imposante massue caudale servait probablement avant tout d’arme défensive.',
      pageDescription: 'Ankylosaurus magniventris était le plus grand ankylosauridé connu et l’un des dinosaures les plus lourdement cuirassés. La reconstitution repose sur AMNH 5214 — le spécimen réunissant le crâne et le matériel de massue caudale les mieux connus du genre — et est complétée par le crâne plus grand de CMN 8880. Ces spécimens complémentaires ont déterminé les proportions larges, la posture basse, la forme du crâne, la disposition des ostéodermes et l’imposante arme défensive de la queue. L’armure a été reconstruite comme une composante de l’anatomie, et non comme un simple décor de surface. Le modèle à l’échelle 1:35 mesure 23 × 6 cm.',
      pageDescriptionHtml: '<em>Ankylosaurus magniventris</em> était le plus grand ankylosauridé connu et l’un des dinosaures les plus lourdement cuirassés. La reconstitution repose sur AMNH 5214 — le spécimen réunissant le crâne et le matériel de massue caudale les mieux connus du genre — et est complétée par le crâne plus grand de CMN 8880. Ces spécimens complémentaires ont déterminé les proportions larges, la posture basse, la forme du crâne, la disposition des ostéodermes et l’imposante arme défensive de la queue. L’armure a été reconstruite comme une composante de l’anatomie, et non comme un simple décor de surface. Le modèle à l’échelle 1:35 mesure 23 × 6 cm.',
      specimenBasis: 'AMNH 5214 et CMN 8880',
      facts: [['Dimensions de la figurine', '23 × 6 cm'], ['Genre', 'Ankylosaurus'], ['Espèce', 'A. magniventris'], ['Longueur', '8,7 m'], ['Époque', 'Crétacé supérieur'], ['Région', 'Amérique du Nord']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/ankylosaurus-magniventris',
    },
    'american-mastodon': {
      title: 'Mastodonte d’Amérique',
      scientific: 'Mammut americanum',
      code: 'FIG 011 · Échelle 1:35',
      description: 'En 1801, il devint le premier vertébré fossile reconstitué et monté pour une exposition en Amérique du Nord. Il comptait parmi les mammutidés les plus robustes et évolués ; les populations occidentales ont récemment été reconnues sous le nom de Mammut pacificum.',
      descriptionHtml: 'En 1801, il devint le premier vertébré fossile reconstitué et monté pour une exposition en Amérique du Nord. Il comptait parmi les mammutidés les plus robustes et évolués ; les populations occidentales ont récemment été reconnues sous le nom de <em>Mammut pacificum</em>.',
      pageDescription: 'Le Mastodonte d’Amérique, Mammut americanum, comptait parmi les mammutidés les plus robustes et spécialisés. La reconstitution d’Eofauna repose sur ISM 71.3.261 et a été mise à l’échelle d’après les plus grands spécimens du Rancholabréen. Elle associe ainsi une référence anatomique bien documentée aux données indiquant la limite supérieure de taille de l’espèce. Les proportions traduisent la constitution puissante de ce proboscidien nord-américain, présent du Pliocène au Pléistocène. Les populations occidentales ont récemment été reconnues sous le nom de Mammut pacificum. Le modèle scientifiquement fondé à l’échelle 1:35 mesure 20 × 9,5 cm.',
      pageDescriptionHtml: 'Le Mastodonte d’Amérique, <em>Mammut americanum</em>, comptait parmi les mammutidés les plus robustes et spécialisés. La reconstitution d’Eofauna repose sur ISM 71.3.261 et a été mise à l’échelle d’après les plus grands spécimens du Rancholabréen. Elle associe ainsi une référence anatomique bien documentée aux données indiquant la limite supérieure de taille de l’espèce. Les proportions traduisent la constitution puissante de ce proboscidien nord-américain, présent du Pliocène au Pléistocène. Les populations occidentales ont récemment été reconnues sous le nom de <em>Mammut pacificum</em>. Le modèle scientifiquement fondé à l’échelle 1:35 mesure 20 × 9,5 cm.',
      specimenBasis: 'ISM 71.3.261 (mis à l’échelle d’après les plus grands spécimens du Rancholabréen)',
      facts: [['Dimensions de la figurine', '20 × 9,5 cm'], ['Genre', 'Mammut'], ['Espèce', 'M. americanum'], ['Hauteur à l’épaule', '270–320 cm'], ['Époque', 'Pliocène–Pléistocène'], ['Région', 'Amérique du Nord']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/american-mastodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/american-mastodon',
    },
    'columbian-mammoth': {
      title: 'Mammouth de Colomb',
      scientific: 'Mammuthus columbi',
      code: 'FIG 010 · Échelle 1:35',
      description: 'Un grand mammouth endémique d’Amérique du Nord. L’ADN ancien indique que le Mammouth de Colomb est apparu il y a environ 420 000 ans par hybridation entre les lignées du mammouth des steppes et du mammouth laineux.',
      pageDescription: 'Le Mammouth de Colomb, Mammuthus columbi, était un grand mammouth endémique d’Amérique du Nord au Pléistocène moyen et supérieur. La reconstitution utilise DMNS 1359 comme principale référence anatomique et a été mise à l’échelle d’après le très grand spécimen UNSM 5-9-22, surnommé « Archie ». Cette méthode associe l’anatomie du squelette de référence aux données attestant les dimensions supérieures de l’espèce, dont la hauteur au garrot variait de 3,7 à 4,2 mètres. L’ADN ancien indique que le Mammouth de Colomb est issu d’une hybridation entre les lignées du mammouth des steppes et du mammouth laineux. Le modèle scientifiquement fondé à l’échelle 1:35 mesure 21 × 12 cm.',
      pageDescriptionHtml: 'Le Mammouth de Colomb, <em>Mammuthus columbi</em>, était un grand mammouth endémique d’Amérique du Nord au Pléistocène moyen et supérieur. La reconstitution utilise DMNS 1359 comme principale référence anatomique et a été mise à l’échelle d’après le très grand spécimen UNSM 5-9-22, surnommé « Archie ». Cette méthode associe l’anatomie du squelette de référence aux données attestant les dimensions supérieures de l’espèce, dont la hauteur au garrot variait de 3,7 à 4,2 mètres. L’ADN ancien indique que le Mammouth de Colomb est issu d’une hybridation entre les lignées du mammouth des steppes et du mammouth laineux. Le modèle scientifiquement fondé à l’échelle 1:35 mesure 21 × 12 cm.',
      specimenBasis: 'DMNS 1359 (mis à l’échelle d’après UNSM 5-9-22 « Archie »)',
      facts: [['Dimensions de la figurine', '21 × 12 cm'], ['Genre', 'Mammuthus'], ['Espèce', 'M. columbi'], ['Hauteur à l’épaule', '370–420 cm'], ['Époque', 'Pléistocène moyen–supérieur'], ['Région', 'Amérique du Nord']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/columbian-mammoth',
    },
    'tyrannosaurus-sue': {
      title: 'Tyrannosaurus « Sue »',
      scientific: 'Tyrannosaurus imperator / rex',
      code: 'FIG 009 · Échelle 1:35',
      description: 'L’un des plus grands prédateurs terrestres de tous les temps. La reconstitution représente une forme ancienne du genre qui pourrait être classée comme Tyrannosaurus imperator ; des données supplémentaires restent toutefois nécessaires pour établir une taxonomie définitive.',
      descriptionHtml: 'L’un des plus grands prédateurs terrestres de tous les temps. La reconstitution représente une forme ancienne du genre qui pourrait être classée comme <em>Tyrannosaurus imperator</em> ; des données supplémentaires restent toutefois nécessaires pour établir une taxonomie définitive.',
      pageDescription: 'Cette reconstitution de l’un des plus grands prédateurs terrestres connus repose sur FMNH PR 2081, l’exceptionnel spécimen presque complet SUE. Ses proportions squelettiques ont été transposées dans une reconstitution de la musculature, du volume corporel et de la forme extérieure fondée sur les preuves, afin de créer un modèle de 33 × 13 cm à l’échelle 1:35. La figurine représente une forme relativement ancienne du genre, pour laquelle le nom Tyrannosaurus imperator a été proposé, bien que cette interprétation taxonomique reste débattue. Eofauna la désigne donc prudemment comme Tyrannosaurus imperator / rex, sans présenter cette classification proposée comme définitive.',
      pageDescriptionHtml: 'Cette reconstitution de l’un des plus grands prédateurs terrestres connus repose sur FMNH PR 2081, l’exceptionnel spécimen presque complet SUE. Ses proportions squelettiques ont été transposées dans une reconstitution de la musculature, du volume corporel et de la forme extérieure fondée sur les preuves, afin de créer un modèle de 33 × 13 cm à l’échelle 1:35. La figurine représente une forme relativement ancienne du genre, pour laquelle le nom <em>Tyrannosaurus imperator</em> a été proposé, bien que cette interprétation taxonomique reste débattue. Eofauna la désigne donc prudemment comme <em>Tyrannosaurus imperator / rex</em>, sans présenter cette classification proposée comme définitive.',
      specimenBasis: 'FMNH PR 2081',
      facts: [['Dimensions de la figurine', '33 × 13 cm'], ['Genre', 'Tyrannosaurus'], ['Espèce', 'T. imperator / rex'], ['Longueur', '12,5 m'], ['Époque', 'Crétacé supérieur'], ['Région', 'Amérique du Nord']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/tyrannosaurus-sue',
    },
    konobelodon: {
      title: 'Konobelodon',
      scientific: 'Konobelodon atticus',
      code: 'FIG 008 · Échelle 1:35',
      description: 'L’un des amébélodontidés les plus grands et les plus évolués, il représente la dernière phase européenne de la lignée de proboscidiens aux défenses en forme de pelle. Il possédait d’immenses défenses supérieures droites et d’énormes défenses inférieures aplaties dorsoventralement.',
      pageDescription: 'Konobelodon atticus était l’un des amébélodontidés les plus grands et les plus spécialisés, et représentait la dernière phase européenne de cette lignée de proboscidiens aux défenses en forme de pelle. La reconstitution d’Eofauna repose sur le matériel de Pestszentlőrinc et montre l’association inhabituelle de défenses supérieures immenses et relativement droites avec d’énormes défenses mandibulaires aplaties dorsoventralement. Ces structures remarquables ont été intégrées à la reconstitution complète d’un animal d’environ 3,3 mètres au garrot. Le modèle scientifiquement fondé à l’échelle 1:35 mesure 23 × 11 cm.',
      pageDescriptionHtml: '<em>Konobelodon atticus</em> était l’un des amébélodontidés les plus grands et les plus spécialisés, et représentait la dernière phase européenne de cette lignée de proboscidiens aux défenses en forme de pelle. La reconstitution d’Eofauna repose sur le matériel de Pestszentlőrinc et montre l’association inhabituelle de défenses supérieures immenses et relativement droites avec d’énormes défenses mandibulaires aplaties dorsoventralement. Ces structures remarquables ont été intégrées à la reconstitution complète d’un animal d’environ 3,3 mètres au garrot. Le modèle scientifiquement fondé à l’échelle 1:35 mesure 23 × 11 cm.',
      specimenBasis: 'Pestszentlőrinc',
      facts: [['Dimensions de la figurine', '23 × 11 cm'], ['Genre', 'Konobelodon'], ['Espèce', 'K. atticus'], ['Hauteur à l’épaule', '330 cm'], ['Époque', 'Miocène supérieur–Pliocène inférieur'], ['Région', 'Europe et probablement Afrique du Nord']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/konobelodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/konobelodon',
    },
    'diplodocus-carnegii': {
      title: 'Diplodocus',
      scientific: 'Diplodocus carnegii',
      code: 'FIG 007 · Échelle 1:40',
      description: 'L’un des sauropodes les plus célèbres, connu pour sa queue exceptionnellement longue d’environ 15,5 mètres. Il s’agit de la première figurine développée à partir d’une reconstitution musculosquelettique tridimensionnelle publiée dans une étude évaluée par les pairs.',
      descriptionHtml: 'L’un des sauropodes les plus célèbres, connu pour sa queue exceptionnellement longue d’environ 15,5 mètres. Il s’agit de la première figurine développée à partir d’une reconstitution musculosquelettique tridimensionnelle publiée dans une <a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">étude évaluée par les pairs</a>.',
      pageDescription: 'Diplodocus carnegii est l’un des sauropodes les plus célèbres, caractérisé par son corps allongé et sa queue exceptionnelle d’environ 15,5 mètres. La reconstitution Eofauna repose en grande partie sur l’holotype CM 84 et a été développée à partir de la reconstitution musculosquelettique tridimensionnelle publiée par Asier Larramendi, Gregory S. Paul et Shu-yu Hsu dans une étude évaluée par les pairs. Le processus est passé d’un modèle squelettique os par os à la musculature, au volume corporel puis à la forme extérieure de l’animal vivant. Le modèle scientifiquement précis à l’échelle 1:40 représente une longueur corporelle d’environ 26 mètres et mesure 62 × 11 cm.',
      pageDescriptionHtml: '<em>Diplodocus carnegii</em> est l’un des sauropodes les plus célèbres, caractérisé par son corps allongé et sa queue exceptionnelle d’environ 15,5 mètres. La reconstitution Eofauna repose en grande partie sur l’holotype CM 84 et a été développée à partir de la reconstitution musculosquelettique tridimensionnelle publiée par Asier Larramendi, Gregory S. Paul et Shu-yu Hsu dans une <a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">étude évaluée par les pairs</a>. Le processus est passé d’un modèle squelettique os par os à la musculature, au volume corporel puis à la forme extérieure de l’animal vivant. Le modèle scientifiquement précis à l’échelle 1:40 représente une longueur corporelle d’environ 26 mètres et mesure 62 × 11 cm.',
      specimenBasis: 'Fondé en grande partie sur l’holotype (CM 84)',
      facts: [['Dimensions de la figurine', '62 × 11 cm'], ['Genre', 'Diplodocus'], ['Espèce', 'D. carnegii'], ['Longueur', '26 m'], ['Époque', 'Jurassique supérieur'], ['Région', 'Amérique du Nord']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/diplodocus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/diplodocus-carnegii',
    },
    'triceratops-sp': {
      title: 'Triceratops',
      scientific: 'Triceratops sp.',
      scientificHtml: '<em>Triceratops</em> <span class="taxon-qualifier">sp.</span>',
      code: 'FIG 006 A/B · Échelle 1:35',
      description: 'Une espèce non nommée antérieure à T. horridus et T. prorsus, qui combinait des caractères des deux taxons. Elle possédait une face courte, une corne nasale très large, des cornes supra-orbitaires particulièrement développées et un corps relativement compact.',
      descriptionHtml: 'Une espèce non nommée antérieure à <em>T. horridus</em> et <em>T. prorsus</em>, qui combinait des caractères des deux taxons. Elle possédait une face courte, une corne nasale très large, des cornes supra-orbitaires particulièrement développées et un corps relativement compact.',
      pageDescription: 'Cette figurine représente une forme non nommée de Triceratops combinant des caractères associés aux morphologies de T. horridus et de T. prorsus. La reconstitution repose sur MOR 3027 et UCMP 128561 ; les dimensions générales ont été mises à l’échelle d’après UCMP 128561. Les données de ces spécimens ont déterminé les proportions de la face courte, la large corne nasale, les cornes supra-orbitaires très développées et le corps compact. Il en résulte un modèle scientifiquement fondé à l’échelle 1:35 représentant une morphologie particulière dans l’histoire évolutive de Triceratops. La figurine mesure 13,5 × 20 cm.',
      pageDescriptionHtml: 'Cette figurine représente une forme non nommée de <em>Triceratops</em> combinant des caractères associés aux morphologies de <em>T. horridus</em> et de <em>T. prorsus</em>. La reconstitution repose sur MOR 3027 et UCMP 128561 ; les dimensions générales ont été mises à l’échelle d’après UCMP 128561. Les données de ces spécimens ont déterminé les proportions de la face courte, la large corne nasale, les cornes supra-orbitaires très développées et le corps compact. Il en résulte un modèle scientifiquement fondé à l’échelle 1:35 représentant une morphologie particulière dans l’histoire évolutive de <em>Triceratops</em>. La figurine mesure 13,5 × 20 cm.',
      specimenBasis: 'MOR 3027 et UCMP 128561 (mis à l’échelle d’après UCMP 128561)',
      facts: [['Dimensions de la figurine', '13,5 × 20 cm'], ['Genre', 'Triceratops'], ['Espèce', 'T. sp.'], ['Hauteur à la hanche', '300 cm'], ['Époque', 'Crétacé supérieur'], ['Région', 'Amérique du Nord']],
      factsHtml: { 'Espèce': '<em>T.</em> <span class="taxon-qualifier">sp.</span>' },
      images: ['/eofauna-multilingual-review/assets/products/official-hires/triceratops.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/triceratops-sp',
      note: 'Cette figurine en PVC est proposée en deux variantes de couleur et comprend une carte supplémentaire à collectionner ou à jouer.',
    },
    deinotherium: {
      title: 'Deinotherium',
      scientific: 'Deinotherium giganteum',
      code: 'FIG 005 · Échelle 1:35',
      description: 'L’un des plus grands représentants de sa famille, présent en Europe au Miocène supérieur. Ses défenses mandibulaires recourbées vers le bas, sa trompe relativement courte et plusieurs adaptations à la locomotion le distinguaient des éléphants actuels.',
      pageDescription: 'Deinotherium giganteum comptait parmi les plus grands représentants de sa famille et vivait en Europe au Miocène moyen et supérieur. La reconstitution repose sur le matériel de Kettlasbrunn et d’Eppelsheim, dont les données ont déterminé sa grande taille, ses proportions et les détails anatomiques de la reconstitution. Contrairement aux éléphants actuels, Deinotherium portait ses défenses caractéristiques, recourbées vers le bas, sur la mandibule, sous une trompe relativement courte, et présentait plusieurs adaptations à la locomotion. Le modèle scientifiquement fondé à l’échelle 1:35 représente un animal de 3,7 à 4,1 mètres au garrot et mesure 13 × 20 cm.',
      pageDescriptionHtml: '<em>Deinotherium giganteum</em> comptait parmi les plus grands représentants de sa famille et vivait en Europe au Miocène moyen et supérieur. La reconstitution repose sur le matériel de Kettlasbrunn et d’Eppelsheim, dont les données ont déterminé sa grande taille, ses proportions et les détails anatomiques de la reconstitution. Contrairement aux éléphants actuels, <em>Deinotherium</em> portait ses défenses caractéristiques, recourbées vers le bas, sur la mandibule, sous une trompe relativement courte, et présentait plusieurs adaptations à la locomotion. Le modèle scientifiquement fondé à l’échelle 1:35 représente un animal de 3,7 à 4,1 mètres au garrot et mesure 13 × 20 cm.',
      specimenBasis: 'Kettlasbrunn et Eppelsheim',
      facts: [['Dimensions de la figurine', '13 × 20 cm'], ['Genre', 'Deinotherium'], ['Espèce', 'D. giganteum'], ['Hauteur à l’épaule', '370–410 cm'], ['Époque', 'Miocène moyen–supérieur'], ['Région', 'Europe']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/deinotherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/deinotherium',
    },
    atlasaurus: {
      title: 'Atlasaurus',
      scientific: 'Atlasaurus imelakei',
      code: 'FIG 004 · Échelle 1:40',
      description: 'Un néosauropode basal connu par un unique squelette presque complet découvert au Maroc. Son cou était inhabituellement court par rapport au corps ; ses membres longs et équilibrés suggèrent qu’il pouvait se déplacer plus rapidement que la plupart des sauropodes.',
      pageDescription: 'Atlasaurus imelakei était un néosauropode basal du Jurassique moyen d’Afrique du Nord, connu par un unique squelette presque complet découvert au Maroc. La reconstitution d’Eofauna repose sur ce spécimen type et préserve les proportions inhabituelles qui caractérisent le genre. Le cou était relativement court pour un sauropode, tandis que ses membres longs et bien proportionnés suggèrent une vitesse de déplacement supérieure à celle de nombreux sauropodes. Le modèle scientifiquement fondé à l’échelle 1:40 représente un animal d’environ 15,5 mètres de long et mesure 22,5 × 30 cm.',
      pageDescriptionHtml: '<em>Atlasaurus imelakei</em> était un néosauropode basal du Jurassique moyen d’Afrique du Nord, connu par un unique squelette presque complet découvert au Maroc. La reconstitution d’Eofauna repose sur ce spécimen type et préserve les proportions inhabituelles qui caractérisent le genre. Le cou était relativement court pour un sauropode, tandis que ses membres longs et bien proportionnés suggèrent une vitesse de déplacement supérieure à celle de nombreux sauropodes. Le modèle scientifiquement fondé à l’échelle 1:40 représente un animal d’environ 15,5 mètres de long et mesure 22,5 × 30 cm.',
      specimenBasis: 'Spécimen type',
      facts: [['Dimensions de la figurine', '22,5 × 30 cm'], ['Genre', 'Atlasaurus'], ['Espèce', 'A. imelakei'], ['Longueur', '15,5 m'], ['Époque', 'Jurassique moyen'], ['Région', 'Afrique du Nord']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/atlasaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/atlasaurus',
    },
    giganotosaurus: {
      title: 'Giganotosaurus',
      scientific: 'Giganotosaurus carolinii',
      code: 'FIG 003 · Échelle 1:35',
      description: 'L’un des plus grands prédateurs terrestres connus. Au début du Crétacé supérieur en Argentine, il occupait le sommet de son écosystème aux côtés de titanosaures géants, d’ornithischiens de taille moyenne et de théropodes plus petits.',
      pageDescription: 'Cette reconstitution de l’un des plus grands prédateurs terrestres connus utilise l’holotype MUCPv-CH1 comme principale base anatomique et a été mise à l’échelle d’après le spécimen de plus grande taille MUCPv-95, connu par une mandibule incomplète. Elle conserve ainsi l’anatomie documentée par le spécimen le plus complet tout en intégrant les données indiquant de plus grandes dimensions corporelles. Le squelette, la musculature et les volumes extérieurs ont été reconstruits selon la méthode d’Eofauna fondée sur les données scientifiques. Le modèle final à l’échelle 1:35 représente un animal long de 12 à 13 mètres et mesure 38 × 11 cm.',
      pageDescriptionHtml: 'Cette reconstitution de l’un des plus grands prédateurs terrestres connus utilise l’holotype MUCPv-CH1 comme principale base anatomique et a été mise à l’échelle d’après le spécimen de plus grande taille MUCPv-95, connu par une mandibule incomplète. Elle conserve ainsi l’anatomie documentée par le spécimen le plus complet tout en intégrant les données indiquant de plus grandes dimensions corporelles. Le squelette, la musculature et les volumes extérieurs ont été reconstruits selon la méthode d’Eofauna fondée sur les données scientifiques. Le modèle final à l’échelle 1:35 représente un animal long de 12 à 13 mètres et mesure 38 × 11 cm.',
      specimenBasis: 'MUCPv-CH1 (mis à l’échelle d’après MUCPv-95)',
      facts: [['Dimensions de la figurine', '38 × 11 cm'], ['Genre', 'Giganotosaurus'], ['Espèce', 'G. carolinii'], ['Longueur', '12–13 m'], ['Époque', 'Début du Crétacé supérieur'], ['Région', 'Amérique du Sud']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/giganotosaurus',
    },
    'straight-tusked-elephant': {
      title: 'Éléphant antique',
      scientific: 'Palaeoloxodon antiquus',
      code: 'FIG 002 · Échelle 1:35',
      description: 'Il possédait de très longues défenses relativement droites et une musculature particulièrement puissante associée à une crête frontale marquée. Il s’agissait probablement de l’une des espèces d’éléphants les plus robustes connues, étroitement apparentée à l’Éléphant de forêt d’Afrique actuel.',
      pageDescription: 'L’Éléphant antique, Palaeoloxodon antiquus, était l’une des espèces d’éléphants les plus robustes connues et vivait en Europe au Pléistocène moyen et supérieur. La reconstitution d’Eofauna repose sur les spécimens 152-E9, 175-E23A et 175-E23B. Leur anatomie a déterminé le corps massif, les défenses très longues et relativement droites ainsi que la musculature particulièrement puissante associée à la crête frontale caractéristique. L’espèce est étroitement apparentée à l’Éléphant de forêt d’Afrique actuel. Le modèle scientifiquement fondé à l’échelle 1:35 représente une hauteur au garrot d’environ 4 mètres et mesure 12,5 × 24 cm.',
      pageDescriptionHtml: 'L’Éléphant antique, <em>Palaeoloxodon antiquus</em>, était l’une des espèces d’éléphants les plus robustes connues et vivait en Europe au Pléistocène moyen et supérieur. La reconstitution d’Eofauna repose sur les spécimens 152-E9, 175-E23A et 175-E23B. Leur anatomie a déterminé le corps massif, les défenses très longues et relativement droites ainsi que la musculature particulièrement puissante associée à la crête frontale caractéristique. L’espèce est étroitement apparentée à l’Éléphant de forêt d’Afrique actuel. Le modèle scientifiquement fondé à l’échelle 1:35 représente une hauteur au garrot d’environ 4 mètres et mesure 12,5 × 24 cm.',
      specimenBasis: '152-E9 / 175-E23A / 175-E23B',
      facts: [['Dimensions de la figurine', '12,5 × 24 cm'], ['Genre', 'Palaeoloxodon'], ['Espèce', 'P. antiquus'], ['Hauteur à l’épaule', '400–420 cm'], ['Époque', 'Pléistocène moyen–supérieur'], ['Région', 'Europe']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/straight-tusked-elephant',
    },
    'steppe-mammoth': {
      title: 'Mammouth des steppes',
      scientific: 'Mammuthus trogontherii',
      code: 'FIG 001 · Échelle 1:40',
      description: 'Le Mammouth des steppes fut le premier mammouth à développer un pelage dense en réponse aux conditions climatiques froides ; il possédait aussi une queue très courte. Il a précédé le célèbre mammouth laineux, mais atteignait une taille corporelle nettement supérieure.',
      pageDescription: 'Le Mammouth des steppes, Mammuthus trogontherii, a précédé le mammouth laineux et atteignait une masse corporelle nettement supérieure. La reconstitution repose sur MNHM PW1947/23, un spécimen exceptionnellement grand qui a déterminé les proportions du modèle. L’animal atteignait une hauteur au garrot estimée entre 4 et 4,5 mètres et présentait des adaptations au froid, notamment un pelage dense et une queue très courte. Ces caractères en font une étape importante de l’évolution des mammouths dans l’Eurasie du Pléistocène. Le modèle scientifiquement fondé à l’échelle 1:40 mesure 15,5 × 19 cm.',
      pageDescriptionHtml: 'Le Mammouth des steppes, <em>Mammuthus trogontherii</em>, a précédé le mammouth laineux et atteignait une masse corporelle nettement supérieure. La reconstitution repose sur MNHM PW1947/23, un spécimen exceptionnellement grand qui a déterminé les proportions du modèle. L’animal atteignait une hauteur au garrot estimée entre 4 et 4,5 mètres et présentait des adaptations au froid, notamment un pelage dense et une queue très courte. Ces caractères en font une étape importante de l’évolution des mammouths dans l’Eurasie du Pléistocène. Le modèle scientifiquement fondé à l’échelle 1:40 mesure 15,5 × 19 cm.',
      specimenBasis: 'MNHM PW1947/23 (le plus grand mammouth jamais découvert)',
      facts: [['Dimensions de la figurine', '15,5 × 19 cm'], ['Genre', 'Mammuthus'], ['Espèce', 'M. trogontherii'], ['Hauteur à l’épaule', '400–450 cm'], ['Époque', 'Pléistocène moyen–supérieur'], ['Région', 'Eurasie']],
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
        mainImage.alt = `Figurine Eofauna : : : ${data.title}, vue officielle ${resolvedIndex + 1}`;
        galleryLabel.textContent = `Photographie officielle · Vue ${resolvedIndex + 1} sur ${data.images.length}`;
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
      previousFigure?.setAttribute('aria-label', `Voir la figurine précédente : ${figureData[previousTrigger.dataset.figureId]?.title || 'figurine précédente'}`);
      nextFigure?.setAttribute('aria-label', `Voir la figurine suivante : ${figureData[nextTrigger.dataset.figureId]?.title || 'figurine suivante'}`);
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
      note.textContent = data.note || 'Cette figurine en PVC comprend une carte supplémentaire à collectionner ou à jouer.';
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
        if (term === 'Genre' || term === 'Espèce') dd.classList.add('is-taxonomic');
        item.append(dt, dd);
        return item;
      }));
      thumbs.replaceChildren(...data.images.map((image, index) => {
        const button = document.createElement('button');
        const thumbnail = document.createElement('img');
        button.className = 'figure-dialog__thumb';
        button.type = 'button';
        button.setAttribute('aria-label', `Afficher la vue ${index + 1} de ${data.title}`);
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
      galleryLabel.textContent = `Photographie officielle · Vue 1 sur ${data.images.length}`;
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
        zoomImage.alt = `Figurine Eofauna : : : ${activeFigure.title}, vue officielle ${resolvedIndex + 1}`;
        zoomCaption.textContent = `${activeFigure.scientific || activeFigure.title} · Vue ${resolvedIndex + 1} sur ${activeFigure.images.length} · Chargement…`;
      };
      zoomButton.addEventListener('click', () => {
        if (!mainImage.src) return;
        showZoomImage(activeImageIndex);
        zoomDialog.showModal();
      });
      zoomImage.addEventListener('load', () => {
        zoomCaption.textContent = `${activeFigure?.scientific || activeFigure?.title || 'Figurine'} · Vue ${activeImageIndex + 1} sur ${activeFigure?.images?.length || 1} · ${zoomImage.naturalWidth} × ${zoomImage.naturalHeight} px`;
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
        kicker: 'Publications Eofauna · Livres et recherche évaluée par les pairs',
        title: 'La science,<br><em>publiée.</em>',
        lede: 'Des études évaluées par les pairs aux ouvrages de référence richement illustrés, notre travail documente l’anatomie, l’évolution et les dimensions des animaux disparus.',
        primaryLabel: 'Découvrir les publications',
        primaryHref: pageHref('publications'),
        foot: 'Livres × articles évalués par les pairs × paléontologie',
        footLabel: 'Ouvrir les publications ↘',
        footHref: pageHref('publications'),
        showRelease: true,
        showFigureRelease: false,
      },
      {
        kicker: 'Figurines scientifiques Eofauna',
        title: 'La préhistoire,<br><em>reconstituée.</em>',
        lede: 'Nous transformons les données paléontologiques actuelles en figurines anatomiquement rigoureuses, en recherches et en expériences visuelles.',
        primaryLabel: 'Découvrir notre méthode',
        primaryHref: pageHref('method'),
        secondaryLabel: 'Voir toutes les figurines',
        secondaryHref: pageHref('figures'),
        foot: 'Science × anatomie × sculpture',
        footLabel: 'Découvrir le processus ↘',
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
