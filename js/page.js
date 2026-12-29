// The contact address goes here, and only here. Example: var CONTACT_EMAIL = 'name@example.com';
// While it is empty the page says that contact details will follow.
var CONTACT_EMAIL = '';

(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sections rise softly into place once; without this script, or with reduced motion, they simply stand there.
  document.documentElement.classList.add('js');
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) { if (entry.isIntersecting) { entry.target.classList.add('in'); seen.unobserve(entry.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.rise').forEach(function (el) { seen.observe(el); });

  // "Send a vehicle": the opening picture comes alive. The clip starts on the frame of the still and loads only when asked for.
  // shortcut: every press plays the same crossing from the start, so the flywheel starts from the still's speed again; a live scene is the upgrade if pressing must add up.
  var pass = document.getElementById('pass'), send = document.getElementById('send'), said = document.getElementById('said');
  send.addEventListener('click', function () {
    send.textContent = 'Loading…'; pass.currentTime = 0;
    pass.play().catch(function () { send.textContent = 'Send a vehicle'; said.textContent = 'The clip could not be played.'; });
  });
  pass.addEventListener('playing', function () {
    pass.classList.add('on'); send.textContent = 'Send a vehicle';
    said.textContent = 'Vehicles cross the deck. Each axle folds the fingers down and pushes the flywheel a little faster. Afterwards it keeps turning and slowly loses speed.';
  });
  pass.addEventListener('ended', function () { send.textContent = 'Send it again'; });

  // Clips load and play only while on screen, each with its own button. The model's clips play once; the footage loops.
  document.querySelectorAll('.film video, .frame video').forEach(function (video) {
    var button = video.parentNode.querySelector('button'), stopped = calm, what = button.getAttribute('aria-label');
    var label = function () {
      var word = !video.paused ? 'Pause' : video.ended ? 'Play again' : 'Play';
      button.textContent = word; if (what) button.setAttribute('aria-label', what.replace(/^Play/, word));
    };
    video.addEventListener('play', label); video.addEventListener('pause', label); video.addEventListener('ended', label); label();
    button.addEventListener('click', function () { stopped = !video.paused; stopped ? video.pause() : video.play(); });
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting && !stopped && !video.ended) video.play().catch(function () {}); else video.pause();
    }, { threshold: 0.5 }).observe(video);
  });

  // Contact: two mail links once the address is known. They open the visitor's own mail program, so no service is needed.
  if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(CONTACT_EMAIL)) {
    var reach = document.getElementById('reach'), link = function (text, subject, solid) {
      var a = document.createElement('a'); a.className = 'btn' + (solid ? ' solid' : ''); a.textContent = text;
      a.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject); return a;
    };
    var row = document.createElement('div'), line = document.createElement('p');
    row.className = 'acts'; row.append(link('Partner with us', 'Partnership enquiry', true), link('Contact us', 'Enquiry', false));
    line.textContent = CONTACT_EMAIL;
    reach.replaceChildren(row, line);
  }
})();
