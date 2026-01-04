(function(){
  const btn = document.getElementById('hamburgerBtn');
  const nav = document.getElementById('navMenu');
  if (!btn || !nav) return;
  function closeMenu(){
    btn.setAttribute('aria-expanded','false');
    btn.classList.remove('open');
    nav.classList.remove('open');
    nav.setAttribute('aria-hidden','true');
  }
  btn.addEventListener('click', ()=>{
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    btn.classList.toggle('open');
    nav.classList.toggle('open');
    nav.setAttribute('aria-hidden', String(expanded));
  });
  document.addEventListener('click', (e)=>{
    if (!nav.contains(e.target) && !btn.contains(e.target) && nav.classList.contains('open')) closeMenu();
  });
  document.addEventListener('keydown', (e)=>{
    if (e.key === 'Escape' && nav.classList.contains('open')){ closeMenu(); btn.focus(); }
  });
})();
