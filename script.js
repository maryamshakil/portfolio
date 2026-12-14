// Scroll reveal
(function () {
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in-view'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in-view'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (e) { io.observe(e); });
})();

// Active nav link
(function () {
  var links = document.querySelectorAll('.nav-link');
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      links.forEach(function (l) { l.classList.remove('active'); });
      var a = document.querySelector('.nav-link[data-nav="' + en.target.id + '"]');
      if (a) a.classList.add('active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(function (l) { var s = document.getElementById(l.dataset.nav); if (s) io.observe(s); });
})();

// Light/dark toggle
(function () {
  var root = document.documentElement, btn = document.getElementById('themeToggle'), saved = null;
  try { saved = localStorage.getItem('ms-portfolio-theme'); } catch (e) {}
  if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  btn.addEventListener('click', function () {
    var cur = root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = cur === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('ms-portfolio-theme', next); } catch (e) {}
  });
})();

// Project screenshots: show a placeholder if the image file is missing
document.querySelectorAll('img.shot').forEach(function (img) {
  img.addEventListener('error', function () {
    var ph = document.createElement('div');
    ph.className = 'shot-ph';
    ph.textContent = 'Add screenshot: ' + img.getAttribute('src');
    img.replaceWith(ph);
  });
});

// Contact form -> mailto
(function () {
  var form = document.getElementById('contactForm'), status = document.getElementById('cf-status'), btn = document.getElementById('cf-submit');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = form.name.value.trim(), m = form.email.value.trim(), t = form.message.value.trim();
    if (!n || !m || !t) { status.textContent = 'Please fill in every field.'; status.className = 'form-status err'; return; }
    var url = 'mailto:maryamshakil676@gmail.com?subject=' + encodeURIComponent('Portfolio message from ' + n) +
      '&body=' + encodeURIComponent(t + '\n\n— ' + n + ' (' + m + ')');
    btn.disabled = true;
    status.textContent = 'Opening your email app…'; status.className = 'form-status ok';
    window.location.href = url;
    setTimeout(function () { btn.disabled = false; }, 1200);
  });
})();
