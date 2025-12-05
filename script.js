// script.js — interactive behavior for portfolio
document.addEventListener('DOMContentLoaded', () => {
  // set current year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Toast helper
  function showToast(text){
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = text;
    t.style.display = 'block';
    clearTimeout(showToast._t);
    showToast._t = setTimeout(()=> t.style.display = 'none', 1800);
  }

  // Copy email
  const copyBtn = document.getElementById('copyEmail');
  if (copyBtn){
    copyBtn.addEventListener('click', () => {
      const emailEl = document.getElementById('emailText');
      const email = emailEl ? emailEl.textContent.trim() : '';
      if (!email) { showToast('Email не найден'); return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => showToast('Email скопирован'))
        .catch(()=> showToast('Не удалось скопировать'));
      } else {
        // fallback
        const ta = document.createElement('textarea');
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          showToast('Email скопирован');
        } catch (e) {
          showToast('Не удалось скопировать');
        }
        document.body.removeChild(ta);
      }
    });
  }

  // Contact / hire buttons (mailto)
  const contactBtn = document.getElementById('contactBtn');
  if (contactBtn) contactBtn.addEventListener('click', ()=> {
    window.location.href = 'mailto:musakerimov228@gmail.com?subject=Hiring%20inquiry';
  });

  const hireBtn = document.getElementById('hireBtn');
  if (hireBtn) hireBtn.addEventListener('click', ()=> {
    window.location.href = 'mailto:musakerimov228@gmail.com?subject=Job%20opportunity';
  });

  // Download CV (open in new tab). Replace path if hosted elsewhere.
  function openCV(){
    const url = 'Musa-Karimov-CV.pdf'; // <- замените на реальный путь к PDF при хостинге
    try {
      window.open(url, '_blank');
    } catch (e) {
      showToast('Не удалось открыть CV');
    }
  }
  const dlBtn = document.getElementById('downloadBtn');
  if (dlBtn) dlBtn.addEventListener('click', openCV);
  const dlSmall = document.getElementById('downloadSmall');
  if (dlSmall) dlSmall.addEventListener('click', openCV);

  // Projects filter demo
  const filterBtn = document.getElementById('filterBtn');
  const viewMoreBtn = document.getElementById('viewMore');
  if (filterBtn){
    filterBtn.addEventListener('click', ()=> {
      const projects = Array.from(document.querySelectorAll('.projects .proj'));
      if (projects.length === 0) { showToast('Проекты отсутствуют'); return; }
      projects.forEach((p,i) => p.style.display = (i % 2 === 0) ? 'block' : 'none');
      showToast('Показаны только избранные проекты');
    });
  }
  if (viewMoreBtn){
    viewMoreBtn.addEventListener('click', ()=> {
      const projects = Array.from(document.querySelectorAll('.projects .proj'));
      projects.forEach(p => p.style.display = 'block');
      showToast('Показаны все проекты');
    });
  }

  // Accessibility: Enter on project opens simple alert (can be replaced by modal)
  document.querySelectorAll('.proj').forEach(card => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const title = card.querySelector('h4') ? card.querySelector('h4').innerText : 'Project';
        alert(title);
      }
    });
  });
});
