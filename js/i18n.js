/* i18n.js — переключатель языка RU / EN.
   Русский текст лежит прямо в HTML. Английские переводы берутся из js/lang-en.js
   по ключу: ключ = русский текст элемента.
   Размечены элементы:
     data-i18n                 — переводится текст элемента
     data-i18n-attrs="a,b"     — переводятся перечисленные атрибуты (placeholder, alt, aria-label, content)
   Выбор языка запоминается в localStorage. */
(function () {
  var EN = window.I18N_EN || {};
  var STORE = 'site-lang';
  var root = document.documentElement;

  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }

  // Запоминаем русские оригиналы один раз
  var textNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  textNodes.forEach(function (el) { el.dataset.ru = el.textContent; });

  var attrNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n-attrs]'));
  attrNodes.forEach(function (el) {
    el.dataset.i18nAttrs.split(',').forEach(function (a) {
      el.setAttribute('data-ru-' + a, el.getAttribute(a));
    });
  });

  var ruTitle = document.title;
  var buttons = document.querySelectorAll('.lang [data-lang]');
  var lang = 'ru';

  // Перевод одной строки для скриптов (форма, демо)
  function t(ru) {
    return lang === 'en' && EN[norm(ru)] ? EN[norm(ru)] : ru;
  }

  function apply(next) {
    lang = next === 'en' ? 'en' : 'ru';
    root.lang = lang;

    textNodes.forEach(function (el) {
      var ru = el.dataset.ru;
      el.textContent = (lang === 'en' && EN[norm(ru)]) ? EN[norm(ru)] : ru;
    });
    attrNodes.forEach(function (el) {
      el.dataset.i18nAttrs.split(',').forEach(function (a) {
        var ru = el.getAttribute('data-ru-' + a);
        el.setAttribute(a, (lang === 'en' && EN[norm(ru)]) ? EN[norm(ru)] : ru);
      });
    });
    document.title = (lang === 'en' && EN[norm(ruTitle)]) ? EN[norm(ruTitle)] : ruTitle;

    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false');
    });
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      apply(b.dataset.lang);
      try { localStorage.setItem(STORE, lang); } catch (e) {}
    });
  });

  window.I18N = { t: t, get lang() { return lang; } };

  var saved = 'ru';
  try { saved = localStorage.getItem(STORE) || 'ru'; } catch (e) {}
  apply(saved);
})();
