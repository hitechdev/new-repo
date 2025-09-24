// script.js — small UI interactions: mobile menu toggle, range display, fake pagination, sort
document.addEventListener('DOMContentLoaded', function () {
  // Range slider -> show value near it (simple)
  const rangeInputs = document.querySelectorAll('input[type="range"]');
  rangeInputs.forEach((range) => {
    const parent = range.parentElement;
    const label = document.createElement('div');
    label.style.marginTop = '8px';
    label.style.fontSize = '13px';
    label.style.color = '#6b7280';
    label.textContent = `Price: 0 to ${range.value}`;
    parent.appendChild(label);
    range.addEventListener('input', (e) => {
      label.textContent = `Price: 0 to ${e.target.value}`;
    });
  });

  

  // Simple sort UI if you had one (placeholder)
  // You can wire it to actual sorting with data attributes.
  // Here we just show a toast when selection changes
  // (No sort select element in provided HTML; if you add one with id="sortSelect" this will work.)
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      alert('Sort by: ' + e.target.value);
    });
  }

  // Mobile menu toggle (if you later implement a toggle button with id='mobileMenuBtn' and class 'navbar')
  const mobileBtn = document.getElementById('mobileMenuBtn');
  if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
      const nav = document.querySelector('.navbar ul');
      if (!nav) return;
      nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
      nav.style.background = '#fff';
      nav.style.position = 'absolute';
      nav.style.top = '64px';
      nav.style.right = '20px';
      nav.style.padding = '12px';
      nav.style.borderRadius = '8px';
      nav.style.boxShadow = '0 10px 30px rgba(4,15,45,0.08)';
    });
  }

  // Nice little UX: clicking a job-card flashes it
  document.querySelectorAll('.job-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // ignore clicks on inputs if any
      if (e.target.tagName.toLowerCase() === 'a' || e.target.tagName.toLowerCase() === 'button') return;
      card.style.transition = 'box-shadow .18s, transform .12s';
      card.style.transform = 'translateY(-4px)';
      setTimeout(()=> card.style.transform = '', 180);
    });
  });
});
