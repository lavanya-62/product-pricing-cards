const toggle = document.getElementById('billing-toggle');
const amounts = document.querySelectorAll('.amount');
const periods = document.querySelectorAll('.period');
const notes = document.querySelectorAll('.billing-note');
const monthlyLabel = document.getElementById('monthly-label');
const yearlyLabel = document.getElementById('yearly-label');

function setBillingPeriod(isYearly) {
  toggle.setAttribute('aria-checked', String(isYearly));
  toggle.setAttribute('aria-label', isYearly ? 'Switch to monthly billing' : 'Switch to yearly billing');
  amounts.forEach(amount => {
    amount.textContent = isYearly ? amount.dataset.year : amount.dataset.month;
  });
  periods.forEach(period => {
    period.textContent = isYearly ? '/ month' : '/ month';
  });
  notes.forEach(note => {
    note.textContent = isYearly ? 'Billed annually' : 'Billed monthly';
  });
  monthlyLabel.classList.toggle('selected-label', !isYearly);
  yearlyLabel.classList.toggle('selected-label', isYearly);
}

toggle.addEventListener('click', () => {
  const isYearly = toggle.getAttribute('aria-checked') !== 'true';
  setBillingPeriod(isYearly);
});

setBillingPeriod(false);
