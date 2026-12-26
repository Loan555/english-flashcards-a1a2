// Xuất và nhập tiến độ, để chuyển sang máy hoặc trình duyệt khác.
// Gộp: từ đã thuộc ở một trong hai nơi đều được giữ, điểm lấy số cao hơn, không xóa gì trên máy này.
// Thay thế: bỏ tiến độ trên máy này, lấy đúng tiến độ nhập vào. Cả hai đều hoàn tác được ngay sau khi nhập.
(() => {
  const $ = id => document.getElementById(id), APP = 'flash-a1a2', DONE = 'flash-a1a2-imported', UNDO = 'flash-a1a2-before-import';
  const KEYS = { known: 'flash-a1a2-known', spelt: 'flash-a1a2-write-spelt', soundBest: 'flash-a1a2-sound-best', writeBest: 'flash-a1a2-write-best', mine: 'flash-a1a2-write-mine', drafts: 'flash-a1a2-write-draft' };
  const plain = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
  const read = k => { try { return plain(JSON.parse(localStorage.getItem(KEYS[k]) || '{}')); } catch (e) { return {}; } };
  // Chỉ đếm từ có trên trang; dấu của từ không còn trên trang vẫn được giữ.
  const words = new Set(DATA.flatMap(l => l.cards.map(c => key(l, c))));
  const count = o => Object.keys(o).filter(k => o[k] && words.has(k)).length;
  let waiting = null, swap = null;

  function collect() {
    const data = {};
    Object.keys(KEYS).forEach(k => { data[k] = k === 'drafts' && !$('pDrafts').checked ? {} : read(k); });
    return { app: APP, version: 1, date: new Date().toISOString(), data };
  }
  // Chỉ nhận đúng kiểu dữ liệu của trang; phần lạ thì bỏ qua.
  const MERGE = {
    known: (a, b) => (b === 1 || b === true ? 1 : a), spelt: (a, b) => (b === 1 || b === true ? 1 : a),
    soundBest: (a, b) => (Number.isFinite(b) && b > (a || 0) ? b : a), writeBest: (a, b) => (Number.isFinite(b) && b > (a || 0) ? b : a),
    mine: (a, b) => (Array.isArray(b) ? [...new Set((Array.isArray(a) ? a : []).concat(b.filter(x => typeof x === 'string')))] : a),
    drafts: (a, b) => (typeof a === 'string' && a.trim() ? a : typeof b === 'string' ? b : a)
  };
  function merge(data, fresh) {
    const out = {};
    Object.keys(KEYS).forEach(k => {
      const theirs = plain(data[k]), keep = !fresh || (k === 'drafts' && !Object.keys(theirs).length), mine = keep ? read(k) : {};
      Object.keys(theirs).forEach(x => { if (x === '__proto__') return; const v = MERGE[k](mine[x], theirs[x]); if (v !== undefined) mine[x] = v; });
      out[k] = mine;
    });
    return out;
  }

  const close = () => { waiting = swap = null; $('pConfirm').hidden = true; $('pSwap').textContent = 'Thay thế'; };
  const say = (text, bad) => { const p = $('pMsg'); p.textContent = text; p.className = 'p-msg' + (bad ? ' bad' : ''); };
  function preview(text) {
    close();
    let file;
    try { file = JSON.parse(text.trim().replace(/^\uFEFF/, '')); } catch (e) { say('Không đọc được. Hãy chọn đúng tệp đã xuất, hoặc dán lại đầy đủ mã tiến độ.', true); return; }
    if (!file || file.app !== APP || !file.data || typeof file.data !== 'object') { say('Đây không phải tiến độ của trang flashcard này.', true); return; }
    if (file.version > 1) { say('Tiến độ này được xuất từ bản mới hơn. Hãy tải lại trang rồi thử lại.', true); return; }
    const all = merge(file.data), now = count(read('known')), d = new Date(file.date);
    waiting = all; swap = merge(file.data, true);
    say('Tiến độ' + (isNaN(d) ? '' : ' xuất ngày ' + d.toLocaleDateString('vi-VN')) + ' có ' + count(swap.known) + ' từ đã thuộc, trong đó ' + (count(all.known) - now) + ' từ mới so với máy này. Gộp: giữ mọi dấu đang có, tổng cộng ' + count(all.known) + ' từ.');
    $('pConfirm').hidden = false; $('pApply').focus();
  }
  function putBack(old) {
    let ok = true;
    Object.keys(KEYS).forEach(k => { try { if (typeof old[k] === 'string') localStorage.setItem(KEYS[k], old[k]); else localStorage.removeItem(KEYS[k]); } catch (e) { ok = false; } });
    return ok;
  }
  function undo() {
    let old = null;
    try { old = JSON.parse(localStorage.getItem(UNDO)); } catch (e) {}
    if (!old || !putBack(old)) { say('Không hoàn tác được.', true); return; }
    try { localStorage.removeItem(UNDO); sessionStorage.setItem(DONE, 'undo'); } catch (e) {}
    location.reload();
  }
  function apply() {
    if (!waiting) return;
    const old = {}, n = count(waiting.known);
    try {
      Object.keys(KEYS).forEach(k => { old[k] = localStorage.getItem(KEYS[k]); });
      localStorage.setItem(UNDO, JSON.stringify(old));
      Object.keys(KEYS).forEach(k => { if (old[k] !== null || Object.keys(waiting[k]).length) localStorage.setItem(KEYS[k], JSON.stringify(waiting[k])); });
    } catch (e) {
      // Ghi dở thì trả lại như cũ.
      try { localStorage.removeItem(UNDO); } catch (err) {}
      putBack(old);
      say('Trình duyệt không cho lưu, nên chưa nhập được.', true); return;
    }
    try { sessionStorage.setItem(DONE, String(n)); } catch (e) {}
    close();
    say('Đã nhập. Trang đang tải lại; nếu không thấy, bạn hãy tự tải lại trang.');
    location.reload();
  }

  $('pOpen').onclick = () => { const open = $('progress').hidden; $('progress').hidden = !open; $('pOpen').setAttribute('aria-expanded', open); if (open) { say(''); $('pUndo').hidden = true; $('pDraftRow').hidden = !Object.values(read('drafts')).some(x => typeof x === 'string' && x.trim()); } };
  // Trang trong khung (như claude.ai) không tải tệp xuống được, nên chỉ có nút chép.
  $('pSave').hidden = window.top !== window;
  $('pSave').onclick = () => {
    const d = new Date(), two = n => String(n).padStart(2, '0'), a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(collect(), null, 1)], { type: 'application/json' }));
    a.download = 'tien-do-flashcard-' + d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()) + '.json';
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    say('Đã xuất ' + count(read('known')) + ' từ đã thuộc vào tệp ' + a.download + '. Tệp nằm trong mục Tải xuống.');
  };
  $('pCopy').onclick = async () => {
    const text = JSON.stringify(collect());
    try { await navigator.clipboard.writeText(text); say('Đã chép mã tiến độ (' + count(read('known')) + ' từ đã thuộc). Hãy dán vào ô bên dưới ở máy kia.'); }
    catch (e) { $('pText').value = text; $('pText').focus(); $('pText').select(); say('Trình duyệt không cho tự chép. Mã đã hiện trong ô bên dưới, bạn hãy chép tay.'); }
  };
  $('pFile').onchange = async e => {
    const f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    if (f.size > 5e6) { say('Tệp quá lớn, không phải tệp tiến độ.', true); return; }
    try { preview(await f.text()); } catch (err) { say('Không mở được tệp này.', true); }
  };
  $('pPaste').onclick = () => { if ($('pText').value.trim()) preview($('pText').value); else say('Hãy dán mã tiến độ vào ô trước.', true); };
  $('pApply').onclick = apply;
  $('pUndo').onclick = undo;
  $('pSwap').onclick = () => {
    if (!swap) return;
    if ($('pSwap').textContent === 'Thay thế') {
      $('pSwap').textContent = 'Chắc chắn thay thế';
      say('Chú ý: ' + count(read('known')) + ' từ đã thuộc trên máy này sẽ bị thay bằng ' + count(swap.known) + ' từ trong bản nhập. Bấm lần nữa để thay thế.', true);
      return;
    }
    waiting = swap; apply();
  };
  $('pCancel').onclick = () => { close(); say('Đã hủy, chưa thay đổi gì.'); };

  let done = null;
  try { done = sessionStorage.getItem(DONE); sessionStorage.removeItem(DONE); } catch (e) {}
  if (done !== null) { $('progress').hidden = false; $('pOpen').setAttribute('aria-expanded', 'true'); $('pUndo').hidden = done === 'undo'; say(done === 'undo' ? '✓ Đã hoàn tác. Tiến độ trở về như trước khi nhập.' : '✓ Đã nhập xong. Máy này có ' + done + ' từ đã thuộc.'); }
})();
