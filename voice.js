// Đọc tiếng Anh bằng giọng có sẵn của trình duyệt, dùng chung cho cả ba phần.
// Nếu không đọc được thì hiện thông báo #voiceNote thay vì im lặng.
window.Voice = (() => {
  const el = id => document.getElementById(id);
  const has = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const list = () => (has ? speechSynthesis.getVoices() : []);
  const lang = v => v.lang.replace('_', '-').toLowerCase();
  // Giọng Anh (en-GB) hay Mỹ (en-US), người học tự chọn. Không có đúng giọng đó thì dùng giọng tiếng Anh khác.
  const KEY = 'flash-a1a2-accent', NAMES = { 'en-GB': 'Anh', 'en-US': 'Mỹ' };
  let accent = 'en-GB';
  try { if (localStorage.getItem(KEY) === 'en-US') accent = 'en-US'; } catch (e) {}
  const exact = a => list().find(v => lang(v) === a.toLowerCase());
  // Giọng người học chọn riêng cho từng kiểu Anh/Mỹ; không chọn thì lấy giọng tốt nhất máy có.
  const PICK = 'flash-a1a2-voice';
  let picks = {};
  try { picks = JSON.parse(localStorage.getItem(PICK)) || {}; } catch (e) {}
  const score = v => (/natural|neural/i.test(v.name) ? 5 : /premium|enhanced|siri/i.test(v.name) ? 4 : /google|online/i.test(v.name) ? 3
    : /espeak|albert|bad news|bahh|bells|boing|bubbles|cellos|eddy|flo|fred|good news|grandma|grandpa|jester|junior|kathy|organ|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox/i.test(v.name) ? -1 : 1);
  const usable = a => { const en = list().filter(v => lang(v).startsWith('en')), own = en.filter(v => lang(v) === a.toLowerCase()); return (own.length ? own : en).sort((x, y) => score(y) - score(x)); };
  const english = a => { const all = usable(a || accent); return all.find(v => v.name === picks[a || accent]) || all[0]; };
  let current = null, timer = 0, wait = 0, failed = false;

  // Danh sách giọng có thể tải chậm: danh sách trống chưa có nghĩa là không có giọng.
  const missing = () => !has || failed || (list().length > 0 && !english());
  const changed = () => document.dispatchEvent(new Event('voicestate'));

  function note(on) {
    el('voiceNote').hidden = !on;
    // Trang nằm trong khung (như claude.ai) không biết địa chỉ thật của mình, nên không có nút chép.
    el('voiceCopy').hidden = window.top !== window || !/^https?:$/.test(location.protocol);
  }
  function fail() { clearTimeout(timer); failed = true; note(true); changed(); }
  function works() { clearTimeout(timer); if (!missing() || failed) { const was = failed; failed = false; note(missing()); if (was) changed(); } }

  // want: giọng bắt buộc cho câu này (trò Nghe âm luôn dùng en-GB).
  function speak(text, rate, want) {
    if (!has) { fail(); return; }
    clearTimeout(timer); clearTimeout(wait);
    if (list().length && !english()) note(true);
    // Dấu chấm giúp giọng đọc kết thúc trọn từ, không nuốt âm cuối.
    const u = new SpeechSynthesisUtterance(/[.?!…]$/.test(text) ? text : text + '.'), v = english(want);
    if (v) u.voice = v;
    u.lang = v ? v.lang : want || accent; u.rate = rate;
    current = u;
    // Có trình duyệt chỉ báo onend mà không báo onstart.
    u.onstart = u.onend = () => { if (u === current) works(); };
    u.onerror = e => { if (u === current && !/interrupted|canceled/.test(e.error)) fail(); };
    // Sau 2 giây chưa đọc thì báo; nếu máy có giọng và đang chuẩn bị đọc thì chờ thêm 3 giây.
    timer = setTimeout(() => {
      if (english() && (speechSynthesis.speaking || speechSynthesis.pending)) timer = setTimeout(fail, 3000);
      else fail();
    }, 2000);
    // Nếu đang đọc dở thì dừng và chờ một chút: đọc ngay sau cancel() dễ bị cắt tiếng.
    if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); wait = setTimeout(() => speechSynthesis.speak(u), 120); }
    else speechSynthesis.speak(u);
  }
  function stop() { clearTimeout(timer); clearTimeout(wait); current = null; if (has) speechSynthesis.cancel(); }
  // Báo trước khi mở trò chơi, nếu đã biết chắc là không có giọng.
  function check() { if (missing()) note(true); }

  function drawAccent() {
    const game = !!window.soundGameOpen;
    document.documentElement.dataset.accent = accent; // CSS dùng để hiện phiên âm Anh hoặc Mỹ
    const want = game ? 'en-GB' : accent, other = list().length && english() && !exact(want);
    document.querySelector('.accent').hidden = game && accent === 'en-GB' && !other;
    document.querySelectorAll('button[data-accent]').forEach(b => { b.hidden = game; b.setAttribute('aria-pressed', String(b.dataset.accent === accent)); });
    el('rNote').hidden = !game && accent === 'en-US';
    el('voiceBox').hidden = game || !list().some(v => lang(v).startsWith('en'));
    const all = usable(accent), sel = el('voicePick');
    sel.textContent = '';
    all.forEach((v, i) => { const o = document.createElement('option'); o.value = v.name; o.textContent = v.name.replace(/^Microsoft /, '').replace(/ - English.*$/, '') + (lang(v) === accent.toLowerCase() ? '' : ' (' + v.lang + ')') + (i ? '' : ' – đề xuất'); sel.append(o); });
    if (english()) sel.value = english().name;
    el('accentNote').textContent = (game ? 'Phần này luôn theo tiếng Anh (UK), vì một số cặp âm nghe giống nhau trong tiếng Mỹ. ' : '')
      + (other ? 'Máy này không có giọng ' + NAMES[want] + ', nên đang dùng giọng tiếng Anh khác.' : '');
  }
  document.querySelectorAll('button[data-accent]').forEach(b => { b.onclick = () => {
    accent = b.dataset.accent;
    try { localStorage.setItem(KEY, accent); } catch (e) {}
    drawAccent(); speak('Hello!', 0.9);
  }; });
  const TEST = 'I asked my friend for a desk and two bags.';
  el('voicePick').onchange = e => { picks[accent] = e.target.value; try { localStorage.setItem(PICK, JSON.stringify(picks)); } catch (err) {} speak(TEST, 0.9); };
  el('voiceTest').onclick = () => speak(TEST, 0.9);
  document.addEventListener('tabchange', drawAccent);
  drawAccent();

  if (has && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', () => {
    if (english()) { failed = false; note(false); }
    drawAccent();
    changed();
  });
  el('voiceCopy').onclick = async () => {
    const url = location.href.split('#')[0];
    try { await navigator.clipboard.writeText(url); el('voiceCopy').textContent = '✓ Đã chép'; }
    catch (e) { el('voiceLink').textContent = url; el('voiceLink').hidden = false; }
  };
  return { speak, stop, missing, check };
})();
