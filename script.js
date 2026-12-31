/* ==========================================================================
   ImageWorks Creative — AI Website Design

   Two things on this page need a script. The entrance reveal, because it has
   to know when a section comes into view, and the before/after wipe, because
   its divider follows a range input. The process and the FAQ are native
   <details>. Everything else is CSS.

   Both degrade if this file never runs: the stylesheet hides a reveal only
   while `data-anim` is set, and the wipe rests where both designs show.

   Loaded with `defer`, so the document is parsed by the time this runs, and
   wrapped so nothing here reaches the global scope.
   ========================================================================== */

(function () {
  'use strict';

  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------------
     1 · ENTRANCE REVEALS
     Once per element, and only where the browser supports IntersectionObserver
     and the visitor has not asked for reduced motion.
     ------------------------------------------------------------------------ */
  function setupReveals() {
    const targets = Array.from(document.querySelectorAll('.reveal'));
    if (!targets.length) return;

    // Either way the flag goes on: the stylesheet only hides a reveal while
    // the page is in a position to bring it back.
    root.setAttribute('data-anim', 'on');

    if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
      for (const el of targets) el.classList.add('is-revealed');
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });

    for (const el of targets) observer.observe(el);

    // The negative rootMargin means anything sitting in the last slice of a
    // fully-scrolled page would never trigger. Once the visitor reaches the
    // bottom, reveal whatever is still waiting.
    const revealRemainder = () => {
      const atBottom = window.innerHeight + window.scrollY >=
                       document.documentElement.scrollHeight - 2;
      if (!atBottom) return;

      for (const el of targets) {
        if (el.classList.contains('is-revealed')) continue;
        el.classList.add('is-revealed');
        observer.unobserve(el);
      }
      window.removeEventListener('scroll', revealRemainder);
    };

    window.addEventListener('scroll', revealRemainder, { passive: true });
    window.addEventListener('load', revealRemainder);
    revealRemainder();
  }

  /* ------------------------------------------------------------------------
     2 · THE BEFORE / AFTER WIPE
     The divider's position is one custom property, and the range input is the
     only thing that sets it. The stylesheet defaults it to the halfway mark,
     so if this never runs both designs are still on screen — just fixed.
     ------------------------------------------------------------------------ */
  function setupCompare() {
    const compare = document.querySelector('[data-ba]');
    if (!compare) return;

    const range = compare.querySelector('[data-ba-range]');
    if (!range) return;

    // Both the two tags and the two readings declare a side, so one pass
    // lights whichever of them belongs to the half being shown.
    const sided = Array.from(compare.querySelectorAll('[data-ba-side]'));

    // Where the control rests, which is where both designs are on screen. The
    // markup sets it — a little off the halfway mark, so the divider lands in
    // the gutter of the refined page instead of through a word.
    const resting = Number(range.defaultValue);

    const apply = () => {
      const position = Number(range.value);
      compare.style.setProperty('--ba', position + '%');

      // At the resting point both sides are showing, so both stay lit.
      for (const el of sided) {
        const showing = el.dataset.baSide === 'before' ? position >= resting : position <= resting;
        el.classList.toggle('is-active', showing);
        // only the tags are pressable; the readings just follow
        if (el.tagName === 'BUTTON') el.setAttribute('aria-pressed', showing ? 'true' : 'false');
      }
    };

    range.addEventListener('input', apply);

    // and each tag throws the divider to its own end
    for (const tag of sided.filter((el) => el.tagName === 'BUTTON')) {
      tag.addEventListener('click', () => {
        range.value = tag.dataset.baSide === 'before' ? range.max : range.min;
        apply();
      });
    }

    apply();
  }

  /* ------------------------------------------------------------------------
     3 · BOOT
     ------------------------------------------------------------------------ */
  setupReveals();
  setupCompare();
}());
