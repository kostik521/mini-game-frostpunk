// ===== СТАН ГРАВЦЯ =====
let state = {
  choice1: null,
  choice2: null,
  choice3: null,
  knewSecret: false,
  temp: -42
};

// ===== СНІГ =====
function makeSnow() {
  const c = document.getElementById('snow');
  for (let i = 0; i < 60; i++) {
    const f = document.createElement('div');
    f.className = 'flake';
    f.textContent = ['·','*','❄','·','·'][Math.floor(Math.random()*5)];
    f.style.left = Math.random()*100 + 'vw';
    f.style.animationDuration = (8 + Math.random()*14) + 's';
    f.style.animationDelay = (-Math.random()*20) + 's';
    f.style.fontSize = (8 + Math.random()*8) + 'px';
    c.appendChild(f);
  }
}

// ===== НАВІГАЦІЯ =====
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  el.classList.add('active');
  window.scrollTo(0, 0);
  const wrap = el.querySelector('.scene-wrap');
  if (wrap) {
    wrap.style.animation = 'none';
    void wrap.offsetWidth;
    wrap.style.animation = '';
  }
}

function updateStatus(scene, temp) {
  document.getElementById('statusScene').textContent = scene;
  document.getElementById('statusTemp').textContent = temp + '°C';
}

function markDot(n, type) {
  const d = document.getElementById('d' + n);
  d.className = 'dot ' + type;
}

// ===== СТАРТ =====
function startGame() {
  state = { choice1: null, choice2: null, choice3: null, knewSecret: false, temp: -42 };
  document.getElementById('statusBar').style.display = 'flex';
  document.querySelectorAll('.dot').forEach(d => d.className = 'dot');
  dlg1idx = 0;
  document.getElementById('choice1-area').style.display = 'none';
  document.getElementById('dlg1').querySelector('.hint').style.display = 'block';
  showScreen('s-scene1');
  updateStatus('СЦЕНА 1', -42);
}

function restartGame() {
  document.getElementById('statusBar').style.display = 'none';
  showScreen('s-title');
}

// ===== ДІАЛОГ 1 =====
const dialogs1 = [
  { side: 'left',  icon: '🔧', name: 'Левін · Ст. інженер',          text: 'Дві роки тому я зволікав на 4 хвилини. 400 людей. Я їх рахую досі.' },
  { side: 'right', icon: '📞', name: 'Диспетчер · Центр управління', text: 'Температура падає швидше прогнозу. Готуйте ручне відключення сектору.' },
  { side: 'left',  icon: '🔧', name: 'Левін · Ст. інженер',          text: 'Чуєш? Протоколи не обговорюються. Ти виконуєш наказ або йдеш додому.' },
  { side: 'right', icon: '📞', name: 'Диспетчер · Центр управління', text: 'У вас є 40 хвилин до критичного навантаження. Вибирайте сектор.' },
];
let dlg1idx = 0;

function nextDialog1() {
  if (dlg1idx >= dialogs1.length) return;
  const d = dialogs1[dlg1idx];
  renderMsg('dlg1-msg', d);
  dlg1idx++;
  if (dlg1idx >= dialogs1.length) {
    document.getElementById('dlg1').querySelector('.hint').style.display = 'none';
    document.getElementById('choice1-area').style.display = 'block';
  }
}

// ===== ВИБІР 1 =====
function choice1(v) {
  state.choice1 = v;
  state.temp -= 4;

  const texts = {
    trust: {
      title: 'ТИ ДОВІРИВСЯ СИСТЕМІ',
      text: 'Левін задоволений:<br><em>«Ти розумієш суть роботи.»</em><br><br>Ніяких зайвих запитань. Ніяких зайвих знань. Переходимо до вибору секторів.',
    },
    ask: {
      title: 'ТИ ЗАПИТАВ ДИСПЕТЧЕРА',
      text: 'Диспетчер:<br><em>«Протоколи засекречені.»</em><br><br>Але ти встигаєш помітити в системі: <em>Сектор A споживає більше енергії, ніж заявлено. Там є прихований центр управління.</em>',
      secret: true
    },
    delay: {
      title: 'ТИ ВИГРАВ ЧАС',
      text: 'Температура падає швидше.<br><em>Левін злиться: «Ти граєш із перевантаженням!»</em><br><br>Але за цей час ти встигаєш поговорити з людьми. Дізнатися більше.',
      secret: true
    }
  };

  const t = texts[v];
  if (t.secret) state.knewSecret = true;
  markDot(1, 'right');

  document.getElementById('result1-content').innerHTML = `
    <div class="scene-label">Результат вибору 1</div>
    <div class="scene-title">${t.title}</div>
    <div class="scene-text">${t.text}</div>
    <div class="divider"></div>
  `;
  updateStatus('ВИБІР 1', state.temp);
  showScreen('s-result1');
}

// ===== СЦЕНА 2 =====
function goScene2() {
  dlg2idx = 0;
  document.getElementById('choice2-area').style.display = 'none';
  document.getElementById('dlg2').querySelector('.hint').style.display = 'block';
  showScreen('s-scene2');
  updateStatus('СЦЕНА 2', state.temp);
}

const dialogs2 = [
  { side: 'left',  icon: '🧤', name: 'Ілля · Робітник, Сектор B', text: 'Якщо нас відключать — ми замерзнемо за ніч. У мене троє дітей.' },
  { side: 'right', icon: '🧑‍⚕️', name: 'Доктор Міра · Сектор A',   text: 'Якщо відключать нас — пацієнти на столах помруть. Я не можу їх врятувати без енергії.' },
  { side: 'left',  icon: '🔧', name: 'Левін · Ст. інженер',        text: 'Вибір не про людей. Вибір про виживання міста. Хтось має замерзнути.' },
];
let dlg2idx = 0;

function nextDialog2() {
  if (dlg2idx >= dialogs2.length) return;
  const d = dialogs2[dlg2idx];
  renderMsg('dlg2-msg', d);
  dlg2idx++;
  if (dlg2idx >= dialogs2.length) {
    document.getElementById('dlg2').querySelector('.hint').style.display = 'none';
    document.getElementById('choice2-area').style.display = 'block';
  }
}

// ===== ВИБІР 2 =====
function choice2(v) {
  state.choice2 = v;
  state.temp -= 6;

  const texts = {
    B: {
      title: 'СЕКТОР B ВІДКЛЮЧЕНО',
      text: '<em>Порядок збережено.</em><br>Спалахи паніки в місті.<br>Ілля з сім\'єю — в темряві та холоді.<br><br>Місто стабільне. Генератор тримається. Статистика — в нормі.',
    },
    A: {
      title: 'СЕКТОР A ВІДКЛЮЧЕНО',
      text: '<em>Медицина впала.</em><br>Доктор Міра зупинила три операції вручну.<br><br>Але в системі сектора A ти знайшов: <em>прихований центр управління міг контролювати генератор краще за Левіна.</em>',
      secret: true
    },
    both: {
      title: 'ПЕРЕРОЗПОДІЛ ЕНЕРГІЇ',
      text: 'Система нестабільна. Ти балансуєш навантаження вручну.<br><br>Левін вперше дивиться на тебе інакше:<br><em>«Ти або геній, або самогубець.»</em><br><br>Обидва сектори поки що живі. Але надовго?',
      secret: true
    }
  };

  const t = texts[v];
  if (t.secret) state.knewSecret = true;
  markDot(2, t.secret ? 'warn' : 'right');

  document.getElementById('result2-content').innerHTML = `
    <div class="scene-label">Результат вибору 2</div>
    <div class="scene-title">${t.title}</div>
    <div class="scene-text">${t.text}</div>
    <div class="divider"></div>
  `;
  updateStatus('ВИБІР 2', state.temp);
  showScreen('s-result2');
}

// ===== СЦЕНА 3 =====
function goScene3() {
  dlg3idx = 0;
  document.getElementById('choice3-area').style.display = 'none';
  document.getElementById('dlg3').querySelector('.hint').style.display = 'block';

  const txt = state.knewSecret
    ? 'Ти вже знав про прихований центр управління. Тепер у тебе є докази — і вибір.'
    : 'Щось не сходиться в цифрах. Левін показує тобі архів — і ти бачиш: <em>центр управління в секторі A приховував дані.</em>';
  document.getElementById('scene3-text').innerHTML = txt;

  showScreen('s-scene3');
  updateStatus('СЦЕНА 3', state.temp);
}

const dialogs3 = [
  { side: 'left',  icon: '🔧', name: 'Левін · Ст. інженер',          text: 'Вони брехали нам. Центр знав, що генератор може працювати стабільніше.' },
  { side: 'right', icon: '💻', name: 'Термінал · Центр управління A', text: 'УВАГА: Знайдено прихований протокол оптимізації. Перенастройка займе 18 хвилин.' },
  { side: 'left',  icon: '🔧', name: 'Левін · Ст. інженер',          text: '18 хвилин, яких у нас немає. Якщо полізеш туди — ми можемо не дожити до ранку.' },
];
let dlg3idx = 0;

function nextDialog3() {
  if (dlg3idx >= dialogs3.length) return;
  const d = dialogs3[dlg3idx];
  renderMsg('dlg3-msg', d);
  dlg3idx++;
  if (dlg3idx >= dialogs3.length) {
    document.getElementById('dlg3').querySelector('.hint').style.display = 'none';
    document.getElementById('choice3-area').style.display = 'block';
  }
}

// ===== ВИБІР 3 =====
function choice3(v) {
  state.choice3 = v;
  state.temp -= 8;
  markDot(3, v === 'self' && state.knewSecret ? 'right' : (v === 'levin' ? 'right' : 'warn'));

  const texts = {
    levin: 'Ти довірився Левіну. Система залишається незмінною. Стабільність понад усе.',
    data:  'Ти запускаєш протокол оптимізації з центру. 18 хвилин. Генератор на межі.',
    self:  'Ти ігноруєш обох — і перенастовуєш систему власноруч. Ніхто не очікував такого ходу.'
  };

  document.getElementById('scene4-text').innerHTML = texts[v];
  updateStatus('ФІНАЛЬНА НІЧ', state.temp);
  showScreen('s-scene4');
}

// ===== ФІНАЛ =====
function goEnding() {
  const knew = state.knewSecret;
  const c3   = state.choice3;

  if (knew && c3 === 'self') {
    showScreen('s-end3');         // TRUE END
  } else if (c3 === 'data' || (c3 === 'self' && !knew)) {
    showScreen('s-end2');         // BAD END 2
  } else {
    showScreen('s-end1');         // BAD END 1
  }
  document.getElementById('statusBar').style.display = 'none';
}

// ===== ХЕЛПЕР: рендер повідомлення =====
function renderMsg(elId, d) {
  const el = document.getElementById(elId);
  el.className = 'msg' + (d.side === 'right' ? ' right' : '');
  el.innerHTML = `
    <div class="msg-avatar">${d.icon}</div>
    <div class="msg-bubble">
      <div class="msg-name">${d.name}</div>
      <div class="msg-text">${d.text}</div>
    </div>`;
}

// ===== ІНІЦІАЛІЗАЦІЯ =====
document.addEventListener('DOMContentLoaded', () => {
  makeSnow();
  document.getElementById('dlg1').addEventListener('click', nextDialog1);
  document.getElementById('dlg2').addEventListener('click', nextDialog2);
  document.getElementById('dlg3').addEventListener('click', nextDialog3);
});
