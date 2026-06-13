const state = {
  current: Number(localStorage.getItem('adtech-current') || 0),
  completed: JSON.parse(localStorage.getItem('adtech-completed') || '[]'),
  teacherMode: localStorage.getItem('adtech-teacher') === 'true'
};

const els = {
  progressList: document.querySelector('#progressList'),
  networkRows: document.querySelector('#networkRows'),
  ecosystem: document.querySelector('#ecosystem'),
  learning: document.querySelector('#learningContent'),
  teacherNotes: document.querySelector('#teacherNotes'),
  stepTitle: document.querySelector('#stepTitle'),
  stepCounter: document.querySelector('#stepCounter'),
  completeBtn: document.querySelector('#completeBtn'),
  nextBtn: document.querySelector('#nextBtn'),
  prevBtn: document.querySelector('#prevBtn'),
  resetBtn: document.querySelector('#resetBtn'),
  teacherMode: document.querySelector('#teacherMode'),
  adSlot: document.querySelector('#adSlot'),
  xpFill: document.querySelector('#xpFill'),
  xpValue: document.querySelector('#xpValue'),
  levelName: document.querySelector('#levelName'),
  badgesList: document.querySelector('#badgesList'),
  practiceBtn: document.querySelector('#practiceBtn'),
  practiceDialog: document.querySelector('#practiceDialog'),
  closePractice: document.querySelector('#closePractice')
};

const levels = [
  { xp: 0, name: 'Nivel 1 · Inspector Junior' },
  { xp: 150, name: 'Nivel 2 · AdOps Analyst' },
  { xp: 350, name: 'Nivel 3 · Programmatic Trader' },
  { xp: 650, name: 'Nivel 4 · Yield Manager' },
  { xp: 900, name: 'Nivel 5 · AdTech Expert' }
];

function save() {
  localStorage.setItem('adtech-current', String(state.current));
  localStorage.setItem('adtech-completed', JSON.stringify(state.completed));
  localStorage.setItem('adtech-teacher', String(state.teacherMode));
}

function totalXp() {
  return state.completed.reduce((sum, id) => {
    const step = steps.find(s => s.id === id);
    return sum + (step?.xp || 0);
  }, 0);
}

function isCompleted(step) {
  return state.completed.includes(step.id);
}

function renderProgress() {
  els.progressList.innerHTML = steps.map((step, index) => {
    const done = isCompleted(step);
    const active = index === state.current;
    return `<li class="${done ? 'done' : ''} ${active ? 'active' : ''}">
      <button data-step="${index}" ${index > state.current && !done ? 'disabled' : ''}>
        <span>${done ? '✓' : '□'}</span>${step.short}
      </button>
    </li>`;
  }).join('');

  document.querySelectorAll('[data-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.current = Number(btn.dataset.step);
      save();
      render();
    });
  });
}

function renderXp() {
  const xp = totalXp();
  const currentLevel = [...levels].reverse().find(level => xp >= level.xp) || levels[0];
  const nextLevel = levels.find(level => level.xp > xp);
  const max = nextLevel ? nextLevel.xp : 1000;
  els.xpValue.textContent = xp;
  els.levelName.textContent = currentLevel.name;
  els.xpFill.style.width = `${Math.min((xp / max) * 100, 100)}%`;

  const badges = state.completed.map(id => steps.find(step => step.id === id)?.short).filter(Boolean);
  els.badgesList.innerHTML = badges.length
    ? badges.map(badge => `<span class="badge">${badge}</span>`).join('')
    : '<small>Aún no has desbloqueado insignias.</small>';
}

function renderNetwork(step) {
  const previousCompletedRequests = steps
    .slice(0, state.current)
    .filter(isCompleted)
    .flatMap(step => step.requests.map(req => ({ ...req, old: true })));
  const requests = [...previousCompletedRequests, ...step.requests];

  els.networkRows.innerHTML = requests.length
    ? requests.map(req => `<tr class="${req.old ? 'muted-row' : 'new-row'}">
        <td>${req.name}</td><td>${req.status}</td><td>${req.type}</td><td>${req.domain}</td><td>${req.size}</td><td>${req.time}</td>
      </tr>`).join('')
    : `<tr><td colspan="6" class="empty-network">Todavía no hay peticiones publicitarias. Primero existe el slot.</td></tr>`;
}

function renderEcosystem(step) {
  els.ecosystem.innerHTML = actors.map((actor, index) => {
    const active = step.activeActors.includes(actor);
    const arrow = index < actors.length - 1 ? '<div class="eco-arrow">→</div>' : '';
    return `<div class="eco-wrap"><div class="eco-node ${active ? 'active' : ''}">${actor}</div>${arrow}</div>`;
  }).join('');
}

function renderLearning(step) {
  els.learning.innerHTML = `
    <p class="objective"><strong>Objetivo:</strong> ${step.objective}</p>
    <h3>Qué ocurre</h3><p>${step.explanation}</p>
    <h3>Conceptos clave</h3><div class="chips">${step.concepts.map(c => `<span>${c}</span>`).join('')}</div>
    <h3>Qué observar en DevTools reales</h3><p>${step.observation}</p>
    <div class="challenge"><strong>Mini reto:</strong> ${step.challenge}</div>
  `;

  els.teacherNotes.innerHTML = `
    <h3>Notas docentes</h3>
    <p><strong>Analogía:</strong> ${step.teacher.analogy}</p>
    <p><strong>Pregunta para debate:</strong> ${step.teacher.question}</p>
    <p><strong>Error frecuente:</strong> ${step.teacher.mistake}</p>
    <p><strong>Respuesta sugerida:</strong> ${step.teacher.answer}</p>
  `;
  els.teacherNotes.classList.toggle('hidden', !state.teacherMode);
}

function renderBanner(step) {
  els.adSlot.className = `ad-slot ${step.bannerState}`;
  const label = els.adSlot.querySelector('.slot-label');
  const labels = {
    empty: 'Ad slot 300x250 · reservado',
    loading: 'Solicitando anuncio…',
    creative: 'Creatividad descargada',
    served: 'Impresión servida',
    viewable: 'Viewability registrada',
    clicked: 'Click tracker → landing'
  };
  label.textContent = labels[step.bannerState] || 'Ad slot 300x250';
}

function render() {
  const step = steps[state.current];
  els.stepTitle.textContent = step.title;
  els.stepCounter.textContent = `Paso ${state.current + 1}/${steps.length}`;
  els.teacherMode.checked = state.teacherMode;

  renderProgress();
  renderXp();
  renderNetwork(step);
  renderEcosystem(step);
  renderLearning(step);
  renderBanner(step);

  els.prevBtn.disabled = state.current === 0;
  els.nextBtn.disabled = !isCompleted(step) || state.current === steps.length - 1;
  els.completeBtn.disabled = isCompleted(step);
  els.completeBtn.textContent = isCompleted(step) ? 'Reto completado' : 'Completar reto';
}

els.completeBtn.addEventListener('click', () => {
  const step = steps[state.current];
  if (!isCompleted(step)) state.completed.push(step.id);
  save();
  render();
});

els.nextBtn.addEventListener('click', () => {
  if (state.current < steps.length - 1) {
    state.current += 1;
    save();
    render();
  }
});

els.prevBtn.addEventListener('click', () => {
  if (state.current > 0) {
    state.current -= 1;
    save();
    render();
  }
});

els.resetBtn.addEventListener('click', () => {
  state.current = 0;
  state.completed = [];
  save();
  render();
});

els.teacherMode.addEventListener('change', event => {
  state.teacherMode = event.target.checked;
  save();
  render();
});

els.practiceBtn.addEventListener('click', () => els.practiceDialog.showModal());
els.closePractice.addEventListener('click', () => els.practiceDialog.close());

document.querySelector('#bannerCreative').addEventListener('click', () => {
  const clickStep = steps.findIndex(step => step.id === 'click');
  state.current = clickStep;
  save();
  render();
});

render();
