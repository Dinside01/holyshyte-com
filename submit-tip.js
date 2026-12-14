(() => {
  const ENDPOINT_URL = 'https://formspree.io/f/YOUR_FORM_ID';

  const form = document.getElementById('hs-tip-form');
  const feedback = document.getElementById('hs-tip-feedback');
  if (!form || !feedback) return;

  const submitBtn = form.querySelector('.hs-tip-submit');
  const defaultBtnLabel = submitBtn?.textContent || 'Send Tip';

  function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = `hs-tip-feedback hs-tip-feedback--${type}`;
    feedback.hidden = false;
  }

  function hideFeedback() {
    feedback.hidden = true;
    feedback.textContent = '';
  }

  function isValidHttpUrl(raw) {
    try {
      const parsed = new URL(raw.trim());
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }

  function setSubmitting(isSubmitting) {
    if (!submitBtn) return;
    submitBtn.disabled = isSubmitting;
    submitBtn.textContent = isSubmitting ? 'Sending...' : defaultBtnLabel;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    hideFeedback();

    const urlInput = document.getElementById('tip-url');
    const categorySelect = document.getElementById('tip-category');
    const realitySelect = document.getElementById('tip-reality');
    const hookInput = document.getElementById('tip-hook');
    const creditInput = document.getElementById('tip-credit');
    const nodirtCheck = document.getElementById('tip-nodirt');

    const urlVal = (urlInput?.value || '').trim();
    const categoryVal = categorySelect?.value || '';
    const realityVal = realitySelect?.value || 'Unsure — verify';
    const hookVal = (hookInput?.value || '').trim();
    const creditVal = (creditInput?.value || '').trim();

    if (!isValidHttpUrl(urlVal)) {
      showFeedback('Please enter a valid http:// or https:// source URL.', 'error');
      urlInput?.focus();
      return;
    }

    if (!categoryVal) {
      showFeedback('Please choose a category for your tip.', 'error');
      categorySelect?.focus();
      return;
    }

    if (hookVal.length < 10) {
      showFeedback('Add a short note (at least 10 characters) explaining why it stands out.', 'error');
      hookInput?.focus();
      return;
    }

    if (!nodirtCheck?.checked) {
      showFeedback('Please confirm the tip fits the No-Dirt Standard before sending.', 'error');
      nodirtCheck?.focus();
      return;
    }

    if (ENDPOINT_URL.includes('YOUR_FORM_ID')) {
      showFeedback(
        'Replace YOUR_FORM_ID in ENDPOINT_URL with your live form endpoint before accepting submissions.',
        'error'
      );
      return;
    }

    const payload = {
      source_url: urlVal,
      category: categoryVal,
      reality_guess: realityVal,
      note: hookVal,
      tip_credit: creditVal,
      no_dirt_confirm: true,
    };

    setSubmitting(true);

    try {
      const response = await fetch(ENDPOINT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      form.reset();
      showFeedback(
        'Tip sent! We will check it against the No-Dirt Standard and Reality Rules.',
        'success'
      );
    } catch {
      showFeedback(
        'Could not send your tip right now. Please try again in a moment.',
        'error'
      );
    } finally {
      setSubmitting(false);
    }
  });

  form.addEventListener('reset', hideFeedback);
})();