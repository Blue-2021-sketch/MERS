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

  // The opening plays by itself and repeats. Its first frame is the still, so each round fades out to the still and starts again without a jump.
  var pass = document.getElementById('pass'), hold = document.getElementById('hold'), halted = calm, inView = false;
  var name = function () { hold.textContent = halted ? 'Play' : 'Pause'; };
  var roll = function () {
    if (halted || !inView) return;
    pass.play().catch(function (e) { if (e.name === 'NotAllowedError') { halted = true; name(); } }); // a phone saving power may refuse; the button then says Play
  };
  pass.addEventListener('playing', function () { pass.classList.add('on'); });
  pass.addEventListener('timeupdate', function () { if (pass.duration - pass.currentTime < 0.9) pass.classList.remove('on'); });
  pass.addEventListener('ended', function () { setTimeout(function () { pass.currentTime = 0; roll(); }, 300); });
  hold.addEventListener('click', function () { halted = !halted; name(); halted ? pass.pause() : roll(); });
  addEventListener('load', function () { // text and pictures first, then the clip
    new IntersectionObserver(function (entries) { inView = entries[0].isIntersecting; inView ? roll() : pass.pause(); }).observe(pass);
  });
  name();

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
