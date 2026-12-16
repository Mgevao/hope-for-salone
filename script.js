(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menuButton.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = '☰';
    }));
  }

  // Program category filtering
  const filterButtons = document.querySelectorAll('[data-filter]');
  const programCards = document.querySelectorAll('[data-category]');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    programCards.forEach(card => card.hidden = !(category === 'all' || card.dataset.category === category));
  }));

  // Accessible FAQ accordion
  document.querySelectorAll('.faq-question').forEach(button => button.addEventListener('click', () => {
    const answer = document.getElementById(button.getAttribute('aria-controls'));
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    if (answer) answer.hidden = expanded;
    const icon = button.querySelector('[data-faq-icon]');
    if (icon) icon.textContent = expanded ? '+' : '−';
  }));

  // Donation amount selection and transparent demo checkout
  const amountButtons = document.querySelectorAll('[data-donation-amount]');
  const amountInput = document.querySelector('#donation-amount');
  const amountOutput = document.querySelector('[data-amount-output]');
  amountButtons.forEach(button => button.addEventListener('click', () => {
    amountButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const amount = button.dataset.donationAmount;
    if (amountInput) amountInput.value = amount;
    if (amountOutput) amountOutput.textContent = amount === 'custom' ? 'Custom amount' : `Le ${Number(amount).toLocaleString()}`;
    const custom = document.querySelector('#custom-amount');
    if (custom) custom.hidden = amount !== 'custom';
  }));

  // Front-end form feedback. No information is transmitted or stored.
  document.querySelectorAll('form[data-demo-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const message = form.querySelector('.form-message');
      if (!form.reportValidity()) return;
      if (form.matches('[data-donation-form]')) {
        const amount = amountInput?.value;
        const customAmount = document.querySelector('#custom-amount')?.value;
        if ((!amount || amount === 'custom') && !(Number(customAmount) > 0)) {
          if (message) message.textContent = 'Please choose or enter a valid donation amount.';
          return;
        }
        if (message) message.textContent = 'Thank you. This is a demonstration only; no payment has been taken or donor information sent.';
      } else if (message) {
        message.textContent = 'Thank you. Your form passed validation. This demonstration does not send or store submissions.';
      }
      form.reset();
      amountButtons.forEach(item => item.classList.remove('active'));
      if (amountInput) amountInput.value = '';
      if (amountOutput) amountOutput.textContent = 'Not selected';
      const custom = document.querySelector('#custom-amount');
      if (custom) custom.hidden = true;
    });
  });

  // Scroll reveal and back-to-top
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }), {threshold: 0.12});
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('in-view'));

  const backTop = document.querySelector('.back-top');
  if (backTop) {
    window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 500), {passive:true});
    backTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
