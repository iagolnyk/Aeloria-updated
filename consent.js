/* Aeloria cookie consent: loads the Meta Pixel ONLY after the visitor clicks "Accept".
   Replace YOUR_PIXEL_ID below once you have it from Meta Events Manager.
   Until then, the banner works and nothing is sent to Meta. */
(function () {
  var PIXEL_ID = 'YOUR_PIXEL_ID';
  var KEY = 'aeloria_consent'; // stores "granted" or "denied"

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadPixel() {
    if (window.fbq || PIXEL_ID === 'YOUR_PIXEL_ID') return;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
  }

  function removeBanner() { var b = document.getElementById('cc-banner'); if (b) b.remove(); }

  function showBanner() {
    removeBanner();
    var d = document.createElement('div');
    d.id = 'cc-banner';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Cookie choices');
    d.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;max-width:640px;margin:0 auto;' +
      'background:#fff;color:#1f2937;border:1px solid #e5e7eb;border-radius:12px;' +
      'box-shadow:0 10px 30px rgba(0,0,0,.12);padding:20px;z-index:9999;font:15px/1.5 system-ui,sans-serif';
    d.innerHTML =
      '<p style="margin:0 0 12px"><strong>Your privacy choices</strong><br>' +
      'With your permission, we would like to use the Meta Pixel to measure our adverts and show them to ' +
      'people who have visited this site. It sets cookies and shares your visit with Meta. ' +
      'Nothing is set unless you accept. <a href="/privacy.html" style="text-decoration:underline">Read our policy</a>.</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<button id="cc-reject" style="flex:1;min-width:140px;padding:10px 16px;border-radius:8px;border:1px solid #111827;background:#fff;color:#111827;cursor:pointer;font-weight:600">Reject</button>' +
      '<button id="cc-accept" style="flex:1;min-width:140px;padding:10px 16px;border-radius:8px;border:1px solid #111827;background:#111827;color:#fff;cursor:pointer;font-weight:600">Accept</button>' +
      '</div>';
    document.body.appendChild(d);
    document.getElementById('cc-accept').onclick = function () { setChoice('granted'); removeBanner(); loadPixel(); };
    document.getElementById('cc-reject').onclick = function () {
      var hadPixel = !!window.fbq;
      setChoice('denied'); removeBanner();
      if (hadPixel) location.reload(); // stops the pixel if consent is withdrawn mid-visit
    };
  }

  // Lets a "Cookie settings" link reopen the banner at any time.
  window.openCookieSettings = showBanner;

  function init() {
    var c = getChoice();
    if (c === 'granted') loadPixel();
    else if (c !== 'denied') showBanner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
