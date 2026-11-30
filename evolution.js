const dimensions = [
  {
    "id": "SERVICE",
    "title": "Клиентский сервис",
    "human": "Согласовать стандарты первого контакта и консультации.",
    "digital": "Собрать шаблоны и материалы по стандартам агентства.",
    "result": "Опишите единый стандарт обработки обращений.",
    "question": "Команда придерживается единых стандартов клиентской коммуникации."
  },
  {
    "id": "SALES",
    "title": "Продажи и переговоры",
    "human": "Отработать консультации, аргументацию и возражения.",
    "digital": "Подключить тренажёры переговоров и анализ клиентской воронки.",
    "result": "Разберите этапы воронки и выберите сценарии для практики.",
    "question": "Команда регулярно тренирует переговоры и отслеживает переходы между этапами воронки."
  },
  {
    "id": "LEARNING",
    "title": "Обучение и адаптация",
    "human": "Составить маршрут развития и адаптации риелторов.",
    "digital": "Подготовить корпоративную базу знаний и цифрового наставника.",
    "result": "Соберите программу адаптации и доступные команде материалы.",
    "question": "Новый сотрудник получает понятный маршрут обучения и поддержку наставника."
  },
  {
    "id": "BRAND",
    "title": "Маркетинг и бренд",
    "human": "Развить самопрезентацию и сформулировать ценность услуг.",
    "digital": "Подготовить контент-систему и инструменты привлечения клиентов.",
    "result": "Определите стандарты контента и обработки входящих обращений.",
    "question": "Агентство системно развивает бренд и анализирует качество обращений."
  },
  {
    "id": "DIGITAL",
    "title": "Цифровые процессы",
    "human": "Определить ответственность команды за качество результатов.",
    "digital": "Подобрать цифровых помощников для повторяющихся задач.",
    "result": "Выберите один процесс для цифрового делегирования.",
    "question": "ИИ встроен в конкретные рабочие процессы по единым стандартам."
  },
  {
    "id": "MANAGEMENT",
    "title": "Управление и аналитика",
    "human": "Согласовать критерии развития и эффективности команды.",
    "digital": "Собрать показатели для руководителя в дашборде.",
    "result": "Определите показатели, по которым будете отслеживать изменения.",
    "question": "Руководитель видит ключевые показатели и использует их в решениях."
  }
];

const unity = {
  "human": [
    "Профессиональная эволюция",
    "Индира Ахтямова помогает развивать мастерство продаж, переговоров и клиентского сервиса."
  ],
  "digital": [
    "Цифровая эволюция",
    "Елена Гумен проектирует цифровые кабинеты, AI-отделы и корпоративные инструменты под задачи агентства."
  ]
};
const unityArt = document.querySelector('.unity-art');
const unityButtons = document.querySelectorAll('[data-unity]');
function selectUnity(mode) {
  const [title, copy] = unity[mode];
  unityArt.dataset.mode = mode;
  document.querySelector('#unity-title').textContent = title;
  document.querySelector('#unity-copy').textContent = copy;
  for (const button of unityButtons) button.setAttribute('aria-pressed', String(button.dataset.unity === mode));
}
for (const button of unityButtons) button.addEventListener('click', () => selectUnity(button.dataset.unity));
unityArt.addEventListener('click', () => selectUnity(unityArt.dataset.mode === 'human' ? 'digital' : 'human'));
selectUnity('human');

const choices = document.querySelector('#method-choices');
const detail = document.querySelector('#method-detail');
choices.innerHTML = dimensions.map(({ id, title }) =>
  `<button type="button" data-dimension="${id}" aria-controls="method-detail" aria-pressed="false">${title}</button>`
).join('');
function selectDimension(dimension) {
  for (const button of choices.children) {
    button.setAttribute('aria-pressed', String(button.dataset.dimension === dimension.id));
  }
  detail.innerHTML = `<h3>${dimension.title}</h3>
    <p><strong>Профессиональное развитие.</strong> ${dimension.human}</p>
    <p><strong>Цифровая практика.</strong> ${dimension.digital}</p>
    <p><strong>Первый шаг.</strong> ${dimension.result}</p>`;
}
for (const [index, button] of Array.from(choices.children).entries()) {
  button.addEventListener('click', () => selectDimension(dimensions[index]));
}
selectDimension(dimensions[0]);

const mapForm = document.querySelector('#map-form');
const mapResult = document.querySelector('#map-result');
const shareMap = document.querySelector('#share-map');
let priorities = [];
const levels = ['Пока не внедрено', 'Есть отдельные практики', 'Внедрено частично', 'Работает регулярно', 'Встроено в процессы'];
document.querySelector('#map-questions').innerHTML = dimensions.map(({ id, title, question }) =>
  `<label><strong>${title}</strong><span>${question}</span>
    <select name="${id}" required><option value="">Выберите оценку</option>
      ${levels.map((level, index) => `<option value="${index + 1}">${index + 1} — ${level}</option>`).join('')}
    </select></label>`
).join('');
mapForm.addEventListener('input', () => {
  mapResult.hidden = true;
  shareMap.hidden = true;
  shareMap.querySelector('input').checked = false;
  priorities = [];
});
mapForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const answers = new FormData(mapForm);
  const scores = dimensions.map(dimension => ({ ...dimension, score: Number(answers.get(dimension.id)) }));
  const ranked = [...scores].sort((a, b) => a.score - b.score);
  const total = scores.reduce((sum, item) => sum + item.score, 0);
  const maximum = scores.length * levels.length;
  const average = total / scores.length;
  const stage = average < 2 ? 'Собираете основу'
    : average < 3 ? 'Набираете уверенность'
    : average < 4 ? 'Переходите к системе'
    : 'Готовы к масштабированию';
  priorities = ranked.filter(item => item.score < levels.length).slice(0, 2);
  const colors = ['#dedede', '#c8c8c8', '#b2b2b2', '#dedede', '#c8c8c8', '#b2b2b2'];
  const situation = String(answers.get('situation')).trim();
  mapResult.innerHTML = `<h3>Карта развития агентства</h3>
    <div class="map-summary">
      <div class="map-gauge" style="--progress:${total / maximum * 100}%"><div><strong>${total}</strong><span>из ${maximum} баллов</span></div></div>
      <div><p class="ev-kicker">Ваш уровень по самооценке</p><h4>${stage}</h4>
      <p class="map-current" hidden><strong>Ваша ситуация</strong><span></span></p></div>
    </div>
    <div class="map-scores">${scores.map((item, index) => `<div style="--skill-color:${colors[index]}">
      <p><strong>${item.title}</strong><span>${item.score} / 5</span></p>
      <div class="map-bar" aria-hidden="true"><i style="width:${item.score * 20}%"></i></div>
    </div>`).join('')}</div>
    <div class="map-coaching">
      <h4>${priorities.length ? 'Что обсудить на консультации' : 'Как расти дальше'}</h4>
      <p>${priorities.length ? 'Начните с направлений, где у Вас больше всего пространства для роста. Обсудите эти направления на стратегической консультации.' : 'Вы высоко оценили агентство по всем шести направлениям. На консультации можно выбрать следующий процесс для развития.'}</p>
      ${priorities.length ? `<ul>${priorities.map(item => `<li><strong>${item.title}.</strong> ${item.result}</li>`).join('')}</ul>` : ''}
      <a href="#program" class="ev-button ev-white">Посмотреть концепцию</a>
      <a href="#apply" class="ev-button map-apply">Обсудить участие</a>
    </div>`;
  if (situation) {
    const current = mapResult.querySelector('.map-current');
    current.querySelector('span').textContent = situation;
    current.hidden = false;
  }
  mapResult.hidden = false;
  shareMap.hidden = priorities.length === 0;
  mapResult.focus({ preventScroll: true });
  mapResult.scrollIntoView({ block: 'start' });
});

const application = document.querySelector('#application');
application.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(application);
  const name = String(fields.get('name')).trim();
  if (!name) {
    application.elements.name.setCustomValidity('Введите Ваше имя.');
    application.elements.name.reportValidity();
    return;
  }
  const goal = String(fields.get('goal')).trim();
  const message = ['Здравствуйте! Хочу обсудить программу «Синергия» для нашего агентства недвижимости.', `Меня зовут ${name}.`];
  if (goal) message.push(`Моя задача — ${goal}`);
  if (fields.has('map') && priorities.length) message.push(`Приоритеты развития агентства — ${priorities.map(item => item.title).join(', ')}.`);
  const target = new URL('https://t.me/Elena_Gumen');
  target.searchParams.set('text', message.join('\n'));
  window.location.assign(target.toString());
});
application.elements.name.addEventListener('input', () => application.elements.name.setCustomValidity(''));

function initSphereFallback() {
  const hero = document.querySelector('#hero');
  const shell = document.querySelector('.fallback-shell');
  const art = document.querySelector('#hero-art');
  const fill = document.querySelector('#hold-fill');
  const readout = document.querySelector('#sphere-readout');
  const hold = document.querySelector('#hold-trigger');
  let releaseTimer;
  for (let index = 0; index < 12; index++) {
    const angle = index * Math.PI / 6;
    const shard = document.createElement('i');
    shard.style.setProperty('--angle', `${index * 30}deg`);
    shard.style.setProperty('--x', `${Math.cos(angle) * 36}%`);
    shard.style.setProperty('--y', `${Math.sin(angle) * 36}%`);
    shell.append(shard);
  }
  function reveal(percent) {
    art.style.setProperty('--opening', percent / 100);
    readout.textContent = `СФЕРА: ${percent}% РАСКРЫТИЯ`;
    fill.style.width = `${percent}%`;
    if (percent) playCrystalChime(percent / 100);
  }
  function burst() {
    clearTimeout(releaseTimer);
    reveal(100);
    releaseTimer = setTimeout(release, 950);
  }
  function start() {
    clearTimeout(releaseTimer);
    reveal(80);
  }
  function release() {
    clearTimeout(releaseTimer);
    releaseTimer = undefined;
    reveal(0);
  }
  hero.classList.add('sphere-fallback');
  hold.addEventListener('pointerdown', start);
  hold.addEventListener('keydown', event => {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      if (!event.repeat) start();
    }
  });
  hold.addEventListener('keyup', release);
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  document.querySelector('#burst-btn').addEventListener('click', burst);
  hero.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || event.buttons) return;
    const bounds = art.getBoundingClientRect();
    const within = event.clientX >= bounds.left && event.clientX <= bounds.right &&
      event.clientY >= bounds.top && event.clientY <= bounds.bottom;
    if (!releaseTimer || within) reveal(within ? 38 : 0);
  });
  hero.addEventListener('pointerleave', release);
}
