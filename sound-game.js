// Trò chơi nghe âm: nghe một từ, chọn đúng từ trong hai từ gần giống nhau.
// Dữ liệu nằm ở data/sounds.js. Dùng chung $ và esc với index.html.
(() => {
  const ROUND = 10;
  const BEST_KEY = 'flash-a1a2-sound-best';
  const SETS = (window.SOUNDS || []).map(s => ({
    extra: !s.lesson,
    id: s.lesson + '|' + s.a + '-' + s.b,
    name: (s.lesson ? 'Bài ' + s.lesson + ': ' : '') + '/' + s.a + '/ – /' + s.b + '/ (' + s.pairs[0][0] + ' – ' + s.pairs[0][3] + ')',
    pairs: s.pairs.map(p => [{ w: p[0], p: p[1], m: p[2] }, { w: p[3], p: p[4], m: p[5] }])
  }));
  const game = { set: 'all', phase: 'start', list: [], i: 0, score: 0, picked: -1, wrong: [], slow: false };
  let best = {};
  try { best = JSON.parse(localStorage.getItem(BEST_KEY) || '{}') || {}; } catch (e) {}
  const say = word => Voice.speak(word, game.slow ? 0.6 : 0.85, 'en-GB');

  function shuffled(a) {
    a = a.slice();
    for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; }
    return a;
  }
  const pairsOf = id => (id === 'all' ? SETS : SETS.filter(s => s.id === id)).flatMap(s => s.pairs);

  // Mỗi câu: một cặp từ, thứ tự hai nút ngẫu nhiên, từ được đọc ngẫu nhiên.
  function start(pairs, practice) {
    const pool = pairs || pairsOf(game.set);
    let list = [];
    const n = pairs ? pairs.length : ROUND;
    while (list.length < n) list = list.concat(shuffled(pool));
    game.list = list.slice(0, n).map(p => ({ pair: p, opts: shuffled(p), answer: Math.random() < 0.5 ? 0 : 1 }));
    Object.assign(game, { phase: 'ask', i: 0, score: 0, picked: -1, wrong: [], practice: !!practice });
    draw(); say(target().w);
  }
  const q = () => game.list[game.i];
  const target = () => q().opts[q().answer];

  function pick(k) {
    if (game.phase !== 'ask') return;
    game.picked = k; game.phase = 'answer';
    if (k === q().answer) game.score++;
    else if (!game.wrong.includes(q().pair)) game.wrong.push(q().pair);
    draw(); $('gNext').focus();
  }
  function next() {
    if (game.phase !== 'answer') return;
    if (game.i + 1 < game.list.length) { game.i++; game.picked = -1; game.phase = 'ask'; draw(); say(target().w); return; }
    game.phase = 'end';
    game.record = !game.practice && game.score > (best[game.set] || 0);
    if (game.record) { best[game.set] = game.score; try { localStorage.setItem(BEST_KEY, JSON.stringify(best)); } catch (e) {} }
    draw();
  }

  function buildPicker() {
    const opt = s => '<option value="' + esc(s.id) + '">' + esc(s.name) + '</option>';
    $('soundSet').innerHTML = '<option value="all">Trộn tất cả các âm</option>' +
      '<optgroup label="Theo sách">' + SETS.filter(s => !s.extra).map(opt).join('') + '</optgroup>' +
      '<optgroup label="Luyện thêm">' + SETS.filter(s => s.extra).map(opt).join('') + '</optgroup>';
    $('soundSet').onchange = e => {
      game.set = e.target.value; game.phase = 'start'; Voice.stop();
      draw(); $('gStart').focus();
    };
  }

  const wordRow = o => '<button class="g-word" data-say="' + esc(o.w) + '" aria-label="Nghe ' + esc(o.w) + '">🔊 <b>' + esc(o.w) + '</b> <span class="ipa">' + esc(o.p) + '</span> <span>' + esc(o.m) + '</span></button>';

  function draw() {
    const box = $('gameStage');
    const slow = '<button class="tool" id="gSlow" aria-pressed="' + game.slow + '">🐢 Đọc chậm</button>';
    if (game.phase === 'start') {
      const b = best[game.set];
      box.innerHTML = '<div class="done"><h2>🎧 Nghe và chọn từ đúng</h2><p>Bạn sẽ nghe một từ, rồi chọn đúng từ đó trong hai từ gần giống nhau. Mỗi lượt có ' + ROUND + ' câu.</p>' +
        (b ? '<p class="stat">Điểm cao nhất: ' + b + '/' + ROUND + '</p>' : '') + '<button class="btn ok" id="gStart">▶ Bắt đầu</button></div>';
      $('gStart').onclick = () => start();
    } else if (game.phase === 'end') {
      const n = game.list.length;
      box.innerHTML = '<div class="done"><h2>' + (game.score === n ? '🎉 ' : '') + 'Bạn đúng ' + game.score + '/' + n + ' câu</h2>' +
        (game.record ? '<p>⭐ Điểm cao nhất mới!</p>' : '') +
        (game.wrong.length ? '<p>Nghe lại các cặp bạn chọn sai:</p>' + game.wrong.map(p => '<div class="g-pair">' + p.map(wordRow).join('') + '</div>').join('') : '<p>Tai bạn rất tốt!</p>') +
        '<div class="g-actions">' + (game.wrong.length ? '<button class="btn no" id="gRetry">Luyện lại từ sai</button>' : '') + '<button class="btn ok" id="gAgain">Chơi lượt mới</button></div></div>';
      $('gAgain').onclick = () => start();
      if (game.wrong.length) $('gRetry').onclick = () => start(shuffled(game.wrong), true);
    } else {
      const answered = game.phase === 'answer', right = game.picked === q().answer;
      box.innerHTML = '<div class="g-top"><span class="stat">Câu ' + (game.i + 1) + '/' + game.list.length + ' · Đúng ' + game.score + '</span>' + slow + '</div>' +
        '<button class="g-play" id="gPlay" aria-label="Nghe lại từ">🔊<span>Nghe lại</span></button>' +
        '<div class="g-opts">' + q().opts.map((o, k) => '<button class="g-opt' + (answered ? (k === q().answer ? ' right' : k === game.picked ? ' wrong' : '') : '') + '" data-k="' + k + '"' + (answered ? ' disabled' : '') + '>' + esc(o.w) + '</button>').join('') + '</div>' +
        '<div aria-live="polite">' + (answered ? '<p class="g-result ' + (right ? 'yes' : 'nope') + '">' + (right ? '✓ Đúng rồi!' : '✗ Chưa đúng. Từ vừa đọc là “' + esc(target().w) + '”.') + '</p>' : '') + '</div>' +
        (answered ? '<div class="g-pair">' + q().opts.map(wordRow).join('') + '</div><button class="btn ok g-next" id="gNext">' + (game.i + 1 < game.list.length ? 'Câu tiếp →' : 'Xem kết quả') + '</button>' : '');
      $('gPlay').onclick = () => say(target().w);
      box.querySelectorAll('.g-opt').forEach(b => { b.onclick = () => pick(Number(b.dataset.k)); });
      $('gSlow').onclick = e => { game.slow = !game.slow; e.currentTarget.setAttribute('aria-pressed', game.slow); say(target().w); };
      if (answered) $('gNext').onclick = next;
    }
    box.querySelectorAll('[data-say]').forEach(b => { b.onclick = () => say(b.dataset.say); });
  }

  document.addEventListener('tabchange', () => {
    if (!window.soundGameOpen) return;
    Voice.check();
    if (!SETS.length) { $('gameStage').innerHTML = '<p class="g-warn" role="alert">Không tải được data/sounds.js. Hãy kiểm tra thư mục data nằm cạnh index.html, rồi tải lại trang.</p>'; return; }
    draw();
  });
  buildPicker();

  document.addEventListener('keydown', e => {
    if (!window.soundGameOpen || e.target.id === 'soundSet' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (game.phase === 'ask' && (e.key === '1' || e.key === '2')) pick(Number(e.key) - 1);
    else if ((game.phase === 'ask' || game.phase === 'answer') && e.key.toLowerCase() === 'r') say(target().w);
  });
})();
