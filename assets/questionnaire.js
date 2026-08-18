(() => {
  const translations = {
    en: {
      button: 'Figures questionnaire', kicker: 'Help shape future Eofauna figures', titleLead: 'Share your', titleEm: 'ideas.',
      description: 'Which prehistoric animals would you like Eofauna to create next? Tell us your priorities and help guide future figures.',
      privacy: 'The questionnaire is provided through Google Forms and loads only when you open this window. Google’s privacy policy and terms apply.',
      translate: 'Translate questionnaire ↗', translateHelp: 'Open the form in a new tab and use your browser’s page translation. Automatic translation may vary for scientific terms.',
      close: 'Close figures questionnaire', frameTitle: 'Eofauna figures questionnaire', loading: 'Loading questionnaire…',
      fallback: 'Having trouble viewing the form?', open: 'Open the questionnaire in a new tab ↗'
    },
    es: {
      button: 'Cuestionario de figuras', kicker: 'Ayúdanos a dar forma a futuras figuras de Eofauna', titleLead: 'Comparte tus', titleEm: 'ideas.',
      description: '¿Qué animales prehistóricos te gustaría que Eofauna creara próximamente? Cuéntanos tus prioridades y ayúdanos a orientar las futuras figuras.',
      privacy: 'El cuestionario se ofrece mediante Google Forms y solo se carga cuando abres esta ventana. Se aplican la política de privacidad y las condiciones de Google.',
      translate: 'Traducir cuestionario ↗', translateHelp: 'Ábrelo en una pestaña nueva y utiliza la traducción de páginas de tu navegador. La traducción automática puede variar en los términos científicos.',
      close: 'Cerrar el cuestionario de figuras', frameTitle: 'Cuestionario de figuras de Eofauna', loading: 'Cargando cuestionario…',
      fallback: '¿Tienes problemas para ver el formulario?', open: 'Abrir el cuestionario en una pestaña nueva ↗'
    },
    eu: {
      button: 'Figuren galdetegia', kicker: 'Lagundu Eofaunaren etorkizuneko figurak zehazten', titleLead: 'Partekatu zure', titleEm: 'ideiak.',
      description: 'Zein historiaurreko animalia nahiko zenuke Eofaunak hurrengoan sortzea? Esan zure lehentasunak eta lagundu etorkizuneko figurak bideratzen.',
      privacy: 'Galdetegia Google Forms bidez eskaintzen da, eta leiho hau irekitzen duzunean soilik kargatzen da. Googleren pribatutasun-politika eta baldintzak aplikatzen dira.',
      translate: 'Galdetegia itzuli ↗', translateHelp: 'Ireki fitxa berri batean eta erabili nabigatzailearen orrialde-itzulpena. Itzulpen automatikoa desberdina izan daiteke termino zientifikoetan.',
      close: 'Itxi figuren galdetegia', frameTitle: 'Eofaunaren figuren galdetegia', loading: 'Galdetegia kargatzen…',
      fallback: 'Arazoak dituzu formularioa ikusteko?', open: 'Ireki galdetegia fitxa berri batean ↗'
    },
    de: {
      button: 'Figuren-Fragebogen', kicker: 'Gestalten Sie zukünftige Eofauna-Figuren mit', titleLead: 'Teilen Sie Ihre', titleEm: 'Ideen.',
      description: 'Welche prähistorischen Tiere soll Eofauna als Nächstes erschaffen? Teilen Sie uns Ihre Prioritäten mit und helfen Sie, zukünftige Figuren mitzugestalten.',
      privacy: 'Der Fragebogen wird über Google Forms bereitgestellt und erst geladen, wenn Sie dieses Fenster öffnen. Es gelten die Datenschutzbestimmungen und Nutzungsbedingungen von Google.',
      translate: 'Fragebogen übersetzen ↗', translateHelp: 'Öffnen Sie ihn in einem neuen Tab und verwenden Sie die Seitenübersetzung Ihres Browsers. Bei wissenschaftlichen Fachbegriffen kann die automatische Übersetzung abweichen.',
      close: 'Figuren-Fragebogen schließen', frameTitle: 'Eofauna-Figuren-Fragebogen', loading: 'Fragebogen wird geladen…',
      fallback: 'Probleme bei der Anzeige des Formulars?', open: 'Fragebogen in einem neuen Tab öffnen ↗'
    },
    fr: {
      button: 'Questionnaire sur les figurines', kicker: 'Participez à la conception des futures figurines Eofauna', titleLead: 'Partagez vos', titleEm: 'idées.',
      description: 'Quels animaux préhistoriques aimeriez-vous voir Eofauna créer prochainement ? Indiquez-nous vos priorités et contribuez à orienter les futures figurines.',
      privacy: 'Le questionnaire est proposé par l’intermédiaire de Google Forms et ne se charge que lorsque vous ouvrez cette fenêtre. Les règles de confidentialité et les conditions de Google s’appliquent.',
      translate: 'Traduire le questionnaire ↗', translateHelp: 'Ouvrez-le dans un nouvel onglet et utilisez la traduction de pages de votre navigateur. La traduction automatique peut varier pour les termes scientifiques.',
      close: 'Fermer le questionnaire sur les figurines', frameTitle: 'Questionnaire Eofauna sur les figurines', loading: 'Chargement du questionnaire…',
      fallback: 'Vous ne parvenez pas à afficher le formulaire ?', open: 'Ouvrir le questionnaire dans un nouvel onglet ↗'
    },
    it: {
      button: 'Questionario sulle figure', kicker: 'Contribuisci a dare forma alle future figure Eofauna', titleLead: 'Condividi le tue', titleEm: 'idee.',
      description: 'Quali animali preistorici vorresti che Eofauna realizzasse prossimamente? Indicaci le tue priorità e aiutaci a orientare le figure future.',
      privacy: 'Il questionario è fornito tramite Google Forms e viene caricato solo quando apri questa finestra. Si applicano l’informativa sulla privacy e i termini di Google.',
      translate: 'Traduci il questionario ↗', translateHelp: 'Aprilo in una nuova scheda e utilizza la traduzione delle pagine del browser. La traduzione automatica può variare per i termini scientifici.',
      close: 'Chiudi il questionario sulle figure', frameTitle: 'Questionario Eofauna sulle figure', loading: 'Caricamento del questionario…',
      fallback: 'Hai problemi a visualizzare il modulo?', open: 'Apri il questionario in una nuova scheda ↗'
    },
    pl: {
      button: 'Ankieta o figurkach', kicker: 'Pomóż kształtować przyszłe figurki Eofauna', titleLead: 'Podziel się swoimi', titleEm: 'pomysłami.',
      description: 'Jakie prehistoryczne zwierzęta Eofauna powinna stworzyć w następnej kolejności? Przekaż nam swoje priorytety i pomóż wyznaczyć kierunek przyszłych figurek.',
      privacy: 'Ankieta jest udostępniana za pośrednictwem Formularzy Google i wczytuje się dopiero po otwarciu tego okna. Obowiązują polityka prywatności i warunki Google.',
      translate: 'Przetłumacz ankietę ↗', translateHelp: 'Otwórz ją w nowej karcie i użyj funkcji tłumaczenia stron w przeglądarce. Automatyczne tłumaczenie terminów naukowych może się różnić.',
      close: 'Zamknij ankietę o figurkach', frameTitle: 'Ankieta Eofauna o figurkach', loading: 'Wczytywanie ankiety…',
      fallback: 'Masz problem z wyświetleniem formularza?', open: 'Otwórz ankietę w nowej karcie ↗'
    },
    nl: {
      button: 'Vragenlijst over figuren', kicker: 'Denk mee over toekomstige Eofauna-figuren', titleLead: 'Deel je', titleEm: 'ideeën.',
      description: 'Welke prehistorische dieren zou je Eofauna hierna graag zien maken? Deel je prioriteiten en help richting te geven aan toekomstige figuren.',
      privacy: 'De vragenlijst wordt aangeboden via Google Forms en wordt pas geladen wanneer je dit venster opent. Het privacybeleid en de voorwaarden van Google zijn van toepassing.',
      translate: 'Vertaal de vragenlijst ↗', translateHelp: 'Open de vragenlijst in een nieuw tabblad en gebruik de paginavertaling van je browser. Automatische vertaling van wetenschappelijke termen kan afwijken.',
      close: 'Vragenlijst over figuren sluiten', frameTitle: 'Eofauna-vragenlijst over figuren', loading: 'Vragenlijst laden…',
      fallback: 'Problemen met het weergeven van het formulier?', open: 'Open de vragenlijst in een nieuw tabblad ↗'
    },
    zh: {
      button: '模型问卷', kicker: '参与塑造 Eofauna 的未来模型', titleLead: '分享你的', titleEm: '想法。',
      description: '你希望 Eofauna 接下来推出哪些史前动物模型？请告诉我们你的优先选择，帮助我们规划未来的模型。',
      privacy: '本问卷通过 Google 表单提供，仅在你打开此窗口时加载。Google 的隐私政策和服务条款适用。',
      translate: '翻译问卷 ↗', translateHelp: '在新标签页中打开问卷，并使用浏览器的网页翻译功能。科学术语的自动翻译可能存在差异。',
      close: '关闭模型问卷', frameTitle: 'Eofauna 模型问卷', loading: '正在加载问卷…',
      fallback: '无法查看表单？', open: '在新标签页中打开问卷 ↗'
    }
  };

  const language = document.documentElement.lang.toLowerCase().split('-')[0];
  const copy = translations[language] || translations.en;
  const googleLocale = language === 'zh' ? 'zh-CN' : language;
  const formBase = 'https://docs.google.com/forms/d/e/1FAIpQLSfakwAZf5GcqPh5LpSbBxJFF2ljlYkf5uoU_K_dcJbWFbZMGQ/viewform';
  const formUrl = `${formBase}?hl=${encodeURIComponent(googleLocale)}`;
  const embedUrl = `${formBase}?embedded=true&hl=${encodeURIComponent(googleLocale)}`;
  const translationControl = language === 'en' ? '' : `
        <div class="questionnaire-dialog__translation">
          <a class="questionnaire-dialog__translation-link" href="${formUrl}" target="_blank" rel="noopener noreferrer">${copy.translate}</a>
          <p>${copy.translateHelp}</p>
        </div>`;
  const retailerButtons = [...document.querySelectorAll('.filter-row [data-open-retailers]')];
  if (!retailerButtons.length) return;

  const createButton = () => {
    const button = document.createElement('button');
    button.className = 'questionnaire-button';
    button.type = 'button';
    button.textContent = copy.button;
    button.dataset.openQuestionnaire = '';
    return button;
  };

  const placeButton = (retailerButton, questionnaireButton) => {
    let actions = retailerButton.closest('.figure-actions');
    if (!actions) {
      actions = document.createElement('div');
      actions.className = 'figure-actions';
      retailerButton.before(actions);
      actions.append(retailerButton);
    }
    actions.insertBefore(questionnaireButton, retailerButton);
  };

  const questionnaireButtons = retailerButtons.map(retailerButton => {
    const previousControl = retailerButton.previousElementSibling;
    const button = previousControl?.matches('[data-open-questionnaire]') ? previousControl : createButton();
    button.textContent = copy.button;
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', 'questionnaire-dialog');
    placeButton(retailerButton, button);
    return button;
  });

  const questionnaireDialog = document.createElement('dialog');
  questionnaireDialog.className = 'retailer-dialog questionnaire-dialog';
  questionnaireDialog.id = 'questionnaire-dialog';
  questionnaireDialog.setAttribute('aria-labelledby', 'questionnaire-dialog-title');
  questionnaireDialog.setAttribute('aria-describedby', 'questionnaire-dialog-description');
  questionnaireDialog.innerHTML = `
    <div class="retailer-dialog__shell">
      <header class="retailer-dialog__header">
        <p class="kicker">${copy.kicker}</p>
        <h2 id="questionnaire-dialog-title">${copy.titleLead} <em>${copy.titleEm}</em></h2>
        <button class="retailer-dialog__close" type="button" data-close-questionnaire aria-label="${copy.close}">×</button>
      </header>
      <div class="questionnaire-dialog__body">
        <div class="questionnaire-dialog__intro">
          <p id="questionnaire-dialog-description">${copy.description}</p>
          <p class="questionnaire-dialog__privacy">${copy.privacy}</p>
        </div>
        ${translationControl}
        <div class="questionnaire-dialog__frame" data-questionnaire-frame-wrap data-loading="${copy.loading}">
          <iframe title="${copy.frameTitle}" data-questionnaire-frame data-src="${embedUrl}" loading="lazy">${copy.loading}</iframe>
        </div>
        <p class="questionnaire-dialog__fallback">${copy.fallback} <a href="${formUrl}" target="_blank" rel="noopener noreferrer">${copy.open}</a></p>
      </div>
    </div>`;

  const insertionPoint = document.querySelector('#legal-dialog, footer');
  if (insertionPoint) insertionPoint.before(questionnaireDialog);
  else document.body.append(questionnaireDialog);

  const closeQuestionnaire = questionnaireDialog.querySelector('[data-close-questionnaire]');
  const questionnaireFrame = questionnaireDialog.querySelector('[data-questionnaire-frame]');
  const questionnaireFrameWrap = questionnaireDialog.querySelector('[data-questionnaire-frame-wrap]');
  let returnFocus;

  const openDialog = button => {
    returnFocus = button;
    if (!questionnaireFrame.hasAttribute('src')) {
      questionnaireFrame.addEventListener('load', () => questionnaireFrameWrap.classList.add('is-loaded'), { once: true });
      questionnaireFrame.src = questionnaireFrame.dataset.src;
    }
    questionnaireDialog.showModal();
  };

  questionnaireButtons.forEach(button => button.addEventListener('click', () => openDialog(button)));
  closeQuestionnaire.addEventListener('click', () => questionnaireDialog.close());
  questionnaireDialog.addEventListener('cancel', event => {
    event.preventDefault();
    questionnaireDialog.close();
  });
  questionnaireDialog.addEventListener('click', event => {
    if (event.target === questionnaireDialog) questionnaireDialog.close();
  });
  questionnaireDialog.addEventListener('close', () => returnFocus?.focus());
})();
