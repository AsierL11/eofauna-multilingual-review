(() => {
  const retailerButtons = [...document.querySelectorAll('.filter-row [data-open-retailers]')];
  if (!retailerButtons.length) return;

  const createButton = () => {
    const button = document.createElement('button');
    button.className = 'questionnaire-button';
    button.type = 'button';
    button.textContent = 'Figures questionnaire';
    button.dataset.openQuestionnaire = '';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', 'questionnaire-dialog');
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
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', 'questionnaire-dialog');
    placeButton(retailerButton, button);
    return button;
  });

  let questionnaireDialog = document.querySelector('#questionnaire-dialog');
  if (!questionnaireDialog) {
    questionnaireDialog = document.createElement('dialog');
    questionnaireDialog.className = 'retailer-dialog questionnaire-dialog';
    questionnaireDialog.id = 'questionnaire-dialog';
    questionnaireDialog.setAttribute('aria-labelledby', 'questionnaire-dialog-title');
    questionnaireDialog.setAttribute('aria-describedby', 'questionnaire-dialog-description');
    questionnaireDialog.innerHTML = `
      <div class="retailer-dialog__shell">
        <header class="retailer-dialog__header">
          <p class="kicker">Help shape future Eofauna figures</p>
          <h2 id="questionnaire-dialog-title">Share your <em>ideas.</em></h2>
          <button class="retailer-dialog__close" type="button" data-close-questionnaire aria-label="Close figures questionnaire">×</button>
        </header>
        <div class="questionnaire-dialog__body">
          <div class="questionnaire-dialog__intro">
            <p id="questionnaire-dialog-description">Which prehistoric animals would you like Eofauna to create next? Tell us your priorities and help guide future figures.</p>
            <p class="questionnaire-dialog__privacy">The questionnaire is provided through Google Forms and loads only when you open this window. Google’s privacy policy and terms apply.</p>
          </div>
          <div class="questionnaire-dialog__frame" data-questionnaire-frame-wrap>
            <iframe title="Eofauna figures questionnaire" data-questionnaire-frame data-src="https://docs.google.com/forms/d/e/1FAIpQLSfakwAZf5GcqPh5LpSbBxJFF2ljlYkf5uoU_K_dcJbWFbZMGQ/viewform?embedded=true&amp;hl=en" loading="lazy">Loading…</iframe>
          </div>
          <p class="questionnaire-dialog__fallback">Having trouble viewing the form? <a href="https://docs.google.com/forms/d/e/1FAIpQLSfakwAZf5GcqPh5LpSbBxJFF2ljlYkf5uoU_K_dcJbWFbZMGQ/viewform?hl=en" target="_blank" rel="noreferrer">Open the questionnaire in a new tab ↗</a></p>
        </div>
      </div>`;

    const insertionPoint = document.querySelector('#legal-dialog, footer');
    if (insertionPoint) insertionPoint.before(questionnaireDialog);
    else document.body.append(questionnaireDialog);
  }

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
