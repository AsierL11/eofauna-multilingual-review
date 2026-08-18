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
    const openLabel = button.getAttribute('aria-label') || 'Otwórz menu';
    const closeLabel = openLabel.replace(/^Otwórz\b/, 'Zamknij');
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
        if (otherButton) otherButton.setAttribute('aria-label', otherButton.dataset.navOpenLabel || 'Otwórz menu');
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
    const currentLanguage = document.documentElement.lang || 'pl';
    const languageLabels = { en: 'EN', eu: 'EUS', pl: 'PL', de: 'DE', nl: 'NL', fr: 'FR', es: 'ES', it: 'IT', 'zh-Hans': 'ZH', zh: 'ZH' };
    currentLabel.textContent = languageLabels[currentLanguage] || 'PL';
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
    privacy: { title: 'Polityka prywatności', template: '#legal-privacy' },
    cookies: { title: 'Polityka plików cookie', template: '#legal-cookies' },
    notice: { title: 'Nota prawna', template: '#legal-notice' },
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
      code: 'FIG 014 · Skala 1:35 · Nowość 2026',
      description: 'Ten gigantyczny oligoceński nieparzystokopytny, spokrewniony ze współczesnymi nosorożcami, ale o wyglądzie zewnętrznym bardziej przypominającym ogromnego konia, był jednym z największych ssaków lądowych. P. grangeri był prawdopodobnie najwyższym i najcięższym z gigantycznych bezrogich nosorożców, a jednocześnie najbardziej smukłym.',
      descriptionHtml: 'Ten gigantyczny oligoceński nieparzystokopytny, spokrewniony ze współczesnymi nosorożcami, ale o wyglądzie zewnętrznym bardziej przypominającym ogromnego konia, był jednym z największych ssaków lądowych. <em>P. grangeri</em> był prawdopodobnie najwyższym i najcięższym z gigantycznych bezrogich nosorożców, a jednocześnie najbardziej smukłym.',
      pageDescription: 'Paraceratherium grangeri był gigantycznym nieparzystokopytnym z oligocenu, spokrewnionym ze współczesnymi nosorożcami i jednym z największych znanych ssaków lądowych. Ta rekonstrukcja oparta jest na AMNH 18650, AMNH 26387 i AMNH 26175, a model jest skalowany do AMNH 26175, największego udokumentowanego okazu. Połączone dane z tych okazów określiły jego niezwykłą wysokość, stosunkowo smukłe proporcje i koński profil. Opracowany naukowo model w skali 1:35 przedstawia zwierzę o szacowanej wysokości w kłębie wynoszącej 4,4 metra. Gotowa figurka ma wymiary 23 × 14 cm.',
      pageDescriptionHtml: '<em>Paraceratherium grangeri</em> był gigantycznym nieparzystokopytnym z oligocenu, spokrewnionym ze współczesnymi nosorożcami i jednym z największych znanych ssaków lądowych. Ta rekonstrukcja oparta jest na AMNH 18650, AMNH 26387 i AMNH 26175, a model jest skalowany do AMNH 26175, największego udokumentowanego okazu. Połączone dane z tych okazów określiły jego niezwykłą wysokość, stosunkowo smukłe proporcje i koński profil. Opracowany naukowo model w skali 1:35 przedstawia zwierzę o szacowanej wysokości w kłębie wynoszącej 4,4 metra. Gotowa figurka ma wymiary 23 × 14 cm.',
      specimenBasis: 'AMNH 18650, 26387 i 26175 (przeskalowane do AMNH 26175, największego opisanego okazu)',
      facts: [['Wymiary figurki', '23 × 14 cm'], ['Rodzaj', 'Paraceratherium'], ['Gatunek', 'P. grangeri'], ['Wysokość w kłębie', '360–440 cm'], ['Epoka', 'Wczesny oligocen'], ['Miejsce', 'Azja Wschodnia']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/paraceratherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-3.jpg'],
    },
    'anancus-arvernensis': {
      title: 'Anancus',
      scientific: 'Anancus arvernensis',
      code: 'FIG 013 · Skala 1:35 · Nowość 2026',
      description: 'Silnie wyspecjalizowany gomfoter tetralofodontyczny o wysokim sklepieniu czaszki przypominającym słoniowe. Występował w Europie od późnego miocenu do wczesnego plejstocenu i wyróżniał się niemal prostymi górnymi ciosami, które mogły osiągać 3,7 metra długości; dolnych ciosów nie miał.',
      pageDescription: 'Anancus arvernensis był silnie wyspecjalizowanym gomfoterem tetralofodontycznym, występującym w Europie od późnego miocenu do wczesnego plejstocenu. Rekonstrukcja opiera się na IGF 319 i IGB 276; ich anatomia wyznaczyła wysokie sklepienie czaszki przypominające słoniowe, masywną budowę ciała i imponujące górne ciosy. Za życia te niemal proste ciosy mogły osiągać około 3,7 metra długości, natomiast dolnych ciosów nie było. Opracowana naukowo figurka Eofauny w skali 1:35 przedstawia zwierzę o wysokości 2,35–2,8 metra w kłębie i ma wymiary 21 × 8,5 cm.',
      pageDescriptionHtml: '<em>Anancus arvernensis</em> był silnie wyspecjalizowanym gomfoterem tetralofodontycznym, występującym w Europie od późnego miocenu do wczesnego plejstocenu. Rekonstrukcja opiera się na IGF 319 i IGB 276; ich anatomia wyznaczyła wysokie sklepienie czaszki przypominające słoniowe, masywną budowę ciała i imponujące górne ciosy. Za życia te niemal proste ciosy mogły osiągać około 3,7 metra długości, natomiast dolnych ciosów nie było. Opracowana naukowo figurka Eofauny w skali 1:35 przedstawia zwierzę o wysokości 2,35–2,8 metra w kłębie i ma wymiary 21 × 8,5 cm.',
      specimenBasis: 'IGF 319 i IGB 276',
      facts: [['Wymiary figurki', '21 × 8,5 cm'], ['Rodzaj', 'Anancus'], ['Gatunek', 'A. arvernensis'], ['Wysokość w kłębie', '235–280 cm'], ['Epoka', 'Późny miocen–wczesny plejstocen'], ['Miejsce', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/anancus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-3.jpg'],
    },
    'ankylosaurus-magniventris': {
      title: 'Ankylosaurus',
      scientific: 'Ankylosaurus magniventris',
      code: 'FIG 012 · Skala 1:35',
      description: 'Był to nie tylko największy ankylozaur, ale także największy znany dinozaur w pełni opancerzony. Ciężkie osteodermy chroniły jego ciało, a ogromna buława ogonowa służyła głównie jako broń obronna.',
      pageDescription: 'Ankylosaurus magniventris był największym znanym ankylozaurydem i jednym z najsilniej opancerzonych dinozaurów. Rekonstrukcja opiera się na AMNH 5214 — okazie zachowującym najlepiej poznane dla tego rodzaju czaszkę i elementy buławy ogonowej — uzupełnionym większą czaszką CMN 8880. Te uzupełniające się okazy wyznaczyły szerokie proporcje zwierzęcia, niską postawę, kształt czaszki, układ osteoderm i potężną broń ogonową. Pancerz zrekonstruowano jako część anatomii, a nie jedynie dekorację powierzchni. Model w skali 1:35 ma wymiary 23 × 6 cm.',
      pageDescriptionHtml: '<em>Ankylosaurus magniventris</em> był największym znanym ankylozaurydem i jednym z najsilniej opancerzonych dinozaurów. Rekonstrukcja opiera się na AMNH 5214 — okazie zachowującym najlepiej poznane dla tego rodzaju czaszkę i elementy buławy ogonowej — uzupełnionym większą czaszką CMN 8880. Te uzupełniające się okazy wyznaczyły szerokie proporcje zwierzęcia, niską postawę, kształt czaszki, układ osteoderm i potężną broń ogonową. Pancerz zrekonstruowano jako część anatomii, a nie jedynie dekorację powierzchni. Model w skali 1:35 ma wymiary 23 × 6 cm.',
      specimenBasis: 'AMNH 5214 i CMN 8880',
      facts: [['Wymiary figurki', '23 × 6 cm'], ['Rodzaj', 'Ankylosaurus'], ['Gatunek', 'A. magniventris'], ['Długość', '8,7 m'], ['Epoka', 'Górna kreda'], ['Miejsce', 'Ameryka Północna']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/ankylosaurus-magniventris',
    },
    'american-mastodon': {
      title: 'Mastodont amerykański',
      scientific: 'Mammut americanum',
      code: 'FIG 011 · Skala 1:35',
      description: 'W 1801 roku stał się pierwszym kopalnym kręgowcem zrekonstruowanym i zmontowanym na potrzeby ekspozycji w Ameryce Północnej. Należał do najbardziej masywnych i wyspecjalizowanych mastodontowatych; zachodnie populacje zostały niedawno rozpoznane jako Mammut pacificum.',
      descriptionHtml: 'W 1801 roku stał się pierwszym kopalnym kręgowcem zrekonstruowanym i zmontowanym na potrzeby ekspozycji w Ameryce Północnej. Należał do najbardziej masywnych i wyspecjalizowanych mastodontowatych; zachodnie populacje zostały niedawno rozpoznane jako <em>Mammut pacificum</em>.',
      pageDescription: 'Mastodont amerykański, Mammut americanum, należał do najbardziej masywnych i wyspecjalizowanych przedstawicieli rodziny Mammutidae. Rekonstrukcja Eofauny opiera się na ISM 71.3.261 i została przeskalowana do największych okazów ranczolabreńskich, łącząc dobrze udokumentowaną referencję anatomiczną z danymi o górnej granicy rozmiarów gatunku. Proporcje oddają potężną budowę tego północnoamerykańskiego trąbowca, żyjącego od pliocenu do plejstocenu. Zachodnie populacje zostały niedawno rozpoznane jako Mammut pacificum. Opracowany naukowo model w skali 1:35 ma wymiary 20 × 9,5 cm.',
      pageDescriptionHtml: 'Mastodont amerykański, <em>Mammut americanum</em>, należał do najbardziej masywnych i wyspecjalizowanych przedstawicieli rodziny Mammutidae. Rekonstrukcja Eofauny opiera się na ISM 71.3.261 i została przeskalowana do największych okazów ranczolabreńskich, łącząc dobrze udokumentowaną referencję anatomiczną z danymi o górnej granicy rozmiarów gatunku. Proporcje oddają potężną budowę tego północnoamerykańskiego trąbowca, żyjącego od pliocenu do plejstocenu. Zachodnie populacje zostały niedawno rozpoznane jako <em>Mammut pacificum</em>. Opracowany naukowo model w skali 1:35 ma wymiary 20 × 9,5 cm.',
      specimenBasis: 'ISM 71.3.261 (przeskalowany do największych okazów ranczolabreńskich)',
      facts: [['Wymiary figurki', '20 × 9,5 cm'], ['Rodzaj', 'Mammut'], ['Gatunek', 'M. americanum'], ['Wysokość w kłębie', '270–320 cm'], ['Epoka', 'Pliocen–plejstocen'], ['Miejsce', 'Ameryka Północna']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/american-mastodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/american-mastodon',
    },
    'columbian-mammoth': {
      title: 'Mamut kolumbijski',
      scientific: 'Mammuthus columbi',
      code: 'FIG 010 · Skala 1:35',
      description: 'Duży mamut endemiczny dla Ameryki Północnej. Analizy dawnego DNA wskazują, że mamut kolumbijski powstał około 420 000 lat temu w wyniku hybrydyzacji linii mamuta stepowego i mamuta włochatego.',
      pageDescription: 'Mamut kolumbijski, Mammuthus columbi, był dużym mamutem endemicznym dla Ameryki Północnej w środkowym i późnym plejstocenie. Rekonstrukcja wykorzystuje DMNS 1359 jako główną referencję anatomiczną i została przeskalowana do wyjątkowo dużego okazu UNSM 5-9-22, znanego jako „Archie”. Podejście to łączy anatomię szkieletu referencyjnego z danymi o większych rozmiarach ciała gatunku, którego wysokość w kłębie szacuje się na 3,7–4,2 metra. Analizy dawnego DNA wskazują, że mamut kolumbijski powstał w wyniku hybrydyzacji linii mamuta stepowego i mamuta włochatego. Opracowany naukowo model w skali 1:35 ma wymiary 21 × 12 cm.',
      pageDescriptionHtml: 'Mamut kolumbijski, <em>Mammuthus columbi</em>, był dużym mamutem endemicznym dla Ameryki Północnej w środkowym i późnym plejstocenie. Rekonstrukcja wykorzystuje DMNS 1359 jako główną referencję anatomiczną i została przeskalowana do wyjątkowo dużego okazu UNSM 5-9-22, znanego jako „Archie”. Podejście to łączy anatomię szkieletu referencyjnego z danymi o większych rozmiarach ciała gatunku, którego wysokość w kłębie szacuje się na 3,7–4,2 metra. Analizy dawnego DNA wskazują, że mamut kolumbijski powstał w wyniku hybrydyzacji linii mamuta stepowego i mamuta włochatego. Opracowany naukowo model w skali 1:35 ma wymiary 21 × 12 cm.',
      specimenBasis: 'DMNS 1359 (przeskalowany do UNSM 5-9-22 „Archie”)',
      facts: [['Wymiary figurki', '21 × 12 cm'], ['Rodzaj', 'Mammuthus'], ['Gatunek', 'M. columbi'], ['Wysokość w kłębie', '370–420 cm'], ['Epoka', 'Środkowy–późny plejstocen'], ['Miejsce', 'Ameryka Północna']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/columbian-mammoth',
    },
    'tyrannosaurus-sue': {
      title: 'Tyrannosaurus „Sue”',
      scientific: 'Tyrannosaurus imperator / rex',
      code: 'FIG 009 · Skala 1:35',
      description: 'Jeden z największych drapieżników lądowych w dziejach. Rekonstrukcja przedstawia wczesną formę rodzaju, którą można klasyfikować jako Tyrannosaurus imperator, choć do ustalenia jej taksonomii potrzeba dalszych dowodów.',
      descriptionHtml: 'Jeden z największych drapieżników lądowych w dziejach. Rekonstrukcja przedstawia wczesną formę rodzaju, którą można klasyfikować jako <em>Tyrannosaurus imperator</em>, choć do ustalenia jej taksonomii potrzeba dalszych dowodów.',
      pageDescription: 'Ta rekonstrukcja jednego z największych znanych drapieżników lądowych opiera się na FMNH PR 2081, wyjątkowo kompletnym okazie znanym jako SUE. Proporcje szkieletu przełożono na opartą na danych naukowych rekonstrukcję mięśni, objętości ciała i wyglądu zewnętrznego, tworząc model w skali 1:35 o wymiarach 33 × 13 cm. Figurka przedstawia stosunkowo wczesną formę rodzaju, dla której zaproponowano nazwę Tyrannosaurus imperator, choć ta interpretacja taksonomiczna pozostaje przedmiotem dyskusji. Dlatego Eofauna ostrożnie przedstawia ją jako Tyrannosaurus imperator / rex, nie uznając proponowanej klasyfikacji za rozstrzygniętą.',
      pageDescriptionHtml: 'Ta rekonstrukcja jednego z największych znanych drapieżników lądowych opiera się na FMNH PR 2081, wyjątkowo kompletnym okazie znanym jako SUE. Proporcje szkieletu przełożono na opartą na danych naukowych rekonstrukcję mięśni, objętości ciała i wyglądu zewnętrznego, tworząc model w skali 1:35 o wymiarach 33 × 13 cm. Figurka przedstawia stosunkowo wczesną formę rodzaju, dla której zaproponowano nazwę <em>Tyrannosaurus imperator</em>, choć ta interpretacja taksonomiczna pozostaje przedmiotem dyskusji. Dlatego Eofauna ostrożnie przedstawia ją jako <em>Tyrannosaurus imperator / rex</em>, nie uznając proponowanej klasyfikacji za rozstrzygniętą.',
      specimenBasis: 'FMNH PR 2081',
      facts: [['Wymiary figurki', '33 × 13 cm'], ['Rodzaj', 'Tyrannosaurus'], ['Gatunek', 'T. imperator / rex'], ['Długość', '12,5 m'], ['Epoka', 'Górna kreda'], ['Miejsce', 'Ameryka Północna']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/tyrannosaurus-sue',
    },
    konobelodon: {
      title: 'Konobelodon',
      scientific: 'Konobelodon atticus',
      code: 'FIG 008 · Skala 1:35',
      description: 'Jeden z największych i najbardziej wyspecjalizowanych amebelodontydów, reprezentujący końcowy europejski etap linii trąbowców o łopatowatych ciosach. Łączył olbrzymie, proste ciosy górne z potężnymi ciosami żuchwowymi spłaszczonymi grzbietowo-brzusznie.',
      pageDescription: 'Konobelodon atticus był jednym z największych i najbardziej wyspecjalizowanych amebelodontydów oraz reprezentował końcowy europejski etap linii trąbowców o łopatowatych ciosach. Rekonstrukcja Eofauny opiera się na materiale z Pestszentlőrinc i odzwierciedla niezwykłe połączenie olbrzymich, stosunkowo prostych ciosów górnych z potężnymi ciosami żuchwowymi spłaszczonymi grzbietowo-brzusznie. Struktury te włączono do pełnej rekonstrukcji zwierzęcia o wysokości około 3,3 metra w kłębie. Opracowany naukowo model w skali 1:35 ma wymiary 23 × 11 cm.',
      pageDescriptionHtml: '<em>Konobelodon atticus</em> był jednym z największych i najbardziej wyspecjalizowanych amebelodontydów oraz reprezentował końcowy europejski etap linii trąbowców o łopatowatych ciosach. Rekonstrukcja Eofauny opiera się na materiale z Pestszentlőrinc i odzwierciedla niezwykłe połączenie olbrzymich, stosunkowo prostych ciosów górnych z potężnymi ciosami żuchwowymi spłaszczonymi grzbietowo-brzusznie. Struktury te włączono do pełnej rekonstrukcji zwierzęcia o wysokości około 3,3 metra w kłębie. Opracowany naukowo model w skali 1:35 ma wymiary 23 × 11 cm.',
      specimenBasis: 'Pestszentlőrinc',
      facts: [['Wymiary figurki', '23 × 11 cm'], ['Rodzaj', 'Konobelodon'], ['Gatunek', 'K. atticus'], ['Wysokość w kłębie', '330 cm'], ['Epoka', 'późny miocen–wczesny pliocen'], ['Miejsce', 'Europa i prawdopodobnie Afryka Północna']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/konobelodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/konobelodon',
    },
    'diplodocus-carnegii': {
      title: 'Diplodocus',
      scientific: 'Diplodocus carnegii',
      code: 'FIG 007 · Skala 1:40',
      description: 'Jeden z najbardziej rozpoznawalnych zauropodów, znany z wyjątkowo długiego ogona o długości około 15,5 metra. Była to pierwsza figurka opracowana na podstawie trójwymiarowej rekonstrukcji układu mięśniowo-szkieletowego, opublikowana w recenzowanym badaniu naukowym.',
      descriptionHtml: 'Jeden z najbardziej rozpoznawalnych zauropodów, znany z wyjątkowo długiego ogona o długości około 15,5 metra. Była to pierwsza figurka opracowana na podstawie trójwymiarowej rekonstrukcji układu mięśniowo-szkieletowego, opublikowana w <a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">recenzowanym badaniu naukowym</a>.',
      pageDescription: 'Diplodocus carnegii to jeden z najbardziej rozpoznawalnych zauropodów, charakteryzujący się wydłużonym ciałem i wyjątkowym ogonem o długości około 15,5 metra. Rekonstrukcja Eofauny opiera się przede wszystkim na holotypie CM 84 i została opracowana na podstawie trójwymiarowej rekonstrukcji układu mięśniowo-szkieletowego opublikowanej w recenzowanym badaniu naukowym. Proces przebiegał od modelu szkieletu kość po kości, poprzez muskulaturę i objętość ciała, aż do zewnętrznej formy zwierzęcia za życia. Ten naukowo precyzyjny model w skali 1:40 przedstawia całkowitą długość ciała wynoszącą około 26 metrów i ma wymiary 62 × 11 cm.',
      pageDescriptionHtml: '<em>Diplodocus carnegii</em> to jeden z najbardziej rozpoznawalnych zauropodów, charakteryzujący się wydłużonym ciałem i wyjątkowym ogonem o długości około 15,5 metra. Rekonstrukcja Eofauny opiera się przede wszystkim na holotypie CM 84 i została opracowana na podstawie trójwymiarowej rekonstrukcji układu mięśniowo-szkieletowego opublikowanej w <a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">recenzowanym badaniu naukowym</a>. Proces przebiegał od modelu szkieletu kość po kości, poprzez muskulaturę i objętość ciała, aż do zewnętrznej formy zwierzęcia za życia. Ten naukowo precyzyjny model w skali 1:40 przedstawia całkowitą długość ciała wynoszącą około 26 metrów i ma wymiary 62 × 11 cm.',
      specimenBasis: 'W dużej mierze oparty na holotypie (CM 84)',
      facts: [['Wymiary figurki', '62 × 11 cm'], ['Rodzaj', 'Diplodocus'], ['Gatunek', 'D. carnegii'], ['Długość', '26 m'], ['Epoka', 'Późna jura'], ['Miejsce', 'Ameryka Północna']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/diplodocus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/diplodocus-carnegii',
    },
    'triceratops-sp': {
      title: 'Triceratops',
      scientific: 'Triceratops sp.',
      scientificHtml: '<em>Triceratops</em> <span class="taxon-qualifier">sp.</span>',
      code: 'FIG 006 A/B · Skala 1:35',
      description: 'Nienazwany gatunek, poprzedzający zarówno T. horridus, jak i T. prorsus, łączący cechy pośrednie obu taksonów. Miał krótki pysk, bardzo szeroki róg nosowy, wyjątkowo dobrze rozwinięte rogi nadoczodołowe i stosunkowo zwartą budowę ciała.',
      descriptionHtml: 'Nienazwany gatunek, poprzedzający zarówno <em>T. horridus</em>, jak i <em>T. prorsus</em>, łączący cechy pośrednie obu taksonów. Miał krótki pysk, bardzo szeroki róg nosowy, wyjątkowo dobrze rozwinięte rogi nadoczodołowe i stosunkowo zwartą budowę ciała.',
      pageDescription: 'Ta figurka przedstawia nienazwaną formę triceratopsa, łączącą cechy charakterystyczne zarówno dla T. horridus, jak i T. prorsus. Rekonstrukcja oparta jest na MOR 3027 i UCMP 128561, a jej wymiary całkowite są skalowane do UCMP 128561. Dane z tych okazów wskazują na krótkie proporcje twarzy, szeroki róg nosowy, dobrze rozwinięte rogi nadoczodołowe i zwartą budowę ciała. Rezultatem jest opracowany naukowo model w skali 1:35, reprezentujący charakterystyczną morfologię w historii ewolucji triceratopsa. Gotowa figurka ma wymiary 13,5 × 20 cm.',
      pageDescriptionHtml: 'Ta figurka przedstawia nienazwaną formę triceratopsa, łączącą cechy charakterystyczne zarówno dla <em>T. horridus</em>, jak i <em>T. prorsus</em>. Rekonstrukcja oparta jest na MOR 3027 i UCMP 128561, a jej wymiary całkowite są skalowane do UCMP 128561. Dane z tych okazów wskazują na krótkie proporcje twarzy, szeroki róg nosowy, dobrze rozwinięte rogi nadoczodołowe i zwartą budowę ciała. Rezultatem jest opracowany naukowo model w skali 1:35, reprezentujący charakterystyczną morfologię w historii ewolucji triceratopsa. Gotowa figurka ma wymiary 13,5 × 20 cm.',
      specimenBasis: 'MOR 3027 i UCMP 128561 (przeskalowane do UCMP 128561)',
      facts: [['Wymiary figurki', '13,5 × 20 cm'], ['Rodzaj', 'Triceratops'], ['Gatunek', 'T. sp.'], ['Wysokość w biodrach', '300 cm'], ['Epoka', 'Górna kreda'], ['Miejsce', 'Ameryka Północna']],
      factsHtml: { 'Gatunek': '<em>T.</em> <span class="taxon-qualifier">sp.</span>' },
      images: ['/eofauna-multilingual-review/assets/products/official-hires/triceratops.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/triceratops-sp',
      note: 'Ta figurka z PVC jest dostępna w dwóch wariantach kolorystycznych i zawiera dodatkową kartę kolekcjonerską lub do gry.',
    },
    deinotherium: {
      title: 'Deinotherium',
      scientific: 'Deinotherium giganteum',
      code: 'FIG 005 · Skala 1:35',
      description: 'Jeden z największych przedstawicieli swojej rodziny, żyjący w Europie w późnym miocenie. Skierowane ku dołowi ciosy żuchwowe, stosunkowo krótka trąba i kilka przystosowań do sprawnego poruszania się odróżniały go od współczesnych słoni.',
      pageDescription: 'Deinotherium giganteum był jednym z największych przedstawicieli swojej rodziny i żył w Europie w środkowym i późnym miocenie. Rekonstrukcja opiera się na materiale z Kettlasbrunn i Eppelsheim, który wyznaczył wysokie proporcje zwierzęcia i jego anatomię. W odróżnieniu od współczesnych słoni Deinotherium miał charakterystyczne, skierowane ku dołowi ciosy w żuchwie, umieszczone pod stosunkowo krótką trąbą, a także kilka przystosowań związanych ze sprawnym poruszaniem się. Opracowany naukowo model w skali 1:35 przedstawia zwierzę o wysokości 3,7–4,1 metra w kłębie i ma wymiary 13 × 20 cm.',
      pageDescriptionHtml: '<em>Deinotherium giganteum</em> był jednym z największych przedstawicieli swojej rodziny i żył w Europie w środkowym i późnym miocenie. Rekonstrukcja opiera się na materiale z Kettlasbrunn i Eppelsheim, który wyznaczył wysokie proporcje zwierzęcia i jego anatomię. W odróżnieniu od współczesnych słoni <em>Deinotherium</em> miał charakterystyczne, skierowane ku dołowi ciosy w żuchwie, umieszczone pod stosunkowo krótką trąbą, a także kilka przystosowań związanych ze sprawnym poruszaniem się. Opracowany naukowo model w skali 1:35 przedstawia zwierzę o wysokości 3,7–4,1 metra w kłębie i ma wymiary 13 × 20 cm.',
      specimenBasis: 'Kettlasbrunn i Eppelsheim',
      facts: [['Wymiary figurki', '13 × 20 cm'], ['Rodzaj', 'Deinotherium'], ['Gatunek', 'D. giganteum'], ['Wysokość w kłębie', '370–410 cm'], ['Epoka', 'Środkowy–późny miocen'], ['Miejsce', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/deinotherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/deinotherium',
    },
    atlasaurus: {
      title: 'Atlasaurus',
      scientific: 'Atlasaurus imelakei',
      code: 'FIG 004 · Skala 1:40',
      description: 'Prymitywny neozauropod znany z pojedynczego, niemal kompletnego szkieletu znalezionego w Maroku. Jego szyja była niezwykle krótka w stosunku do reszty ciała, a długie, proporcjonalne kończyny sugerują większą prędkość niż u większości zauropodów.',
      pageDescription: 'Atlasaurus imelakei był bazalnym neozauropodem ze środkowej jury Afryki Północnej, znanym z jednego niemal kompletnego szkieletu odkrytego w Maroku. Rekonstrukcja Eofauny opiera się na tym okazie typowym i zachowuje nietypowe proporcje wyróżniające ten rodzaj. Szyja była stosunkowo krótka jak na zauropoda, a długie, proporcjonalne kończyny sugerują większą sprawność ruchową niż u wielu jego krewnych. Opracowany naukowo model w skali 1:40 przedstawia zwierzę o długości około 15,5 metra i ma wymiary 22,5 × 30 cm.',
      pageDescriptionHtml: '<em>Atlasaurus imelakei</em> był bazalnym neozauropodem ze środkowej jury Afryki Północnej, znanym z jednego niemal kompletnego szkieletu odkrytego w Maroku. Rekonstrukcja Eofauny opiera się na tym okazie typowym i zachowuje nietypowe proporcje wyróżniające ten rodzaj. Szyja była stosunkowo krótka jak na zauropoda, a długie, proporcjonalne kończyny sugerują większą sprawność ruchową niż u wielu jego krewnych. Opracowany naukowo model w skali 1:40 przedstawia zwierzę o długości około 15,5 metra i ma wymiary 22,5 × 30 cm.',
      specimenBasis: 'Okaz typowy',
      facts: [['Wymiary figurki', '22,5 × 30 cm'], ['Rodzaj', 'Atlasaurus'], ['Gatunek', 'A. imelakei'], ['Długość', '15,5 m'], ['Epoka', 'Środkowa jura'], ['Miejsce', 'Afryka Północna']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/atlasaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/atlasaurus',
    },
    giganotosaurus: {
      title: 'Giganotosaurus',
      scientific: 'Giganotosaurus carolinii',
      code: 'FIG 003 · Skala 1:35',
      description: 'Jeden z największych znanych drapieżników lądowych. Wędrował po Argentynie na początku późnej kredy, wraz z olbrzymimi tytanozaurami, średniej wielkości ptasiomiednicznymi i mniejszymi teropodami, zajmując szczyt jej ekosystemu.',
      pageDescription: 'Rekonstrukcja jednego z największych znanych drapieżników lądowych opiera się na holotypie MUCPv-CH1 i została przeskalowana do większego osobnika MUCPv-95, znanego z niekompletnej żuchwy. Podejście to zachowuje anatomię udokumentowaną przez pełniejszy okaz, a zarazem uwzględnia dane wskazujące na większe rozmiary ciała. Szkielet, muskulaturę i zewnętrzną objętość ciała zrekonstruowano zgodnie z metodą Eofauny opartą na danych naukowych. Model w skali 1:35 przedstawia zwierzę o długości około 12–13 metrów i ma wymiary 38 × 11 cm.',
      pageDescriptionHtml: 'Rekonstrukcja jednego z największych znanych drapieżników lądowych opiera się na holotypie MUCPv-CH1 i została przeskalowana do większego osobnika MUCPv-95, znanego z niekompletnej żuchwy. Podejście to zachowuje anatomię udokumentowaną przez pełniejszy okaz, a zarazem uwzględnia dane wskazujące na większe rozmiary ciała. Szkielet, muskulaturę i zewnętrzną objętość ciała zrekonstruowano zgodnie z metodą Eofauny opartą na danych naukowych. Model w skali 1:35 przedstawia zwierzę o długości około 12–13 metrów i ma wymiary 38 × 11 cm.',
      specimenBasis: 'MUCPv-CH1 (przeskalowany do MUCPv-95)',
      facts: [['Wymiary figurki', '38 × 11 cm'], ['Rodzaj', 'Giganotosaurus'], ['Gatunek', 'G. carolinii'], ['Długość', '12–13 m'], ['Epoka', 'Wczesna późna kreda'], ['Miejsce', 'Ameryka Południowa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/giganotosaurus',
    },
    'straight-tusked-elephant': {
      title: 'Słoń leśny',
      scientific: 'Palaeoloxodon antiquus',
      code: 'FIG 002 · Skala 1:35',
      description: 'Charakteryzował się bardzo długimi, stosunkowo prostymi ciosami oraz wyjątkowo silną muskulaturą związaną z wyraźnym grzebieniem czołowym. Był prawdopodobnie jednym z najbardziej masywnych znanych gatunków słoni i bliskim krewnym współczesnego afrykańskiego słonia leśnego.',
      pageDescription: 'Słoń leśny, Palaeoloxodon antiquus, był jednym z najbardziej masywnych znanych gatunków słoni i żył w Europie w środkowym i późnym plejstocenie. Rekonstrukcja Eofauny opiera się na okazach 152-E9, 175-E23A i 175-E23B. Ich anatomia wyznaczyła masywną budowę zwierzęcia, bardzo długie i stosunkowo proste ciosy oraz wyjątkowo silną muskulaturę związaną z charakterystycznym grzebieniem czołowym. Gatunek ten był blisko spokrewniony ze współczesnym afrykańskim słoniem leśnym. Opracowany naukowo model w skali 1:35 przedstawia zwierzę o wysokości około 4 metrów w kłębie i ma wymiary 12,5 × 24 cm.',
      pageDescriptionHtml: 'Słoń leśny, <em>Palaeoloxodon antiquus</em>, był jednym z najbardziej masywnych znanych gatunków słoni i żył w Europie w środkowym i późnym plejstocenie. Rekonstrukcja Eofauny opiera się na okazach 152-E9, 175-E23A i 175-E23B. Ich anatomia wyznaczyła masywną budowę zwierzęcia, bardzo długie i stosunkowo proste ciosy oraz wyjątkowo silną muskulaturę związaną z charakterystycznym grzebieniem czołowym. Gatunek ten był blisko spokrewniony ze współczesnym afrykańskim słoniem leśnym. Opracowany naukowo model w skali 1:35 przedstawia zwierzę o wysokości około 4 metrów w kłębie i ma wymiary 12,5 × 24 cm.',
      specimenBasis: '152-E9 / 175-E23A / 175-E23B',
      facts: [['Wymiary figurki', '12,5 × 24 cm'], ['Rodzaj', 'Palaeoloxodon'], ['Gatunek', 'P. antiquus'], ['Wysokość w kłębie', '400–420 cm'], ['Epoka', 'Środkowy–późny plejstocen'], ['Miejsce', 'Europa']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/straight-tusked-elephant',
    },
    'steppe-mammoth': {
      title: 'Mamut stepowy',
      scientific: 'Mammuthus trogontherii',
      code: 'FIG 001 · Skala 1:40',
      description: 'Mamut stepowy był pierwszym mamutem, który rozwinął gęstą sierść w odpowiedzi na zimne warunki klimatyczne, a także miał bardzo krótki ogon. Poprzedzał znanego mamuta włochatego, choć osiągnął znacznie większe rozmiary.',
      pageDescription: 'Mamut stepowy, Mammuthus trogontherii, poprzedzał mamuta włochatego i osiągał znacznie większe rozmiary ciała. Rekonstrukcja opiera się na MNHM PW1947/23, wyjątkowo dużym okazie użytym do ustalenia proporcji modelu. Zwierzę łączyło wysokość 4–4,5 metra w kłębie z przystosowaniami do zimnego klimatu, takimi jak gęste futro i bardzo krótki ogon. Cechy te czynią go ważnym etapem ewolucji mamutów w plejstoceńskiej Eurazji. Opracowany naukowo model w skali 1:40 ma wymiary 15,5 × 19 cm.',
      pageDescriptionHtml: 'Mamut stepowy, <em>Mammuthus trogontherii</em>, poprzedzał mamuta włochatego i osiągał znacznie większe rozmiary ciała. Rekonstrukcja opiera się na MNHM PW1947/23, wyjątkowo dużym okazie użytym do ustalenia proporcji modelu. Zwierzę łączyło wysokość 4–4,5 metra w kłębie z przystosowaniami do zimnego klimatu, takimi jak gęste futro i bardzo krótki ogon. Cechy te czynią go ważnym etapem ewolucji mamutów w plejstoceńskiej Eurazji. Opracowany naukowo model w skali 1:40 ma wymiary 15,5 × 19 cm.',
      specimenBasis: 'MNHM PW1947/23 (największy mamut, jaki kiedykolwiek znaleziono)',
      facts: [['Wymiary figurki', '15,5 × 19 cm'], ['Rodzaj', 'Mammuthus'], ['Gatunek', 'M. trogontherii'], ['Wysokość w kłębie', '400–450 cm'], ['Epoka', 'Środkowy–późny plejstocen'], ['Miejsce', 'Eurazja']],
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
        mainImage.alt = `${data.title}, oficjalny widok figurki ${resolvedIndex + 1}`;
        galleryLabel.textContent = `Oficjalne zdjęcie · Widok ${resolvedIndex + 1} z ${data.images.length}`;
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
      previousFigure?.setAttribute('aria-label', `Zobacz poprzednią figurkę: ${figureData[previousTrigger.dataset.figureId]?.title || 'poprzednia figurka'}`);
      nextFigure?.setAttribute('aria-label', `Zobacz następną figurkę: ${figureData[nextTrigger.dataset.figureId]?.title || 'następna figurka'}`);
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
      note.textContent = data.note || 'Ta figurka z PVC zawiera dodatkową kartę kolekcjonerską lub do gry.';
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
        if (term === 'Rodzaj' || term === 'Gatunek') dd.classList.add('is-taxonomic');
        item.append(dt, dd);
        return item;
      }));
      thumbs.replaceChildren(...data.images.map((image, index) => {
        const button = document.createElement('button');
        const thumbnail = document.createElement('img');
        button.className = 'figure-dialog__thumb';
        button.type = 'button';
        button.setAttribute('aria-label', `Pokaż widok ${index + 1}: ${data.title}`);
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
      galleryLabel.textContent = `Oficjalne zdjęcie · Widok 1 z ${data.images.length}`;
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
        zoomImage.alt = `${activeFigure.title}, oficjalny widok figurki ${resolvedIndex + 1}`;
        zoomCaption.textContent = `${activeFigure.scientific || activeFigure.title} · Widok ${resolvedIndex + 1} z ${activeFigure.images.length} · Ładowanie…`;
      };
      zoomButton.addEventListener('click', () => {
        if (!mainImage.src) return;
        showZoomImage(activeImageIndex);
        zoomDialog.showModal();
      });
      zoomImage.addEventListener('load', () => {
        zoomCaption.textContent = `${activeFigure?.scientific || activeFigure?.title || 'Figurka'} · Widok ${activeImageIndex + 1} z ${activeFigure?.images?.length || 1} · ${zoomImage.naturalWidth} × ${zoomImage.naturalHeight} px`;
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
        kicker: 'Publikacje Eofauny · Książki i recenzowane badania',
        title: 'Nauka,<br><em>opublikowana.</em>',
        lede: 'Od recenzowanych badań po bogato ilustrowane opracowania — nasza praca dokumentuje anatomię, ewolucję i rozmiary wymarłych zwierząt.',
        primaryLabel: 'Przeglądaj publikacje',
        primaryHref: pageHref('publications'),
        foot: 'Książki × recenzowane artykuły × paleontologia',
        footLabel: 'Otwórz publikacje ↘',
        footHref: pageHref('publications'),
        showRelease: true,
        showFigureRelease: false,
      },
      {
        kicker: 'Figurki naukowe Eofauny',
        title: 'Prehistoria,<br><em>zrekonstruowana.</em>',
        lede: 'Aktualne dane paleontologiczne przekształcamy w anatomicznie precyzyjne figurki, badania i doświadczenia wizualne.',
        primaryLabel: 'Poznaj naszą metodę',
        primaryHref: pageHref('method'),
        secondaryLabel: 'Zobacz wszystkie figurki',
        secondaryHref: pageHref('figures'),
        foot: 'Nauka × anatomia × rzeźba',
        footLabel: 'Poznaj proces ↘',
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
