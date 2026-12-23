// Galerie: Klick auf ein kleines Bild zeigt es groß. Ohne JavaScript öffnen die Links einfach das Bild.
(function () {
  var gross = document.getElementById('gross');
  if (!gross) return;
  var text = document.getElementById('bildtext');
  var alle = document.querySelectorAll('.daumen a');
  alle.forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      gross.href = a.href;
      var bild = gross.querySelector('img');
      bild.src = a.href;
      bild.alt = text.textContent = a.dataset.text || '';
      alle.forEach(function (x) { x.removeAttribute('aria-current'); });
      a.setAttribute('aria-current', 'true');
    });
  });
})();
