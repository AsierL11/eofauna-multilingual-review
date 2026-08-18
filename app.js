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
    const openLabel = button.getAttribute('aria-label') || 'Open menu';
    const closeLabel = openLabel.replace(/^Open\b/, 'Close');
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
        if (otherButton) otherButton.setAttribute('aria-label', otherButton.dataset.navOpenLabel || 'Open menu');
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
    const currentLanguage = document.documentElement.lang || 'en';
    const languageLabels = { en: 'EN', eu: 'EUS', pl: 'PL', de: 'DE', nl: 'NL', fr: 'FR', es: 'ES', it: 'IT', 'zh-Hans': 'ZH', zh: 'ZH' };
    currentLabel.textContent = languageLabels[currentLanguage] || 'EN';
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
    privacy: { title: 'Privacy Policy', template: '#legal-privacy' },
    cookies: { title: 'Cookie Policy', template: '#legal-cookies' },
    notice: { title: 'Legal Notice', template: '#legal-notice' },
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
      code: 'FIG 014 · Scale 1:35 · New 2026',
      description: 'Related to living rhinoceroses but with an external appearance more similar to an enormous horse, this gigantic Oligocene perissodactyl was among the largest land mammals. P. grangeri was likely the tallest and heaviest of the giant hornless rhinoceroses, yet also the most gracile.',
      descriptionHtml: 'Related to living rhinoceroses but with an external appearance more similar to an enormous horse, this gigantic Oligocene perissodactyl was among the largest land mammals. <em>P. grangeri</em> was likely the tallest and heaviest of the giant hornless rhinoceroses, yet also the most gracile.',
      pageDescription: 'Paraceratherium grangeri was a gigantic Oligocene perissodactyl related to living rhinoceroses and among the largest land mammals known. This reconstruction draws on AMNH 18650, AMNH 26387 and AMNH 26175, with the model scaled to AMNH 26175, the largest reported specimen. Their combined evidence informed the animal’s exceptional height, relatively gracile proportions and horse-like external profile. The resulting scientifically informed 1:35 scale model represents an animal with an estimated shoulder height of 4.4 metres. The finished figure measures 23 × 14 cm.',
      pageDescriptionHtml: '<em>Paraceratherium grangeri</em> was a gigantic Oligocene perissodactyl related to living rhinoceroses and among the largest land mammals known. This reconstruction draws on AMNH 18650, AMNH 26387 and AMNH 26175, with the model scaled to AMNH 26175, the largest reported specimen. Their combined evidence informed the animal’s exceptional height, relatively gracile proportions and horse-like external profile. The resulting scientifically informed 1:35 scale model represents an animal with an estimated shoulder height of 4.4 metres. The finished figure measures 23 × 14 cm.',
      specimenBasis: 'AMNH 18650; 26387 and 26175 (Scaled to AMNH 26175, the largest reported)',
      facts: [['Figure dimensions', '23 × 14 cm'], ['Genus', 'Paraceratherium'], ['Species', 'P. grangeri'], ['Shoulder height', '360–440 cm'], ['Epoch', 'Early Oligocene'], ['Place', 'East Asia']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/paraceratherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-3.jpg'],
    },
    'anancus-arvernensis': {
      title: 'Anancus',
      scientific: 'Anancus arvernensis',
      code: 'FIG 013 · Scale 1:35 · New 2026',
      description: 'A highly derived tetralophodont gomphothere with a tall, elephant-like cranial vault. Ranging across Europe from the Late Miocene to the Early Pleistocene, it is renowned for spectacular, nearly straight upper tusks reaching 3.7 metres, while completely lacking lower tusks.',
      pageDescription: 'Anancus arvernensis was a highly derived tetralophodont gomphothere that ranged across Europe from the Late Miocene to the Early Pleistocene. This reconstruction is based on IGF 319 and IGB 276, whose anatomy informed its tall elephant-like cranial vault, robust body and spectacular upper tusks. In the living animal these nearly straight tusks could reach approximately 3.7 metres, while lower tusks were completely absent. Produced as a scientifically informed 1:35 scale model, the Eofauna figure represents an animal with an estimated shoulder height of 2.35–2.8 metres and measures 21 × 8.5 cm.',
      pageDescriptionHtml: '<em>Anancus arvernensis</em> was a highly derived tetralophodont gomphothere that ranged across Europe from the Late Miocene to the Early Pleistocene. This reconstruction is based on IGF 319 and IGB 276, whose anatomy informed its tall elephant-like cranial vault, robust body and spectacular upper tusks. In the living animal these nearly straight tusks could reach approximately 3.7 metres, while lower tusks were completely absent. Produced as a scientifically informed 1:35 scale model, the Eofauna figure represents an animal with an estimated shoulder height of 2.35–2.8 metres and measures 21 × 8.5 cm.',
      specimenBasis: 'IGF 319 and IGB 276',
      facts: [['Figure dimensions', '21 × 8.5 cm'], ['Genus', 'Anancus'], ['Species', 'A. arvernensis'], ['Shoulder height', '235–280 cm'], ['Epoch', 'Late Miocene–Early Pleistocene'], ['Place', 'Europe']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/anancus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-3.jpg'],
    },
    'ankylosaurus-magniventris': {
      title: 'Ankylosaurus',
      scientific: 'Ankylosaurus magniventris',
      code: 'FIG 012 · Scale 1:35',
      description: 'It was not only the largest ankylosaurid, but also the largest of any known fully armoured dinosaur. Heavy osteoderms protected its body, while its massive tail club primarily served as a defensive weapon.',
      pageDescription: 'Ankylosaurus magniventris was the largest known ankylosaurid and one of the most heavily armoured dinosaurs. This reconstruction draws on AMNH 5214, which preserves the best-known skull and tail club for the genus, together with the larger skull CMN 8880. These complementary specimens informed the animal’s broad proportions, low stance, cranial shape, osteoderm arrangement and massive defensive tail. The armour was reconstructed as part of the animal’s anatomy rather than as surface decoration. Produced at 1:35 scale, the finished model measures 23 × 6 cm.',
      pageDescriptionHtml: '<em>Ankylosaurus magniventris</em> was the largest known ankylosaurid and one of the most heavily armoured dinosaurs. This reconstruction draws on AMNH 5214, which preserves the best-known skull and tail club for the genus, together with the larger skull CMN 8880. These complementary specimens informed the animal’s broad proportions, low stance, cranial shape, osteoderm arrangement and massive defensive tail. The armour was reconstructed as part of the animal’s anatomy rather than as surface decoration. Produced at 1:35 scale, the finished model measures 23 × 6 cm.',
      specimenBasis: 'AMNH 5214 and CMN 8880',
      facts: [['Figure dimensions', '23 × 6 cm'], ['Genus', 'Ankylosaurus'], ['Species', 'A. magniventris'], ['Length', '8.7 m'], ['Epoch', 'Upper Cretaceous'], ['Place', 'North America']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/ankylosaurus-magniventris',
    },
    'american-mastodon': {
      title: 'American mastodon',
      scientific: 'Mammut americanum',
      code: 'FIG 011 · Scale 1:35',
      description: 'In 1801, it became the first fossil vertebrate to be reconstructed and mounted for display in North America. It was one of the most massive and advanced mammutids; western populations have recently been recognised as Mammut pacificum.',
      descriptionHtml: 'In 1801, it became the first fossil vertebrate to be reconstructed and mounted for display in North America. It was one of the most massive and advanced mammutids; western populations have recently been recognised as <em>Mammut pacificum</em>.',
      pageDescription: 'The American mastodon, Mammut americanum, was one of the most massive and specialised members of the mammutid lineage. Eofauna’s reconstruction is based on ISM 71.3.261 and scaled to the largest Rancholabrean specimens, combining a well-documented anatomical reference with evidence for the species’ upper size range. Its proportions reflect the powerful body plan of this North American proboscidean, which lived from the Pliocene into the Pleistocene. Western populations have recently been recognised as Mammut pacificum. The finished scientifically informed 1:35 scale model measures 20 × 9.5 cm.',
      pageDescriptionHtml: 'The American mastodon, <em>Mammut americanum</em>, was one of the most massive and specialised members of the mammutid lineage. Eofauna’s reconstruction is based on ISM 71.3.261 and scaled to the largest Rancholabrean specimens, combining a well-documented anatomical reference with evidence for the species’ upper size range. Its proportions reflect the powerful body plan of this North American proboscidean, which lived from the Pliocene into the Pleistocene. Western populations have recently been recognised as <em>Mammut pacificum</em>. The finished scientifically informed 1:35 scale model measures 20 × 9.5 cm.',
      specimenBasis: 'ISM 71.3.261 (scaled to the largest Rancholabrean specimens)',
      facts: [['Figure dimensions', '20 × 9.5 cm'], ['Genus', 'Mammut'], ['Species', 'M. americanum'], ['Shoulder height', '270–320 cm'], ['Epoch', 'Pliocene–Pleistocene'], ['Place', 'North America']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/american-mastodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/american-mastodon',
    },
    'columbian-mammoth': {
      title: 'Columbian mammoth',
      scientific: 'Mammuthus columbi',
      code: 'FIG 010 · Scale 1:35',
      description: 'A large mammoth endemic to North America. Ancient DNA indicates that the Columbian mammoth arose through hybridisation between steppe and woolly mammoth lineages approximately 420,000 years ago.',
      pageDescription: 'The Columbian mammoth, Mammuthus columbi, was a large mammoth endemic to North America during the Middle and Late Pleistocene. This reconstruction uses DMNS 1359 as its principal anatomical basis and is scaled to the exceptionally large specimen UNSM 5-9-22, known as “Archie”. This approach combines the anatomy of the reference skeleton with evidence for the species’ greater body size, estimated at 3.7–4.2 metres at the shoulder. Ancient DNA indicates that Columbian mammoths originated through hybridisation between steppe and woolly mammoth lineages. The finished scientifically informed 1:35 scale model measures 21 × 12 cm.',
      pageDescriptionHtml: 'The Columbian mammoth, <em>Mammuthus columbi</em>, was a large mammoth endemic to North America during the Middle and Late Pleistocene. This reconstruction uses DMNS 1359 as its principal anatomical basis and is scaled to the exceptionally large specimen UNSM 5-9-22, known as “Archie”. This approach combines the anatomy of the reference skeleton with evidence for the species’ greater body size, estimated at 3.7–4.2 metres at the shoulder. Ancient DNA indicates that Columbian mammoths originated through hybridisation between steppe and woolly mammoth lineages. The finished scientifically informed 1:35 scale model measures 21 × 12 cm.',
      specimenBasis: 'DMNS 1359 (scaled to UNSM 5-9-22 “Archie”)',
      facts: [['Figure dimensions', '21 × 12 cm'], ['Genus', 'Mammuthus'], ['Species', 'M. columbi'], ['Shoulder height', '370–420 cm'], ['Epoch', 'Middle–Late Pleistocene'], ['Place', 'North America']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/columbian-mammoth',
    },
    'tyrannosaurus-sue': {
      title: 'Tyrannosaurus “Sue”',
      scientific: 'Tyrannosaurus imperator / rex',
      code: 'FIG 009 · Scale 1:35',
      description: 'One of the largest predators ever to walk the Earth. The reconstruction represents a primitive form of the genus that could potentially be classified as Tyrannosaurus imperator, although further evidence is required to establish its taxonomy.',
      descriptionHtml: 'One of the largest predators ever to walk the Earth. The reconstruction represents a primitive form of the genus that could potentially be classified as <em>Tyrannosaurus imperator</em>, although further evidence is required to establish its taxonomy.',
      pageDescription: 'One of the largest terrestrial predators ever known, this reconstruction is based on FMNH PR 2081, the exceptionally complete specimen known as SUE. Its skeletal proportions were carried through an evidence-led reconstruction of musculature, body volume and external form to create a 1:35 scale model measuring 33 × 13 cm. The figure represents a comparatively early form of the genus that has been proposed as Tyrannosaurus imperator, although that taxonomic interpretation remains debated. For this reason, Eofauna presents it cautiously as Tyrannosaurus imperator / rex rather than treating the proposed classification as settled.',
      pageDescriptionHtml: 'One of the largest terrestrial predators ever known, this reconstruction is based on FMNH PR 2081, the exceptionally complete specimen known as SUE. Its skeletal proportions were carried through an evidence-led reconstruction of musculature, body volume and external form to create a 1:35 scale model measuring 33 × 13 cm. The figure represents a comparatively early form of the genus that has been proposed as <em>Tyrannosaurus imperator</em>, although that taxonomic interpretation remains debated. For this reason, Eofauna presents it cautiously as <em>Tyrannosaurus imperator / rex</em> rather than treating the proposed classification as settled.',
      specimenBasis: 'FMNH PR 2081',
      facts: [['Figure dimensions', '33 × 13 cm'], ['Genus', 'Tyrannosaurus'], ['Species', 'T. imperator / rex'], ['Length', '12.5 m'], ['Epoch', 'Upper Cretaceous'], ['Place', 'North America']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/tyrannosaurus-sue',
    },
    konobelodon: {
      title: 'Konobelodon',
      scientific: 'Konobelodon atticus',
      code: 'FIG 008 · Scale 1:35',
      description: 'One of the largest and most advanced amebelodontids, representing the final European stage of the shovel-tusker lineage. It combined huge, straight upper tusks with enormous, dorsoventrally flattened mandibular tusks.',
      pageDescription: 'Konobelodon atticus was one of the largest and most specialised amebelodontids, representing the final European stage of the shovel-tusker lineage. Eofauna’s reconstruction is based on material from Pestszentlőrinc and reflects the animal’s distinctive combination of huge, relatively straight upper tusks and enormous dorsoventrally flattened tusks in the lower jaw. These defining structures were integrated into a complete body reconstruction representing an animal approximately 3.3 metres tall at the shoulder. The finished scientifically informed 1:35 scale model measures 23 × 11 cm.',
      pageDescriptionHtml: '<em>Konobelodon atticus</em> was one of the largest and most specialised amebelodontids, representing the final European stage of the shovel-tusker lineage. Eofauna’s reconstruction is based on material from Pestszentlőrinc and reflects the animal’s distinctive combination of huge, relatively straight upper tusks and enormous dorsoventrally flattened tusks in the lower jaw. These defining structures were integrated into a complete body reconstruction representing an animal approximately 3.3 metres tall at the shoulder. The finished scientifically informed 1:35 scale model measures 23 × 11 cm.',
      specimenBasis: 'Pestszentlörinc',
      facts: [['Figure dimensions', '23 × 11 cm'], ['Genus', 'Konobelodon'], ['Species', 'K. atticus'], ['Shoulder height', '330 cm'], ['Epoch', 'Late Miocene–Early Pliocene'], ['Place', 'Europe and probably North Africa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/konobelodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/konobelodon',
    },
    'diplodocus-carnegii': {
      title: 'Diplodocus',
      scientific: 'Diplodocus carnegii',
      code: 'FIG 007 · Scale 1:40',
      description: 'One of the most iconic sauropods, renowned for an exceptionally long tail of about 15.5 metres. This was the first figure developed from a three-dimensional musculoskeletal reconstruction published in a peer-reviewed scientific study.',
      descriptionHtml: 'One of the most iconic sauropods, renowned for an exceptionally long tail of about 15.5 metres. This was the first figure developed from a three-dimensional musculoskeletal reconstruction published in a <a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">peer-reviewed scientific study</a>.',
      pageDescription: 'Diplodocus carnegii is one of the most recognisable sauropods, characterised by an elongated body and an exceptional tail approximately 15.5 metres long. Eofauna’s reconstruction is based largely on the holotype CM 84 and was developed from a three-dimensional musculoskeletal reconstruction published in a peer-reviewed scientific study. The process progressed from a bone-by-bone skeletal model through musculature and body volume to the external form of the living animal. Representing a total body length of approximately 26 metres, this scientifically accurate 1:40 scale model measures 62 × 11 cm.',
      pageDescriptionHtml: '<em>Diplodocus carnegii</em> is one of the most recognisable sauropods, characterised by an elongated body and an exceptional tail approximately 15.5 metres long. Eofauna’s reconstruction is based largely on the holotype CM 84 and was developed from a three-dimensional musculoskeletal reconstruction published in a <a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">peer-reviewed scientific study</a>. The process progressed from a bone-by-bone skeletal model through musculature and body volume to the external form of the living animal. Representing a total body length of approximately 26 metres, this scientifically accurate 1:40 scale model measures 62 × 11 cm.',
      specimenBasis: 'Largely based on the holotype (CM 84)',
      facts: [['Figure dimensions', '62 × 11 cm'], ['Genus', 'Diplodocus'], ['Species', 'D. carnegii'], ['Length', '26 m'], ['Epoch', 'Late Jurassic'], ['Place', 'North America']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/diplodocus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/diplodocus-carnegii',
    },
    'triceratops-sp': {
      title: 'Triceratops',
      scientific: 'Triceratops sp.',
      scientificHtml: '<em>Triceratops</em> <span class="taxon-qualifier">sp.</span>',
      code: 'FIG 006 A/B · Scale 1:35',
      description: 'An unnamed species older than both T. horridus and T. prorsus, combining intermediate characteristics of those taxa. It had a short face, a very wide nasal horn, exceptionally developed brow horns and a relatively compact body.',
      descriptionHtml: 'An unnamed species older than both <em>T. horridus</em> and <em>T. prorsus</em>, combining intermediate characteristics of those taxa. It had a short face, a very wide nasal horn, exceptionally developed brow horns and a relatively compact body.',
      pageDescription: 'This figure represents an unnamed form of Triceratops combining characteristics associated with both T. horridus and T. prorsus. The reconstruction is based on MOR 3027 and UCMP 128561, with its overall dimensions scaled to UCMP 128561. Evidence from these specimens guided the short facial proportions, broad nasal horn, strongly developed brow horns and compact body. The result is a scientifically informed 1:35 scale model representing a distinctive morphology within the evolutionary history of Triceratops. The finished figure measures 13.5 × 20 cm.',
      pageDescriptionHtml: 'This figure represents an unnamed form of <em>Triceratops</em> combining characteristics associated with both <em>T. horridus</em> and <em>T. prorsus</em>. The reconstruction is based on MOR 3027 and UCMP 128561, with its overall dimensions scaled to UCMP 128561. Evidence from these specimens guided the short facial proportions, broad nasal horn, strongly developed brow horns and compact body. The result is a scientifically informed 1:35 scale model representing a distinctive morphology within the evolutionary history of <em>Triceratops</em>. The finished figure measures 13.5 × 20 cm.',
      specimenBasis: 'MOR 3027 and UCMP 128561 (scaled to UCMP 128561)',
      facts: [['Figure dimensions', '13.5 × 20 cm'], ['Genus', 'Triceratops'], ['Species', 'T. sp.'], ['Hip height', '300 cm'], ['Epoch', 'Upper Cretaceous'], ['Place', 'North America']],
      factsHtml: { Species: '<em>T.</em> <span class="taxon-qualifier">sp.</span>' },
      images: ['/eofauna-multilingual-review/assets/products/official-hires/triceratops.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/triceratops-sp',
      note: 'This PVC figure is available in two colour variants and includes a bonus collectible / playing card.',
    },
    deinotherium: {
      title: 'Deinotherium',
      scientific: 'Deinotherium giganteum',
      code: 'FIG 005 · Scale 1:35',
      description: 'One of the largest members of its family, it lived in Europe during the Late Miocene. Downcurved lower-jaw tusks, a relatively short trunk and several cursorial adaptations distinguished it from living elephants.',
      pageDescription: 'Deinotherium giganteum was one of the largest members of its family and inhabited Europe during the Middle and Late Miocene. This reconstruction is based on material from Kettlasbrunn and Eppelsheim, with evidence from these specimens guiding its tall proportions and anatomy. Unlike living elephants, Deinotherium carried its distinctive tusks in the lower jaw, curving downwards beneath a comparatively short trunk, and possessed several adaptations associated with a more cursorial body plan. The finished scientifically informed 1:35 scale model represents an animal approximately 3.7–4.1 metres tall at the shoulder and measures 13 × 20 cm.',
      pageDescriptionHtml: '<em>Deinotherium giganteum</em> was one of the largest members of its family and inhabited Europe during the Middle and Late Miocene. This reconstruction is based on material from Kettlasbrunn and Eppelsheim, with evidence from these specimens guiding its tall proportions and anatomy. Unlike living elephants, <em>Deinotherium</em> carried its distinctive tusks in the lower jaw, curving downwards beneath a comparatively short trunk, and possessed several adaptations associated with a more cursorial body plan. The finished scientifically informed 1:35 scale model represents an animal approximately 3.7–4.1 metres tall at the shoulder and measures 13 × 20 cm.',
      specimenBasis: 'Kettlasbrunn and Eppelsheim',
      facts: [['Figure dimensions', '13 × 20 cm'], ['Genus', 'Deinotherium'], ['Species', 'D. giganteum'], ['Shoulder height', '370–410 cm'], ['Epoch', 'Middle–Late Miocene'], ['Place', 'Europe']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/deinotherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/deinotherium',
    },
    atlasaurus: {
      title: 'Atlasaurus',
      scientific: 'Atlasaurus imelakei',
      code: 'FIG 004 · Scale 1:40',
      description: 'A primitive neosauropod known from a single, nearly complete skeleton found in Morocco. Its neck was unusually short relative to its body, while its well-proportioned, elongated limbs suggest greater speed than in most sauropods.',
      pageDescription: 'Atlasaurus imelakei was a primitive neosauropod from the Middle Jurassic of North Africa, known from a single, nearly complete skeleton discovered in Morocco. Eofauna’s reconstruction is grounded in this type specimen, which preserves the unusual proportions that distinguish the genus. Its neck was relatively short for a sauropod, while its well-proportioned and elongated limbs suggest greater locomotor capability than in many related forms. Representing an animal approximately 15.5 metres long, the finished scientifically informed 1:40 scale model measures 22.5 × 30 cm.',
      pageDescriptionHtml: '<em>Atlasaurus imelakei</em> was a primitive neosauropod from the Middle Jurassic of North Africa, known from a single, nearly complete skeleton discovered in Morocco. Eofauna’s reconstruction is grounded in this type specimen, which preserves the unusual proportions that distinguish the genus. Its neck was relatively short for a sauropod, while its well-proportioned and elongated limbs suggest greater locomotor capability than in many related forms. Representing an animal approximately 15.5 metres long, the finished scientifically informed 1:40 scale model measures 22.5 × 30 cm.',
      specimenBasis: 'Type specimen',
      facts: [['Figure dimensions', '22.5 × 30 cm'], ['Genus', 'Atlasaurus'], ['Species', 'A. imelakei'], ['Length', '15.5 m'], ['Epoch', 'Middle Jurassic'], ['Place', 'North Africa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/atlasaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/atlasaurus',
    },
    giganotosaurus: {
      title: 'Giganotosaurus',
      scientific: 'Giganotosaurus carolinii',
      code: 'FIG 003 · Scale 1:35',
      description: 'One of the largest terrestrial predators known. It roamed Argentina early in the Late Cretaceous alongside giant titanosaurs, medium-sized ornithischians and smaller theropods, occupying the apex of its ecosystem.',
      pageDescription: 'One of the largest terrestrial predators known, this reconstruction uses the holotype MUCPv-CH1 as its principal anatomical basis and is scaled to the larger individual MUCPv-95, known from an incomplete lower jaw. This approach preserves the anatomy documented by the more complete specimen while reflecting the evidence for a larger body size. The skeleton, musculature and external volumes were reconstructed through Eofauna’s evidence-led process. Representing an animal approximately 12–13 metres long, the finished 1:35 scale model measures 38 × 11 cm.',
      pageDescriptionHtml: 'One of the largest terrestrial predators known, this reconstruction uses the holotype MUCPv-CH1 as its principal anatomical basis and is scaled to the larger individual MUCPv-95, known from an incomplete lower jaw. This approach preserves the anatomy documented by the more complete specimen while reflecting the evidence for a larger body size. The skeleton, musculature and external volumes were reconstructed through Eofauna’s evidence-led process. Representing an animal approximately 12–13 metres long, the finished 1:35 scale model measures 38 × 11 cm.',
      specimenBasis: 'MUCPv-CH1 (scaled up to MUCPv-95)',
      facts: [['Figure dimensions', '38 × 11 cm'], ['Genus', 'Giganotosaurus'], ['Species', 'G. carolinii'], ['Length', '12–13 m'], ['Epoch', 'Early Late Cretaceous'], ['Place', 'South America']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/giganotosaurus',
    },
    'straight-tusked-elephant': {
      title: 'Straight-tusked elephant',
      scientific: 'Palaeoloxodon antiquus',
      code: 'FIG 002 · Scale 1:35',
      description: 'Characterised by very long, relatively straight tusks and extraordinarily developed muscles attached to a distinctive forehead crest. It was arguably the most robust elephant species known and is closely related to the living African forest elephant.',
      pageDescription: 'The straight-tusked elephant, Palaeoloxodon antiquus, was one of the most robust elephant species known and inhabited Europe during the Middle and Late Pleistocene. Eofauna’s reconstruction is based on specimens 152-E9, 175-E23A and 175-E23B. Their anatomy informed the animal’s massive body, very long and relatively straight tusks, and the extraordinarily developed musculature associated with its distinctive forehead crest. The species is closely related to the living African forest elephant. Representing an estimated shoulder height of 4 metres, the finished scientifically informed 1:35 scale model measures 12.5 × 24 cm.',
      pageDescriptionHtml: 'The straight-tusked elephant, <em>Palaeoloxodon antiquus</em>, was one of the most robust elephant species known and inhabited Europe during the Middle and Late Pleistocene. Eofauna’s reconstruction is based on specimens 152-E9, 175-E23A and 175-E23B. Their anatomy informed the animal’s massive body, very long and relatively straight tusks, and the extraordinarily developed musculature associated with its distinctive forehead crest. The species is closely related to the living African forest elephant. Representing an estimated shoulder height of 4 metres, the finished scientifically informed 1:35 scale model measures 12.5 × 24 cm.',
      specimenBasis: '152-E9 / 175-E23A / 175-E23B',
      facts: [['Figure dimensions', '12.5 × 24 cm'], ['Genus', 'Palaeoloxodon'], ['Species', 'P. antiquus'], ['Shoulder height', '400–420 cm'], ['Epoch', 'Middle–Late Pleistocene'], ['Place', 'Europe']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/straight-tusked-elephant',
    },
    'steppe-mammoth': {
      title: 'Steppe mammoth',
      scientific: 'Mammuthus trogontherii',
      code: 'FIG 001 · Scale 1:40',
      description: 'The steppe mammoth was the first mammoth to develop a dense coat in response to cold climatic conditions and also had a very short tail. It preceded the famous woolly mammoth, although it attained a substantially larger size.',
      pageDescription: 'The steppe mammoth, Mammuthus trogontherii, preceded the woolly mammoth and reached a substantially larger body size. This reconstruction is based on MNHM PW1947/23, an exceptionally large specimen used to establish the model’s proportions. The animal combined a shoulder height estimated at 4–4.5 metres with cold-adapted features including a dense coat and a very short tail. These traits distinguish it as an important stage in mammoth evolution across Pleistocene Eurasia. The finished scientifically informed 1:40 scale model measures 15.5 × 19 cm.',
      pageDescriptionHtml: 'The steppe mammoth, <em>Mammuthus trogontherii</em>, preceded the woolly mammoth and reached a substantially larger body size. This reconstruction is based on MNHM PW1947/23, an exceptionally large specimen used to establish the model’s proportions. The animal combined a shoulder height estimated at 4–4.5 metres with cold-adapted features including a dense coat and a very short tail. These traits distinguish it as an important stage in mammoth evolution across Pleistocene Eurasia. The finished scientifically informed 1:40 scale model measures 15.5 × 19 cm.',
      specimenBasis: 'MNHM PW1947/23 (the largest mammoth ever found)',
      facts: [['Figure dimensions', '15.5 × 19 cm'], ['Genus', 'Mammuthus'], ['Species', 'M. trogontherii'], ['Shoulder height', '400–450 cm'], ['Epoch', 'Middle–Late Pleistocene'], ['Place', 'Eurasia']],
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
        mainImage.alt = `${data.title}, official figure view ${resolvedIndex + 1}`;
        galleryLabel.textContent = `Official photography · View ${resolvedIndex + 1} of ${data.images.length}`;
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
      previousFigure?.setAttribute('aria-label', `View previous figure: ${figureData[previousTrigger.dataset.figureId]?.title || 'previous figure'}`);
      nextFigure?.setAttribute('aria-label', `View next figure: ${figureData[nextTrigger.dataset.figureId]?.title || 'next figure'}`);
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
      note.textContent = data.note || 'This PVC figure includes a bonus collectible / playing card.';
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
        if (term === 'Genus' || term === 'Species') dd.classList.add('is-taxonomic');
        item.append(dt, dd);
        return item;
      }));
      thumbs.replaceChildren(...data.images.map((image, index) => {
        const button = document.createElement('button');
        const thumbnail = document.createElement('img');
        button.className = 'figure-dialog__thumb';
        button.type = 'button';
        button.setAttribute('aria-label', `Show ${data.title} view ${index + 1}`);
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
      galleryLabel.textContent = `Official photography · View 1 of ${data.images.length}`;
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
        zoomImage.alt = `${activeFigure.title}, official figure view ${resolvedIndex + 1}`;
        zoomCaption.textContent = `${activeFigure.scientific || activeFigure.title} · View ${resolvedIndex + 1} of ${activeFigure.images.length} · Loading…`;
      };
      zoomButton.addEventListener('click', () => {
        if (!mainImage.src) return;
        showZoomImage(activeImageIndex);
        zoomDialog.showModal();
      });
      zoomImage.addEventListener('load', () => {
        zoomCaption.textContent = `${activeFigure?.scientific || activeFigure?.title || 'Figure'} · View ${activeImageIndex + 1} of ${activeFigure?.images?.length || 1} · ${zoomImage.naturalWidth} × ${zoomImage.naturalHeight} px`;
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
        kicker: 'Eofauna Publications · Books & Peer-reviewed Research',
        title: 'Science,<br><em>published.</em>',
        lede: 'From peer-reviewed studies to richly illustrated reference books, our work documents the anatomy, evolution and scale of extinct animals.',
        primaryLabel: 'Explore publications',
        primaryHref: pageHref('publications'),
        foot: 'Books × peer-reviewed articles × palaeontology',
        footLabel: 'Open publications ↘',
        footHref: pageHref('publications'),
        showRelease: true,
        showFigureRelease: false,
      },
      {
        kicker: 'Eofauna Scientific Figures',
        title: 'Prehistory,<br><em>reconstructed.</em>',
        lede: 'We turn current palaeontological evidence into anatomically rigorous figures, research and visual experiences.',
        primaryLabel: 'Explore our method',
        primaryHref: pageHref('method'),
        secondaryLabel: 'View all figures',
        secondaryHref: pageHref('figures'),
        foot: 'Science × anatomy × sculpture',
        footLabel: 'Explore the process ↘',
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
