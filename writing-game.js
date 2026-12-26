// Luyện viết: 1 Chính tả, 2 Sắp xếp câu, 3 Viết câu, 4 Viết đoạn ngắn.
// Từ lấy từ data/lesson-NN.js (cách hỏi riêng ở data/spelling.js), câu lấy từ data/writing.js.
// Dùng chung $, esc và DATA với index.html, Voice với voice.js.
(() => {
  const LEVELS = ['Chính tả', 'Sắp xếp câu', 'Viết câu', 'Viết đoạn'];
  const WORDS = 10, SENTENCES = 8, MIN_WORDS = 10;
  const K = { best: 'flash-a1a2-write-best', draft: 'flash-a1a2-write-draft', mine: 'flash-a1a2-write-mine', spelt: 'flash-a1a2-write-spelt', picks: 'flash-a1a2-write-picks' };
  const load = k => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } };
  const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const best = load(K.best), drafts = load(K.draft), mine = load(K.mine), spelt = load(K.spelt);
  const SETS = window.WRITING || [];
  const g = { level: 1, lesson: 'all', way: 'hear', all: false, phase: 'start', slow: false };

  /* ---------- So sánh câu trả lời ---------- */
  const US = { color: 'colour', colors: 'colours', gray: 'grey', jewelry: 'jewellery', neighbor: 'neighbour', neighbors: 'neighbours', neighborhood: 'neighbourhood', pajamas: 'pyjamas', favorite: 'favourite', center: 'centre', theater: 'theatre', cozy: 'cosy', mustache: 'moustache', practice: 'practise', practiced: 'practised', traveling: 'travelling', organize: 'organise', realize: 'realise', okay: 'ok' };
  const clean = s => s.normalize('NFC').toLowerCase().replace(/[‘’ʼ`´]/g, "'").replace(/[‐‑–—]/g, '-').replace(/[.,!?;:"“”()…]/g, ' ').replace(/\s+/g, ' ').trim();
  const uk = s => s.split(' ').map(w => US[w] || w).join(' ');
  const hasAccent = s => /[\u0300-\u036fđ]/.test(s.toLowerCase().normalize('NFD'));

  // Chính tả: bỏ qua hoa/thường, dấu nháy và gạch nối hay dấu cách.
  const spellForms = s => { const c = clean(s).replace(/'/g, ''); return [uk(c.replace(/-/g, ' ')), uk(c.replace(/-/g, ''))]; };
  const spellSame = (a, b) => { const x = spellForms(b); return spellForms(a).some(f => x.includes(f)); };

  const PP = /^(not|never|already|just|ever|been|got|gone|seen|met|won|lost|bought|read|sat|begun|become|left|made|done|had|taken|written|eaten|swum|learnt|\w+ed)$/;
  const NUM = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten' };
  const SAME = { mum: 'mother', mom: 'mother', dad: 'father', movie: 'film', movies: 'films', bicycle: 'bike', bicycles: 'bikes', flat: 'apartment', kids: 'children', television: 'tv', refrigerator: 'fridge', cannot: 'can not' };
  // Đổi một từ đã làm sạch thành dạng đầy đủ: don't → do not, she's → she is / she has.
  function expand(w, nextWord) {
    if (w === "won't") return 'will not';
    if (w === "can't") return 'can not';
    if (w === "let's") return 'let us';
    let m;
    if ((m = w.match(/^(\w+)n't$/))) return m[1] + ' not';
    if ((m = w.match(/^(\w+)'(m|re|ve|ll)$/))) return m[1] + ' ' + { m: 'am', re: 'are', ve: 'have', ll: 'will' }[m[2]];
    if ((m = w.match(/^(it|he|she|that|this|there|what|who|where|when|how|why)'s$/))) return m[1] + (PP.test(nextWord || '') ? ' has' : ' is');
    return NUM[w] || SAME[w] || US[w] || w;
  }
  function sentence(s) {
    const ws = clean(s).replace(/-/g, ' ').replace(/\bha noi\b/g, 'hanoi').replace(/\bviet nam\b/g, 'vietnam').replace(/\blots of\b/g, 'a lot of').split(' ').filter(Boolean);
    return ws.map((w, i) => expand(w, ws[i + 1])).join(' ');
  }
  // {a|b} → từng lựa chọn; "@..." → phần sau có thể đứng đầu câu.
  function patterns(p) {
    const m = p.match(/\{([^{}]*)\}/);
    if (m) return m[1].split('|').flatMap(o => patterns(p.slice(0, m.index) + o + p.slice(m.index + m[0].length)));
    const end = p.match(/[.?!]$/) ? p.slice(-1) : '';
    const body = end ? p.slice(0, -1) : p, at = body.indexOf('@');
    const tidy = s => { s = s.replace(/\s+/g, ' ').replace(/ ([,.?!])/g, '$1').trim(); return s[0].toUpperCase() + s.slice(1); };
    if (at < 0) return [tidy(body + end)];
    const main = body.slice(0, at).trim(), time = body.slice(at + 1).trim();
    const low = /^(I|I'm|Lan|Nam|Nha)\b/.test(main) ? main : main[0].toLowerCase() + main.slice(1);
    return [tidy(main + ' ' + time + end), tidy(time + ', ' + low + end)];
  }
  const ITEMS = SETS.flatMap(s => s.items.map(it => {
    const answers = [...new Set(it[1].flatMap(patterns))];
    return { lesson: s.lesson, vi: it[0], hint: it[2], answers, id: s.lesson + '|' + it[0] };
  }));
  const okSentence = (it, typed) => { const t = sentence(typed); return !!t && (it.answers.some(a => sentence(a) === t) || (g.level === 3 && (mine[it.id] || []).includes(t))); };

  // Đánh dấu phần khác nhau (dãy con chung dài nhất).
  function lcs(a, b) {
    const t = a.map(() => 0).concat(0).map(() => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
    const A = new Set(), B = new Set(); let i = 0, j = 0;
    while (i < a.length && j < b.length) { if (a[i] === b[j]) { A.add(i++); B.add(j++); } else if (t[i + 1][j] >= t[i][j + 1]) i++; else j++; }
    return { len: t[0][0], A, B };
  }
  function parts(s) {
    const raw = s.trim().split(/\s+/).filter(Boolean), out = [];
    raw.forEach((r, n) => { const c = clean(r).replace(/-/g, ' ').split(' ').filter(Boolean); c.forEach((w, k) => expand(w, c[k + 1] || clean(raw[n + 1] || '')).split(' ').forEach(x => out.push({ n, x }))); });
    return { raw, out };
  }
  function diffSentence(it, typed) {
    const T = parts(typed); let top = null;
    it.answers.forEach(a => { const P = parts(a), d = lcs(T.out.map(o => o.x), P.out.map(o => o.x)); const cost = T.out.length + P.out.length - 2 * d.len; if (!top || cost < top.cost) top = { cost, a }; });
    return { nearest: top.a };
  }
  // Xếp hai dãy thẳng cột (khoảng cách sửa ngắn nhất): mỗi cột là [vị trí ở a, vị trí ở b, có khớp không]; -1 là chỗ trống.
  function align(a, b) {
    const D = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0)), cost = (i, j) => (a[i] === b[j] ? 0 : 1);
    for (let i = a.length; i >= 0; i--) for (let j = b.length; j >= 0; j--) {
      if (i === a.length || j === b.length) D[i][j] = a.length - i + b.length - j;
      else D[i][j] = Math.min(D[i + 1][j + 1] + cost(i, j), D[i + 1][j] + 1, D[i][j + 1] + 1);
    }
    const cols = [];
    for (let i = 0, j = 0; i < a.length || j < b.length;) {
      if (i < a.length && j < b.length && D[i][j] === D[i + 1][j + 1] + cost(i, j)) { cols.push([i, j, a[i] === b[j]]); i++; j++; }
      else if (j < b.length && D[i][j] === D[i][j + 1] + 1) cols.push([-1, j++, false]);
      else cols.push([i++, -1, false]);
    }
    return cols;
  }
  // Cột [đã viết, đúng, khớp] cho chữ cái và cho từ.
  const letterCols = (typed, answer) => { const a = [...typed], b = [...answer]; return align([...typed.toLowerCase()], [...answer.toLowerCase()]).map(c => [a[c[0]] || '', b[c[1]] || '', c[2]]); };
  function wordCols(typed, answer) {
    const T = parts(typed), P = parts(answer), out = [];
    let lastT = -1, lastP = -1;
    // Gộp các mảnh của cùng một từ, ví dụ don't = do + not.
    align(T.out.map(o => o.x), P.out.map(o => o.x)).forEach(([i, j, ok]) => {
      const n = i < 0 ? -1 : T.out[i].n, m = j < 0 ? -1 : P.out[j].n;
      let c = out[out.length - 1];
      if (!c || !((n >= 0 && n === lastT) || (m >= 0 && m === lastP))) out.push(c = [[], [], true]);
      if (n >= 0 && n !== lastT) { c[0].push(T.raw[n]); lastT = n; }
      if (m >= 0 && m !== lastP) { c[1].push(P.raw[m]); lastP = m; }
      c[2] = c[2] && ok;
    });
    return out.map(c => [c[0].join(' '), c[1].join(' '), c[2]]);
  }
  // Câu ngắn nói rõ sai ở đâu. unit: 'chữ ' (chính tả) hoặc 'từ ' (viết câu).
  function tipText(cols, unit) {
    const gap = unit === 'từ ' ? ' ' : '', bare = s => (gap ? s.replace(/^[“"(]+|[.,!?;:”")]+$/g, '') : s), low = s => bare(s).toLowerCase(), tips = [];
    const name = s => (s === ' ' ? 'dấu cách' : s === '-' ? 'dấu gạch nối' : unit + '“' + bare(s) + '”');
    const where = (k, side) => { const before = cols.slice(0, k).map(c => c[side]).filter(Boolean).slice(gap ? -1 : -2).map(bare).join(gap).trim(); return !cols.slice(k + 1).some(c => c[side]) ? ' ở cuối' : before ? ' sau “' + before + '”' : k ? '' : ' ở đầu'; };
    for (let k = 0; k < cols.length; k++) {
      const [x, y, ok] = cols[k], n = cols[k + 1];
      if (ok) continue;
      if (x && y && n && !n[2] && n[0] && n[1] && low(x) === low(n[1]) && low(y) === low(n[0])) { tips.push('đảo chỗ: “' + bare(x) + gap + bare(n[0]) + '” phải là “' + bare(y) + gap + bare(n[1]) + '”'); k++; }
      else tips.push(!x ? 'thiếu ' + name(y) + where(k, 1) : !y ? 'thừa ' + name(x) + where(k, 0) : name(x) + ' phải là ' + name(y));
    }
    const s = tips.length > 3 ? 'có ' + tips.length + ' chỗ khác, xem phần đánh dấu ở trên' : tips.join('; ');
    return s && s[0].toUpperCase() + s.slice(1) + '.';
  }
  function diffHtml(cols, unit, label, typed, answer) {
    const wrong = cols.filter(c => !c[2]).length, say = tip => '<p class="sr">Bạn viết: ' + esc(typed || '(trống)') + '<br>' + label + ': ' + esc(answer) + '<br>' + esc(tip) + '</p>';
    // Khác quá nhiều thì so từng chữ chỉ thêm rối.
    if (wrong > cols.length / 2) return '<div class="w-line w-diff w-plain">' + say('') + '<div aria-hidden="true"><p>Bạn viết: <b class="w-x">' + esc(typed || '(trống)') + '</b></p><p>' + label + ': <b class="w-v">' + esc(answer) + '</b></p></div></div>';
    const cell = (s, cls) => '<i' + (cls ? ' class="' + cls + '"' : '') + '>' + (s === ' ' ? (cls ? '␣' : '&nbsp;') : s ? esc(s) : '&nbsp;') + '</i>';
    const col = c => '<span class="w-col">' + cell(c[0], c[2] ? '' : c[0] ? 'w-x' : 'w-gap') + cell(c[1], c[2] || !c[1] ? '' : 'w-v') + '</span>';
    const groups = [[]];
    cols.forEach(c => { groups[groups.length - 1].push(c); if (unit === 'từ ' || c[1] === ' ') groups.push([]); });
    const tip = tipText(cols, unit);
    return '<div class="w-line w-diff' + (unit === 'từ ' ? ' w-sent' : '') + '">' + say(tip) + '<div class="w-cols" aria-hidden="true"><span class="w-col w-lab"><i>Bạn viết</i><i>' + label + '</i></span><span class="w-words">' +
      groups.map(w => '<span class="w-word">' + w.map(col).join('') + '</span>').join('') + '</span></div>' + (tip ? '<p class="w-tip" aria-hidden="true">✎ ' + esc(tip) + '</p>' : '') + '</div>';
  }
  function letterErrors(typed, a) {
    // Có nhiều cách viết đúng thì so với cách gần nhất.
    const rate = w => letterCols(typed, w).filter(c => !c[2]).length;
    let word = a.word;
    [a.word, ...a.also].forEach(w => { if (rate(w) < rate(word)) word = w; });
    return diffHtml(letterCols(typed, word), 'chữ ', 'Đúng là', typed, word);
  }

  /* ---------- Từ cho phần chính tả ---------- */
  const NO_AUDIO = ['live', 'close', 'read']; // máy có thể đọc nhầm sang nghĩa khác
  function ask(card) {
    const own = (window.SPELLING || {})[card.w];
    if (own) return own.map(v => ({ word: v[0], mean: v[1], also: v.slice(2), us: [] }));
    const past = card.w.match(/^(\S+) – (\S+)$/);
    if (past) return [{ word: past[2], mean: 'Quá khứ của “' + past[1] + '” (' + card.m.split(' – ')[0] + ')', also: [], us: [] }];
    const alt = card.w.match(/^(.+?) \((?:US|UK|online): (.+)\)$/);
    if (alt) return [{ word: alt[1], mean: card.m, also: [alt[2]], us: [] }];
    const w = card.w.replace(/\s*\(.*?\)/g, '').trim();
    if (!w.includes(' / ')) return [{ word: w, mean: card.m, also: [], us: [] }];
    const ws = w.split(' / '), ms = card.m.split(' / ');
    if (ms.length === ws.length) return ws.map((x, i) => ({ word: x, mean: ms[i], also: [], us: [] }));
    if (ms.length === 1) return [{ word: ws[0], mean: card.m, also: ws.slice(1), us: [] }];
    return [];
  }
  const CARDS = DATA.flatMap(l => l.cards.map(c => ({ lesson: l.id, card: c, asks: ask(c) })));
  const byMean = new Map();
  CARDS.forEach(c => c.asks.forEach(a => { const k = a.mean.toLowerCase(); byMean.set(k, (byMean.get(k) || []).concat(a.word, a.also)); }));
  const wordRe = w => new RegExp('(^|[^\\p{L}])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=$|[^\\p{L}])', 'giu');
  CARDS.forEach(c => c.asks.forEach(a => {
    a.card = c.card; a.lesson = c.lesson; a.all = c.asks;
    a.shown = [a.word, ...a.also].reduce((m, w) => m.replace(wordRe(w), '$1____'), a.mean);
    a.meanOk = a.shown === a.mean;                       // nghĩa không để lộ từ
    a.hearOk = !NO_AUDIO.includes(a.word.toLowerCase());
    a.any = [...new Set([a.word, ...a.also, ...byMean.get(a.mean.toLowerCase())])];
  }));
  const fits = (a, way) => (way === 'hear' ? a.hearOk : a.meanOk);
  // Khi nghe, chỉ nhận đúng từ vừa đọc. Khi xem nghĩa, nhận cả từ đồng nghĩa.
  const okWord = (a, way, typed) => (way === 'hear' ? [a.word] : a.any).some(w => spellSame(w, typed));

  /* ---------- Từ đã thuộc ---------- */
  // Viết đúng thì đánh dấu “Đã thuộc” (dùng chung với thẻ từ) và không hỏi lại.
  // Thẻ có nhiều từ, như actor / actress, chỉ được đánh dấu khi viết đúng hết; phần đã xong lưu ở K.spelt.
  const cardKey = a => a.lesson + '|' + a.card.w;
  const partKey = a => a.lesson + '|' + a.word;
  const learned = a => !!known[cardKey(a)] || !!spelt[partKey(a)];
  let marksChanged = false;
  function setLearned(a, on) {
    const wasKnown = !!known[cardKey(a)];
    if (on) spelt[partKey(a)] = 1;
    else {
      if (wasKnown) a.all.forEach(x => { spelt[partKey(x)] = 1; });
      delete spelt[partKey(a)]; delete known[cardKey(a)];
    }
    if (on && (wasKnown || a.all.every(x => spelt[partKey(x)]))) { known[cardKey(a)] = 1; a.all.forEach(x => delete spelt[partKey(x)]); }
    save(); store(K.spelt, spelt); marksChanged = true;
  }
  // “Làm lại bài này” ở thẻ từ cũng xóa phần viết dở của bài đó.
  $('reset').addEventListener('click', () => { Object.keys(spelt).filter(k => k.startsWith(state.lesson + '|')).forEach(k => delete spelt[k]); store(K.spelt, spelt); });

  /* ---------- Giọng đọc ---------- */
  const say = text => Voice.speak(text, g.slow ? 0.6 : 0.85);
  // Đang nghe mà biết là không có giọng: chuyển sang cách xem nghĩa, thay những từ mà nghĩa để lộ đáp án.
  document.addEventListener('voicestate', () => {
    if (!window.writeGameOpen || g.level !== 1) return;
    if (g.phase === 'start') { draw(); return; }
    if (g.phase !== 'ask' || g.used !== 'hear' || !Voice.missing()) return;
    const typed = $('wInput').value;
    g.used = 'mean';
    const spare = shuffled(CARDS.filter(inLesson).flatMap(c => c.asks)).filter(a => a.meanOk && (g.review || !learned(a)) && !g.list.includes(a));
    const swap = new Map();
    g.list = g.list.map((a, n) => { if (n < g.i || a.meanOk) return a; if (!swap.has(a)) swap.set(a, spare.pop() || a); return swap.get(a); });
    draw(); $('wInput').value = typed; focusInput();
  });

  /* ---------- Lượt chơi ---------- */
  const shuffled = a => { a = a.slice(); for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
  // g.lesson: 'all' = mọi bài, 'pick' = các bài trong g.picks, còn lại là số bài.
  g.picks = (load(K.picks).ids || []).filter(id => DATA.some(l => l.id === id));
  const inLesson = x => g.lesson === 'all' || (g.lesson === 'pick' ? g.picks.includes(x.lesson) : x.lesson === Number(g.lesson));
  const noPick = () => g.lesson === 'pick' && !g.picks.length;
  const way = () => (Voice.missing() ? 'mean' : g.way);
  const bestKey = () => g.level + (g.level === 1 ? (g.phase === 'start' ? way() : g.used) : '') + '|' + (g.lesson === 'pick' ? 'pick:' + g.picks.slice().sort((a, b) => a - b).join(',') : g.lesson);

  // Trộn bài tự chọn: lấy lần lượt từng bài để bài nhiều từ không lấn át bài ít từ.
  function mixed(list, n) {
    list = shuffled(list);
    if (g.lesson !== 'pick') return list.slice(0, n);
    const by = new Map(), out = [];
    list.forEach(x => by.set(x.lesson, (by.get(x.lesson) || []).concat(x)));
    const rows = shuffled([...by.values()]);
    for (let k = 0; out.length < n && rows.some(r => r.length > k); k++) rows.forEach(r => { if (r[k] && out.length < n) out.push(r[k]); });
    return shuffled(out);
  }

  // Đếm theo từ: hai thẻ “suit” dùng chung một dấu nên chỉ tính một lần.
  const left = w => new Set(CARDS.filter(inLesson).flatMap(c => c.asks).filter(a => fits(a, w) && !learned(a)).map(partKey)).size;

  // review: ôn cả những từ đã thuộc.
  function start(only, review) {
    let list; g.review = !!review;
    if (g.level === 1) {
      const w = way(); g.used = w;
      const seen = new Set();
      list = only || mixed(shuffled(CARDS.filter(inLesson)).map(c => shuffled(c.asks.filter(a => fits(a, w) && (review || !learned(a))))[0]).filter(a => a && !seen.has(partKey(a)) && seen.add(partKey(a))), WORDS);
    } else list = only || mixed(ITEMS.filter(inLesson), SENTENCES);
    Object.assign(g, { list: list.slice(), total: list.length, i: 0, score: 0, missed: [], practice: !!only, phase: 'ask' });
    fresh();
  }
  const q = () => g.list[g.i];
  function fresh() {
    Object.assign(g, { phase: 'ask', typed: '', ok: false, hints: 0, hintOpen: false, retry: false, undone: false, notice: '' });
    if (g.level === 2) {
      const ws = q().answers[0].replace(/[.,?!]/g, '').split(' ');
      if (!/^(I|I'm|Lan|Nha|July)$/.test(ws[0])) ws[0] = ws[0].toLowerCase();
      do g.tiles = shuffled(ws.map((w, k) => ({ w, k }))); while (ws.length > 2 && g.tiles.map(t => t.w).join(' ') === ws.join(' '));
      g.placed = [];
    }
    draw();
    if (g.level === 1 && g.used === 'hear') say(q().word);
    focusInput();
  }
  function focusInput() { const el = $('wInput'); if (el) el.focus({ preventScroll: true }); }

  function check() {
    if (g.phase !== 'ask') return;
    const typed = g.level === 2 ? g.placed.map(t => t.w).join(' ') : $('wInput').value;
    if (!clean(typed)) { g.notice = 'Hãy viết câu trả lời trước.'; showNotice(); return; }
    if (g.level !== 2 && hasAccent(typed)) { g.notice = 'Câu trả lời có dấu tiếng Việt. Hãy chuyển bàn phím sang tiếng Anh (hoặc tắt Telex/VNI) rồi sửa lại.'; showNotice(); return; }
    g.typed = typed; g.notice = '';
    g.ok = g.level === 1 ? okWord(q(), g.used, typed) : okSentence(q(), typed);
    g.phase = 'answer';
    // Chỉ đánh dấu khi đúng ngay lần đầu và không dùng gợi ý chữ cái.
    if (g.level === 1 && g.ok && !g.hints && g.i < g.total && !g.practice) setLearned(q(), true);
    if (!g.retry) {
      if (g.i < g.total) { if (g.ok) g.score++; else g.missed.push(q()); }
      // Từ viết sai quay lại ở cuối lượt, nhiều nhất hai lần.
      if (g.level === 1 && !g.ok && g.list.filter(x => x === q()).length < 3) g.list.push(q());
    }
    draw(); $('wNext').focus({ preventScroll: true });
    const r = $('wResult'); if (r && !document.body.classList.contains('compact')) r.scrollIntoView({ block: 'nearest' });
  }
  function showNotice() { $('wNotice').textContent = g.notice; focusInput(); }
  function next() {
    if (g.phase !== 'answer') return;
    if (g.i + 1 < g.list.length) { g.i++; fresh(); return; }
    g.phase = 'end'; Voice.stop();
    g.record = !g.practice && !g.review && g.score > (best[bestKey()] || 0);
    if (g.record) { best[bestKey()] = g.score; store(K.best, best); }
    draw();
  }
  function retype() { g.retry = true; g.phase = 'ask'; draw(); $('wInput').value = g.typed; focusInput(); }
  function countAsRight() {
    const t = sentence(g.typed), id = q().id;
    mine[id] = [...new Set((mine[id] || []).concat(t))]; store(K.mine, mine);
    if (g.missed.includes(q())) { g.missed = g.missed.filter(x => x !== q()); g.score++; }
    g.ok = true; draw(); $('wNext').focus({ preventScroll: true });
  }

  /* ---------- Giao diện ---------- */
  const btn = (id, text, cls) => '<button class="btn ' + (cls || '') + '" id="' + id + '">' + text + '</button>';
  const field = ph => '<input class="g-select w-input" id="wInput" type="text" lang="en" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" aria-label="' + ph + '" placeholder="' + ph + '">';
  const entry = ph => '<div class="w-row">' + field(ph) + btn('wCheck', 'Kiểm tra', 'ok g-next') + '</div><p class="w-notice" id="wNotice" role="alert"></p>';
  const bar = extra => '<div class="g-top"><span class="stat">' + (g.i < g.total ? 'Câu ' + (g.i + 1) + '/' + g.total : 'Ôn lại từ sai') + ' · Đúng ' + g.score + '</span><span class="w-bar">' + (extra || '') + '<button class="tool w-exit" id="wExit">✕ Thoát</button></span></div>';
  const verdict = text => '<p class="g-result ' + (g.ok ? 'yes' : 'nope') + '">' + (g.ok ? '✓ Đúng rồi!' : '✗ ' + text) + '</p>';
  const nextBtn = () => btn('wNext', g.i + 1 < g.list.length ? 'Tiếp →' : 'Xem kết quả', 'ok');

  function drawMenu() {
    $('writeLevels').innerHTML = LEVELS.map((n, i) => '<button class="chip" data-l="' + (i + 1) + '" aria-pressed="' + (g.level === i + 1) + '">' + (i + 1) + '. ' + n + '</button>').join('');
    $('writeLevels').querySelectorAll('button').forEach(b => { b.onclick = () => { g.level = Number(b.dataset.l); reset(); }; });
  }
  function reset() { Voice.stop(); g.phase = 'start'; drawMenu(); draw(); }

  // Trên điện thoại, khi gõ chữ thì ẩn phần đầu trang và đưa câu hỏi cùng ô viết lên trên cùng,
  // để bàn phím không che. Giữ nguyên cả lượt: đổi bố cục lúc rời ô viết sẽ làm trượt lần chạm vào nút.
  const phone = () => innerWidth <= 600 || matchMedia('(pointer: coarse)').matches;
  function compact(on) {
    document.body.classList.toggle('compact', !!on && phone());
    if (on && phone()) [0, 100, 400].forEach(ms => setTimeout(() => { if (document.body.classList.contains('compact')) scrollTo(0, 0); }, ms));
  }

  function drawPicks() {
    const box = $('writePicks');
    box.hidden = g.lesson !== 'pick' || (g.phase !== 'start' && g.phase !== 'end');
    if (box.hidden) return;
    box.querySelectorAll('[data-pick]').forEach(b => b.setAttribute('aria-pressed', String(g.picks.includes(Number(b.dataset.pick)))));
    $('wPickNone').disabled = !g.picks.length;
    $('wPickCount').textContent = 'Đã chọn ' + g.picks.length + ' bài';
  }
  function setPicks(ids) { g.picks = ids; store(K.picks, { ids }); reset(); }

  function draw() {
    drawPicks();
    compact(window.writeGameOpen && (g.level === 1 || g.level === 3) && (g.phase === 'ask' || g.phase === 'answer'));
    if (noPick() && g.phase === 'start') {
      $('writeStage').innerHTML = '<div class="done"><h2>' + LEVELS[g.level - 1] + '</h2><p>Hãy bấm chọn một hoặc nhiều bài ở phía trên để trộn.</p></div>';
      return;
    }
    if (g.level === 4) return drawParagraph();
    if (g.phase === 'start') return drawStart();
    if (g.phase === 'end') return drawEnd();
    (g.level === 1 ? drawSpell : g.level === 2 ? drawOrder : drawWrite)();
    if ($('wCheck')) $('wCheck').onclick = check;
    if ($('wNext')) $('wNext').onclick = next;
    $('wExit').onclick = reset;
    const el = $('wInput');
    if (el) {
      el.addEventListener('keydown', e => {
        if (e.key !== 'Enter' || e.isComposing || e.keyCode === 229) return; // bộ gõ tiếng Việt đang soạn chữ
        e.preventDefault(); if (!e.repeat) check();
      });
      el.addEventListener('focus', () => compact(true));
    }
  }

  function drawStart() {
    const text = [
      'Viết đúng chính tả ' + WORDS + ' từ. Từ viết sai sẽ quay lại ở cuối lượt.',
      'Chạm vào các từ để xếp thành câu đúng. Mỗi lượt có ' + SENTENCES + ' câu.',
      'Đọc câu tiếng Việt rồi viết câu tiếng Anh. Mỗi lượt có ' + SENTENCES + ' câu.'][g.level - 1];
    const none = Voice.missing(), b = best[bestKey()];
    const ways = g.level !== 1 ? '' : '<div class="g-actions w-ways">' + [['hear', '🎧 Nghe rồi viết'], ['mean', '📖 Xem nghĩa rồi viết']].map(w => '<button class="tool" data-way="' + w[0] + '" aria-pressed="' + (way() === w[0]) + '"' + (none && w[0] === 'hear' ? ' disabled' : '') + '>' + w[1] + '</button>').join('') + '</div>' +
      '<div class="g-actions w-ways"><button class="tool" id="wAll" aria-pressed="' + g.all + '">Ôn lại cả từ đã thuộc</button></div>' +
      (none ? '<p class="g-warn">Không có giọng đọc, nên phần này dùng cách xem nghĩa.</p>' : '');
    if (g.level === 1 && !g.all && !left(way())) {
      $('writeStage').innerHTML = '<div class="done"><h2>🎉 Bạn đã thuộc hết từ của ' + (g.lesson === 'all' ? 'tất cả các bài' : g.lesson === 'pick' ? 'các bài đã chọn' : 'bài này') + '</h2><p>Hãy chọn bài khác ở ô phía trên, hoặc bấm “Ôn lại cả từ đã thuộc”.</p>' + ways + '</div>';
      bindWays(); return;
    }
    const s = SETS.find(x => String(x.lesson) === g.lesson);
    $('writeStage').innerHTML = '<div class="done"><h2>' + LEVELS[g.level - 1] + '</h2><p>' + text + '</p>' + (s && g.level > 1 ? '<p class="stat">Ngữ pháp: ' + esc(s.grammar) + '</p>' : '') + ways +
      (g.level === 1 ? '<p class="stat">Còn ' + left(way()) + ' từ chưa thuộc. Từ viết đúng ngay lần đầu sẽ được đánh dấu “Đã thuộc” và không hỏi lại.</p>' : '') +
      (b ? '<p class="stat">Điểm cao nhất: ' + b + '/' + (g.level === 1 ? WORDS : SENTENCES) + '</p>' : '') + '<p>' + btn('wStart', '▶ Bắt đầu', 'ok') + '</p></div>';
    $('wStart').onclick = () => start(null, g.level === 1 && g.all);
    bindWays();
  }
  function bindWays() { if ($('wAll')) $('wAll').onclick = () => { g.all = !g.all; draw(); };
    $('writeStage').querySelectorAll('[data-way]').forEach(x => { x.onclick = () => { g.way = x.dataset.way; draw(); }; }); }

  function knownHtml(a) {
    const rest = a.all.filter(x => !learned(x)).length;
    const text = !learned(a) ? (g.undone ? 'Đã hoàn tác. Từ này sẽ được hỏi lại.' : g.hints ? 'Bạn đã dùng gợi ý nên từ này sẽ quay lại ở lượt sau.' : 'Từ này sẽ quay lại ở lượt sau để bạn nhớ chắc hơn.')
      : rest ? '✓ Từ này sẽ không hỏi lại. Khi viết đúng hết các từ trên thẻ, thẻ được đánh dấu “Đã thuộc”.' : '✓ Đã đánh dấu “Đã thuộc”';
    return '<div class="w-card w-known"><span>' + text + '</span><button class="tool" id="wForget">' + (learned(a) ? 'Hoàn tác' : 'Đánh dấu đã thuộc') + '</button></div>';
  }

  function drawSpell() {
    const a = q(), hear = g.used === 'hear', done = g.phase === 'answer';
    const letters = [...a.word], most = Math.ceil(a.word.replace(/[^a-z]/gi, '').length / 2);
    let left = g.hints;
    const mask = letters.map(c => (/[a-z]/i.test(c) ? (left-- > 0 ? c : '_') : c)).join(' ');
    let html = bar('<button class="tool" id="wSlow" aria-pressed="' + g.slow + '">🐢 Đọc chậm</button>') +
      '<div class="w-q" id="wQuestion"><p class="w-vi">' + esc(a.shown) + '</p>' + (done ? '' : '<p class="w-mask" aria-label="' + letters.filter(c => /[a-z]/i.test(c)).length + ' chữ cái">' + esc(mask).replace(/ {3}/g, ' &nbsp; ') + '</p>') +
      '<div class="g-actions w-tools">' + (done || a.hearOk ? '<button class="tool" id="wPlay">🔊 ' + (hear || done ? 'Nghe lại' : 'Nghe (gợi ý)') + '</button>' : '') + (done ? '' : '<button class="tool" id="wHint"' + (g.hints >= most ? ' disabled' : '') + '>💡 ' + (g.hints ? 'Thêm một chữ' : 'Chữ cái đầu') + '</button>') + '</div></div>';
    if (!done) html += entry('Viết từ tiếng Anh');
    else {
      const c = a.card;
      html += '<div id="wResult" aria-live="polite">' + verdict('Chưa đúng.') + (g.ok ? '' : letterErrors(g.typed.trim(), a)) +
        '<div class="w-card"><b>' + esc(c.w) + '</b> ' + ipaHtml(c) + '<br>' + esc(c.m) + '<br><i>“' + esc(c.e) + '”</i></div>' + (g.ok ? knownHtml(a) : '') + '</div>' + '<div class="w-end">' + nextBtn() + '</div>';
    }
    $('writeStage').innerHTML = html;
    if ($('wForget')) $('wForget').onclick = () => { g.undone = learned(a); setLearned(a, !g.undone); draw(); $('wForget').focus({ preventScroll: true }); };
    if ($('wPlay')) $('wPlay').onclick = () => { say(a.word); focusInput(); };
    $('wSlow').onclick = () => { g.slow = !g.slow; $('wSlow').setAttribute('aria-pressed', g.slow); if (hear || done) say(a.word); focusInput(); };
    if ($('wHint')) $('wHint').onclick = () => { const t = $('wInput').value; g.hints++; draw(); $('wInput').value = t; focusInput(); };
  }

  function drawOrder() {
    const it = q(), done = g.phase === 'answer';
    const tile = (t, on) => '<button class="chip w-tile" data-k="' + t.k + '"' + (done ? ' disabled' : '') + ' aria-label="' + esc(t.w) + (on ? ', bỏ ra' : ', thêm vào câu') + '">' + esc(t.w) + '</button>';
    const rest = g.tiles.filter(t => !g.placed.includes(t));
    $('writeStage').innerHTML = bar() + '<div class="w-q" id="wQuestion"><p class="w-vi">' + esc(it.vi) + '</p></div>' +
      '<div class="w-slot" id="wSlot">' + (g.placed.map(t => tile(t, true)).join('') || '<span class="stat">Chạm vào các từ bên dưới</span>') + '</div>' +
      (done ? '<div id="wResult" aria-live="polite">' + verdict('Chưa đúng.') + answersHtml(it) + '</div><div class="w-end">' + nextBtn() + '</div>'
        : '<div class="w-bank" id="wBank">' + rest.map(t => tile(t, false)).join('') + '</div><div class="w-end two">' + btn('wClear', 'Xếp lại từ đầu') + '<button class="btn ok" id="wCheck"' + (rest.length ? ' disabled' : '') + '>Kiểm tra</button></div>');
    if (done) return;
    const move = (box, f) => box.querySelectorAll('.w-tile').forEach(b => { b.onclick = () => { f(g.tiles.find(t => t.k === Number(b.dataset.k))); draw(); const n = $('wBank').querySelector('.w-tile') || $('wCheck'); n.focus({ preventScroll: true }); }; });
    move($('wSlot'), t => { g.placed = g.placed.filter(x => x !== t); });
    move($('wBank'), t => { g.placed.push(t); });
    $('wClear').onclick = () => { g.placed = []; draw(); };
  }

  const answersHtml = it => {
    const near = g.level === 3 && !g.ok ? diffSentence(it, g.typed).nearest : it.answers[0];
    const more = [...new Set([near, ...it.answers])].filter(a => g.level === 3 || sentence(a).split(' ').sort().join() === sentence(it.answers[0]).split(' ').sort().join()).slice(0, 4);
    return '<div class="w-card"><b>Đáp án:</b><ul>' + more.map(a => '<li>' + esc(a) + '</li>').join('') + '</ul><span class="stat">💡 ' + esc(it.hint) + '</span></div>';
  };

  function drawWrite() {
    const it = q(), done = g.phase === 'answer';
    let html = bar() + '<div class="w-q" id="wQuestion"><p class="w-vi">' + esc(it.vi) + '</p>' + (done ? '' : g.hintOpen ? '<p class="stat">💡 ' + esc(it.hint) + '</p>' : '<button class="tool" id="wHint">💡 Gợi ý ngữ pháp</button>') + '</div>';
    if (!done) html += entry('Viết câu tiếng Anh');
    else {
      html += '<div id="wResult" aria-live="polite">' + verdict('Chưa khớp với đáp án.');
      if (g.ok) html += '<p class="w-line w-en">' + esc(g.typed.trim()) + '</p>' + answersHtml(it);
      else {
        const d = diffSentence(it, g.typed);
        html += diffHtml(wordCols(g.typed.trim(), d.nearest), 'từ ', 'So với', g.typed.trim(), d.nearest) + answersHtml(it) +
          '<p class="stat">Một câu có thể có nhiều cách viết đúng ngoài danh sách này.</p>';
      }
      html += '</div>' + (g.ok ? '' : '<div class="w-end two">' + btn('wRetype', 'Gõ lại câu này') + btn('wMine', 'Câu của tôi cũng đúng') + '</div>') + '<div class="w-end">' + nextBtn() + '</div>';
    }
    $('writeStage').innerHTML = html;
    if ($('wHint')) $('wHint').onclick = () => { const t = $('wInput').value; g.hintOpen = true; draw(); $('wInput').value = t; focusInput(); };
    if ($('wRetype')) { $('wRetype').onclick = retype; $('wMine').onclick = countAsRight; }
  }

  function drawEnd() {
    const spell = g.level === 1, m = g.missed, again = spell && !g.review ? m.filter(a => !learned(a)) : m;
    $('writeStage').innerHTML = '<div class="done"><h2>' + (g.score === g.total ? '🎉 ' : '') + 'Bạn đúng ' + g.score + '/' + g.total + (spell ? ' từ' : ' câu') + '</h2>' + (g.record ? '<p>⭐ Điểm cao nhất mới!</p>' : '') +
      (m.length ? '<p>Cần luyện thêm:</p><div class="w-list">' + m.map(x => '<div class="w-card">' + (spell ? '<b>' + esc(x.word) + '</b> · ' + esc(x.mean) : esc(x.vi) + '<br><b>' + esc(x.answers[0]) + '</b>') + '</div>').join('') + '</div>' : '<p>Bạn viết rất tốt!</p>') +
      '<div class="g-actions">' + (again.length ? btn('wRetry', spell ? 'Luyện lại từ sai' : 'Luyện lại câu sai', 'no') : '') + btn('wAgain', spell ? 'Tiếp tục' : 'Chơi lượt mới', 'ok') + '</div></div>';
    $('wAgain').onclick = () => { if (spell) reset(); else start(); };
    if (again.length) $('wRetry').onclick = () => start(shuffled(again), g.review);
  }

  /* ---------- Mức 4: viết đoạn ---------- */
  function drawParagraph() {
    const s = SETS.find(x => String(x.lesson) === g.lesson);
    if (!s) {
      $('writeStage').innerHTML = '<div class="done"><h2>Viết đoạn</h2><p>Hãy chọn một bài ở ô phía trên, hoặc để máy chọn giúp bạn.</p>' + btn('wPick', '🎲 Chọn đề ngẫu nhiên', 'ok') + '</div>';
      $('wPick').onclick = () => { const from = g.lesson === 'pick' ? SETS.filter(inLesson) : SETS; g.lesson = String(from[Math.floor(Math.random() * from.length)].lesson); $('writeSet').value = g.lesson; draw(); };
      return;
    }
    const t = s.task, li = a => a.map(x => '<li>' + esc(x) + '</li>').join('');
    $('writeStage').innerHTML = '<div class="w-q" id="wQuestion"><p class="w-vi">' + esc(t.title) + '</p><p class="stat">Viết 3–5 câu tiếng Anh. Ngữ pháp: ' + esc(s.grammar) + '</p></div>' +
      '<details class="w-card"><summary>Mẫu câu hữu ích</summary><ul lang="en">' + li(t.phrases) + '</ul></details>' +
      '<textarea class="g-select w-text" id="wText" lang="en" rows="7" autocapitalize="sentences" placeholder="Viết ở đây…" aria-label="Đoạn văn của bạn"></textarea>' +
      '<div class="g-top"><span class="stat" id="wCount"></span><span class="stat" id="wSaved" role="status"></span><button class="tool w-exit" id="wDone">✓ Xong</button></div>' +
      '<div class="w-card"><b>Tự kiểm tra</b>' + t.check.map(c => '<label class="w-check"><input type="checkbox"> ' + esc(c) + '</label>').join('') + '</div>' +
      '<p class="stat">Trang này không tự sửa được ngữ pháp trong đoạn văn. Bạn có thể chép bài và dán cho Claude để được góp ý.</p>' +
      '<div class="w-end two">' + btn('wCopy', '📋 Chép bài để gửi Claude') + btn('wSample', 'Xem bài mẫu', 'ok') + '</div><p class="w-notice" id="wNotice" role="status"></p><div id="wSampleBox"></div>';
    const box = $('wText'), key = String(s.lesson);
    box.value = typeof drafts[key] === 'string' ? drafts[key] : '';
    const count = () => { const n = (box.value.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || []).length; $('wCount').textContent = n + ' từ'; $('wSample').disabled = n < MIN_WORDS; $('wSample').textContent = n < MIN_WORDS ? 'Bài mẫu (viết từ ' + MIN_WORDS + ' từ)' : 'Xem bài mẫu'; $('wCopy').disabled = !n; };
    box.addEventListener('focus', () => compact(true));
    $('wDone').onclick = () => { box.blur(); compact(false); };
    box.oninput = () => { count(); drafts[key] = box.value; $('wSaved').textContent = store(K.draft, drafts) ? 'Đã lưu nháp trên máy này' : 'Không lưu được nháp'; };
    count();
    $('wSample').onclick = () => { $('wSampleBox').innerHTML = '<div class="w-card"><b>Bài mẫu</b><p lang="en">' + esc(t.sample) + '</p></div>'; };
    $('wCopy').onclick = async () => {
      const text = 'Hãy sửa lỗi và góp ý cho đoạn văn tiếng Anh trình độ A1–A2 của tôi. Đề bài: ' + t.title + '\n\n' + box.value;
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
        const x = document.createElement('textarea'); x.value = text; document.body.appendChild(x); x.select();
        try { ok = document.execCommand('copy'); } catch (e2) {} x.remove();
      }
      if ($('wNotice')) $('wNotice').textContent = ok ? 'Đã chép. Hãy dán vào khung chat với Claude.' : 'Không chép được. Hãy tự chọn và chép đoạn văn ở trên.';
    };
  }

  /* ---------- Khởi động ---------- */
  $('writeSet').innerHTML = '<option value="all">Trộn tất cả các bài</option><option value="pick">Trộn các bài tự chọn…</option>' + DATA.map(l => '<option value="' + l.id + '">' + esc(lessonName(l)) + '</option>').join('');
  $('writePicks').innerHTML = '<div class="w-pickbar"><span class="stat" id="wPickCount" role="status"></span><button class="tool" id="wPickNone">Bỏ chọn hết</button></div>' + DATA.map(l => '<button class="chip" data-pick="' + l.id + '" aria-pressed="false">' + esc(lessonName(l)) + '</button>').join('');
  $('writePicks').querySelectorAll('[data-pick]').forEach(b => { const id = Number(b.dataset.pick); b.onclick = () => setPicks(g.picks.includes(id) ? g.picks.filter(x => x !== id) : g.picks.concat(id)); });
  $('wPickNone').onclick = () => setPicks([]);
  $('writeSet').onchange = e => { g.lesson = e.target.value; reset(); };
  document.addEventListener('tabchange', () => {
    if (!window.writeGameOpen) {
      compact(false);
      // Thẻ từ hiện đúng dấu “Đã thuộc” vừa thêm.
      if (marksChanged && !window.soundGameOpen && DATA.length) { marksChanged = false; if (state.onlyLearn) rebuild(); else render(); }
      return;
    }
    if (!SETS.length || !DATA.length) { $('writeStage').innerHTML = '<p class="g-warn" role="alert">Không tải được dữ liệu bài viết. Hãy kiểm tra thư mục data nằm cạnh index.html, rồi tải lại trang.</p>'; return; }
    Voice.check(); drawMenu(); draw();
  });
  // Giữ phím Enter không được làm nhảy qua kết quả.
  $('writeStage').addEventListener('keydown', e => { if (e.key === 'Enter' && e.repeat && e.target.tagName === 'BUTTON') e.preventDefault(); });
  window.writingTest = { CARDS, ITEMS, okSentence, okWord, fits, sentence, g };
})();
