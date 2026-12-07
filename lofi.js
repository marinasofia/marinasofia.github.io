// The text version: smooth scrolling, each row settling in as it reaches you, and the
// key numbers counting up once. Everything is already on the page without this script.
(() => {
  const G = window.gsap, ST = window.ScrollTrigger, Split = window.SplitText, Lenis = window.Lenis;
  if (!G || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (ST) G.registerPlugin(ST);
  if (Split) G.registerPlugin(Split);

  if (Lenis) {
    const lenis = new Lenis({ lerp: .1, wheelMultiplier: .9 });
    if (ST) lenis.on('scroll', ST.update);
    G.ticker.add((t) => lenis.raf(t * 1000));
    G.ticker.lagSmoothing(0);
    // in-page links glide instead of jumping
    document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const el = document.getElementById(a.getAttribute('href').slice(1)); if (!el) return;
      e.preventDefault(); lenis.scrollTo(el, { offset: -24 });
    }));
  }

  // the headline rises out of its line, then the lede and the links follow
  const h1 = document.querySelector('h1');
  if (Split && h1) {
    const s = new Split(h1, { type: 'lines,chars', mask: 'lines' });
    G.from(s.chars, { yPercent: 110, duration: 1, stagger: .018, ease: 'expo.out', onComplete: () => s.revert() });
  }
  G.from('.lede, header', { opacity: 0, y: 10, duration: .9, stagger: .1, ease: 'power3.out', delay: .35 });

  if (!ST) return;
  // every section title draws its rule, every row settles in
  document.querySelectorAll('h2').forEach((h) => G.from(h, { opacity: 0, y: 14, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 90%', once: true } }));
  document.querySelectorAll('main li').forEach((li) => G.from(li, { opacity: 0, y: 26, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: li, start: 'top 92%', once: true } }));

  // numbers in the bold result lines count up from zero the first time they are seen
  const fmt = (v, src) => {
    const dec = (src.split('.')[1] || '').length;
    return src.includes(',') ? Math.round(v).toLocaleString('en-US') : v.toFixed(dec);
  };
  document.querySelectorAll('.proj strong').forEach((el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      // two or more digits, or a decimal: "Dec 2" stays a date
      const parts = n.textContent.split(/(\d[\d,]*\.\d+|\d[\d,]+\d|\d{2,})/);
      if (parts.length < 2) return;
      const frag = document.createDocumentFragment();
      parts.forEach((p, k) => {
        if (k % 2) { const s = document.createElement('span'); s.className = 'num'; s.dataset.to = p; s.textContent = p; frag.append(s); }
        else if (p) frag.append(p);
      });
      n.replaceWith(frag);
    });
    el.querySelectorAll('.num').forEach((s) => {
      const src = s.dataset.to, to = parseFloat(src.replace(/,/g, '')), o = { v: 0 };
      s.style.minWidth = s.offsetWidth + 'px'; s.textContent = fmt(0, src);
      G.to(o, { v: to, duration: 1.6, ease: 'power2.out', onUpdate: () => { s.textContent = fmt(o.v, src); }, onComplete: () => { s.textContent = src; },
        scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
  });
})();
