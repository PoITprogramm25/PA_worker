/* demo.js — окно-терминал с демо проекта.
   Страница демо не грузится, пока человек не нажмёт «Запустить демо»:
   так страница проекта открывается быстро даже на слабом телефоне или старом компьютере.
   Если у проекта несколько версий (вкладки в шапке окна), можно переключаться между ними. */
(function () {
  var t = function (s) { return window.I18N ? window.I18N.t(s) : s; };

  document.querySelectorAll('[data-demo]').forEach(function (box) {
    var screen = box.querySelector('.demo__screen');
    var runBtn = box.querySelector('[data-demo-run]');
    var tabs = box.querySelectorAll('[data-demo-tab]');
    var src = box.dataset.src;
    var frame = null;
    var note = null;

    function start() {
      screen.classList.add('is-running');
      screen.innerHTML = '';

      note = document.createElement('p');
      note.className = 'demo__note';
      note.textContent = t('Загрузка демо…');
      screen.appendChild(note);

      frame = document.createElement('iframe');
      frame.title = box.dataset.name + ' demo';
      frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups');
      frame.addEventListener('load', function () { if (note) { note.remove(); note = null; } });
      frame.addEventListener('error', function () { if (note) note.textContent = t('Не удалось загрузить демо. Откройте его в новом окне.'); });
      frame.src = src;
      screen.appendChild(frame);
    }

    if (runBtn) runBtn.addEventListener('click', start);

    // Переключение версий демо
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        src = tab.dataset.demoTab;
        box.dataset.src = src;
        tabs.forEach(function (x) { x.setAttribute('aria-pressed', x === tab ? 'true' : 'false'); });
        // Кнопка «в новом окне» ведёт на выбранную версию
        var open = box.closest('.project').querySelector('.project__info a[target="_blank"]');
        if (open) open.href = src;
        if (frame) { start(); }
      });
    });
  });
})();
