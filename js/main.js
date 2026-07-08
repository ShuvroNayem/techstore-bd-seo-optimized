// TechStore BD - shared front-end behaviour
document.addEventListener('DOMContentLoaded', function () {

  // Mobile navigation toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-header nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // Contact page: prefill message with product name passed via ?product=
  var messageField = document.getElementById('message');
  var formNote = document.querySelector('.form-note');
  if (messageField) {
    var params = new URLSearchParams(window.location.search);
    var product = params.get('product');
    if (product) {
      messageField.value = 'Hi, I would like more information about the ' + product + '.';
      if (formNote) {
        formNote.textContent = 'Asking about: ' + product;
        formNote.classList.add('is-visible');
      }
    }
  }
});
