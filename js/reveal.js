/* reveal.js — плавное появление блоков при прокрутке.
   Работают элементы с атрибутом data-reveal. */
(function () {
  var items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  // Если браузер не умеет IntersectionObserver, просто показываем всё
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(function (el) { observer.observe(el); });
})();
