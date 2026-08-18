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
    const openLabel = button.getAttribute('aria-label') || '打开菜单';
    const closeLabel = openLabel.replace(/^打开/, '关闭');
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
        if (otherButton) otherButton.setAttribute('aria-label', otherButton.dataset.navOpenLabel || '打开菜单');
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
    const currentLanguage = document.documentElement.lang || 'zh';
    const languageLabels = { en: 'EN', eu: 'EUS', pl: 'PL', de: 'DE', nl: 'NL', fr: 'FR', es: 'ES', it: 'IT', 'zh-Hans': 'ZH', zh: 'ZH' };
    currentLabel.textContent = languageLabels[currentLanguage] || 'ZH';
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
    privacy: { title: '隐私政策', template: '#legal-privacy' },
    cookies: { title: 'Cookie 政策', template: '#legal-cookies' },
    notice: { title: '法律声明', template: '#legal-notice' },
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
      code: 'FIG 014 · 比例 1:35 · 新品 2026',
      description: '这种渐新世巨型奇蹄类与现代犀牛有亲缘关系，外形却更像一匹巨大的马，是已知最大的陆生哺乳动物之一。P. grangeri 可能是无角巨犀中最高、最重，同时也最为纤细的一种。',
      descriptionHtml: '这种渐新世巨型奇蹄类与现代犀牛有亲缘关系，外形却更像一匹巨大的马，是已知最大的陆生哺乳动物之一。<em>P. grangeri</em> 可能是无角巨犀中最高、最重，同时也最为纤细的一种。',
      pageDescription: 'Paraceratherium grangeri 是渐新世的一种巨型奇蹄类动物，与现代犀牛有亲缘关系，也是已知最大的陆生哺乳动物之一。本复原基于 AMNH 18650、AMNH 26387 和 AMNH 26175 三件标本，模型按目前记录中最大的 AMNH 26175 缩放。这些标本共同确定了它非凡的高度、相对纤细的比例和近似马匹的外部轮廓。这款科学严谨的 1:35 比例模型代表肩高约 4.4 米的个体，成品尺寸为 23 × 14 厘米。',
      pageDescriptionHtml: '<em>Paraceratherium grangeri</em> 是渐新世的一种巨型奇蹄类动物，与现代犀牛有亲缘关系，也是已知最大的陆生哺乳动物之一。本复原基于 AMNH 18650、AMNH 26387 和 AMNH 26175 三件标本，模型按目前记录中最大的 AMNH 26175 缩放。这些标本共同确定了它非凡的高度、相对纤细的比例和近似马匹的外部轮廓。这款科学严谨的 1:35 比例模型代表肩高约 4.4 米的个体，成品尺寸为 23 × 14 厘米。',
      specimenBasis: 'AMNH 18650; 26387 和 26175（按 AMNH 26175 的比例缩放，AMNH 26175 是目前报道的最大标本）',
      facts: [['模型尺寸', '23 × 14 cm'], ['属', 'Paraceratherium'], ['种', 'P. grangeri'], ['肩高', '360–440 cm'], ['时代', '早渐新世'], ['地点', '东亚']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/paraceratherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/paraceratherium-3.jpg'],
    },
    'anancus-arvernensis': {
      title: 'Anancus',
      scientific: 'Anancus arvernensis',
      code: 'FIG 013 · 比例 1:35 · 新品 2026',
      description: '一种高度特化的四脊齿型嵌齿象，拥有高耸、近似现代象的颅顶。它从晚中新世到早更新世广泛分布于欧洲，醒目的近直上象牙可长达 3.7 米，而下象牙完全缺失。',
      pageDescription: 'Anancus arvernensis 是一种高度特化的四脊齿型嵌齿象，从晚中新世到早更新世广泛分布于欧洲。本复原基于 IGF 319 和 IGB 276；它们的解剖结构确定了高耸、近似现代象的颅顶，强壮的身体以及醒目的上象牙。其近乎笔直的上象牙在生前可长约 3.7 米，而下象牙完全缺失。Eofauna 这款科学严谨的 1:35 比例模型代表肩高约 2.35–2.8 米的个体，尺寸为 21 × 8.5 厘米。',
      pageDescriptionHtml: '<em>Anancus arvernensis</em> 是一种高度特化的四脊齿型嵌齿象，从晚中新世到早更新世广泛分布于欧洲。本复原基于 IGF 319 和 IGB 276；它们的解剖结构确定了高耸、近似现代象的颅顶，强壮的身体以及醒目的上象牙。其近乎笔直的上象牙在生前可长约 3.7 米，而下象牙完全缺失。Eofauna 这款科学严谨的 1:35 比例模型代表肩高约 2.35–2.8 米的个体，尺寸为 21 × 8.5 厘米。',
      specimenBasis: 'IGF 319 和 IGB 276',
      facts: [['模型尺寸', '21 × 8.5 厘米'], ['属', 'Anancus'], ['种', 'A. arvernensis'], ['肩高', '235–280 cm'], ['时代', '晚中新世–早更新世'], ['地点', '欧洲']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/anancus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/anancus-3.jpg'],
    },
    'ankylosaurus-magniventris': {
      title: 'Ankylosaurus',
      scientific: 'Ankylosaurus magniventris',
      code: 'FIG 012 · 比例 1:35',
      description: '它不仅是最大的甲龙科成员，也是已知最大的全身披甲恐龙。厚重的皮内成骨保护身体，而巨大的尾锤主要用作防御武器。',
      pageDescription: 'Ankylosaurus magniventris 是已知最大的甲龙科成员，也是装甲最厚重的恐龙之一。本复原基于 AMNH 5214——它保存了该属目前最完整的头骨和尾锤——并参考了更大的头骨 CMN 8880。这些互补标本共同确定了宽阔的身体比例、低矮姿态、头骨形状、皮内成骨排列和巨大的防御性尾部。装甲被视为动物解剖结构的一部分进行复原，而非简单的表面装饰。成品按 1:35 比例制作，尺寸为 23 × 6 厘米。',
      pageDescriptionHtml: '<em>Ankylosaurus magniventris</em> 是已知最大的甲龙科成员，也是装甲最厚重的恐龙之一。本复原基于 AMNH 5214——它保存了该属目前最完整的头骨和尾锤——并参考了更大的头骨 CMN 8880。这些互补标本共同确定了宽阔的身体比例、低矮姿态、头骨形状、皮内成骨排列和巨大的防御性尾部。装甲被视为动物解剖结构的一部分进行复原，而非简单的表面装饰。成品按 1:35 比例制作，尺寸为 23 × 6 厘米。',
      specimenBasis: 'AMNH 5214 和 CMN 8880',
      facts: [['模型尺寸', '23 × 6 cm'], ['属', 'Ankylosaurus'], ['种', 'A. magniventris'], ['体长', '8.7 米'], ['时代', '上白垩世'], ['地点', '北美洲']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/ankylosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/ankylosaurus-magniventris',
    },
    'american-mastodon': {
      title: '美洲乳齿象',
      scientific: 'Mammut americanum',
      code: 'FIG 011 · 比例 1:35',
      description: '1801 年，它成为北美第一具被复原、组装并公开展出的脊椎动物化石。它是最强壮、最特化的乳齿象之一；西部种群近年被确认为 Mammut pacificum。',
      descriptionHtml: '1801 年，它成为北美第一具被复原、组装并公开展出的脊椎动物化石。它是最强壮、最特化的乳齿象之一；西部种群近年被确认为 <em>Mammut pacificum</em>。',
      pageDescription: '美洲乳齿象 Mammut americanum 是乳齿象科中最强壮、最特化的成员之一。Eofauna 的复原基于 ISM 71.3.261，并按最大的兰乔拉布雷亚期标本缩放，将可靠的解剖学参考与该物种体型上限的证据结合起来。其比例体现了这种上新世至更新世北美长鼻类动物的强健体型。西部种群近年被确认为 Mammut pacificum。这款科学严谨的 1:35 比例模型尺寸为 20 × 9.5 厘米。',
      pageDescriptionHtml: '美洲乳齿象 <em>Mammut americanum</em> 是乳齿象科中最强壮、最特化的成员之一。Eofauna 的复原基于 ISM 71.3.261，并按最大的兰乔拉布雷亚期标本缩放，将可靠的解剖学参考与该物种体型上限的证据结合起来。其比例体现了这种上新世至更新世北美长鼻类动物的强健体型。西部种群近年被确认为 <em>Mammut pacificum</em>。这款科学严谨的 1:35 比例模型尺寸为 20 × 9.5 厘米。',
      specimenBasis: 'ISM 71.3.261（按最大的兰乔拉布雷亚期标本缩放）',
      facts: [['模型尺寸', '20 × 9.5 厘米'], ['属', 'Mammut'], ['种', 'M. americanum'], ['肩高', '270–320 cm'], ['时代', '上新世–更新世'], ['地点', '北美洲']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/american-mastodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/american-mastodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/american-mastodon',
    },
    'columbian-mammoth': {
      title: '哥伦比亚猛犸象',
      scientific: 'Mammuthus columbi',
      code: 'FIG 010 · 比例 1:35',
      description: '北美特有的大型猛犸象。古 DNA 表明，哥伦比亚猛犸象约在 42 万年前由草原猛犸象与真猛犸象谱系杂交而来。',
      pageDescription: '哥伦比亚猛犸象 Mammuthus columbi 是中–晚更新世北美特有的大型猛犸象。本复原以 DMNS 1359 为主要解剖参考，并按异常巨大的 UNSM 5-9-22“Archie”缩放。这种方法将参考骨骼的解剖结构与该物种更大体型的证据结合起来，其肩高估计为 3.7–4.2 米。古 DNA 表明，哥伦比亚猛犸象源自草原猛犸象与真猛犸象谱系的杂交。这款科学严谨的 1:35 比例模型尺寸为 21 × 12 厘米。',
      pageDescriptionHtml: '哥伦比亚猛犸象 <em>Mammuthus columbi</em> 是中–晚更新世北美特有的大型猛犸象。本复原以 DMNS 1359 为主要解剖参考，并按异常巨大的 UNSM 5-9-22“Archie”缩放。这种方法将参考骨骼的解剖结构与该物种更大体型的证据结合起来，其肩高估计为 3.7–4.2 米。古 DNA 表明，哥伦比亚猛犸象源自草原猛犸象与真猛犸象谱系的杂交。这款科学严谨的 1:35 比例模型尺寸为 21 × 12 厘米。',
      specimenBasis: 'DMNS 1359（放大至 UNSM 5-9-22 “Archie”）',
      facts: [['模型尺寸', '21 × 12 cm'], ['属', 'Mammuthus'], ['种', 'M. columbi'], ['肩高', '370–420 cm'], ['时代', '中–晚更新世'], ['地点', '北美洲']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/columbian-mammoth-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/columbian-mammoth',
    },
    'tyrannosaurus-sue': {
      title: 'Tyrannosaurus “Sue”',
      scientific: 'Tyrannosaurus imperator / rex',
      code: 'FIG 009 · 比例 1:35',
      description: '地球上曾经出现过的最大捕食者之一。本复原代表该属一种较早期的形态，可能被归为 Tyrannosaurus imperator，但仍需更多证据才能确定其分类地位。',
      descriptionHtml: '地球上曾经出现过的最大捕食者之一。本复原代表该属一种较早期的形态，可能被归为 <em>Tyrannosaurus imperator</em>，但仍需更多证据才能确定其分类地位。',
      pageDescription: '作为已知最大的陆生捕食者之一，本复原基于异常完整的 FMNH PR 2081 标本“SUE”。其骨骼比例被转化为一套以证据为依据的肌肉、身体体积和外部形态复原，最终制作成尺寸为 33 × 13 厘米的 1:35 比例模型。该模型代表这一属相对较早的形态，曾被提议命名为 Tyrannosaurus imperator，但这一分类解释仍有争议。因此，Eofauna 谨慎地将其表述为 Tyrannosaurus imperator / rex，而不把这一提议视为定论。',
      pageDescriptionHtml: '作为已知最大的陆生捕食者之一，本复原基于异常完整的 FMNH PR 2081 标本“SUE”。其骨骼比例被转化为一套以证据为依据的肌肉、身体体积和外部形态复原，最终制作成尺寸为 33 × 13 厘米的 1:35 比例模型。该模型代表这一属相对较早的形态，曾被提议命名为 <em>Tyrannosaurus imperator</em>，但这一分类解释仍有争议。因此，Eofauna 谨慎地将其表述为 <em>Tyrannosaurus imperator / rex</em>，而不把这一提议视为定论。',
      specimenBasis: 'FMNH PR 2081',
      facts: [['模型尺寸', '33 × 13 cm'], ['属', 'Tyrannosaurus'], ['种', 'T. imperator / rex'], ['体长', '12.5 米'], ['时代', '上白垩世'], ['地点', '北美洲']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/tyrannosaurus-sue-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/tyrannosaurus-sue',
    },
    konobelodon: {
      title: 'Konobelodon',
      scientific: 'Konobelodon atticus',
      code: 'FIG 008 · 比例 1:35',
      description: '体型最大、演化程度最高的铲齿象类之一，代表这一铲齿长鼻类谱系在欧洲的最后阶段。它兼具巨大的直上象牙和背腹向扁平的巨型下颌象牙。',
      pageDescription: 'Konobelodon atticus 是体型最大、最特化的铲齿象类之一，代表这一铲齿长鼻类谱系在欧洲的最后阶段。Eofauna 的复原基于 Pestszentlőrinc 出土材料，呈现了该动物独特的组合：巨大且相对笔直的上象牙，以及背腹向扁平的巨型下颌象牙。这些结构被整合进完整的身体复原，代表肩高约 3.3 米的个体。这款科学严谨的 1:35 比例模型尺寸为 23 × 11 厘米。',
      pageDescriptionHtml: '<em>Konobelodon atticus</em> 是体型最大、最特化的铲齿象类之一，代表这一铲齿长鼻类谱系在欧洲的最后阶段。Eofauna 的复原基于 Pestszentlőrinc 出土材料，呈现了该动物独特的组合：巨大且相对笔直的上象牙，以及背腹向扁平的巨型下颌象牙。这些结构被整合进完整的身体复原，代表肩高约 3.3 米的个体。这款科学严谨的 1:35 比例模型尺寸为 23 × 11 厘米。',
      specimenBasis: 'Pestszentlörinc',
      facts: [['模型尺寸', '23 × 11 cm'], ['属', 'Konobelodon'], ['种', 'K. atticus'], ['肩高', '330 cm'], ['时代', '晚中新世–早上新世'], ['地点', '欧洲，可能也包括北非']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/konobelodon.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/konobelodon-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/konobelodon',
    },
    'diplodocus-carnegii': {
      title: 'Diplodocus',
      scientific: 'Diplodocus carnegii',
      code: 'FIG 007 · 比例 1:40',
      description: '最具代表性的蜥脚类恐龙之一，以约 15.5 米长的非凡尾部著称。这是第一款根据发表于同行评审科学研究中的三维肌肉骨骼复原开发的模型。',
      descriptionHtml: '最具代表性的蜥脚类恐龙之一，以约 15.5 米长的非凡尾部著称。这是第一款根据发表于<a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">同行评审科学研究</a>中的三维肌肉骨骼复原开发的模型。',
      pageDescription: 'Diplodocus carnegii 是辨识度最高的蜥脚类恐龙之一，拥有细长身体和约 15.5 米长的非凡尾部。Eofauna 的复原主要基于正模标本 CM 84，并由一项发表于同行评审科学研究中的三维肌肉骨骼复原发展而来。整个过程从逐骨构建的骨骼模型，经由肌肉和身体体积，推进至动物生前的外部形态。这款科学严谨的 1:40 比例模型代表约 26 米的总身长，尺寸为 62 × 11 厘米。',
      pageDescriptionHtml: '<em>Diplodocus carnegii</em> 是辨识度最高的蜥脚类恐龙之一，拥有细长身体和约 15.5 米长的非凡尾部。Eofauna 的复原主要基于正模标本 CM 84，并由一项发表于<a href="https://anatomypubs.onlinelibrary.wiley.com/doi/10.1002/ar.24574" target="_blank" rel="noreferrer">同行评审科学研究</a>中的三维肌肉骨骼复原发展而来。整个过程从逐骨构建的骨骼模型，经由肌肉和身体体积，推进至动物生前的外部形态。这款科学严谨的 1:40 比例模型代表约 26 米的总身长，尺寸为 62 × 11 厘米。',
      specimenBasis: '主要基于正模标本 (CM 84)',
      facts: [['模型尺寸', '62 × 11 cm'], ['属', 'Diplodocus'], ['种', 'D. carnegii'], ['体长', '26 m'], ['时代', '晚侏罗世'], ['地点', '北美洲']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/diplodocus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/diplodocus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/diplodocus-carnegii',
    },
    'triceratops-sp': {
      title: 'Triceratops',
      scientific: 'Triceratops sp.',
      scientificHtml: '<em>Triceratops</em> <span class="taxon-qualifier">sp.</span>',
      code: 'FIG 006 A/B · 比例 1:35',
      description: '一种尚未命名的物种，出现时间早于 T. horridus 和 T. prorsus，并兼具两者的中间特征。它面部较短，鼻角很宽，眶上角异常发达，身体相对紧凑。',
      descriptionHtml: '一种尚未命名的物种，出现时间早于 <em>T. horridus</em> 和 <em>T. prorsus</em>，并兼具两者的中间特征。它面部较短，鼻角很宽，眶上角异常发达，身体相对紧凑。',
      pageDescription: '这款模型代表一种尚未命名的 Triceratops 形态，兼具与 T. horridus 和 T. prorsus 相关的特征。复原基于 MOR 3027 和 UCMP 128561，整体尺寸按 UCMP 128561 缩放。两件标本的证据指导了短面部比例、宽阔鼻角、发达的眶上角和紧凑体型。最终形成一款科学严谨的 1:35 比例模型，展现三角龙演化史中的独特形态。成品尺寸为 13.5 × 20 厘米。',
      pageDescriptionHtml: '这款模型代表一种尚未命名的 <em>Triceratops</em> 形态，兼具与 <em>T. horridus</em> 和 <em>T. prorsus</em> 相关的特征。复原基于 MOR 3027 和 UCMP 128561，整体尺寸按 UCMP 128561 缩放。两件标本的证据指导了短面部比例、宽阔鼻角、发达的眶上角和紧凑体型。最终形成一款科学严谨的 1:35 比例模型，展现三角龙演化史中的独特形态。成品尺寸为 13.5 × 20 厘米。',
      specimenBasis: 'MOR 3027 和 UCMP 128561（放大至 UCMP 128561）',
      facts: [['模型尺寸', '13.5 × 20 厘米'], ['属', 'Triceratops'], ['种', 'T. sp.'], ['臀高', '300 cm'], ['时代', '上白垩世'], ['地点', '北美洲']],
      factsHtml: { '种': '<em>T.</em> <span class="taxon-qualifier">sp.</span>' },
      images: ['/eofauna-multilingual-review/assets/products/official-hires/triceratops.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/triceratops-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/triceratops-sp',
      note: '这款 PVC 模型提供两种配色，并附带一张收藏卡或游戏卡。',
    },
    deinotherium: {
      title: 'Deinotherium',
      scientific: 'Deinotherium giganteum',
      code: 'FIG 005 · 比例 1:35',
      description: '恐象科中最大的成员之一，生活在晚中新世的欧洲。向下弯曲的下颌象牙、相对较短的象鼻和多种适应灵活体格的特征，使它有别于现代象。',
      pageDescription: 'Deinotherium giganteum 是恐象科中最大的成员之一，生活在中–晚中新世的欧洲。本复原基于 Kettlasbrunn 和 Eppelsheim 出土材料，它们确定了高大的身体比例和解剖结构。与现代象不同，Deinotherium 的下颌具有向下弯曲的标志性象牙，位于相对较短的象鼻下方，并呈现出多种与灵活体格相关的适应特征。这款科学严谨的 1:35 比例模型代表肩高约 3.7–4.1 米的个体，尺寸为 13 × 20 厘米。',
      pageDescriptionHtml: '<em>Deinotherium giganteum</em> 是恐象科中最大的成员之一，生活在中–晚中新世的欧洲。本复原基于 Kettlasbrunn 和 Eppelsheim 出土材料，它们确定了高大的身体比例和解剖结构。与现代象不同，<em>Deinotherium</em> 的下颌具有向下弯曲的标志性象牙，位于相对较短的象鼻下方，并呈现出多种与灵活体格相关的适应特征。这款科学严谨的 1:35 比例模型代表肩高约 3.7–4.1 米的个体，尺寸为 13 × 20 厘米。',
      specimenBasis: 'Kettlasbrunn 和 Eppelsheim',
      facts: [['模型尺寸', '13 × 20 cm'], ['属', 'Deinotherium'], ['种', 'D. giganteum'], ['肩高', '370–410 cm'], ['时代', '中–晚中新世'], ['地点', '欧洲']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/deinotherium.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/deinotherium-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/deinotherium',
    },
    atlasaurus: {
      title: 'Atlasaurus',
      scientific: 'Atlasaurus imelakei',
      code: 'FIG 004 · 比例 1:40',
      description: '一种原始新蜥脚类，目前仅由摩洛哥发现的一具近乎完整骨骼所知。相对身体而言，它的颈部异常短，而修长且比例匀称的四肢表明其速度可能高于大多数蜥脚类。',
      pageDescription: 'Atlasaurus imelakei 是北非中侏罗世的一种原始新蜥脚类，目前仅发现一具来自摩洛哥的近乎完整骨骼。Eofauna 的复原基于这件模式标本，它保存了该属与众不同的身体比例。与一般蜥脚类相比，它的颈部相对较短，而修长且比例匀称的四肢表明其运动能力可能强于许多近缘类型。这款科学严谨的 1:40 比例模型代表体长约 15.5 米的个体，尺寸为 22.5 × 30 厘米。',
      pageDescriptionHtml: '<em>Atlasaurus imelakei</em> 是北非中侏罗世的一种原始新蜥脚类，目前仅发现一具来自摩洛哥的近乎完整骨骼。Eofauna 的复原基于这件模式标本，它保存了该属与众不同的身体比例。与一般蜥脚类相比，它的颈部相对较短，而修长且比例匀称的四肢表明其运动能力可能强于许多近缘类型。这款科学严谨的 1:40 比例模型代表体长约 15.5 米的个体，尺寸为 22.5 × 30 厘米。',
      specimenBasis: '模式标本',
      facts: [['模型尺寸', '22.5 × 30 厘米'], ['属', 'Atlasaurus'], ['种', 'A. imelakei'], ['体长', '15.5 米'], ['时代', '中侏罗世'], ['地点', '北非']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/atlasaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/atlasaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/atlasaurus',
    },
    giganotosaurus: {
      title: 'Giganotosaurus',
      scientific: 'Giganotosaurus carolinii',
      code: 'FIG 003 · 比例 1:35',
      description: '已知最大的陆生捕食者之一。它在晚白垩世早期生活于阿根廷，与巨型泰坦巨龙类、中型鸟臀类和较小的兽脚类共存，并位居生态系统顶端。',
      pageDescription: '作为已知最大的陆生捕食者之一，本复原以正模标本 MUCPv-CH1 为主要解剖基础，并按体型更大的个体 MUCPv-95 缩放；后者仅保存不完整的下颌骨。这种方法既保留了更完整标本所记录的解剖结构，也反映了更大体型的证据。骨骼、肌肉和外部体积均按照 Eofauna 的循证流程复原。成品为 1:35 比例，代表体长约 12–13 米的个体，尺寸为 38 × 11 厘米。',
      pageDescriptionHtml: '作为已知最大的陆生捕食者之一，本复原以正模标本 MUCPv-CH1 为主要解剖基础，并按体型更大的个体 MUCPv-95 缩放；后者仅保存不完整的下颌骨。这种方法既保留了更完整标本所记录的解剖结构，也反映了更大体型的证据。骨骼、肌肉和外部体积均按照 Eofauna 的循证流程复原。成品为 1:35 比例，代表体长约 12–13 米的个体，尺寸为 38 × 11 厘米。',
      specimenBasis: 'MUCPv-CH1（放大至 MUCPv-95）',
      facts: [['模型尺寸', '38 × 11 cm'], ['属', 'Giganotosaurus'], ['种', 'G. carolinii'], ['体长', '12–13 m'], ['时代', '晚白垩世早期'], ['地点', '南美洲']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/giganotosaurus-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/giganotosaurus',
    },
    'straight-tusked-elephant': {
      title: '直牙象',
      scientific: 'Palaeoloxodon antiquus',
      code: 'FIG 002 · 比例 1:35',
      description: '它拥有很长且相对笔直的象牙、异常发达的肌肉系统和特征性的额顶嵴，可能是已知体格最强壮的象类之一，并与现生非洲森林象关系密切。',
      pageDescription: '直牙象 Palaeoloxodon antiquus 是已知体格最强壮的象类之一，生活在中–晚更新世的欧洲。Eofauna 的复原基于 152-E9、175-E23A 和 175-E23B 三件标本。它们的解剖结构确定了庞大的身体、很长且相对笔直的象牙，以及与其特征性额顶嵴相关的非凡肌肉系统。该物种与现生非洲森林象关系密切。这款科学严谨的 1:35 比例模型代表肩高约 4 米的个体，尺寸为 12.5 × 24 厘米。',
      pageDescriptionHtml: '直牙象 <em>Palaeoloxodon antiquus</em> 是已知体格最强壮的象类之一，生活在中–晚更新世的欧洲。Eofauna 的复原基于 152-E9、175-E23A 和 175-E23B 三件标本。它们的解剖结构确定了庞大的身体、很长且相对笔直的象牙，以及与其特征性额顶嵴相关的非凡肌肉系统。该物种与现生非洲森林象关系密切。这款科学严谨的 1:35 比例模型代表肩高约 4 米的个体，尺寸为 12.5 × 24 厘米。',
      specimenBasis: '152-E9 / 175-E23A / 175-E23B',
      facts: [['模型尺寸', '12.5 × 24 厘米'], ['属', 'Palaeoloxodon'], ['种', 'P. antiquus'], ['肩高', '400–420 cm'], ['时代', '中–晚更新世'], ['地点', '欧洲']],
      images: ['/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-2.jpg', '/eofauna-multilingual-review/assets/products/official-hires/straight-tusked-elephant-3.jpg'],
      officialUrl: 'https://www.eofauna.com/figures/straight-tusked-elephant',
    },
    'steppe-mammoth': {
      title: '草原猛犸象',
      scientific: 'Mammuthus trogontherii',
      code: 'FIG 001 · 比例 1:40',
      description: '草原猛犸象是最早为适应寒冷气候而演化出浓密毛发的猛犸象，也拥有很短的尾部。它早于广为人知的真猛犸象出现，体型却大得多。',
      pageDescription: '草原猛犸象 Mammuthus trogontherii 早于真猛犸象出现，体型也显著更大。本复原基于异常巨大的 MNHM PW1947/23 标本，并以它确定模型比例。该动物肩高估计为 4–4.5 米，同时具有适应寒冷环境的浓密毛发和极短尾部。这些特征使它成为更新世欧亚大陆猛犸象演化中的重要阶段。这款科学严谨的 1:40 比例模型尺寸为 15.5 × 19 厘米。',
      pageDescriptionHtml: '草原猛犸象 <em>Mammuthus trogontherii</em> 早于真猛犸象出现，体型也显著更大。本复原基于异常巨大的 MNHM PW1947/23 标本，并以它确定模型比例。该动物肩高估计为 4–4.5 米，同时具有适应寒冷环境的浓密毛发和极短尾部。这些特征使它成为更新世欧亚大陆猛犸象演化中的重要阶段。这款科学严谨的 1:40 比例模型尺寸为 15.5 × 19 厘米。',
      specimenBasis: 'MNHM PW1947/23（迄今为止发现的最大猛犸象）',
      facts: [['模型尺寸', '15.5 × 19 厘米'], ['属', 'Mammuthus'], ['种', 'M. trogontherii'], ['肩高', '400–450 cm'], ['时代', '中–晚更新世'], ['地点', '欧亚大陆']],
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
        mainImage.alt = `${data.title} 模型，官方视图 ${resolvedIndex + 1}`;
        galleryLabel.textContent = `官方照片 · 第 ${resolvedIndex + 1} / ${data.images.length} 张`;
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
      previousFigure?.setAttribute('aria-label', `查看上一款模型：${figureData[previousTrigger.dataset.figureId]?.title || '上一款模型'}`);
      nextFigure?.setAttribute('aria-label', `查看下一款模型：${figureData[nextTrigger.dataset.figureId]?.title || '下一款模型'}`);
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
      note.textContent = data.note || '这款 PVC 模型附带一张收藏卡或游戏卡。';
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
        if (term === '属' || term === '种') dd.classList.add('is-taxonomic');
        item.append(dt, dd);
        return item;
      }));
      thumbs.replaceChildren(...data.images.map((image, index) => {
        const button = document.createElement('button');
        const thumbnail = document.createElement('img');
        button.className = 'figure-dialog__thumb';
        button.type = 'button';
        button.setAttribute('aria-label', `显示 ${data.title} 第 ${index + 1} 张视图`);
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
      galleryLabel.textContent = `官方照片 · 第 1 / ${data.images.length} 张`;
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
        zoomImage.alt = `${activeFigure.title} 模型，官方视图 ${resolvedIndex + 1}`;
        zoomCaption.textContent = `${activeFigure.scientific || activeFigure.title} · 第 ${resolvedIndex + 1} / ${activeFigure.images.length} 张 · 加载中…`;
      };
      zoomButton.addEventListener('click', () => {
        if (!mainImage.src) return;
        showZoomImage(activeImageIndex);
        zoomDialog.showModal();
      });
      zoomImage.addEventListener('load', () => {
        zoomCaption.textContent = `${activeFigure?.scientific || activeFigure?.title || '模型'} · 第 ${activeImageIndex + 1} / ${activeFigure?.images?.length || 1} 张 · ${zoomImage.naturalWidth} × ${zoomImage.naturalHeight} px`;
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
        kicker: 'Eofauna出版物 · 书籍和同行评审研究',
        title: '科学，<br><em>出版。</em>',
        lede: '从同行评审的研究到图文并茂的参考书，我们的工作记录了已灭绝动物的解剖结构、演化和比例。',
        primaryLabel: '浏览出版物',
        primaryHref: pageHref('publications'),
        foot: '书籍 × 同行评审文章 × 古生物学',
        footLabel: '查看出版物 ↘',
        footHref: pageHref('publications'),
        showRelease: true,
        showFigureRelease: false,
      },
      {
        kicker: 'Eofauna 科学模型',
        title: '史前世界，<br><em>科学复原。</em>',
        lede: '我们将最新古生物学证据转化为解剖学严谨的模型、研究与视觉体验。',
        primaryLabel: '了解我们的方法',
        primaryHref: pageHref('method'),
        secondaryLabel: '查看所有模型',
        secondaryHref: pageHref('figures'),
        foot: '科学 × 解剖 × 雕塑',
        footLabel: '了解制作流程 ↘',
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
