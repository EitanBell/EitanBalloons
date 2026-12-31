/* בישראל (לפי אזור הזמן של המכשיר) האתר תמיד נפתח בעברית. בחו"ל: מעבר אוטומטי לאנגלית
   לפי שפת המכשיר, ושמירת השפה שהגולש בחר.
   נטען ראשון בדף, לפני שמשהו מוצג. דף חדש שיש לו גרסה באנגלית: להוסיף ל-EN. */
(function () {
  var EN = {'/': '/en/', '/courses': '/en/courses', '/gallery': '/en/gallery', '/privacy': '/en/privacy'};
  var get = function (s, k) { try { return window[s].getItem(k); } catch (e) { return null; } };
  var set = function (s, k, v) { try { window[s].setItem(k, v); } catch (e) {} };
  var path = location.pathname.replace(/(index)?\.html$/, '') || '/';
  var isEn = path.indexOf('/en') === 0 && (path.length === 3 || path.charAt(3) === '/');
  var choice = get('localStorage', 'eb-lang');
  var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  var hebrew = [].some.call(langs, function (l) { return /^(he|iw)\b/i.test(l); });

  var zone = '';
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var israel = /^(Asia\/(Jerusalem|Tel_Aviv)|Israel)$/.test(zone);
  // מנועי חיפוש ותצוגות קישור נשארים בדף שביקשו, כדי ששתי השפות יופיעו בגוגל
  var bot = /bot|crawl|spider|slurp|google|lighthouse|facebookexternalhit|whatsapp|preview/i.test(navigator.userAgent);

  // בישראל, מי שהגיע ממנוע חיפוש לדף באנגלית עובר לדף המקביל בעברית
  if (isEn && israel && !bot && /^(https?:\/\/([\w-]+\.)*(google|bing|duckduckgo|yahoo|ecosia)\.[a-z.]+(\/|$)|android-app:\/\/com\.google\.)/.test(document.referrer)) {
    for (var he in EN) if (EN[he].replace(/\/$/, '') === path.replace(/\/$/, '')) {
      set('sessionStorage', 'eb-ref', document.referrer);
      location.replace(he + location.search + location.hash);
      return;
    }
  }

  if (!isEn && EN[path] && !israel) {
    // מי שכבר גולש בתוך האתר לא מועבר באמצע
    var inside = document.referrer && document.referrer.split('/')[2].replace(/^www\./, '') === location.host.replace(/^www\./, '');
    if (!bot && !inside && (choice === 'en' || (!choice && !hebrew))) {
      if (!choice) set('sessionStorage', 'eb-auto', '1');
      if (document.referrer) set('sessionStorage', 'eb-ref', document.referrer);
      location.replace(EN[path] + location.search + location.hash);
      return;
    }
  }

  // לחיצה על כפתור שפה נשמרת לביקורים הבאים
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[hreflang]');
    if (a) set('localStorage', 'eb-lang', a.hreflang);
  }, true);

  // הודעה קטנה בדפים באנגלית, למי שהועבר אוטומטית או שהמכשיר שלו בעברית
  if (!isEn || choice || !(hebrew || israel || get('sessionStorage', 'eb-auto'))) return;
  document.addEventListener('DOMContentLoaded', function () {
    var link = document.querySelector('#navLinks a[hreflang="he"]');
    if (!link) return;
    var css = document.createElement('style');
    css.textContent = '#lang-note{position:fixed;z-index:140;left:50%;bottom:5.9rem;transform:translateX(-50%);display:flex;align-items:center;gap:.7rem;width:max-content;max-width:calc(100vw - 2rem);padding:.45rem;padding-inline-start:1.2rem;border-radius:999px;background:#fff;color:#16141a;border:2px solid #f9be2d;box-shadow:0 12px 34px rgba(0,0,0,.28);font:1rem/1.3 "Varela Round",Heebo,sans-serif}' +
      '#lang-note a{background:#f9be2d;color:#0a0a0a;text-decoration:none;border-radius:999px;padding:.6rem 1.1rem;min-height:44px;display:flex;align-items:center;white-space:nowrap}' +
      '#lang-note button{width:44px;height:44px;border:0;border-radius:50%;background:none;color:#5b5762;font-size:1.2rem;cursor:pointer;flex:none}' +
      '@media (min-width:761px){#lang-note{left:auto;right:1.2rem;transform:none}}';
    document.head.appendChild(css);
    var box = document.createElement('div');
    box.id = 'lang-note'; box.lang = 'he'; box.dir = 'rtl';
    box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'בחירת שפה');
    box.innerHTML = '<span>מעדיפים בעברית?</span><a hreflang="he">לאתר בעברית</a><button type="button" aria-label="סגירה והמשך באנגלית">✕</button>';
    box.querySelector('a').href = link.getAttribute('href');
    box.querySelector('button').onclick = function () { set('localStorage', 'eb-lang', 'en'); box.remove(); };
    document.body.insertBefore(box, document.getElementById('skip-link').nextSibling);
  });
})();
