const header=document.querySelector('[data-header]');
const menuButton=document.querySelector('.menu-button');
const nav=document.querySelector('#site-nav');
const languageSwitcher=document.querySelector('[data-language-switcher]');
const languageButton=languageSwitcher?.querySelector('.language-switcher__button');

const updateHeader=()=>header?.classList.toggle('scrolled',window.scrollY>24);
updateHeader();
window.addEventListener('scroll',updateHeader,{passive:true});

menuButton?.addEventListener('click',()=>{
  const open=nav?.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(Boolean(open)));
});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded','false');
}));

{
  const dropdowns=[...document.querySelectorAll('[data-nav-dropdown]')];
  dropdowns.forEach(dropdown=>{
    const button=dropdown.querySelector('[data-nav-dropdown-toggle]');
    if(!button)return;
    const openLabel=button.getAttribute('aria-label')||'Ouvrir le menu';
    const closeLabel=openLabel.replace(/^Ouvrir\b/,'Fermer');
    button.dataset.navOpenLabel=openLabel;
    const close=(restoreFocus=false)=>{
      dropdown.classList.remove('is-open');
      button.setAttribute('aria-expanded','false');
      button.setAttribute('aria-label',openLabel);
      if(restoreFocus)button.focus();
    };
    const open=()=>{
      dropdowns.forEach(other=>{
        if(other===dropdown)return;
        const otherButton=other.querySelector('[data-nav-dropdown-toggle]');
        other.classList.remove('is-open');
        otherButton?.setAttribute('aria-expanded','false');
        if(otherButton)otherButton.setAttribute('aria-label',otherButton.dataset.navOpenLabel||'Ouvrir le menu');
      });
      dropdown.classList.add('is-open');
      button.setAttribute('aria-expanded','true');
      button.setAttribute('aria-label',closeLabel);
    };

    button.addEventListener('click',event=>{
      event.stopPropagation();
      if(dropdown.classList.contains('is-open'))close();
      else open();
    });
    dropdown.addEventListener('keydown',event=>{
      if(event.key==='Escape')close(true);
    });
    document.addEventListener('click',event=>{
      if(!dropdown.contains(event.target))close();
    });
    menuButton?.addEventListener('click',()=>{
      if(menuButton.getAttribute('aria-expanded')==='false')close();
    });
    window.addEventListener('resize',()=>close(),{passive:true});
  });
}

if(languageSwitcher&&languageButton){
  const languageMenu=languageSwitcher.querySelector('.language-switcher__menu');
  const currentLabel=languageSwitcher.querySelector('[data-language-current]');
  const currentLanguage=document.documentElement.lang||'fr';
  const languageLabels={en:'EN',eu:'EUS',pl:'PL',de:'DE',nl:'NL',fr:'FR',es:'ES',it:'IT','zh-Hans':'ZH',zh:'ZH'};
  if(currentLabel)currentLabel.textContent=languageLabels[currentLanguage]||'FR';
  languageSwitcher.querySelectorAll('[data-language-option]').forEach(option=>{
    const active=option.dataset.languageOption===currentLanguage||(currentLanguage==='zh'&&option.dataset.languageOption==='zh-Hans');
    option.hidden=active;
    if(active)option.setAttribute('aria-current','true');
    else option.removeAttribute('aria-current');
  });
  const closeLanguage=(restoreFocus=false)=>{
    languageSwitcher.classList.remove('is-open');
    languageButton.setAttribute('aria-expanded','false');
    if(restoreFocus)languageButton.focus();
  };
  languageButton.addEventListener('click',event=>{
    event.stopPropagation();
    const open=!languageSwitcher.classList.contains('is-open');
    languageSwitcher.classList.toggle('is-open',open);
    languageButton.setAttribute('aria-expanded',String(open));
    if(open)languageMenu?.querySelector('a:not([hidden])')?.focus();
  });
  languageSwitcher.addEventListener('keydown',event=>{
    const options=[...(languageMenu?.querySelectorAll('a:not([hidden])')||[])];
    const index=options.indexOf(document.activeElement);
    if(event.key==='Escape')closeLanguage(true);
    if(event.key==='ArrowDown'&&options.length){event.preventDefault();options[(index+1+options.length)%options.length].focus()}
    if(event.key==='ArrowUp'&&options.length){event.preventDefault();options[(index-1+options.length)%options.length].focus()}
  });
  document.addEventListener('click',event=>{if(!languageSwitcher.contains(event.target))closeLanguage()});
  window.addEventListener('resize',()=>closeLanguage(),{passive:true});
}

const publicationButtons=[...document.querySelectorAll('[data-pub]')];
const activatePublicationPanel=selected=>{
  publicationButtons.forEach(item=>{
    const active=item.dataset.pub===selected;
    item.classList.toggle('active',active);
    item.setAttribute('aria-selected',String(active));
    item.tabIndex=active?0:-1;
  });
  document.querySelectorAll('[data-panel]').forEach(panel=>{
    const active=panel.dataset.panel===selected;
    panel.classList.toggle('active',active);
    panel.hidden=!active;
  });
};
publicationButtons.forEach((button,index)=>{
  button.addEventListener('click',()=>activatePublicationPanel(button.dataset.pub));
  button.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();
    let next=index;
    if(event.key==='ArrowLeft')next=(index-1+publicationButtons.length)%publicationButtons.length;
    if(event.key==='ArrowRight')next=(index+1)%publicationButtons.length;
    if(event.key==='Home')next=0;
    if(event.key==='End')next=publicationButtons.length-1;
    publicationButtons[next].focus();
    activatePublicationPanel(publicationButtons[next].dataset.pub);
  });
});
if(publicationButtons.length)activatePublicationPanel(publicationButtons.find(button=>button.getAttribute('aria-selected')==='true')?.dataset.pub||publicationButtons[0].dataset.pub);

const revealLinkedPublication=()=>{
  const panelByHash={
    '#scientific-papers':'articles',
    '#books':'books',
    '#new-book':'books'
  };
  const selectedPanel=panelByHash[window.location.hash];
  if(!selectedPanel)return;
  const publications=document.querySelector('#publications');
  if(!publications)return;
  activatePublicationPanel(selectedPanel);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    const headerOffset=header?.offsetHeight||0;
    const targetTop=publications.getBoundingClientRect().top+window.scrollY-headerOffset;
    window.scrollTo({top:targetTop,behavior:'auto'});
  }));
};
revealLinkedPublication();
window.addEventListener('hashchange',revealLinkedPublication);

const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(item=>revealObserver.observe(item));

{
  const carousel=document.querySelector('[data-hero-carousel]');
  if(carousel){
    const slides=[...carousel.querySelectorAll('[data-hero-slide]')];
    const dots=[...carousel.querySelectorAll('[data-hero-dot]')];
    const content=carousel.querySelector('[data-hero-content]');
    const release=carousel.querySelector('[data-hero-release]');
    const figureRelease=carousel.querySelector('[data-hero-figure-release]');
    const kicker=carousel.querySelector('[data-hero-kicker]');
    const title=carousel.querySelector('[data-hero-title]');
    const lede=carousel.querySelector('[data-hero-lede]');
    const primary=carousel.querySelector('[data-hero-primary]');
    const secondary=carousel.querySelector('[data-hero-secondary]');
    const foot=carousel.querySelector('[data-hero-foot]');
    const footLink=carousel.querySelector('[data-hero-foot-link]');
    const loadSlide=slide=>{
      if(slide?.dataset.src&&!slide.getAttribute('src'))slide.setAttribute('src',slide.dataset.src);
    };
    const features=[
      {
        kicker:'Publications Eofauna · Livres et recherche évaluée par les pairs',title:'La science,<br><em>publiée.</em>',
        lede:'Des études évaluées par les pairs aux ouvrages de référence richement illustrés, notre travail documente l’anatomie, l’évolution et les dimensions des animaux disparus.',
        primaryLabel:'Découvrir les publications',primaryHref:'publications/index.html',foot:'Livres × articles évalués par les pairs × paléontologie',
        footLabel:'Ouvrir les publications ↘',footHref:'publications/index.html',showRelease:true,showFigureRelease:false
      },
      {
        kicker:'Figurines scientifiques Eofauna',title:'La préhistoire,<br><em>reconstituée.</em>',
        lede:'Nous transformons les données paléontologiques actuelles en figurines anatomiquement rigoureuses, en recherches et en expériences visuelles.',
        primaryLabel:'Découvrir notre méthode',primaryHref:'method/index.html',secondaryLabel:'Voir toutes les figurines',secondaryHref:'figures/index.html',
        foot:'Science × anatomie × sculpture',footLabel:'Découvrir le processus ↘',footHref:'method/index.html',showRelease:false,showFigureRelease:true
      }
    ];
    const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current=0;
    let rotationTimer;
    let copyTimer;
    const scheduleRotation=()=>{
      window.clearInterval(rotationTimer);
      if(!reducedMotion&&!document.hidden)rotationTimer=window.setInterval(()=>showFeature((current+1)%features.length),5000);
    };
    const showFeature=(index,resetTimer=false)=>{
      if(index===current&&!resetTimer)return;
      current=index;
      carousel.classList.toggle('hero--publications',index===0);
      slides.forEach((slide,slideIndex)=>{
        const active=slideIndex===index;
        if(active)loadSlide(slide);
        slide.classList.toggle('is-active',active);
        slide.setAttribute('aria-hidden',String(!active));
      });
      dots.forEach((dot,dotIndex)=>{
        const active=dotIndex===index;
        dot.classList.toggle('is-active',active);
        dot.setAttribute('aria-current',String(active));
      });
      content.classList.add('is-changing');
      window.clearTimeout(copyTimer);
      copyTimer=window.setTimeout(()=>{
        const feature=features[index];
        kicker.textContent=feature.kicker;
        title.innerHTML=feature.title;
        lede.textContent=feature.lede;
        primary.textContent=feature.primaryLabel;
        primary.href=feature.primaryHref;
        if(feature.secondaryLabel){
          secondary.innerHTML=`${feature.secondaryLabel} <span>↘</span>`;
          secondary.href=feature.secondaryHref;
          secondary.hidden=false;
          secondary.setAttribute('aria-hidden','false');
        }else{
          secondary.hidden=true;
          secondary.setAttribute('aria-hidden','true');
        }
        foot.textContent=feature.foot;
        footLink.textContent=feature.footLabel;
        footLink.href=feature.footHref;
        release.classList.toggle('is-hidden',!feature.showRelease);
        release.setAttribute('aria-hidden',String(!feature.showRelease));
        figureRelease.classList.toggle('is-hidden',!feature.showFigureRelease);
        figureRelease.setAttribute('aria-hidden',String(!feature.showFigureRelease));
        content.classList.remove('is-changing');
      },reducedMotion?0:230);
      if(resetTimer)scheduleRotation();
    };
    dots.forEach(dot=>dot.addEventListener('click',()=>showFeature(Number(dot.dataset.heroDot),true)));
    carousel.addEventListener('mouseenter',()=>window.clearInterval(rotationTimer));
    carousel.addEventListener('mouseleave',scheduleRotation);
    carousel.addEventListener('focusin',()=>window.clearInterval(rotationTimer));
    carousel.addEventListener('focusout',()=>window.setTimeout(()=>{if(!carousel.contains(document.activeElement))scheduleRotation()},0));
    document.addEventListener('visibilitychange',scheduleRotation);
    slides.forEach((slide,index)=>slide.setAttribute('aria-hidden',String(index!==0)));
    const loadDeferredSlides=()=>slides.slice(1).forEach(loadSlide);
    if(document.readyState==='complete')loadDeferredSlides();
    else window.addEventListener('load',loadDeferredSlides,{once:true});
    scheduleRotation();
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
