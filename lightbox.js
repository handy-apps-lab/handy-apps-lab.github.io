// Anteprima: click pe o poză → se deschide mare, cu săgeți ‹ › (și tastatură / glisare), fără să părăsești pagina
(function () {
  const box = document.createElement('div');
  box.className = 'lb';
  box.innerHTML = '<button class="lb-x" aria-label="Close">×</button><button class="lb-p" aria-label="Previous">‹</button><img alt="" /><button class="lb-n" aria-label="Next">›</button><div class="lb-c"></div>';
  document.body.appendChild(box);
  const img = box.querySelector('img'), cnt = box.querySelector('.lb-c');
  let list = [], i = 0;
  const show = () => { img.src = list[i].href; img.alt = list[i].querySelector('img').alt; cnt.textContent = (i + 1) + ' / ' + list.length; box.classList.toggle('one', list.length < 2); };
  const go = (d) => { i = (i + d + list.length) % list.length; show(); };
  const close = () => { box.classList.remove('on'); document.body.style.overflow = ''; };
  document.querySelectorAll('.shots').forEach((g) => {
    const links = [...g.querySelectorAll('a')];
    links.forEach((a, k) => a.addEventListener('click', (e) => {
      e.preventDefault(); list = links; i = k; show(); box.classList.add('on'); document.body.style.overflow = 'hidden';
    }));
  });
  box.querySelector('.lb-p').onclick = (e) => { e.stopPropagation(); go(-1); };
  box.querySelector('.lb-n').onclick = (e) => { e.stopPropagation(); go(1); };
  box.querySelector('.lb-x').onclick = close;
  box.addEventListener('click', (e) => { if (e.target === box) close(); });
  document.addEventListener('keydown', (e) => {
    if (!box.classList.contains('on')) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'ArrowRight') go(1);
  });
  let x0 = null;
  box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); x0 = null; });
})();
