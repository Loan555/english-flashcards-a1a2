// Đọc tiếng Anh bằng giọng có sẵn của trình duyệt, dùng chung cho cả ba phần.
// Nếu không đọc được thì hiện thông báo #voiceNote thay vì im lặng.
window.Voice = (() => {
  const el = id => document.getElementById(id);
  const has = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const list = () => (has ? speechSynthesis.getVoices() : []);
  const lang = v => v.lang.replace('_', '-').toLowerCase();
  const english = () => list().find(v => lang(v) === 'en-gb') || list().find(v => lang(v).startsWith('en'));
  let current = null, timer = 0, failed = false;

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

  function speak(text, rate) {
    if (!has) { fail(); return; }
    clearTimeout(timer);
    if (list().length && !english()) note(true);
    const u = new SpeechSynthesisUtterance(text), v = english();
    if (v) u.voice = v;
    u.lang = v ? v.lang : 'en-GB'; u.rate = rate;
    current = u;
    // Có trình duyệt chỉ báo onend mà không báo onstart.
    u.onstart = u.onend = () => { if (u === current) works(); };
    u.onerror = e => { if (u === current && !/interrupted|canceled/.test(e.error)) fail(); };
    // Sau 2 giây chưa đọc thì báo; nếu máy có giọng và đang chuẩn bị đọc thì chờ thêm 3 giây.
    timer = setTimeout(() => {
      if (english() && (speechSynthesis.speaking || speechSynthesis.pending)) timer = setTimeout(fail, 3000);
      else fail();
    }, 2000);
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }
  function stop() { clearTimeout(timer); current = null; if (has) speechSynthesis.cancel(); }
  // Báo trước khi mở trò chơi, nếu đã biết chắc là không có giọng.
  function check() { if (missing()) note(true); }

  if (has && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', () => {
    if (english()) { failed = false; note(false); }
    changed();
  });
  el('voiceCopy').onclick = async () => {
    const url = location.href.split('#')[0];
    try { await navigator.clipboard.writeText(url); el('voiceCopy').textContent = '✓ Đã chép'; }
    catch (e) { el('voiceLink').textContent = url; el('voiceLink').hidden = false; }
  };
  return { speak, stop, missing, check };
})();
