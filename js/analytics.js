// Google Analytics 4. Paste the Measurement ID (looks like G-XXXXXXXXXX) below.
// While it is empty, nothing loads and no data is collected.
(function () {
  var GA_ID = '';
  if (!GA_ID || navigator.doNotTrack === '1') return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_ID, { anonymize_ip: true });

  // Count successful form submissions (contact, newsletter, framework and book requests).
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f && f.matches && f.matches('form[data-ajax="true"]')) {
      var n = f.querySelector('input[name="form_name"]');
      gtag('event', 'form_submit', { form_name: n ? n.value : 'form' });
    }
  }, true);
})();
