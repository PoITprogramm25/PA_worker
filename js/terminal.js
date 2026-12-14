/* terminal.js — эффект печати строк в окне-терминале на главной.
   Строки уже есть в HTML (видны и без скриптов), здесь только
   считаем длину и задержки для CSS-анимации .is-typing (clip-path, дешёвая для слабых устройств). */
(function () {
  var term = document.querySelector('[data-terminal]');
  if (!term) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var lines = term.querySelectorAll('.t-line');
  var time = 1.0; // пауза перед началом, секунды

  lines.forEach(function (line, i) {
    var chars = line.textContent.trim().length + (i === lines.length - 1 ? 2 : 1);
    var dur = Math.max(0.4, chars * 0.035);
    line.style.setProperty('--chars', chars);
    line.style.setProperty('--dur', dur + 's');
    line.style.setProperty('--delay', time + 's');
    time += dur + 0.25;
  });

  term.classList.add('is-typing');
})();
