/* form.js — форма заявки.
   1. Кнопка «Отправить» активна только после согласия на обработку данных.
   2. Проверяем поля.
   3. Отправляем заявку на почту из config.js через сервис пересылки.
   4. Если отправить не вышло, открываем письмо в почтовой программе. */
(function () {
  var cfg = window.SITE_CONFIG || {};
  // Перевод сообщений (если подключён js/i18n.js)
  var t = function (s) { return window.I18N ? window.I18N.t(s) : s; };

  document.querySelectorAll('[data-form]').forEach(initForm);

  function initForm(form) {
    var button = form.querySelector('[type="submit"]');
    var consent = form.querySelector('[name="consent"]');
    var status = form.querySelector('.form__status');

    function syncButton() { button.disabled = !consent.checked; }
    consent.addEventListener('change', syncButton);
    syncButton();

    // Убираем красную рамку, когда человек начал исправлять поле
    form.addEventListener('input', function (e) {
      var field = e.target.closest('.field');
      if (field) field.classList.remove('is-invalid');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var data = {
        name: form.elements.name.value.trim(),
        contact: form.elements.contact.value.trim(),
        time: form.elements.time.value.trim()
      };

      // Скрытое поле-ловушка: человек его не заполняет, бот заполняет
      if (form.elements._honey.value) { return showStatus(t('Заявка отправлена. Спасибо!'), 'ok'); }

      var problem = validate(data, form);
      if (problem) { return showStatus(problem, 'error'); }

      button.disabled = true;
      showStatus(t('Отправляю…'), '');

      send(data).then(function () {
        form.reset();
        syncButton();
        showStatus(t('Заявка отправлена. Спасибо, отвечу в ближайшее время.'), 'ok');
      }).catch(function () {
        // Запасной вариант: письмо в почтовой программе посетителя
        window.location.href = mailtoLink(data);
        showStatus(t('Не получилось отправить автоматически. Открываю письмо, а если оно не открылось, напишите на') + ' ' + cfg.email + '.', 'error');
        syncButton();
      });
    });

    function showStatus(text, kind) {
      status.textContent = text;
      status.className = 'form__status' + (kind ? ' is-' + kind : '');
    }
  }

  // Проверка полей: возвращает текст ошибки или пустую строку
  function validate(data, form) {
    var bad = null;
    if (!data.name) bad = ['name', t('Укажите, как к вам обращаться.')];
    else if (!isContact(data.contact)) bad = ['contact', t('Укажите email или номер телефона.')];
    if (!bad) return '';
    var field = form.elements[bad[0]].closest('.field');
    if (field) field.classList.add('is-invalid');
    form.elements[bad[0]].focus();
    return bad[1];
  }

  function isContact(value) {
    var isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    var digits = value.replace(/\D/g, '');
    return isEmail || digits.length >= 6;
  }

  // Отправка через сервис пересылки писем
  function send(data) {
    return fetch(cfg.formEndpoint + cfg.email, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        'ФИО / компания': data.name,
        'Email / телефон': data.contact,
        'Удобное время': data.time || 'не указано',
        _subject: cfg.formSubject,
        _template: 'table'
      })
    }).then(function (res) {
      if (!res.ok) throw new Error('send failed');
      return res.json();
    }).then(function (json) {
      if (json && (json.success === 'false' || json.success === false)) throw new Error('send failed');
    });
  }

  function mailtoLink(data) {
    var body = 'ФИО / компания: ' + data.name + '\nEmail / телефон: ' + data.contact +
      '\nУдобное время: ' + (data.time || 'не указано');
    return 'mailto:' + cfg.email + '?subject=' + encodeURIComponent(cfg.formSubject) +
      '&body=' + encodeURIComponent(body);
  }
})();
