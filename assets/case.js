(function () {
  document.querySelectorAll('.frame').forEach(function (f) {
    var v = f.querySelector('video'), btn = f.querySelector('.vplay');
    if (!v || !btn) return;
    v.addEventListener('waiting', function () { if (!v.paused) f.classList.add('loading'); });
    v.addEventListener('playing', function () { f.classList.remove('loading'); f.classList.add('on'); });
    v.addEventListener('pause', function () { f.classList.remove('loading', 'on'); });
    btn.addEventListener('click', function () {
      f.classList.add('on');
      if (v.readyState < 3) f.classList.add('loading');
      v.play().catch(function () { f.classList.remove('loading', 'on'); });
    });
    v.addEventListener('click', function () { if (!v.paused) v.pause(); });
  });
  document.querySelectorAll('.cv').forEach(function (b) {
    var use = b.querySelector('use');
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(b.dataset.copy).then(function () {
        b.classList.add('done'); use.setAttribute('href', '#i-check');
        setTimeout(function () { b.classList.remove('done'); use.setAttribute('href', '#i-copy'); }, 1500);
      });
    });
  });
})();
