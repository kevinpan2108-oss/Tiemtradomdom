'use strict';

/* ====== KÝ ỨC: khách mang theo hương vị từ những lần ghé trước ====== */
function ensureGuestMemories() {
  if (!G.memories || typeof G.memories !== 'object' || Array.isArray(G.memories)) {
    G.memories = {};
  }
  return G.memories;
}

function rememberGuestVisit(visitedGuest, tea, stars, favorite) {
  if (!visitedGuest || !visitedGuest.sp || !tea) return;

  const memories = ensureGuestMemories();
  const id = visitedGuest.sp.id;
  const record = memories[id] || { visits: 0, history: [] };
  const outcome = favorite || stars >= 3 ? 'warm' : stars >= 2 ? 'gentle' : 'unexpected';

  record.visits = (record.visits || 0) + 1;
  record.history = Array.isArray(record.history) ? record.history : [];
  record.history.push({
    teaKey: tea.key,
    teaName: tea.name,
    tags: topTags(tea.tags, 2),
    outcome: outcome,
    served: G.served
  });
  record.history = record.history.slice(-3);
  record.lastTeaName = tea.name;
  record.lastOutcome = outcome;
  record.lastServed = G.served;
  memories[id] = record;
  save();
}

function guestMemoryLine(record) {
  if (!record || !record.history || !record.history.length) return '';
  const last = record.history[record.history.length - 1];
  if (!last.teaName) return '';

  if (last.outcome === 'warm') {
    return 'Mình vẫn nhớ tách ' + last.teaName + ' hôm trước. Hương ấy làm con đường về nhà ngắn hơn.';
  }
  if (last.outcome === 'gentle') {
    return 'Hôm trước bạn pha cho mình ' + last.teaName + '. Mình đã nghĩ về mùi hương ấy suốt đường về.';
  }
  return 'Ly ' + last.teaName + ' lần trước hơi khác điều mình chờ đợi. Lạ là mình vẫn nhớ nó.';
}

const makeGuestBeforeMemory = makeGuest;
makeGuest = function() {
  const next = makeGuestBeforeMemory();

  if (next.storyId === 'rain') {
    const state = ensureNightStory();
    if (next.storyChapter === 1) {
      const echo = state.choices[0] === 'ask'
        ? 'Ta đã nghĩ về câu hỏi của bạn suốt quãng đường. Có lẽ hôm nay ta có thể kể thêm một chút.'
        : 'Khoảng lặng hôm trước khiến ta thấy mình không cần phải vội kể hết mọi điều.';
      next.text = echo + ' ' + next.text;
    } else if (next.storyChapter === 2) {
      const heard = state.fieldNotes && state.fieldNotes.rainShellHeard;
      const echo = heard
        ? 'Bạn đã chạm vào lớp vỏ dưới lá sồi. Ta cũng nghe thấy âm vang ấy trên đường về.'
        : state.choices[1] === 'listen'
          ? 'Ta đã quay lại con suối cạn và thử lắng nghe như bạn đã làm.'
          : 'Ta đã đi tìm dấu vết của người mình nhớ. Có một điều lạ đang mọc dưới những tán sồi.';
      next.text = echo + ' ' + next.text;
    }
    return next;
  }

  const memory = ensureGuestMemories()[next.sp.id];
  const line = guestMemoryLine(memory);
  if (line) next.text = line + ' ' + next.text;
  return next;
};

const finishServeBeforeMemory = finishServe;
finishServe = function() {
  const visitedGuest = guest;
  const tea = visitedGuest && visitedGuest.tea;
  let stars = 0;
  const favorite = !!(visitedGuest && tea && FAV[visitedGuest.sp.id] === tea.key);

  finishServeBeforeMemory();

  if (visitedGuest && tea) {
    stars = visitedGuest.sat != null ? visitedGuest.sat : scoreTea(visitedGuest, tea);
    rememberGuestVisit(visitedGuest, tea, stars, favorite);
  }
};

function renderGuestMemoryJournal() {
  const memories = ensureGuestMemories();
  const entries = Object.keys(memories)
    .map(id => ({ id: id, record: memories[id], person: SP.find(s => s.id === id) }))
    .filter(item => item.person && item.record && item.record.visits > 0)
    .sort((a, b) => (b.record.lastServed || 0) - (a.record.lastServed || 0));

  let html = '<div class="sec" style="margin-top:0">Những điều khách còn nhớ</div>';
  html += '<p style="margin:0 0 9px;color:var(--mut);font-size:12.5px;line-height:1.45">Khách không chỉ nhớ bạn. Họ còn nhớ một mùi hương, một lần được lắng nghe, hay một tách trà đã uống trên đường về.</p>';

  if (!entries.length) {
    return html + '<div class="card dim">Chưa có ký ức nào được ghi lại. Hãy gặp một vị khách, rồi để họ có lý do quay lại.</div>';
  }

  html += entries.map(item => {
    const last = item.record.history[item.record.history.length - 1];
    const tags = (last.tags || []).map(tag => TAGN[tag]).filter(Boolean);
    const count = item.record.visits;
    return '<div class="card"><div class="r"><div class="big">' + item.person.e + '</div><div class="t"><b>' + item.person.n + '</b><small>' + count + (count === 1 ? ' lần ghé' : ' lần ghé') + ' · Lần gần nhất: ' + last.teaName + '</small></div></div>' +
      '<div class="tgs">' + tags.map(tag => '<span>' + tag + '</span>').join('') + '</div>' +
      '<small style="display:block;color:var(--mut);font-size:12px;line-height:1.45;margin-top:7px">' + guestMemoryLine(item.record) + '</small></div>';
  }).join('');
  return html;
}

/* ====== SINH THÁI RỪNG: một hiện tượng có quy luật, không phải quái vật ====== */
const FOREST_FIELD_NOTE = {
  id: 'rain-shell',
  name: 'Vỏ Nghe Mưa',
  kind: 'Hiện tượng cộng sinh chưa rõ nguồn gốc',
  summary: 'Một lớp vỏ mỏng, trong như cánh ve, bám ở mặt dưới lá sồi già cạnh những dòng suối cạn.',
  observations: [
    'Chỉ nhìn thấy rõ sau khi mưa đã tạnh. Khi mặt lá còn ướt, lớp vỏ gần như trong suốt.',
    'Lúc sương rạng đông chạm vào, nó rung rất khẽ. Âm thanh nghe được giống tiếng kim loại ở rất xa.',
    'Nó không lặp lại lời nói. Những gì còn lại chỉ là cao độ và nhịp của âm thanh cuối cùng chạm vào mặt lá.'
  ],
  uncertainty: 'Chưa biết nó giữ âm thanh của cơn mưa, của dòng suối, hay của thứ gì từng đi ngang qua khu rừng.'
};

if (typeof G.ambience !== 'boolean') G.ambience = true;
ensureGuestMemories();

function renderForestFieldJournal() {
  const state = ensureNightStory();
  if (!state.discoveries || !state.discoveries.rainShell) {
    return '<p style="margin:0 0 10px;color:var(--mut);font-size:13px;line-height:1.5">Những ghi chép về sinh thái rừng chỉ xuất hiện sau khi chủ tiệm tận mắt gặp một điều không thể giải thích.</p>' +
      '<div class="card dim"><div class="r"><div class="big">🌫️</div><div class="t"><b>Chưa có ghi chép</b><small>Đôi khi bí mật chỉ lộ ra sau khi tiếng mưa đã dứt.</small></div></div></div>';
  }

  const observation = state.fieldNotes && state.fieldNotes.rainShell
    ? state.fieldNotes.rainShell
    : 'Một lớp vỏ trong như cánh ve rung lên dưới sương. Chưa thể biết âm thanh ấy đến từ đâu.';

  let html = '<div class="card"><div class="r"><div class="big">🌧️</div><div class="t"><b>' + FOREST_FIELD_NOTE.name + '</b><small>' + FOREST_FIELD_NOTE.kind + '</small></div></div>';
  html += '<p style="font-size:13px;line-height:1.5;color:var(--mut);margin:9px 0 0">' + FOREST_FIELD_NOTE.summary + '</p></div>';
  html += '<div class="sec">Quan sát tại hiện trường</div><div class="story" style="font-size:13px">' + observation + '</div>';
  if (state.fieldNotes && state.fieldNotes.rainShellHeard) {
    html += '<div class="card" style="border-color:rgba(143,227,200,.35)"><b style="color:var(--mint)">Âm vang đã nghe</b><p style="font-size:12.5px;line-height:1.5;margin:6px 0 0">Khi chạm vào lớp vỏ lúc sương rạng đông, bạn nghe một tiếng ngân đôi: một âm cao, một âm trầm hơn, rồi tan vào tiếng gió. Nó không giống giọng người.</p></div>';
  } else {
    html += '<p style="font-size:12px;color:var(--amber);line-height:1.45;margin:8px 0">Khi mưa đã tạnh và sương chạm cửa sổ lúc rạng đông, hãy thử chạm vào ánh rung rất khẽ bên ngoài.</p>';
  }
  html += '<div class="sec">Những quy luật tạm ghi</div><div class="card">';
  html += FOREST_FIELD_NOTE.observations.map((line, index) =>
    '<p style="font-size:12.5px;line-height:1.5;margin:' + (index ? '8px' : '0') + ' 0;color:var(--fg)"><b style="color:var(--amber)">' + (index + 1) + '.</b> ' + line + '</p>'
  ).join('');
  html += '</div><div class="sec">Điều vẫn chưa rõ</div><div class="story" style="font-size:13px">' + FOREST_FIELD_NOTE.uncertainty + '</div>';
  html += '<p style="font-size:11.5px;line-height:1.45;color:var(--mut);margin-top:9px">Ghi chú của chủ tiệm: đây là giả thuyết từ một lần quan sát, không phải lời giải cuối cùng.</p>';
  return html;
}

/* Sổ tay có ba ngăn: công thức, câu chuyện và sinh thái. */
const renderBeforeForest = renderSheet;
renderSheet = function() {
  const currentSheet = sheet;

  if (currentSheet === 'book') {
    originalRenderSheet();
    const teaContent = $('sheetBody').innerHTML;
    const tab = G.nightBookTab || 'tea';
    const tabs =
      '<div class="tabs">' +
      '<button class="tab' + (tab === 'tea' ? ' on' : '') + '" data-night-tab="tea">🍵 Công thức</button>' +
      '<button class="tab' + (tab === 'stories' ? ' on' : '') + '" data-night-tab="stories">📖 Chuyện đêm</button>' +
      '<button class="tab' + (tab === 'forest' ? ' on' : '') + '" data-night-tab="forest">🌿 Sinh thái</button>' +
      '</div>';

    const content = tab === 'stories'
      ? renderNightStoryJournal()
      : tab === 'forest'
        ? renderForestFieldJournal()
        : teaContent;
    $('sheetBody').innerHTML = tabs + content;
    return;
  }

  renderBeforeForest();

  if (currentSheet === 'friends' && frTab === 'fr') {
    $('sheetBody').insertAdjacentHTML('beforeend', renderGuestMemoryJournal());
  }

  if (currentSheet === 'settings') {
    const on = G.ambience !== false;
    $('sheetBody').insertAdjacentHTML('beforeend',
      '<div class="setrow"><span>Âm thanh khu rừng</span><button class="btn ghost" data-forest-sound>' +
      (on ? 'Đang bật' : 'Đang tắt') + '</button></div>' +
      '<p style="font-size:11.5px;line-height:1.45;color:var(--mut);margin:0 0 8px">Tiếng gió, mưa và côn trùng được phát riêng với nhạc nền.</p>'
    );
  }
};

$('sheetBody').addEventListener('click', function(event) {
  const button = event.target.closest('[data-forest-sound]');
  if (!button) return;
  G.ambience = G.ambience === false;
  save();
  startForestAudio();
  updateForestAudio();
  renderSheet();
});

/* ====== ÂM THANH MÔI TRƯỜNG ====== */
function makeForestNoiseLayer(ctx, output, highpassHz, lowpassHz) {
  const source = ctx.createBufferSource();
  source.buffer = AU.noise;
  source.loop = true;

  const highpass = ctx.createBiquadFilter();
  highpass.type = 'highpass';
  highpass.frequency.value = highpassHz;

  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.value = lowpassHz;

  const gain = ctx.createGain();
  gain.gain.value = 0;

  source.connect(highpass);
  highpass.connect(lowpass);
  lowpass.connect(gain);
  gain.connect(output);
  source.start();

  return { source: source, gain: gain, lowpass: lowpass };
}

function startForestAudio() {
  if (!AU.ctx || !AU.noise || AU.forest) {
    updateForestAudio();
    return;
  }

  const ctx = AU.ctx;
  const output = ctx.createGain();
  output.gain.value = 0;
  output.connect(ctx.destination);

  const wind = makeForestNoiseLayer(ctx, output, 80, 430);
  const rain = makeForestNoiseLayer(ctx, output, 520, 7200);
  AU.forest = { ctx: ctx, output: output, wind: wind, rain: rain, timer: null };

  AU.forest.timer = setInterval(function() {
    if (!G.ambience || document.hidden) return;
    if (NIGHT.rain && Math.random() < 0.72) return;
    if (NIGHT.phase === 2 && Math.random() < 0.42) return;
    playForestInsect();
    if (Math.random() < 0.22) setTimeout(playForestInsect, 260 + Math.random() * 320);

    const known = ensureNightStory().discoveries && ensureNightStory().discoveries.rainShell;
    if (known && NIGHT.phase === 3 && !NIGHT.rain && Math.random() < 0.35) {
      setTimeout(playRainShellResonance, 450 + Math.random() * 900);
    }
  }, 6200);

  updateForestAudio();
}

function updateForestAudio() {
  const forest = AU.forest;
  if (!forest || !forest.ctx) return;

  const ctx = forest.ctx;
  const active = G.ambience !== false && !document.hidden;
  const windByPhase = [0.012, 0.010, 0.008, 0.011];
  forest.output.gain.setTargetAtTime(active ? 0.82 : 0, ctx.currentTime, 1.6);
  forest.wind.gain.gain.setTargetAtTime(active ? windByPhase[NIGHT.phase] : 0, ctx.currentTime, 2.2);
  forest.rain.gain.gain.setTargetAtTime(active && NIGHT.rain ? 0.026 : 0, ctx.currentTime, 2.8);
}

function playForestInsect() {
  const forest = AU.forest;
  if (!forest || !G.ambience || document.hidden) return;

  const ctx = forest.ctx;
  const now = ctx.currentTime + 0.025;
  const oscillator = ctx.createOscillator();
  const envelope = ctx.createGain();
  const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;

  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(2450 + Math.random() * 520, now);
  oscillator.frequency.exponentialRampToValueAtTime(2850 + Math.random() * 450, now + 0.10);
  envelope.gain.setValueAtTime(0.0001, now);
  envelope.gain.linearRampToValueAtTime(0.006, now + 0.025);
  envelope.gain.exponentialRampToValueAtTime(0.0001, now + 0.20);

  if (pan) {
    pan.pan.value = -0.75 + Math.random() * 1.5;
    oscillator.connect(envelope);
    envelope.connect(pan);
    pan.connect(forest.output);
  } else {
    oscillator.connect(envelope);
    envelope.connect(forest.output);
  }

  oscillator.start(now);
  oscillator.stop(now + 0.22);
}

function playRainShellResonance() {
  const forest = AU.forest;
  if (!forest || !G.ambience || document.hidden || NIGHT.rain || NIGHT.phase !== 3) return;

  const ctx = forest.ctx;
  const now = ctx.currentTime + 0.04;
  [784, 1176].forEach(function(frequency, index) {
    const oscillator = ctx.createOscillator();
    const envelope = ctx.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(frequency, now);
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.linearRampToValueAtTime(index === 0 ? 0.0045 : 0.0022, now + 0.035);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);
    oscillator.connect(envelope);
    envelope.connect(forest.output);
    oscillator.start(now);
    oscillator.stop(now + 1.7);
  });
}

const auInitBeforeForest = auInit;
auInit = function() {
  auInitBeforeForest();
  startForestAudio();
};

/* Đồng hồ đêm chạy độc lập với số tách trà được phục vụ. */
const NIGHT_PHASE_DURATION = 3 * 60 * 1000;
if (!Number.isFinite(G.nightCycleStartedAt)) {
  G.nightCycleStartedAt = Date.now();
  save();
}
if (typeof NIGHT.worldSlot !== 'number') NIGHT.worldSlot = -1;

function rainForWorldSlot(slot) {
  if (slot <= 0) return false;
  const seed = (Math.imul(slot + 3, 1664525) + 1013904223) >>> 0;
  return seed % 100 < 26;
}

function updateWorldClock(silent) {
  const elapsed = Math.max(0, Date.now() - G.nightCycleStartedAt);
  const slot = Math.floor(elapsed / NIGHT_PHASE_DURATION);
  if (slot === NIGHT.worldSlot) {
    updateForestAudio();
    return;
  }

  const previousPhase = NIGHT.phase;
  const previousRain = NIGHT.rain;
  NIGHT.worldSlot = slot;
  NIGHT.n = slot;
  NIGHT.phase = slot % 4;
  NIGHT.rain = rainForWorldSlot(slot);

  if (!silent && previousPhase !== NIGHT.phase) {
    toast('🌙 ' + PHN[NIGHT.phase] + ' đã tới');
  }
  if (!silent && previousRain !== NIGHT.rain) {
    toast(NIGHT.rain ? '🌧️ Mưa rừng bắt đầu rơi' : '🌫️ Mưa đã tạnh, sương đọng trên lá');
  }
  if (!silent && previousPhase !== NIGHT.phase && Math.random() < 0.22) {
    NIGHT.star = 14;
    toast('🌠 Sao băng! Chạm vào cửa sổ để ước một điều');
  }

  if (previousRain !== NIGHT.rain) syncRain();
  else updateForestAudio();

  uiTop();
  save();
}

advanceNight = function() {
  updateWorldClock(false);
};

syncRain = function() {
  if (rainNode) {
    try { rainNode.s.stop(); } catch (error) {}
    rainNode = null;
  }
  updateForestAudio();
};

document.addEventListener('visibilitychange', function() {
  if (!document.hidden) updateWorldClock(false);
  updateForestAudio();
});

updateWorldClock(true);
setInterval(function() { updateWorldClock(false); }, 12000);

/* Khi đã phát hiện Vỏ Nghe Mưa, đôi lúc có một ánh rung rất khẽ sau mưa. */
const drawBeforeForest = draw;
draw = function(t, dt) {
  drawBeforeForest(t, dt);

  const state = ensureNightStory();
  if (!state.discoveries || !state.discoveries.rainShell || !winBox || NIGHT.rain || NIGHT.phase !== 3) return;

  const x = winBox.x + winBox.w * 0.29;
  const y = winBox.y + winBox.h * 0.77;
  const pulse = 0.5 + 0.5 * Math.sin(t * 1.15);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  glow(x, y, 17, '190,222,210', 0.10 + pulse * 0.12);
  ctx.strokeStyle = 'rgba(205,231,218,' + (0.32 + pulse * 0.25) + ')';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(x, y, 4.2, 8.2, -0.35, 0, Math.PI * 2);
  ctx.ellipse(x, y, 2.5, 5.4, -0.35, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
};

cv.addEventListener('pointerdown', function(event) {
  const state = ensureNightStory();
  if (!state.discoveries || !state.discoveries.rainShell || NIGHT.rain || NIGHT.phase !== 3 || !winBox) return;

  const rect = cv.getBoundingClientRect();
  const px = event.clientX - rect.left;
  const py = event.clientY - rect.top;
  const shellX = winBox.x + winBox.w * 0.29;
  const shellY = winBox.y + winBox.h * 0.77;
  if (Math.hypot(px - shellX, py - shellY) > 25) return;

  if (!state.fieldNotes.rainShellHeard) {
    state.fieldNotes.rainShellHeard = true;
    save();
    toast('🌿 Một âm vang rất khẽ đã được ghi vào Sổ đêm.');
    if (sheet === 'book' && G.nightBookTab === 'forest') renderSheet();
  }
  playRainShellResonance();
});

if (window.__tea) {
  window.__tea.memory = {
    all: ensureGuestMemories,
    remember: rememberGuestVisit
  };
  window.__tea.forest = {
    note: FOREST_FIELD_NOTE,
    soundEnabled: function() { return G.ambience !== false; },
    updateSound: updateForestAudio
  };
}
