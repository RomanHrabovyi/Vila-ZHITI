(() => {
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Date defaults + guard rails (checkout stays after checkin)
  const checkin = document.getElementById('checkin');
  const checkout = document.getElementById('checkout');
  const today = new Date();
  const toISO = (d) => d.toISOString().slice(0, 10);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const dayAfter = new Date(today);
  dayAfter.setDate(today.getDate() + 2);

  if (checkin && checkout) {
    checkin.min = toISO(today);
    checkin.value = toISO(tomorrow);
    checkout.min = toISO(dayAfter);
    checkout.value = toISO(dayAfter);

    checkin.addEventListener('change', () => {
      const next = new Date(checkin.value);
      next.setDate(next.getDate() + 1);
      checkout.min = toISO(next);
      if (new Date(checkout.value) <= new Date(checkin.value)) {
        checkout.value = toISO(next);
      }
    });
  }

  // Guests stepper
  const guestsValue = document.getElementById('guestsValue');
  const guestsMinus = document.getElementById('guestsMinus');
  const guestsPlus = document.getElementById('guestsPlus');
  let guests = 2;
  const MIN_GUESTS = 1;
  const MAX_GUESTS = 12;
  const renderGuests = () => { guestsValue.textContent = String(guests); };
  guestsMinus.addEventListener('click', () => {
    guests = Math.max(MIN_GUESTS, guests - 1);
    renderGuests();
  });
  guestsPlus.addEventListener('click', () => {
    guests = Math.min(MAX_GUESTS, guests + 1);
    renderGuests();
  });

  // Check availability button -> scroll to inquiry form and prefill dates/guests
  const checkAvailability = document.getElementById('checkAvailability');
  const dateInField = document.getElementById('dateIn');
  const dateOutField = document.getElementById('dateOut');
  const guestsInputField = document.getElementById('guestsInput');

  checkAvailability.addEventListener('click', () => {
    if (dateInField && checkin) dateInField.value = checkin.value;
    if (dateOutField && checkout) dateOutField.value = checkout.value;
    if (guestsInputField) guestsInputField.value = String(guests);
    document.getElementById('inquiry').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Inquiry form (front-end only, no backend wired up yet)
  const form = document.getElementById('inquiryForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    status.textContent = 'Дякуємо! Ваш запит на бронювання надіслано — ми зв’яжемося з вами найближчим часом.';
    status.classList.add('is-success');
    form.reset();
  });

  document.getElementById('year').textContent = String(new Date().getFullYear());
})();
