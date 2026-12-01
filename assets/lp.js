/* Shared motion for the sample sites.
   data-in: fade/rise on scroll · data-lines: line-by-line reveal (child spans) · data-par="n": parallax yPercent
   data-zoom: image settles from 1.15 · data-count: number counts up · data-hero: children enter on load
   ?shot=1 or reduced motion: everything stays static. */
(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]shot/.test(location.search);
  if (reduce || !window.gsap) return;
  document.documentElement.classList.add('anim');
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis){
    var l = new Lenis({lerp:.09}); l.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function(t){ l.raf(t * 1000); }); gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function(a){
      a.addEventListener('click', function(e){ var id = a.getAttribute('href'); if (id.length < 2) return; var el = document.querySelector(id); if (el){ e.preventDefault(); l.scrollTo(el, {offset:-60}); } });
    });
  }
  document.querySelectorAll('[data-lines]').forEach(function(h){
    h.querySelectorAll(':scope > span').forEach(function(s){ s.style.display = 'block'; s.style.overflow = 'hidden'; s.innerHTML = '<i style="display:block;font-style:normal">' + s.innerHTML + '</i>'; });
    var inHero = h.closest('[data-hero]');
    gsap.from(h.querySelectorAll(':scope > span > i'), inHero ? {yPercent:110, duration:1.4, ease:'power4.out', stagger:.14, delay:.35}
      : {yPercent:110, duration:1.3, ease:'power4.out', stagger:.12, scrollTrigger:{trigger:h, start:'top 86%', once:true}});
  });
  gsap.utils.toArray('[data-in]').forEach(function(el, i){
    var hero = el.closest('[data-hero]');
    gsap.to(el, hero ? {opacity:1, y:0, duration:1.2, ease:'power3.out', startAt:{y:24}, delay:.7 + i * .06}
      : {opacity:1, y:0, duration:1.1, ease:'power3.out', startAt:{y:34}, scrollTrigger:{trigger:el, start:'top 90%', once:true}});
  });
  gsap.utils.toArray('[data-par]').forEach(function(el){
    gsap.fromTo(el, {yPercent:-(+el.dataset.par || 10)}, {yPercent:+el.dataset.par || 10, ease:'none', scrollTrigger:{trigger:el.parentNode, start:'top bottom', end:'bottom top', scrub:true}});
  });
  gsap.utils.toArray('[data-zoom]').forEach(function(im){
    var hero = im.closest('[data-hero]');
    if (hero) gsap.fromTo(im, {scale:1.15}, {scale:1, duration:2.6, ease:'power2.out'});
    else gsap.fromTo(im, {scale:1.15}, {scale:1, ease:'none', scrollTrigger:{trigger:im.parentNode, start:'top bottom', end:'center center', scrub:true}});
  });
  gsap.utils.toArray('[data-count]').forEach(function(el){
    var o = {v:0}, n = +el.dataset.count, dec = (el.dataset.count.split('.')[1] || '').length;
    gsap.to(o, {v:n, duration:2, ease:'power2.out', scrollTrigger:{trigger:el, start:'top 88%', once:true}, onUpdate:function(){ el.textContent = o.v.toFixed(dec); }});
  });
  if (document.fonts) document.fonts.ready.then(function(){ ScrollTrigger.refresh(); });
})();
