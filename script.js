(function () {
  'use strict';

  var envelope = document.getElementById('envelope');
  var letter = document.getElementById('letter');

  if (!envelope || !letter) return;

  function toggleLetter() {
    envelope.classList.toggle('open');
    envelope.setAttribute('aria-expanded', envelope.classList.contains('open'));
  }

  envelope.addEventListener('click', function () {
    toggleLetter();
  });

  envelope.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleLetter();
    }
  });

  /* Verhindern, dass Klick auf den Brief den Umschlag schließt */
  letter.addEventListener('click', function (e) {
    e.stopPropagation();
  });
})();
