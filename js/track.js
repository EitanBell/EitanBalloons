/* מדידת תנועה (Google Analytics 4) – קובץ אחד לכל דפי האתר.
   להדביק כאן את מזהה המדידה, בצורה G-XXXXXXXXXX. כשהוא ריק שום דבר לא נטען.
   דף הנחיתה lp-delivery.html מודד לבד: שם מדביקים את אותו מזהה ב-window.LP. */
(function () {
  var GA = 'G-10P0MG4D2S';
  if (!GA || location.hostname !== 'www.eitan-balloons.co.il') return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA, { allow_google_signals: false, allow_ad_personalization_signals: false });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
  document.head.appendChild(s);

  // נשלח רק מאיפה לחצו. שם, טלפון ותוכן ההודעה לא נשלחים.
  function where(el) {
    if (el.closest('.fwa')) return 'float';
    if (el.closest('footer')) return 'footer';
    if (el.closest('header, nav')) return 'header';
    if (el.closest('.cform')) return 'contact';
    return 'page';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    if (a.href.indexOf('https://wa.me/') === 0) gtag('event', 'whatsapp_click', { place: where(a) });
    else if (a.href.indexOf('tel:') === 0) gtag('event', 'phone_click', { place: where(a) });
  }, true);
  // הטפסים פותחים וואטסאפ מתוך קוד, לכן נספרים בשליחה ורק כשהפרטים תקינים
  document.addEventListener('submit', function (e) {
    var n = document.getElementById('fName'), p = document.getElementById('fPhone');
    if (!n || !p || !n.value.trim() || p.value.replace(/\D/g, '').length < 9) return;
    gtag('event', 'whatsapp_click', { place: e.target.id === 'waitForm' ? 'course_waitlist' : 'form' });
  });
})();
