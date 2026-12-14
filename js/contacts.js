/* contacts.js — показывает телефон и соцсети на странице «Контакты»,
   если они заполнены в config.js. Пустые блоки скрываются. */
(function () {
  var cfg = window.SITE_CONFIG || {};

  var phoneBox = document.querySelector('[data-contact-phone]');
  if (phoneBox && cfg.phone) {
    var link = document.createElement('a');
    link.href = 'tel:' + cfg.phone.replace(/[^\d+]/g, '');
    link.textContent = cfg.phone;
    phoneBox.appendChild(link);
    phoneBox.hidden = false;
  }

  var socialsBox = document.querySelector('[data-contact-socials]');
  if (socialsBox && cfg.socials && cfg.socials.length) {
    cfg.socials.forEach(function (item) {
      var a = document.createElement('a');
      a.href = item.url;
      a.textContent = item.title;
      a.target = '_blank';
      a.rel = 'noopener';
      socialsBox.appendChild(a);
    });
    socialsBox.hidden = false;
  }
})();
