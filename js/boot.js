/* boot.js — подключается в <head> до отрисовки страницы.
   1. Помечает документ классом .js (анимации включаются только если скрипты работают).
   2. Заранее ставит язык из сохранённого выбора, чтобы страница не «прыгала». */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  try {
    if (localStorage.getItem('site-lang') === 'en') root.lang = 'en';
  } catch (e) { /* localStorage может быть недоступен, это не страшно */ }
})();
