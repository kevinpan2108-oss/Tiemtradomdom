'use strict';

/* ====== SỔ TAY ĐÊM: những câu chuyện được mở ra qua nhiều lần ghé thăm ====== */
const NIGHT_STORY_GUEST = {
  id: 'moth',
  n: 'Bướm Mưa',
  e: '🦋',
  lv: 2,
  pre: '',
  st: [
    'Có những cơn mưa không rơi xuống đất. Chúng chỉ đọng lại trong ký ức của một người.',
    'Chiếc chuông không gọi người đã mất tích. Nó chỉ nhắc người ở lại rằng mình vẫn còn một mái nhà.',
    'Từ đêm ấy, đôi khi ta nghe tiếng chuông rất khẽ bên hiên. Không ai biết ai đã rung nó.'
  ]
};

SP.push(NIGHT_STORY_GUEST);
FAV.moth = 'den|que';

const NIGHT_STORY_VISITS = [
  {
    title: 'Mùi mưa trong đêm khô',
    want: ['am', 'thom'],
    tea: 'den|que',
    request: 'Cho ta một tách trà ấm, thoảng mùi gỗ ướt. Mùi mưa cũ vẫn còn quanh đây.',
    scene: 'Một vị khách nhỏ với đôi cánh ướt bước vào. Ngoài cửa, bầu trời hoàn toàn quang đãng. Trên tay áo người ấy có mùi đất sau mưa.'
  },
  {
    title: 'Chiếc chuông bên bờ suối',
    want: ['mat', 'thanh'],
    tea: 'xanh|bac',
    request: 'Hôm nay, ta muốn một vị trong veo và mát lành, như giọt sương đọng trên chiếc chuông.',
    scene: 'Bướm Mưa quay lại, mang theo một chiếc chuông đồng đã xỉn màu. Người ấy đặt nó cạnh tách trà. Chiếc chuông không rung, nhưng căn phòng thoáng qua mùi mưa.'
  },
  {
    title: 'Con đường trở về',
    want: ['diu', 'thom'],
    tea: 'cuc|oai',
    request: 'Cho ta thứ gì dịu và thơm. Có lẽ con đường về nhà bắt đầu từ một mùi hương.',
    scene: 'Lần này, mưa thật sự rơi ngoài hiên. Bướm Mưa nhìn về phía khu rừng sâu, nơi con suối cạn nằm dưới gốc sồi già.'
  }
];

function ensureNightStory() {
  if (!G.stories || typeof G.stories !== 'object') G.stories = {};
  if (!G.stories.rain || typeof G.stories.rain !== 'object') {
    G.stories.rain = {
      chapter: 0,
      nextGuestAt: 4,
      pendingChoice: null,
      choices: {},
      notes: {},
      complete: false,
      ending: '',
      discoveries: {},
      fieldNotes: {}
    };
  }
  const state = G.stories.rain;
  if (typeof state.chapter !== 'number') state.chapter = 0;
  if (typeof state.nextGuestAt !== 'number') state.nextGuestAt = 4;
  if (!state.choices || typeof state.choices !== 'object') state.choices = {};
  if (!state.notes || typeof state.notes !== 'object') state.notes = {};
  if (!state.discoveries || typeof state.discoveries !== 'object') state.discoveries = {};
  if (!state.fieldNotes || typeof state.fieldNotes !== 'object') state.fieldNotes = {};
  if (typeof state.complete !== 'boolean') state.complete = false;
  if (typeof state.ending !== 'string') state.ending = '';
  if (state.pendingChoice === undefined) state.pendingChoice = null;
  return state;
}

const originalMakeGuest = makeGuest;
makeGuest = function() {
  const state = ensureNightStory();
  const stage = !state.complete && state.pendingChoice === null &&
    state.chapter < NIGHT_STORY_VISITS.length && G.served >= state.nextGuestAt
      ? state.chapter
      : -1;

  const next = originalMakeGuest();
  // Truyện khác (ví dụ Cô Vân) đang chiếm lượt này: Bướm Mưa chờ lượt sau, không ghi đè.
  if (next.story) return next;

  // Nhịp pha trà chậm hơn: người chơi có thời gian quan sát và cân nhắc.
  next.speed = 5.2;
  next.zone = [0.40, 0.73];

  if (stage >= 0) {
    const visit = NIGHT_STORY_VISITS[stage];
    next.sp = NIGHT_STORY_GUEST;
    next.want = visit.want.slice();
    next.th = {};
    next.base = null;
    next.cup = null;
    next.vip = false;
    next.hideTags = false;
    next.avoid = null;
    next.pastry = null;
    next.pdone = true;
    next.text = visit.request;
    next.storyId = 'rain';
    next.storyChapter = stage;
    next.speed = 5.8;
    next.zone = [0.38, 0.74];
  }
  return next;
};

function finishNightStoryChoice(chapter, choice) {
  const state = ensureNightStory();
  if (state.pendingChoice !== chapter) return;

  state.choices[chapter] = choice;
  if (chapter === 0) {
    state.notes[chapter] = choice === 'ask'
      ? 'Mùi mưa không đến từ cơn mưa đêm nay. Nó vương trên chiếc chuông đồng, thứ từng được dùng để gọi một người trở về nhà.'
      : 'Người khách chưa sẵn sàng kể. Chỉ có tiếng kim loại khẽ chạm nhau bên trong tay áo ướt.';
  } else if (chapter === 1) {
    state.discoveries.rainShell = true;
    state.fieldNotes.rainShell = choice === 'listen'
      ? 'Dưới chiếc lá sồi cạnh con suối cạn có một lớp vỏ mỏng trong như cánh ve. Khi gió từ lòng suối thổi lên, nó rung và phát ra một âm thanh giống tiếng chuông. Không có ai đứng đó cả.'
      : 'Trên đường rời quán, bạn nhìn thấy một lớp vỏ trong như cánh ve bám dưới lá sồi. Nó chỉ rung khi gió đi qua từ phía con suối cạn. Có lẽ âm thanh người khách nghe thấy không phải lời gọi.';
    state.notes[chapter] = choice === 'listen'
      ? 'Tiếng chuông chỉ ngân lên khi gió thổi từ phía con suối cạn.'
      : 'Người khách đang tìm một người đã rời căn nhà cũ vào mùa mưa năm trước.';
  } else {
    state.complete = true;
    state.nextGuestAt = 999999;
    state.ending = choice === 'keep'
      ? 'Chiếc chuông được treo bên cửa tiệm. Từ đó, mỗi khi mưa đến, nó ngân lên thật khẽ — không phải để gọi ai trở về, mà để nhắc rằng luôn có một nơi chờ đợi.'
      : 'Người khách mang chiếc chuông về con suối. Đêm ấy, mưa rơi lần đầu sau nhiều tháng, và con đường cũ hiện ra dưới ánh nước.';
    state.notes[chapter] = state.ending;
  }

  state.pendingChoice = null;
  save();
  toast(chapter === 2 ? '📖 Câu chuyện đã khép lại, nhưng khu rừng vẫn còn nhiều điều bí ẩn.' : '📖 Sổ tay đêm đã ghi thêm một manh mối.');
  if (sheet === 'book' && (G.nightBookTab === 'stories' || G.nightBookTab === 'forest')) renderSheet();
}

function showNightStoryDecision(chapter) {
  const state = ensureNightStory();
  if (state.pendingChoice !== chapter) return;

  if (chapter === 0) {
    dialog(
      '<div style="font-size:38px">🔔</div><h3>Mùi mưa trong đêm khô</h3><div class="story">Khi tách trà vơi đi, người khách đặt một chiếc chuông đồng nhỏ lên bàn. Nó không kêu, nhưng mùi mưa trên lớp đồng cũ rõ hơn.</div><p>Bạn muốn làm gì?</p>',
      [
        { t: 'Hỏi về chiếc chuông', f: () => finishNightStoryChoice(0, 'ask') },
        { t: 'Để người khách yên lặng', ghost: true, f: () => finishNightStoryChoice(0, 'quiet') }
      ]
    );
    return;
  }

  if (chapter === 1) {
    const lead = state.choices[0] === 'ask'
      ? 'Bạn từng hỏi về chiếc chuông. Bướm Mưa khẽ gật đầu, như thể đã quyết định kể thêm một chút.'
      : 'Bạn đã không hỏi gì vào lần trước. Hôm nay, Bướm Mưa tự đặt chiếc chuông lên bàn.';
    dialog(
      '<div style="font-size:38px">🌧️</div><h3>Chiếc chuông bên bờ suối</h3><div class="story">' + lead + ' Người khách nói: “Có những âm thanh chỉ xuất hiện khi ta chịu ngồi yên để lắng nghe.”</div><p>Bạn sẽ...</p>',
      [
        { t: 'Lắng nghe tiếng chuông', f: () => finishNightStoryChoice(1, 'listen') },
        { t: 'Hỏi về người được gọi', ghost: true, f: () => finishNightStoryChoice(1, 'ask') }
      ]
    );
    return;
  }

  const lead = state.choices[1] === 'listen'
    ? 'Bạn nhớ tiếng chuông chỉ ngân khi gió đến từ con suối cạn.'
    : 'Bạn nhớ người khách đang tìm một người thân đã rời căn nhà cũ.';
  dialog(
    '<div style="font-size:38px">🦋</div><h3>Con đường trở về</h3><div class="story">' + lead + ' Bướm Mưa nhìn chiếc chuông lần cuối. “Có lẽ ta đã biết phải đi đâu rồi.”</div><p>Bạn muốn gửi chiếc chuông đi cùng người khách, hay giữ lại một âm thanh ấm áp cho tiệm?</p>',
    [
      { t: 'Treo chuông bên hiên tiệm', f: () => finishNightStoryChoice(2, 'keep') },
      { t: 'Đưa chuông về con suối', ghost: true, f: () => finishNightStoryChoice(2, 'return') }
    ]
  );
}

function queueNightStoryDecision(chapter) {
  const showWhenReady = function() {
    // Không để hộp thoại truyện chồng lên hộp thoại lên cấp/công thức bí mật.
    if (!$('dlgWrap').hidden) {
      setTimeout(showWhenReady, 450);
      return;
    }
    showNightStoryDecision(chapter);
  };
  setTimeout(showWhenReady, 2600);
}

const originalFinishServe = finishServe;
finishServe = function() {
  const current = guest && guest.storyId === 'rain' ? guest : null;
  originalFinishServe();

  if (!current) return;
  const state = ensureNightStory();
  const chapter = current.storyChapter;
  if (state.chapter === chapter && state.pendingChoice === null) {
    state.chapter = chapter + 1;
    state.pendingChoice = chapter;
    state.nextGuestAt = state.chapter >= NIGHT_STORY_VISITS.length ? 999999 : G.served + 2;
    save();
    queueNightStoryDecision(chapter);
  }
};

function renderNightStoryJournal() {
  const state = ensureNightStory();
  let html = '<p style="margin:0 0 10px;color:var(--mut);font-size:13px">Những điều chủ tiệm ghi lại sau khi khách rời đi. Không phải manh mối nào cũng có lời giải.</p>';
  html += '<div class="card"><div class="r"><div class="big">🦋</div><div class="t"><b>Mùi mưa không rơi</b><small>Truyện nhiều chương · Nhân vật: Bướm Mưa</small></div></div>';
  html += '<small style="display:block;color:var(--mut);margin-top:8px">Tiến độ: ' + (state.complete ? 'Đã khép lại' : Math.min(state.chapter, 3) + ' / 3 lần gặp') + '</small></div>';

  NIGHT_STORY_VISITS.forEach((visit, index) => {
    const unlocked = state.chapter > index || state.pendingChoice === index;
    html += '<div class="card' + (unlocked ? '' : ' dim') + '">';
    html += '<b>' + (unlocked ? '📖 ' : '🔒 ') + 'Chương ' + (index + 1) + ' · ' + visit.title + '</b>';
    if (unlocked) {
      html += '<p style="font-size:13px;line-height:1.5;color:var(--mut);margin:7px 0">' + visit.scene + '</p>';
      if (state.notes[index]) html += '<div class="story" style="font-size:13px">' + state.notes[index] + '</div>';
      else if (state.pendingChoice === index) html += '<small style="color:var(--amber)">Đang chờ bạn ghi lại lựa chọn của mình.</small>';
      else html += '<small style="color:var(--mut)">Manh mối chưa được ghi lại.</small>';
    } else {
      html += '<small style="display:block;color:var(--mut);margin-top:5px">Chưa gặp vị khách này.</small>';
    }
    html += '</div>';
  });

  if (state.complete) {
    html += '<div class="sec">Điều còn lại sau cơn mưa</div><div class="story">' + state.ending + '</div>';
    html += '<p style="font-size:12px;color:var(--mut);line-height:1.5">Mỗi lựa chọn đều để lại một dấu vết khác nhau trong ký ức của tiệm trà.</p>';
  } else {
    html += '<p style="font-size:12px;color:var(--mut);line-height:1.5">Bướm Mưa sẽ còn quay lại. Khu rừng không vội, và câu chuyện cũng vậy.</p>';
  }
  return html;
}

const originalRenderSheet = renderSheet;
renderSheet = function() {
  const isBook = sheet === 'book';
  originalRenderSheet();
  if (!isBook) return;

  const oldContent = $('sheetBody').innerHTML;
  const tab = G.nightBookTab || 'tea';
  const tabs = '<div class="tabs"><button class="tab' + (tab === 'tea' ? ' on' : '') + '" data-night-tab="tea">🍵 Công thức trà</button><button class="tab' + (tab === 'stories' ? ' on' : '') + '" data-night-tab="stories">🦋 Sổ đêm</button></div>';
  $('sheetBody').innerHTML = tabs + (tab === 'stories' ? renderNightStoryJournal() : oldContent);
};

$('sheetBody').addEventListener('click', function(event) {
  const button = event.target.closest('[data-night-tab]');
  if (!button) return;
  G.nightBookTab = button.dataset.nightTab;
  SFX.tap();
  save();
  renderSheet();
});

SHEETN.book = 'Sổ tay đêm';

const originalIntro = intro;
intro = function() {
  dialog(
    '<div style="font-size:44px">🍵</div><h1>Tiệm Trà Đom Đóm</h1><p>Mỗi đêm, khu rừng đưa một vị khách đến. Đằng sau tách trà đôi khi là một câu chuyện chưa thể kể thành lời.</p><p>Mỗi ly trà gồm 6 bước: chọn <b>ly</b>, đong <b>lá trà</b>, đun <b>nước</b>, <b>ủ</b>, thêm <b>vị</b> rồi <b>rót</b>. Hãy pha chậm thôi — khu rừng không vội.</p><p>Chạm vào đom đóm để nhặt những món quà nhỏ.</p>',
    [{ t: 'Mở cửa tiệm', f: () => {
      G.lastDaily = new Date().toISOString().slice(0, 10);
      G.streak = 1;
      save();
    }}]
  );
};

ensureNightStory();
if (ensureNightStory().pendingChoice !== null) {
  const pending = ensureNightStory().pendingChoice;
  setTimeout(() => queueNightStoryDecision(pending), 900);
}
if (window.__tea) {
  window.__tea.nightStory = {
    state: () => ensureNightStory(),
    visits: NIGHT_STORY_VISITS
  };
}
