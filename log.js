/* 인조이풀 방문·클릭 기록 — GoatCounter
   - 쿠키를 쓰지 않고, 누구인지 알 수 있는 정보는 보내지 않는다. 어느 버튼이 눌렸는지만 센다.
   - 아래 CODE 가 비어 있으면 아무것도 하지 않는다.
   - /letters/ (가정별 레터)와 /teum/ 에는 달지 않는다. */
(function () {
  var CODE = 'injoyfull';   // GoatCounter 가입 때 정한 주소 이름 (예: 이름.goatcounter.com → '이름')

  var PAGES = {
    '/': '홈', '/program/': '프로그램', '/club/': '창작클럽', '/about/': '소개', '/hanna/': '한나',
    '/menu/': '행복맛집', '/test/': '감각스위치', '/for-business/': '기업워크숍',
    '/notes/molip/': '글-몰입', '/notes/first-day/': '글-첫날', '/notes/why/': '글-왜',
    '/en/': 'EN 홈', '/en/programs/': 'EN 프로그램', '/en/club/': 'EN 창작클럽',
    '/en/about/': 'EN 소개', '/en/hanna/': 'EN 한나', '/en/test/': 'EN 감각스위치',
    '/oneword/': '원워드'
  };
  var SKIP = '#btnO, #btnX, #s1, #s2, #s3, #s4, #s5, #recs';   // 감각 스위치의 답, 원워드에서 고른 말·단어는 기록하지 않는다

  function clean(s, n) {
    s = (s || '').replace(/[→←↗✕›]/g, ' ').replace(/\s+/g, ' ').trim();
    return s.length > n ? s.slice(0, n).trim() + '…' : s;
  }
  function pageName() {
    var p = location.pathname.replace(/index\.html$/, '');
    return PAGES[p] || p;
  }
  function areaName(el) {
    if (el.closest('header')) return '위 메뉴';
    if (el.closest('footer')) return '맨 아래';
    if (el.closest('.hero')) return '첫 화면';
    var s = el.closest('section'), h = s && s.querySelector('h1, h2, h3');
    if (!h) return '아래 문의';
    h = h.cloneNode(true);
    h.querySelectorAll('small, [lang="en"], .en, .sub').forEach(function (x) { x.remove(); });
    h.querySelectorAll('br').forEach(function (x) { x.replaceWith(' '); });
    return clean(h.textContent, 18) || '아래 문의';
  }
  function labelOf(el) {
    if (el.closest('header') && el.querySelector('img')) return '로고';
    var h = el.querySelector('h2, h3, h4, b'), img = el.querySelector('img[alt]');
    return clean(el.getAttribute('aria-label'), 28) || clean(h && h.textContent, 28) ||
           clean(el.textContent, 28) || clean(img && img.alt, 28) || '이름 없음';
  }
  function whereTo(el) {
    var u = el.getAttribute('href') || '';
    if (/naver\.me|map\.naver/.test(u)) return ' (네이버)';
    if (/pf\.kakao/.test(u)) return ' (카카오)';
    if (/instagram/.test(u)) return ' (인스타)';
    if (/blog\.naver/.test(u)) return ' (블로그)';
    return '';
  }
  function nameOf(el) { return pageName() + ' › ' + areaName(el) + ' › ' + labelOf(el) + whereTo(el); }

  function onClick(e) {
    if (e.type === 'auxclick' && e.button !== 1) return;
    var el = e.target.closest && e.target.closest('a[href], button, summary');
    if (!el || el.closest(SKIP)) return;
    var gc = window.goatcounter;
    if (gc && gc.count) gc.count({ path: '클릭: ' + nameOf(el), title: '클릭', event: true });
  }

  window.injoyfullLog = { nameOf: nameOf };
  if (!CODE) return;
  window.goatcounter = { no_events: true };
  document.addEventListener('click', onClick, true);
  document.addEventListener('auxclick', onClick, true);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + CODE + '.goatcounter.com/count');
  document.head.appendChild(s);
})();
