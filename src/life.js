'use strict';

/* ====== ĐỜI SỐNG CỦA KHÁCH VÀ BÍ MẬT CỦA RỪNG ======
   Khách quay lại mang theo chuyện đời riêng (mở dần theo số lần ghé).
   Khu rừng hé lộ dấu hiệu từ từ theo số ly đã pha và những gì đã xảy ra trong tiệm. */

const LIFE = {
  rabbit: [
    { at: 2, w: 'Mình đã tập pha trà ngọt cho em gái ở nhà. Nó bảo vị giống ở đây, mình vui cả buổi.', u: 'Em gái mình thử pha trà ngọt, nhưng nhạt lắm. Mình mới hiểu pha trà cần kiên nhẫn.' },
    { at: 4, w: 'Cánh đồng cỏ đêm năm nay nở nhiều hoa trắng hơn. Mình nghĩ chúng nở vì được nghe kể chuyện.', u: 'Dạo này đường về cánh đồng tối hơn, nhưng mình không còn sợ nữa.' },
    { at: 6, w: 'Mình dọn một góc nhỏ trong hang làm "tiệm trà" riêng. Chỉ có hai cái ly, và một ghế dành cho bạn.', u: 'Mình dọn một góc hang làm chỗ uống trà. Còn thiếu một vị khách quen.' }
  ],
  fox: [
    { at: 2, w: 'Mình đã dám đào lại ngôi sao dưới gốc sồi. Nó vẫn còn đó, nhỏ xíu và ấm.', u: 'Mình ra gốc sồi nhưng chưa dám đào. Có lẽ mình cần thêm một ly trà.' },
    { at: 4, w: 'Hôm qua mình lạc đường, nhưng ngửi thấy mùi trà là biết đường về tiệm.', u: 'Mình lại lạc đường. Lần này mình tự tìm được lối, chậm hơn thôi.' },
    { at: 6, w: 'Mình tặng ngôi sao nhỏ cho một chú sóc đang buồn. Nó sáng hơn khi ở trong tay người khác.', u: 'Mình giữ ngôi sao nhỏ trong túi. Có lẽ sẽ có ngày mình trao nó cho ai đó.' }
  ],
  owl: [
    { at: 2, w: 'Giấc mơ lạc đường hôm trước đã tìm được chủ. Nó thơm mùi trà, nên mình nhớ nơi này.', u: 'Có giấc mơ lạc đường nữa. Lần này mình để nó ngủ cạnh cửa sổ tiệm.' },
    { at: 4, w: 'Ta ghi lại những ly trà thành một cuốn sổ. Người sống lâu cũng cần chỗ để nhớ.', u: 'Ta thử nhớ lại hương trà tối qua, và nhận ra có những điều chỉ nhớ được khi đã uống.' }
  ],
  hedgehog: [
    { at: 2, w: 'Gai của mình đỡ xù hơn rồi. Hình như chỗ này làm mình bớt phòng thủ.', u: 'Gai mình vẫn xù lên khi lạ chỗ, nhưng ở đây mình thấy dễ thở hơn.' },
    { at: 4, w: 'Mình học làm mứt dại. Lần sau mình mang một lọ, bạn nếm thử nhé.', u: 'Mình hái quả dại để thử làm mứt. Lần đầu hơi chua.' }
  ],
  deer: [
    { at: 2, w: 'Sương trên sừng mình đọng lại thành những hạt nhỏ. Hôm qua có con bướm đậu lên đó.', u: 'Dạo này sương nhiều, mình đi chậm hơn. Mình nhớ ly trà ấm hôm trước.' },
    { at: 4, w: 'Có một con đường mòn mới trong rừng. Hình như nó chạy về phía tiệm của bạn.', u: 'Mình tìm một con đường mòn nhỏ. Mình chưa biết nó dẫn đi đâu.' }
  ],
  cat: [
    { at: 2, w: 'Mình ngủ trưa ở bậc cửa tiệm hôm kia. Bạn không phát hiện sao? Mình giỏi lắm.', u: 'Mình ngủ ngoài hiên tiệm nhưng hơi lạnh. Lần sau cho mình cái chăn nhỏ?' },
    { at: 4, w: 'Mình nằm mơ thấy cả khu rừng là một cái ly ấm. Thức dậy thấy đói và muốn trà.', u: 'Mình mơ mình là một chiếc lá trà. Chưa biết loại nào.' }
  ],
  squirrel: [
    { at: 2, w: 'Mình cất hạt dẻ cho mùa đông. Tặng bạn một hạt để lấy may nhé.', u: 'Mình quên chỗ cất hạt dẻ. Trà giúp mình nhớ lại một chút.' }
  ],
  panda: [
    { at: 2, w: 'Rừng tre đang đâm măng. Mình nghe được tiếng chúng lớn lên về đêm.', u: 'Rừng tre yên tĩnh. Mình ngồi nghe, đợi tiếng măng lớn.' }
  ],
  firefly: [
    { at: 2, w: 'Bầy đom đóm nói với mình rằng tiệm này sáng hơn mỗi tối. Họ không biết vì sao, nhưng mình thì biết.', u: 'Ánh sáng của mình hơi yếu tối nay. Nhưng ở đây ấm, nên mình vẫn sáng được.' }
  ],
  dragon: [
    { at: 2, w: 'Sương mù hôm nay nhẹ như hơi trà. Mình lỡ thở ra một đám mây nhỏ trước cửa tiệm.', u: 'Mình thở sương mù khi hồi hộp. Cửa tiệm hơi mờ, xin lỗi nhé.' }
  ]
};

function lifeState() {
  if (!G.life || typeof G.life !== 'object' || Array.isArray(G.life)) G.life = {};
  return G.life;
}
function guestVisits(id) {
  const m = (typeof ensureGuestMemories === 'function' ? ensureGuestMemories() : {})[id];
  return m && m.visits ? m.visits : 0;
}
function lifeNext(id) {
  const list = LIFE[id] || [], told = (lifeState()[id] || {}).told || 0;
  const v = guestVisits(id), item = list[told];
  return item && v >= item.at ? item : null;
}
function lifeOutcomeKey(id) {
  const m = ensureGuestMemories()[id];
  return m && m.lastOutcome === 'unexpected' ? 'u' : 'w';
}

/* Khách quen kể một chuyện đời mới khi đến lượt, thay cho dòng nhắc ký ức thông thường. */
const makeGuestBeforeLife = makeGuest;
makeGuest = function () {
  const next = makeGuestBeforeLife();
  if (next.story || next.storyId || !next.sp) return next;
  const item = lifeNext(next.sp.id);
  if (!item) return next;
  const line = item[lifeOutcomeKey(next.sp.id)];
  const mem = guestMemoryLine(ensureGuestMemories()[next.sp.id]);
  if (mem && next.text.indexOf(mem) === 0) next.text = next.text.slice(mem.length + 1);
  next.text = line + ' ' + next.text;
  next.lifeBeat = true;
  return next;
};

/* Ghi nhận chuyện đã kể và mở bí mật rừng sau mỗi ly. */
const finishServeBeforeLife = finishServe;
finishServe = function () {
  const g = guest;
  finishServeBeforeLife();
  if (g && g.lifeBeat && g.sp) {
    const st = lifeState();
    const rec = st[g.sp.id] || (st[g.sp.id] = { told: 0, log: [] });
    const item = (LIFE[g.sp.id] || [])[rec.told];
    if (item) {
      rec.log.push(item[lifeOutcomeKey(g.sp.id)]);
      rec.told++;
    }
  }
  checkForestSecrets();
  save();
};

/* ====== BÍ MẬT CỦA RỪNG ====== */
const SECRETS = [
  { id: 'fireflyDrift', at: 5, ic: '✨', n: 'Đom đóm bay ngược gió',
    tx: 'Trước khi trời đổi, những đốm sáng tụ lại gần cửa sổ rồi bay ngược chiều gió. Chưa ai biết chúng đang tìm gì.' },
  { id: 'wetEarth', at: 12, ic: '🌱', n: 'Mùi đất sau mưa',
    tx: 'Tối nay trong tiệm có mùi đất ẩm rất nhẹ, dù cửa đã đóng. Có lẽ rừng đang thở gần hơn bình thường.',
    ok: () => !!NIGHT.rain },
  { id: 'doorMushroom', at: 20, ic: '🍄', n: 'Nấm bạc dưới bậc cửa',
    tx: 'Một cụm nấm nhỏ mọc cạnh bậc cửa, phát sáng khi không ai nhìn. Chúng chỉ mọc ở nơi có nhiều người quen quay lại.',
    ok: () => Object.keys(ensureGuestMemories()).filter(k => ensureGuestMemories()[k].visits >= 2).length >= 2 },
  { id: 'echoBell', at: 30, ic: '🔔', n: 'Tiếng chuông không người rung',
    tx: 'Nếu chiếc chuông được treo, đôi lúc nó ngân một nhịp. Nhịp ấy giống tiếng suối cạn mà Bướm Mưa từng kể.',
    ok: () => ensureNightStory().ending !== '' && ensureNightStory().choices[2] === 'keep' },
  { id: 'forestKnows', at: 45, ic: '🌲', n: 'Rừng nhớ tên bạn',
    tx: 'Không ai nói tên bạn, nhưng lá sồi xào xạc theo nhịp tên gọi khi bạn đứng ở cửa. Có lẽ khu rừng cũng là một vị khách quen.',
    ok: () => Object.keys(ensureGuestMemories()).length >= 4 }
];
function forestState() {
  if (!G.forest || typeof G.forest !== 'object' || Array.isArray(G.forest)) G.forest = {};
  if (!G.forest.secrets || typeof G.forest.secrets !== 'object') G.forest.secrets = {};
  return G.forest;
}
function checkForestSecrets() {
  const f = forestState();
  for (const s of SECRETS) {
    if (f.secrets[s.id] || (G.served || 0) < s.at) continue;
    if (s.ok && !s.ok()) continue;
    f.secrets[s.id] = G.served;
    setTimeout(() => { toast(s.ic + ' Sổ rừng có thêm một ghi chép'); SFX.level && SFX.level(); }, 2400);
    break; // mỗi lần chỉ mở một bí mật để không dồn dập
  }
}
function renderForestSecrets() {
  const f = forestState(), got = SECRETS.filter(s => f.secrets[s.id]);
  let h = '<div class="sec" style="margin-top:0">Dấu hiệu của khu rừng</div>';
  h += got.length ? got.map(s => '<div class="card"><div class="r"><div class="big">' + s.ic + '</div><div class="t"><b>' + s.n + '</b><small>Ghi nhận sau ly thứ ' + f.secrets[s.id] + '</small></div></div><p style="font-size:12.5px;line-height:1.5;margin:8px 0 0;color:var(--fg)">' + s.tx + '</p></div>').join('')
    : '<div class="card dim">Chưa có dấu hiệu nào. Rừng chỉ hé lộ khi bạn đã ở lại đủ lâu.</div>';
  const hidden = SECRETS.length - got.length;
  if (hidden > 0 && got.length) h += '<p style="font-size:12px;color:var(--mut);margin:6px 0 12px">Còn ' + hidden + ' điều chưa lộ. Chúng đến khi mưa, khách quen và những chuyện đã kể xếp thành một hình.</p>';
  return h;
}
const renderForestFieldJournalBase = renderForestFieldJournal;
renderForestFieldJournal = function () { return renderForestSecrets() + renderForestFieldJournalBase(); };

/* ====== CHUYỆN ĐỜI TRONG TAB BẠN BÈ ====== */
function renderLifeJournal() {
  const st = lifeState();
  const ids = Object.keys(st).filter(id => st[id].log && st[id].log.length && SP.find(s => s.id === id));
  let h = '<div class="sec">Chuyện đời của khách quen</div>';
  if (!ids.length) return h + '<div class="card dim">Khi một vị khách quay lại vài lần, họ sẽ kể bạn nghe chuyện của riêng mình.</div>';
  return h + ids.map(id => {
    const p = SP.find(s => s.id === id);
    return '<div class="card"><div class="r"><div class="big">' + p.e + '</div><div class="t"><b>' + p.n + '</b><small>' + st[id].log.length + ' chuyện đã nghe</small></div></div>' +
      st[id].log.map(l => '<p style="font-size:12.5px;line-height:1.5;margin:7px 0 0">“' + l + '”</p>').join('') + '</div>';
  }).join('');
}
const renderSheetBeforeLife = renderSheet;
renderSheet = function () {
  renderSheetBeforeLife();
  if (sheet === 'friends' && frTab === 'fr') $('sheetBody').insertAdjacentHTML('beforeend', renderLifeJournal());
};

/* ====== THAY ĐỔI TRONG TIỆM ====== */
const drawBeforeLife = draw;
draw = function (t, dt) {
  drawBeforeLife(t, dt);
  const s = forestState().secrets;
  if (!s || !ctx) return;
  ctx.save();
  if (s.doorMushroom) {
    const p = 0.5 + 0.5 * Math.sin(t * 1.3);
    ctx.globalCompositeOperation = 'screen';
    glow(W * 0.9, H * 0.8, 20, '170,230,210', 0.12 + p * 0.1);
    ctx.globalCompositeOperation = 'source-over';
    ctx.font = Math.round(H * 0.045) + 'px serif'; ctx.textAlign = 'center';
    ctx.fillText('🍄', W * 0.9, H * 0.8);
  }
  if (s.echoBell) {
    const sw = Math.sin(t * 0.9) * 0.08;
    ctx.translate(W * 0.08, H * 0.12); ctx.rotate(sw);
    ctx.font = Math.round(H * 0.045) + 'px serif'; ctx.textAlign = 'center';
    ctx.fillText('🔔', 0, 0);
  }
  ctx.restore();
};

if (window.__tea) window.__tea.life = { LIFE, SECRETS, lifeState, forestState, checkForestSecrets, lifeNext, renderLifeJournal, renderForestSecrets };
