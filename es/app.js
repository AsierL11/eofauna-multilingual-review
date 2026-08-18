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
    const openLabel = button.getAttribute('aria-label') || 'Abrir menú';
    const closeLabel = openLabel.replace(/^Abrir\b/, 'Cerrar');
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
        if (otherButton) otherButton.setAttribute('aria-label', otherButton.dataset.navOpenLabel || 'Abrir menú');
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
    const currentLanguage = document.documentElement.lang || 'es';
    const languageLabels = { en: 'EN', eu: 'EUS', pl: 'PL', de: 'DE', nl: 'NL', fr: 'FR', es: 'ES', it: 'IT', 'zh-Hans': 'ZH', zh: 'ZH' };
    currentLabel.textContent = languageLabels[currentLanguage] || 'ES';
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
    privacy: { title: 'Política de privacidad', template: '#legal-privacy' },
    cookies: { title: 'Política de cookies', template: '#legal-cookies' },
    notice: { title: 'Aviso legal', template: '#legal-notice' },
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
      code: 'FIG 014 · Escala 1:35 · Novedad 2026',
      description: 'Este gigantesco perisodáctilo del Oligoceno, emparentado con los rinocerontes actuales pero con un aspecto externo más parecido al de un enorme caballo, fue uno de los mayores mamíferos terrestres. P. grangeri probablemente fue el más alto y pesado de los rinocerontes gigantes sin cuernos y, al mismo tiempo, el de constitución más grácil.',
      descriptionHtml: 'Este gigantesco perisodáctilo del Oligoceno, emparentado con los rinocerontes actuales pero con un aspecto externo más parecido al de un enorme caballo, fue uno de los mayores mamíferos terrestres. <em>P. grangeri</em> probablemente fue el más alto y pesado de los rinocerontes gigantes sin cuernos y, al mismo tiempo, el de constitución más grácil.',
      pageDescription: 'Paraceratherium grangeri fue un perisodáctilo gigantesco del Oligoceno, emparentado con los rinocerontes actuales y uno de los mayores mamíferos terrestres conocidos. Esta reconstrucción se basa en AMNH 18650, AMNH 26387 y AMNH 26175, y el modelo está escalado a AMNH 26175, el mayor ejemplar documentado. Los datos combinados de estos ejemplares permitieron determinar su extraordinaria altura, sus proporciones relativamente gráciles y su perfil externo semejante al de un caballo. El modelo a escala 1:35, fundamentado científicamente, representa un animal con una altura a la cruz estimada de 4,4 metros. La figura terminada mide 23 × 14 cm.',
      pageDescriptionHtml: '<em>Paraceratherium grangeri</em> fue un perisodáctilo gigantesco del Oligoceno, emparentado con los rinocerontes actuales y uno de los mayores mamíferos terrestres conocidos. Esta reconstrucción se basa en AMNH 18650, AMNH 26387 y AMNH 26175, y el modelo está escalado a AMNH 26175, el mayor ejemplar documentado. Los datos combinados de estos ejemplares permitieron determinar su extraordinaria altura, sus proporciones relativamente gráciles y su perfil externo semejante al de un caballo. El modelo a escala 1:35, fundamentado científicamente, representa un animal con una altura a la cruz estimada de 4,4 metros. La figura terminada mide 23 × 14 cm.',
      specimenBasis: 'AMNH 18650, AMNH 26387 y AMNH 26175 (escalado a AMNH 26175, el mayor ejemplar documentado)',
      facts: [['Dimensiones de la figura', '23 × 14 cm'], ['Género', 'Paraceratherium'], ['Especie', 'P. grangeri'], ['Altura a la cruz', '360–440 cm'], ['Época', 'Oligoceno temprano'], ['Procedencia', 'Asia oriental']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/paraceratherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-3.jpg'],
    },
    'anancus-arvernensis': {
      title: 'Anancus',
      scientific: 'Anancus arvernensis',
      code: 'FIG 013 · Escala 1:35 · Novedad 2026',
      description: 'Gonfoterio tetralofodonte muy derivado, con una alta bóveda craneal semejante a la de los elefantes. Se extendió por Europa desde el Mioceno tardío hasta el Pleistoceno temprano y destaca por sus espectaculares colmillos superiores casi rectos, que alcanzaban 3,7 metros, mientras carecía por completo de colmillos inferiores.',
      pageDescription: 'Anancus arvernensis fue un gonfoterio tetralofodonte muy derivado que se extendió por Europa desde el Mioceno tardío hasta el Pleistoceno temprano. Esta reconstrucción se basa en IGF 319 e IGB 276, cuya anatomía definió su alta bóveda craneal semejante a la de los elefantes, su cuerpo robusto y sus espectaculares colmillos superiores. En vida, estos colmillos casi rectos podían alcanzar unos 3,7 metros, mientras que los inferiores estaban completamente ausentes. La figura de Eofauna, un modelo a escala 1:35 fundamentado científicamente, representa un animal con una altura a la cruz estimada de 2,35–2,8 metros y mide 21 × 8,5 cm.',
      pageDescriptionHtml: '<em>Anancus arvernensis</em> fue un gonfoterio tetralofodonte muy derivado que se extendió por Europa desde el Mioceno tardío hasta el Pleistoceno temprano. Esta reconstrucción se basa en IGF 319 e IGB 276, cuya anatomía definió su alta bóveda craneal semejante a la de los elefantes, su cuerpo robusto y sus espectaculares colmillos superiores. En vida, estos colmillos casi rectos podían alcanzar unos 3,7 metros, mientras que los inferiores estaban completamente ausentes. La figura de Eofauna, un modelo a escala 1:35 fundamentado científicamente, representa un animal con una altura a la cruz estimada de 2,35–2,8 metros y mide 21 × 8,5 cm.',
      specimenBasis: 'IGF 319 e IGB 276',
      facts: [['Dimensiones de la figura', '21 × 8,5 cm'], ['Género', 'Anancus'], ['Especie', 'A. arvernensis'], ['Altura a la cruz', '235–280 cm'], ['Época', 'Mioceno tardío–Pleistoceno temprano'], ['Procedencia', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/anancus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-3.jpg'],
    },
    'ankylosaurus-magniventris': {
      title: 'Ankylosaurus',
      scientific: 'Ankylosaurus magniventris',
      code: 'FIG 012 · Escala 1:35',
      description: 'No solo fue el mayor anquilosáurido, sino también el mayor dinosaurio completamente acorazado conocido. Pesados osteodermos protegían su cuerpo, mientras que su enorme maza caudal servía principalmente como arma defensiva.',
      pageDescription: 'Ankylosaurus magniventris fue el mayor anquilosáurido conocido y uno de los dinosaurios más fuertemente acorazados. Esta reconstrucción se basa en AMNH 5214, que conserva el cráneo y los elementos de la maza caudal mejor conocidos del género, junto con el cráneo de mayor tamaño CMN 8880. Estos ejemplares complementarios definieron las proporciones anchas del animal, su postura baja, la forma del cráneo, la disposición de los osteodermos y su enorme cola defensiva. La armadura se reconstruyó como parte de la anatomía del animal, no como mera decoración superficial. El modelo terminado, producido a escala 1:35, mide 23 × 6 cm.',
      pageDescriptionHtml: '<em>Ankylosaurus magniventris</em> fue el mayor anquilosáurido conocido y uno de los dinosaurios más fuertemente acorazados. Esta reconstrucción se basa en AMNH 5214, que conserva el cráneo y los elementos de la maza caudal mejor conocidos del género, junto con el cráneo de mayor tamaño CMN 8880. Estos ejemplares complementarios definieron las proporciones anchas del animal, su postura baja, la forma del cráneo, la disposición de los osteodermos y su enorme cola defensiva. La armadura se reconstruyó como parte de la anatomía del animal, no como mera decoración superficial. El modelo terminado, producido a escala 1:35, mide 23 × 6 cm.',
      specimenBasis: 'AMNH 5214 y CMN 8880',
      facts: [['Dimensiones de la figura', '23 × 6 cm'], ['Género', 'Ankylosaurus'], ['Especie', 'A. magniventris'], ['Longitud', '8,7 m'], ['Época', 'Cretácico superior'], ['Procedencia', 'Norteamérica']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/ankylosaurus-magniventris',
    },
    'american-mastodon': {
      title: 'Mastodonte americano',
      scientific: 'Mammut americanum',
      code: 'FIG 011 · Escala 1:35',
      description: 'En 1801 se convirtió en el primer vertebrado fósil reconstruido y montado para su exhibición en Norteamérica. Fue uno de los mamútidos más robustos y avanzados; las poblaciones occidentales se han reconocido recientemente como Mammut pacificum.',
      descriptionHtml: 'En 1801 se convirtió en el primer vertebrado fósil reconstruido y montado para su exhibición en Norteamérica. Fue uno de los mamútidos más robustos y avanzados; las poblaciones occidentales se han reconocido recientemente como <em>Mammut pacificum</em>.',
      pageDescription: 'El mastodonte americano, Mammut americanum, fue uno de los miembros más robustos y especializados del linaje de los mamútidos. La reconstrucción de Eofauna se basa en ISM 71.3.261 y está escalada a los mayores ejemplares rancholabreanos, combinando una referencia anatómica bien documentada con los datos sobre el límite superior de tamaño de la especie. Sus proporciones reflejan el potente plan corporal de este proboscídeo norteamericano, que vivió desde el Plioceno hasta el Pleistoceno. Las poblaciones occidentales se han reconocido recientemente como Mammut pacificum. El modelo terminado a escala 1:35, fundamentado científicamente, mide 20 × 9,5 cm.',
      pageDescriptionHtml: 'El mastodonte americano, <em>Mammut americanum</em>, fue uno de los miembros más robustos y especializados del linaje de los mamútidos. La reconstrucción de Eofauna se basa en ISM 71.3.261 y está escalada a los mayores ejemplares rancholabreanos, combinando una referencia anatómica bien documentada con los datos sobre el límite superior de tamaño de la especie. Sus proporciones reflejan el potente plan corporal de este proboscídeo norteamericano, que vivió desde el Plioceno hasta el Pleistoceno. Las poblaciones occidentales se han reconocido recientemente como <em>Mammut pacificum</em>. El modelo terminado a escala 1:35, fundamentado científicamente, mide 20 × 9,5 cm.',
      specimenBasis: 'ISM 71.3.261 (escalado a los mayores ejemplares rancholabreanos)',
      facts: [['Dimensiones de la figura', '20 × 9,5 cm'], ['Género', 'Mammut'], ['Especie', 'M. americanum'], ['Altura a la cruz', '270–320 cm'], ['Época', 'Plioceno–Pleistoceno'], ['Procedencia', 'Norteamérica']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/american-mastodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/american-mastodon',
    },
    'columbian-mammoth': {
      title: 'Mamut colombino',
      scientific: 'Mammuthus columbi',
      code: 'FIG 010 · Escala 1:35',
      description: 'Un gran mamut endémico de Norteamérica. El ADN antiguo indica que el mamut colombino surgió mediante la hibridación de los linajes del mamut de la estepa y del mamut lanudo hace aproximadamente 420.000 años.',
      pageDescription: 'El mamut colombino, Mammuthus columbi, fue un gran mamut endémico de Norteamérica durante el Pleistoceno medio y tardío. Esta reconstrucción utiliza DMNS 1359 como principal referencia anatómica y está escalada al ejemplar excepcionalmente grande UNSM 5-9-22, conocido como «Archie». Este enfoque combina la anatomía del esqueleto de referencia con los datos sobre un mayor tamaño corporal en la especie, estimado entre 3,7 y 4,2 metros a la cruz. El ADN antiguo indica que los mamuts colombinos surgieron por hibridación entre los linajes del mamut de la estepa y el mamut lanudo. El modelo terminado a escala 1:35, fundamentado científicamente, mide 21 × 12 cm.',
      pageDescriptionHtml: 'El mamut colombino, <em>Mammuthus columbi</em>, fue un gran mamut endémico de Norteamérica durante el Pleistoceno medio y tardío. Esta reconstrucción utiliza DMNS 1359 como principal referencia anatómica y está escalada al ejemplar excepcionalmente grande UNSM 5-9-22, conocido como «Archie». Este enfoque combina la anatomía del esqueleto de referencia con los datos sobre un mayor tamaño corporal en la especie, estimado entre 3,7 y 4,2 metros a la cruz. El ADN antiguo indica que los mamuts colombinos surgieron por hibridación entre los linajes del mamut de la estepa y el mamut lanudo. El modelo terminado a escala 1:35, fundamentado científicamente, mide 21 × 12 cm.',
      specimenBasis: 'DMNS 1359 (escalado a UNSM 5-9-22, «Archie»)',
      facts: [['Dimensiones de la figura', '21 × 12 cm'], ['Género', 'Mammuthus'], ['Especie', 'M. columbi'], ['Altura a la cruz', '370–420 cm'], ['Época', 'Pleistoceno medio–tardío'], ['Procedencia', 'Norteamérica']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/columbian-mammoth',
    },
    'tyrannosaurus-sue': {
      title: 'Tyrannosaurus «Sue»',
      scientific: 'Tyrannosaurus imperator / rex',
      code: 'FIG 009 · Escala 1:35',
      description: 'Uno de los mayores depredadores que han pisado la Tierra. La reconstrucción representa una forma primitiva del género que podría clasificarse como Tyrannosaurus imperator, aunque se necesitan más datos para establecer su taxonomía.',
      descriptionHtml: 'Uno de los mayores depredadores que han pisado la Tierra. La reconstrucción representa una forma primitiva del género que podría clasificarse como <em>Tyrannosaurus imperator</em>, aunque se necesitan más datos para establecer su taxonomía.',
      pageDescription: 'Uno de los mayores depredadores terrestres conocidos, esta reconstrucción se basa en FMNH PR 2081, el ejemplar excepcionalmente completo conocido como SUE. Sus proporciones esqueléticas se trasladaron a una reconstrucción de la musculatura, el volumen corporal y la forma externa fundamentada científicamente para crear un modelo a escala 1:35 que mide 33 × 13 cm. La figura representa una forma comparativamente temprana del género que se ha propuesto como Tyrannosaurus imperator, aunque esta interpretación taxonómica sigue siendo objeto de debate. Por ello, Eofauna la presenta con cautela como Tyrannosaurus imperator / rex, sin tratar la clasificación propuesta como una cuestión resuelta.',
      pageDescriptionHtml: 'Uno de los mayores depredadores terrestres conocidos, esta reconstrucción se basa en FMNH PR 2081, el ejemplar excepcionalmente completo conocido como SUE. Sus proporciones esqueléticas se trasladaron a una reconstrucción de la musculatura, el volumen corporal y la forma externa fundamentada científicamente para crear un modelo a escala 1:35 que mide 33 × 13 cm. La figura representa una forma comparativamente temprana del género que se ha propuesto como <em>Tyrannosaurus imperator</em>, aunque esta interpretación taxonómica sigue siendo objeto de debate. Por ello, Eofauna la presenta con cautela como <em>Tyrannosaurus imperator / rex</em>, sin tratar la clasificación propuesta como una cuestión resuelta.',
      specimenBasis: 'FMNH PR 2081',
      facts: [['Dimensiones de la figura', '33 × 13 cm'], ['Género', 'Tyrannosaurus'], ['Especie', 'T. imperator / rex'], ['Longitud', '12,5 m'], ['Época', 'Cretácico superior'], ['Procedencia', 'Norteamérica']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/tyrannosaurus-sue',
    },
    konobelodon: {
      title: 'Konobelodon',
      scientific: 'Konobelodon atticus',
      code: 'FIG 008 · Escala 1:35',
      description: 'Uno de los amebelodóntidos de mayor tamaño y más avanzados, representante de la etapa europea final del linaje de los proboscídeos con colmillos en pala. Combinaba enormes colmillos superiores rectos con gigantescos colmillos mandibulares aplanados dorsoventralmente.',
      pageDescription: 'Konobelodon atticus fue uno de los amebelodóntidos de mayor tamaño y más especializados, y representa la etapa europea final del linaje de los proboscídeos con colmillos en pala. La reconstrucción de Eofauna se basa en material de Pestszentlőrinc y refleja la particular combinación del animal: enormes colmillos superiores relativamente rectos y gigantescos colmillos mandibulares aplanados dorsoventralmente. Estas estructuras distintivas se integraron en una reconstrucción corporal completa que representa un animal de aproximadamente 3,3 metros de altura a la cruz. El modelo terminado a escala 1:35, fundamentado científicamente, mide 23 × 11 cm.',
      pageDescriptionHtml: '<em>Konobelodon atticus</em> fue uno de los amebelodóntidos de mayor tamaño y más especializados, y representa la etapa europea final del linaje de los proboscídeos con colmillos en pala. La reconstrucción de Eofauna se basa en material de Pestszentlőrinc y refleja la particular combinación del animal: enormes colmillos superiores relativamente rectos y gigantescos colmillos mandibulares aplanados dorsoventralmente. Estas estructuras distintivas se integraron en una reconstrucción corporal completa que representa un animal de aproximadamente 3,3 metros de altura a la cruz. El modelo terminado a escala 1:35, fundamentado científicamente, mide 23 × 11 cm.',
      specimenBasis: 'Pestszentlőrinc',
      facts: [['Dimensiones de la figura', '23 × 11 cm'], ['Género', 'Konobelodon'], ['Especie', 'K. atticus'], ['Altura a la cruz', '330 cm'], ['Época', 'Mioceno tardío–Plioceno temprano'], ['Procedencia', 'Europa y, probablemente, el norte de África']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/konobelodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/konobelodon',
    },
    'diplodocus-carnegii': {
      title: 'Diplodocus',
      scientific: 'Diplodocus carnegii',
      code: 'FIG 007 · Escala 1:40',
      description: 'Uno de los saurópodos más emblemáticos, conocido por una cola excepcionalmente larga de unos 15,5 metros. Fue la primera figura desarrollada a partir de una reconstrucción musculoesquelética tridimensional publicada en un estudio científico revisado por pares.',
      descriptionHtml: 'Uno de los saurópodos más emblemáticos, conocido por una cola excepcionalmente larga de unos 15,5 metros. Fue la primera figura desarrollada a partir de una reconstrucción musculoesquelética tridimensional publicada en un <a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">estudio científico revisado por pares</a>.',
      pageDescription: 'Diplodocus carnegii es uno de los saurópodos más reconocibles, caracterizado por un cuerpo alargado y una cola excepcional de unos 15,5 metros. La reconstrucción de Eofauna se basa principalmente en el holotipo CM 84 y se desarrolló a partir de una reconstrucción musculoesquelética tridimensional publicada en un estudio científico revisado por pares. El proceso avanzó desde un modelo esquelético hueso a hueso, pasando por la musculatura y el volumen corporal, hasta la forma externa del animal en vida. Este modelo científicamente riguroso a escala 1:40 representa una longitud corporal total de unos 26 metros y mide 62 × 11 cm.',
      pageDescriptionHtml: '<em>Diplodocus carnegii</em> es uno de los saurópodos más reconocibles, caracterizado por un cuerpo alargado y una cola excepcional de unos 15,5 metros. La reconstrucción de Eofauna se basa principalmente en el holotipo CM 84 y se desarrolló a partir de una reconstrucción musculoesquelética tridimensional publicada en un <a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">estudio científico revisado por pares</a>. El proceso avanzó desde un modelo esquelético hueso a hueso, pasando por la musculatura y el volumen corporal, hasta la forma externa del animal en vida. Este modelo científicamente riguroso a escala 1:40 representa una longitud corporal total de unos 26 metros y mide 62 × 11 cm.',
      specimenBasis: 'Basada principalmente en el holotipo (CM 84)',
      facts: [['Dimensiones de la figura', '62 × 11 cm'], ['Género', 'Diplodocus'], ['Especie', 'D. carnegii'], ['Longitud', '26 m'], ['Época', 'Jurásico tardío'], ['Procedencia', 'Norteamérica']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/diplodocus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/diplodocus-carnegii',
    },
    'triceratops-sp': {
      title: 'Triceratops',
      scientific: 'Triceratops sp.',
      scientificHtml: '<em>Triceratops</em> <span class="taxon-qualifier">sp.</span>',
      code: 'FIG 006 A/B · Escala 1:35',
      description: 'Una especie no nombrada, anterior tanto a T. horridus como a T. prorsus, que combina características intermedias de ambos taxones. Tenía el rostro corto, un cuerno nasal muy ancho, cuernos supraorbitales excepcionalmente desarrollados y un cuerpo relativamente compacto.',
      descriptionHtml: 'Una especie no nombrada, anterior tanto a <em>T. horridus</em> como a <em>T. prorsus</em>, que combina características intermedias de ambos taxones. Tenía el rostro corto, un cuerno nasal muy ancho, cuernos supraorbitales excepcionalmente desarrollados y un cuerpo relativamente compacto.',
      pageDescription: 'Esta figura representa una forma no nombrada de Triceratops que combina características asociadas tanto con T. horridus como con T. prorsus. La reconstrucción se basa en MOR 3027 y UCMP 128561, y sus dimensiones generales están escaladas a UCMP 128561. Los datos de estos ejemplares guiaron las proporciones cortas del rostro, el ancho cuerno nasal, los cuernos supraorbitales muy desarrollados y el cuerpo compacto. El resultado es un modelo a escala 1:35 fundamentado científicamente que representa una morfología distintiva dentro de la historia evolutiva de Triceratops. La figura terminada mide 13,5 × 20 cm.',
      pageDescriptionHtml: 'Esta figura representa una forma no nombrada de <em>Triceratops</em> que combina características asociadas tanto con <em>T. horridus</em> como con <em>T. prorsus</em>. La reconstrucción se basa en MOR 3027 y UCMP 128561, y sus dimensiones generales están escaladas a UCMP 128561. Los datos de estos ejemplares guiaron las proporciones cortas del rostro, el ancho cuerno nasal, los cuernos supraorbitales muy desarrollados y el cuerpo compacto. El resultado es un modelo a escala 1:35 fundamentado científicamente que representa una morfología distintiva dentro de la historia evolutiva de <em>Triceratops</em>. La figura terminada mide 13,5 × 20 cm.',
      specimenBasis: 'MOR 3027 y UCMP 128561 (escalado a UCMP 128561)',
      facts: [['Dimensiones de la figura', '13,5 × 20 cm'], ['Género', 'Triceratops'], ['Especie', 'T. sp.'], ['Altura a la cadera', '300 cm'], ['Época', 'Cretácico superior'], ['Procedencia', 'Norteamérica']],
      factsHtml: { 'Especie': '<em>T.</em> <span class="taxon-qualifier">sp.</span>' },
      images: ['/eofauna-multilingual-review/assets/products/official-hires/triceratops.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/triceratops-sp',
      note: 'Esta figura de PVC está disponible en dos variantes de color e incluye una tarjeta adicional coleccionable o de juego.',
    },
    deinotherium: {
      title: 'Deinotherium',
      scientific: 'Deinotherium giganteum',
      code: 'FIG 005 · Escala 1:35',
      description: 'Uno de los miembros de mayor tamaño de su familia, vivió en Europa durante el Mioceno tardío. Los colmillos curvados hacia abajo de la mandíbula inferior, una trompa relativamente corta y varias adaptaciones cursoriales lo diferenciaban de los elefantes actuales.',
      pageDescription: 'Deinotherium giganteum fue uno de los miembros de mayor tamaño de su familia y habitó Europa durante el Mioceno medio y tardío. Esta reconstrucción se basa en material de Kettlasbrunn y Eppelsheim, cuyos datos permitieron determinar su gran tamaño, sus proporciones y su anatomía. A diferencia de los elefantes actuales, Deinotherium llevaba sus característicos colmillos en la mandíbula inferior, curvados hacia abajo bajo una trompa comparativamente corta, y presentaba varias adaptaciones asociadas a un plan corporal más cursorial. El modelo terminado a escala 1:35, fundamentado científicamente, representa un animal de aproximadamente 3,7–4,1 metros de altura a la cruz y mide 13 × 20 cm.',
      pageDescriptionHtml: '<em>Deinotherium giganteum</em> fue uno de los miembros de mayor tamaño de su familia y habitó Europa durante el Mioceno medio y tardío. Esta reconstrucción se basa en material de Kettlasbrunn y Eppelsheim, cuyos datos permitieron determinar su gran tamaño, sus proporciones y su anatomía. A diferencia de los elefantes actuales, <em>Deinotherium</em> llevaba sus característicos colmillos en la mandíbula inferior, curvados hacia abajo bajo una trompa comparativamente corta, y presentaba varias adaptaciones asociadas a un plan corporal más cursorial. El modelo terminado a escala 1:35, fundamentado científicamente, representa un animal de aproximadamente 3,7–4,1 metros de altura a la cruz y mide 13 × 20 cm.',
      specimenBasis: 'Kettlasbrunn y Eppelsheim',
      facts: [['Dimensiones de la figura', '13 × 20 cm'], ['Género', 'Deinotherium'], ['Especie', 'D. giganteum'], ['Altura a la cruz', '370–410 cm'], ['Época', 'Mioceno medio–tardío'], ['Procedencia', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/deinotherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/deinotherium',
    },
    atlasaurus: {
      title: 'Atlasaurus',
      scientific: 'Atlasaurus imelakei',
      code: 'FIG 004 · Escala 1:40',
      description: 'Neosaurópodo primitivo conocido por un único esqueleto casi completo hallado en Marruecos. Su cuello era inusualmente corto respecto al cuerpo, mientras que sus extremidades alargadas y bien proporcionadas sugieren una velocidad superior a la de la mayoría de los saurópodos.',
      pageDescription: 'Atlasaurus imelakei fue un neosaurópodo primitivo del Jurásico medio del norte de África, conocido por un único esqueleto casi completo descubierto en Marruecos. La reconstrucción de Eofauna se fundamenta en este ejemplar tipo, que conserva las proporciones inusuales que distinguen al género. Su cuello era relativamente corto para un saurópodo, mientras que sus extremidades alargadas y bien proporcionadas sugieren una velocidad superior a la de muchas formas emparentadas. El modelo terminado a escala 1:40, fundamentado científicamente, representa un animal de unos 15,5 metros de longitud y mide 22,5 × 30 cm.',
      pageDescriptionHtml: '<em>Atlasaurus imelakei</em> fue un neosaurópodo primitivo del Jurásico medio del norte de África, conocido por un único esqueleto casi completo descubierto en Marruecos. La reconstrucción de Eofauna se fundamenta en este ejemplar tipo, que conserva las proporciones inusuales que distinguen al género. Su cuello era relativamente corto para un saurópodo, mientras que sus extremidades alargadas y bien proporcionadas sugieren una velocidad superior a la de muchas formas emparentadas. El modelo terminado a escala 1:40, fundamentado científicamente, representa un animal de unos 15,5 metros de longitud y mide 22,5 × 30 cm.',
      specimenBasis: 'Ejemplar tipo',
      facts: [['Dimensiones de la figura', '22,5 × 30 cm'], ['Género', 'Atlasaurus'], ['Especie', 'A. imelakei'], ['Longitud', '15,5 m'], ['Época', 'Jurásico medio'], ['Procedencia', 'Norte de África']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/atlasaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/atlasaurus',
    },
    giganotosaurus: {
      title: 'Giganotosaurus',
      scientific: 'Giganotosaurus carolinii',
      code: 'FIG 003 · Escala 1:35',
      description: 'Uno de los mayores depredadores terrestres conocidos. Recorrió Argentina al inicio del Cretácico superior junto con titanosaurios gigantes, ornitisquios de tamaño medio y terópodos más pequeños, ocupando la cima de su ecosistema.',
      pageDescription: 'Uno de los mayores depredadores terrestres conocidos, esta reconstrucción utiliza el holotipo MUCPv-CH1 como principal base anatómica y está escalada al individuo de mayor tamaño MUCPv-95, conocido por una mandíbula inferior incompleta. Este enfoque conserva la anatomía documentada por el ejemplar más completo y refleja al mismo tiempo los datos sobre un mayor tamaño corporal. El esqueleto, la musculatura y los volúmenes externos se reconstruyeron mediante el proceso científicamente fundamentado de Eofauna. El modelo terminado a escala 1:35 representa un animal de unos 12–13 metros de longitud y mide 38 × 11 cm.',
      pageDescriptionHtml: 'Uno de los mayores depredadores terrestres conocidos, esta reconstrucción utiliza el holotipo MUCPv-CH1 como principal base anatómica y está escalada al individuo de mayor tamaño MUCPv-95, conocido por una mandíbula inferior incompleta. Este enfoque conserva la anatomía documentada por el ejemplar más completo y refleja al mismo tiempo los datos sobre un mayor tamaño corporal. El esqueleto, la musculatura y los volúmenes externos se reconstruyeron mediante el proceso científicamente fundamentado de Eofauna. El modelo terminado a escala 1:35 representa un animal de unos 12–13 metros de longitud y mide 38 × 11 cm.',
      specimenBasis: 'MUCPv-CH1 (escalado al ejemplar MUCPv-95)',
      facts: [['Dimensiones de la figura', '38 × 11 cm'], ['Género', 'Giganotosaurus'], ['Especie', 'G. carolinii'], ['Longitud', '12–13 m'], ['Época', 'inicio del Cretácico superior'], ['Procedencia', 'Sudamérica']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/giganotosaurus',
    },
    'straight-tusked-elephant': {
      title: 'Elefante de colmillos rectos',
      scientific: 'Palaeoloxodon antiquus',
      code: 'FIG 002 · Escala 1:35',
      description: 'Se caracterizaba por colmillos muy largos y relativamente rectos y por una musculatura extraordinariamente desarrollada, unida a una característica cresta frontal. Probablemente fue una de las especies de elefantes más robustas conocidas y está estrechamente emparentada con el actual elefante africano de bosque.',
      pageDescription: 'El elefante de colmillos rectos, Palaeoloxodon antiquus, fue una de las especies de elefantes más robustas conocidas y habitó Europa durante el Pleistoceno medio y tardío. La reconstrucción de Eofauna se basa en los ejemplares 152-E9, 175-E23A y 175-E23B. Su anatomía definió el cuerpo macizo del animal, sus colmillos muy largos y relativamente rectos y la extraordinaria musculatura asociada a su característica cresta frontal. La especie está estrechamente emparentada con el actual elefante africano de bosque. El modelo terminado a escala 1:35, fundamentado científicamente, representa una altura a la cruz estimada de 4 metros y mide 12,5 × 24 cm.',
      pageDescriptionHtml: 'El elefante de colmillos rectos, <em>Palaeoloxodon antiquus</em>, fue una de las especies de elefantes más robustas conocidas y habitó Europa durante el Pleistoceno medio y tardío. La reconstrucción de Eofauna se basa en los ejemplares 152-E9, 175-E23A y 175-E23B. Su anatomía definió el cuerpo macizo del animal, sus colmillos muy largos y relativamente rectos y la extraordinaria musculatura asociada a su característica cresta frontal. La especie está estrechamente emparentada con el actual elefante africano de bosque. El modelo terminado a escala 1:35, fundamentado científicamente, representa una altura a la cruz estimada de 4 metros y mide 12,5 × 24 cm.',
      specimenBasis: '152-E9 / 175-E23A / 175-E23B',
      facts: [['Dimensiones de la figura', '12,5 × 24 cm'], ['Género', 'Palaeoloxodon'], ['Especie', 'P. antiquus'], ['Altura a la cruz', '400–420 cm'], ['Época', 'Pleistoceno medio–tardío'], ['Procedencia', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/straight-tusked-elephant',
    },
    'steppe-mammoth': {
      title: 'Mamut de la estepa',
      scientific: 'Mammuthus trogontherii',
      code: 'FIG 001 · Escala 1:40',
      description: 'El mamut de la estepa fue el primer mamut en desarrollar un pelaje denso como respuesta a condiciones climáticas frías y también tenía una cola muy corta. Precedió al conocido mamut lanudo, aunque alcanzó un tamaño considerablemente mayor.',
      pageDescription: 'El mamut de la estepa, Mammuthus trogontherii, precedió al mamut lanudo y alcanzó un tamaño corporal considerablemente mayor. Esta reconstrucción se basa en MNHM PW1947/23, un ejemplar excepcionalmente grande utilizado para establecer las proporciones del modelo. El animal combinaba una altura a la cruz estimada de 4–4,5 metros con adaptaciones al frío, como un pelaje denso y una cola muy corta. Estos rasgos lo distinguen como una etapa importante de la evolución de los mamuts en la Eurasia pleistocena. El modelo terminado a escala 1:40, fundamentado científicamente, mide 15,5 × 19 cm.',
      pageDescriptionHtml: 'El mamut de la estepa, <em>Mammuthus trogontherii</em>, precedió al mamut lanudo y alcanzó un tamaño corporal considerablemente mayor. Esta reconstrucción se basa en MNHM PW1947/23, un ejemplar excepcionalmente grande utilizado para establecer las proporciones del modelo. El animal combinaba una altura a la cruz estimada de 4–4,5 metros con adaptaciones al frío, como un pelaje denso y una cola muy corta. Estos rasgos lo distinguen como una etapa importante de la evolución de los mamuts en la Eurasia pleistocena. El modelo terminado a escala 1:40, fundamentado científicamente, mide 15,5 × 19 cm.',
      specimenBasis: 'MNHM PW1947/23 (el mamut de mayor tamaño hallado hasta la fecha)',
      facts: [['Dimensiones de la figura', '15,5 × 19 cm'], ['Género', 'Mammuthus'], ['Especie', 'M. trogontherii'], ['Altura a la cruz', '400–450 cm'], ['Época', 'Pleistoceno medio–tardío'], ['Procedencia', 'Eurasia']],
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
        mainImage.alt = `${data.title}, vista oficial ${resolvedIndex + 1} de la figura`;
        galleryLabel.textContent = `Fotografía oficial · Vista ${resolvedIndex + 1} de ${data.images.length}`;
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
      previousFigure?.setAttribute('aria-label', `Ver la figura anterior: ${figureData[previousTrigger.dataset.figureId]?.title || 'figura anterior'}`);
      nextFigure?.setAttribute('aria-label', `Ver la figura siguiente: ${figureData[nextTrigger.dataset.figureId]?.title || 'figura siguiente'}`);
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
      note.textContent = data.note || 'Esta figura de PVC incluye una tarjeta adicional coleccionable o de juego.';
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
        if (term === 'Género' || term === 'Especie') dd.classList.add('is-taxonomic');
        item.append(dt, dd);
        return item;
      }));
      thumbs.replaceChildren(...data.images.map((image, index) => {
        const button = document.createElement('button');
        const thumbnail = document.createElement('img');
        button.className = 'figure-dialog__thumb';
        button.type = 'button';
        button.setAttribute('aria-label', `Mostrar vista ${index + 1} de ${data.title}`);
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
      galleryLabel.textContent = `Fotografía oficial · Vista 1 de ${data.images.length}`;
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
        zoomImage.alt = `${activeFigure.title}, vista oficial ${resolvedIndex + 1} de la figura`;
        zoomCaption.textContent = `${activeFigure.scientific || activeFigure.title} · Vista ${resolvedIndex + 1} de ${activeFigure.images.length} · Cargando…`;
      };
      zoomButton.addEventListener('click', () => {
        if (!mainImage.src) return;
        showZoomImage(activeImageIndex);
        zoomDialog.showModal();
      });
      zoomImage.addEventListener('load', () => {
        zoomCaption.textContent = `${activeFigure?.scientific || activeFigure?.title || 'Figura'} · Vista ${activeImageIndex + 1} de ${activeFigure?.images?.length || 1} · ${zoomImage.naturalWidth} × ${zoomImage.naturalHeight} px`;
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
        kicker: 'Publicaciones Eofauna · Libros e investigación revisada por pares',
        title: 'Ciencia,<br><em>publicada.</em>',
        lede: 'Desde estudios revisados por pares hasta libros de referencia exquisitamente ilustrados, nuestro trabajo documenta la anatomía, la evolución y las dimensiones de los animales extintos.',
        primaryLabel: 'Explorar publicaciones',
        primaryHref: pageHref('publications'),
        foot: 'Libros × artículos revisados por pares × paleontología',
        footLabel: 'Abrir publicaciones ↘',
        footHref: pageHref('publications'),
        showRelease: true,
        showFigureRelease: false,
      },
      {
        kicker: 'Figuras científicas Eofauna',
        title: 'Prehistoria,<br><em>reconstruida.</em>',
        lede: 'Transformamos las evidencias paleontológicas actuales en figuras anatómicamente rigurosas, investigación y experiencias visuales.',
        primaryLabel: 'Explorar nuestro método',
        primaryHref: pageHref('method'),
        secondaryLabel: 'Ver todas las figuras',
        secondaryHref: pageHref('figures'),
        foot: 'Ciencia × anatomía × escultura',
        footLabel: 'Explorar el proceso ↘',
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
