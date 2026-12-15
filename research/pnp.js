// arulhealth.org/research/patients-are-not-paperwork
// Scroll behaviour for "Patients are not paperwork." Every number and every
// message is in the HTML. This file only: grows the chart bars and lifts the
// redaction bars off three numbers as each figure is reached, fills the two
// unit grids, checks the boxes on the checklist as its steps scroll past,
// tracks the exhibit bar, and types the search line on the end card.
// It never hides or fades body text. With JS off the page reads in full.
(function () {
  const doc = document.documentElement;
  doc.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  // ---- Unit grids: counts come from data attributes, in the order given ----
  // <div class="cells" data-cells="k-ink:149,k-hatch:145,k-open:90">
  $$('[data-cells]').forEach((grid) => {
    const frag = document.createDocumentFragment();
    grid.dataset.cells.split(',').forEach((part) => {
      const [cls, count] = part.split(':');
      for (let k = 0; k < +count; k++) {
        const cell = document.createElement('i');
        cell.className = cls;
        frag.appendChild(cell);
      }
    });
    grid.appendChild(frag);
  });

  // ---- Figures: bars grow and redaction bars lift, once, when reached ------
  const figures = $$('.pnp .fig, .pnp .figs');
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        seen.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    figures.forEach((el) => seen.observe(el));
  } else {
    figures.forEach((el) => el.classList.add('in'));
  }

  // ---- The checklist: the step nearest the trigger line decides how many
  //      boxes are checked ------------------------------------------------
  $$('[data-scrolly]').forEach((wrap) => {
    const rows = $$('[data-at]', wrap);
    const counter = wrap.querySelector('[data-desk-n]');
    const steps = $$('.step', wrap);
    let active = null;
    function activate(step) {
      if (step === active) return;
      active = step;
      const n = steps.indexOf(step);
      let checked = 0;
      rows.forEach((r) => { const on = +r.dataset.at <= n; r.classList.toggle('on', on); if (on) checked++; });
      if (counter) counter.textContent = checked + ' of ' + rows.length;
    }
    // Desktop: the middle of the screen. Phones: the checklist is pinned
    // across the top, so the trigger sits lower, where the text is being read.
    const phone = window.matchMedia('(max-width: 900px)').matches;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) activate(en.target); });
    }, { rootMargin: phone ? '-62% 0px -36% 0px' : '-45% 0px -45% 0px' });
    steps.forEach((s) => io.observe(s));
    activate(steps[0]);
    // The checklist is pinned at the middle of the screen: the stylesheet
    // needs its height to do that (--desk-h).
    const desk = wrap.querySelector('.desk');
    if (desk) {
      const measure = () => wrap.style.setProperty('--desk-h', desk.offsetHeight + 'px');
      measure();
      if ('ResizeObserver' in window) new ResizeObserver(measure).observe(desk);
      else window.addEventListener('resize', measure);
    }
  });

  // ---- Exhibit bar: which exhibit we are in -------------------------------
  const bar = document.querySelector('.pbar');
  if (bar) {
    const links = $$('ol a', bar);
    const secs = links.map((a) => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
    let current = -1, queued = false;
    function update() {
      queued = false;
      const y = window.scrollY + 140;
      let i = -1;
      secs.forEach((s, k) => { if (s.getBoundingClientRect().top + window.scrollY <= y) i = k; });
      if (i === current) return;
      current = i;
      links.forEach((a, k) => { if (k === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      const a = links[i];
      if (a) { const ol = a.closest('ol'); ol.scrollTo({ left: a.offsetLeft - ol.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' }); }
    }
    window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  // ---- End card: the search line types through who could ever understand ---
  const search = document.querySelector('[data-type]');
  if (search) {
    const out = search.querySelector('[data-out]');
    const words = JSON.parse(search.dataset.type);
    const line = (w) => 'how could ' + w + ' ever understand?';
    if (reduce) {
      out.textContent = line(words[words.length - 1]);
    } else {
      let w = 0, n = 0, dir = 1, timer = 0, running = false, done = false;
      out.textContent = '';
      const tick = () => {
        const full = line(words[w]);
        n += dir;
        out.textContent = full.slice(0, n);
        let wait = dir > 0 ? 55 : 22;
        if (dir > 0 && n >= full.length) {
          if (w === words.length - 1) { running = false; done = true; return; }   // stop on the last word
          dir = -1; wait = 1300;
        } else if (dir < 0 && n <= 'how could '.length) {
          dir = 1; w++; wait = 260;
        }
        timer = setTimeout(tick, wait);
      };
      // Runs only while the end card is on screen.
      new IntersectionObserver(([en]) => {
        search.classList.toggle('paused', !en.isIntersecting);
        if (en.isIntersecting && !running && !done) {
          running = true; w = 0; n = 0; dir = 1; tick();
        } else if (!en.isIntersecting) {
          clearTimeout(timer); running = false;
        }
      }, { threshold: 0.6 }).observe(search);
    }
  }
})();
