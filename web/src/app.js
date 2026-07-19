import {
  buildApiUrl,
  buildRecommendationPath,
  DEFAULT_GREETING,
  DEFAULT_ROLE_ID,
  getNoRecommendationCopy,
  getRecordModalTitle,
  getModuleAction,
  normalizeGreeting,
  normalizeExercises,
  normalizeRecommendation,
  normalizeTrainingRecords,
  validateCardioPayload,
  normalizeRoles,
  validateExercisePayload,
  validateWorkoutPayload
} from './domain.js';

const apiBaseUrls = ['', 'http://127.0.0.1:3001', 'http://127.0.0.1:3000'];
const selectedRoleStorageKey = 'xiaoben:selectedRoleId';
const app = document.querySelector('#app');
const modal = document.querySelector('#modal');
const modalTitle = document.querySelector('#modalTitle');
const modalContent = document.querySelector('#modalContent');

let state = {
  screen: 'home',
  trainingView: localStorage.getItem(selectedRoleStorageKey) ? 'recommendation' : 'roles',
  roles: [],
  selectedRoleId: localStorage.getItem(selectedRoleStorageKey) || '',
  loading: false,
  error: '',
  exercise: null,
  exercises: [],
  editingExercise: null,
  records: [],
  recording: false,
  saving: false,
  savedMessage: '',
  greeting: DEFAULT_GREETING
};

function setState(patch) {
  state = { ...state, ...patch };
  render();
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function selectedRole() {
  return state.roles.find(role => role.id === state.selectedRoleId) || null;
}

function render() {
  app.innerHTML = state.screen === 'training' ? trainingTemplate() : homeTemplate();
  bindEvents();
}

function homeTemplate() {
  return `
    <section class="home-screen">
      <div class="topbar">
        <div class="menu-lines" aria-hidden="true"><span></span><span></span><span></span></div>
        <div class="family-avatar" aria-hidden="true">👨‍👩‍👧</div>
      </div>

      <header class="brand">
        <div class="sun" aria-hidden="true">☀</div>
        <div class="cloud one" aria-hidden="true">☁</div>
        <div class="cloud two" aria-hidden="true">☁</div>
        <h1>小笨家族</h1>
        <p class="tagline">
          <span>一起记录</span>
          <span class="tagline-dot"></span>
          <span>一起成长</span>
          <span class="tagline-dot yellow"></span>
          <span>一起变更好</span>
        </p>
      </header>

      <section class="welcome-card">
        <strong>欢迎回家 ~</strong>
        <p>${escapeHtml(state.greeting)}</p>
      </section>

      <section class="modules" aria-label="小笨家族功能">
        ${moduleCard('photos', '照片墙', '敬请期待', '📷', 'photos')}
        ${moduleCard('recipe', '每日菜谱', '敬请期待', '🥗', 'recipe')}
        ${moduleCard('training', '训练计划', '开始今天的训练吧', '🏋️', 'training')}
        ${moduleCard('growth', '自我提升', '敬请期待', '📖', 'growth')}
      </section>

      <section class="quote-card">
        <p>生活不在于完美，而在于和家人一起，把每一天过成喜欢的样子。</p>
      </section>

      ${bottomNav('home')}
    </section>
  `;
}

function moduleCard(id, title, status, art, className) {
  return `
    <button class="module-card ${className}" type="button" data-module="${id}">
      <h2>${title}</h2>
      <span class="module-status">${status}</span>
      <div class="module-art" aria-hidden="true">${art}</div>
    </button>
  `;
}

function trainingTemplate() {
  const role = selectedRole();
  return `
    <section class="training-screen">
      <header class="screen-head">
        <button class="back-button" type="button" data-action="home" aria-label="返回首页">‹</button>
        <div class="screen-title-wrap">
          <h1>训练计划</h1>
          ${role ? `<p>${escapeHtml(role.emoji)} ${escapeHtml(role.name)} 的专属训练空间</p>` : '<p>先选择今天是谁来训练</p>'}
        </div>
        ${role ? `<button class="mini-link" type="button" data-action="switch-role">切换</button>` : ''}
      </header>

      ${trainingBodyTemplate(role)}
      ${bottomNav('training')}
    </section>
  `;
}

function trainingBodyTemplate(role) {
  if (state.trainingView === 'roles' || !role) {
    return roleSelectTemplate();
  }

  if (state.trainingView === 'exercises') {
    return exercisesTemplate(role);
  }

  if (state.trainingView === 'exercise-form') {
    return exerciseFormTemplate(role);
  }

  if (state.trainingView === 'history') {
    return historyTemplate(role);
  }

  return recommendationTemplate(role);
}

function roleSelectTemplate() {
  return `
    <section class="training-hero role-hero">
      <h2>今天谁来动一动？</h2>
      <p>每个人都有自己的动作库、推荐和训练记录。选过一次后，下次会自动记住。</p>
    </section>

    ${state.error ? `<section class="state-card"><strong>角色加载失败</strong><p>${escapeHtml(state.error)}</p><button class="button primary" type="button" data-action="load-roles">重试</button></section>` : ''}

    <section class="role-grid">
      ${state.roles.map(role => `
        <button class="role-card" type="button" data-role="${escapeHtml(role.id)}">
          <span class="role-emoji">${escapeHtml(role.emoji)}</span>
          <strong>${escapeHtml(role.name)}</strong>
          <p>${escapeHtml(role.description)}</p>
        </button>
      `).join('')}
    </section>
  `;
}

function trainingTabs(active) {
  const items = [
    ['recommendation', '今日推荐'],
    ['exercises', '全部动作'],
    ['history', '我的训练计划']
  ];

  return `
    <div class="training-tabs">
      ${items.map(([id, label]) => `
        <button class="${active === id ? 'active' : ''}" type="button" data-training-view="${id}">${label}</button>
      `).join('')}
    </div>
  `;
}

function recommendationTemplate(role) {
  return `
    <section class="training-hero">
      <h2>${escapeHtml(role.name)}，今天就练这个</h2>
      <p>不用纠结，系统会优先推荐这个角色最近没练过的动作。</p>
    </section>

    ${trainingTabs('recommendation')}
    ${recommendationBodyTemplate(role)}
    ${role.id === 'xiaotangbao' ? '' : cardioTemplate(role)}
  `;
}

function recommendationBodyTemplate(role) {
  if (state.loading) {
    return `<section class="state-card"><strong>正在选择动作...</strong><p>小笨教练正在翻这个角色的动作库。</p></section>`;
  }

  if (state.error) {
    return `
      <section class="state-card">
        <strong>服务连接失败</strong>
        <p>${escapeHtml(state.error)}</p>
        <div class="button-row">
          <button class="button primary" type="button" data-action="load-training">重试</button>
        </div>
      </section>
    `;
  }

  if (!state.exercise) {
    const copy = getNoRecommendationCopy(role);
    return `
      <section class="state-card">
        <strong>${escapeHtml(copy.title)}</strong>
        <p>${escapeHtml(copy.message)}</p>
        ${copy.action ? `
          <div class="button-row">
            <button class="button primary" type="button" data-training-view="exercise-form">${escapeHtml(copy.action)}</button>
          </div>
        ` : ''}
      </section>
    `;
  }

  const exercise = state.exercise;
  return `
    <section class="training-panel">
      <div class="exercise-top">
        <div>
          <div class="small-label">推荐动作</div>
          <div class="exercise-name">${escapeHtml(exercise.name)}</div>
        </div>
      </div>

      <div class="pill-row">
        <span class="pill">${escapeHtml(exercise.bodyPart || '训练')}</span>
        ${exercise.equipment ? `<span class="pill mint">${escapeHtml(exercise.equipment)}</span>` : ''}
      </div>

      ${mediaTemplate(exercise)}

      ${exercise.notes ? `<p class="notes">${escapeHtml(exercise.notes)}</p>` : ''}
      ${state.savedMessage ? `<p class="notes">${escapeHtml(state.savedMessage)}</p>` : ''}

      <div class="button-row">
        <button class="button primary" type="button" data-action="toggle-record">我就练这个</button>
        <button class="button ghost" type="button" data-action="load-training">再换一个</button>
      </div>
    </section>
  `;
}

function mediaTemplate(exercise) {
  const hasImage = Boolean(exercise.imageUrl);
  const hasVideo = Boolean(exercise.videoUrl);
  const activeType = hasImage ? 'image' : hasVideo ? 'video' : 'empty';

  const mediaContent = {
    image: hasImage
      ? `<button class="media-preview-button" type="button" data-image-preview="${escapeHtml(exercise.imageUrl)}" data-image-name="${escapeHtml(exercise.name)}" aria-label="放大查看${escapeHtml(exercise.name)}图片"><img class="media-frame-item media-frame-image" src="${escapeHtml(exercise.imageUrl)}" alt="${escapeHtml(exercise.name)}" /></button>`
      : '',
    video: hasVideo
      ? `<video class="media-frame-item media-frame-video" src="${escapeHtml(exercise.videoUrl)}" controls playsinline></video>`
      : '',
    empty: `<div class="media-empty" aria-hidden="true">🏋️</div>`
  }[activeType];

  return `
    <div class="media-viewer" data-media-viewer>
      <div class="media-frame" data-media-frame>
        ${mediaContent}
      </div>
      ${hasImage && hasVideo ? `
        <div class="media-segmented" role="tablist" aria-label="动作媒体">
          <button class="active" type="button" data-media-tab="image" data-image-url="${escapeHtml(exercise.imageUrl)}" data-video-url="${escapeHtml(exercise.videoUrl)}" data-media-name="${escapeHtml(exercise.name)}">图片</button>
          <button type="button" data-media-tab="video" data-image-url="${escapeHtml(exercise.imageUrl)}" data-video-url="${escapeHtml(exercise.videoUrl)}" data-media-name="${escapeHtml(exercise.name)}">视频</button>
        </div>
      ` : ''}
    </div>
  `;
}

function recordFormTemplate(exercise) {
  return `
    <form class="record-form" data-record-form>
      <div class="form-grid">
        <div class="field">
          <label for="sets">组数</label>
          <input id="sets" name="sets" type="number" inputmode="numeric" placeholder="请填写" />
        </div>
        <div class="field">
          <label for="reps">每组次数</label>
          <input id="reps" name="reps" type="number" inputmode="numeric" placeholder="请填写" />
        </div>
        <div class="field">
          <label for="weight">重量 kg</label>
          <input id="weight" name="weight" type="number" inputmode="decimal" placeholder="请填写" />
        </div>
        <div class="field">
          <label for="durationMinutes">时长 分钟</label>
          <input id="durationMinutes" name="durationMinutes" type="number" inputmode="numeric" placeholder="请填写" />
        </div>
      </div>
      <div class="field">
        <label for="feeling">体感</label>
        <select id="feeling" name="feeling">
          <option value="轻松">轻松</option>
          <option value="正常" selected>正常</option>
          <option value="很累">很累</option>
        </select>
      </div>
      <div class="field">
        <label for="notes">备注</label>
        <textarea id="notes" name="notes" placeholder="今天的状态、动作质量等"></textarea>
      </div>
      <input type="hidden" name="roleId" value="${escapeHtml(state.selectedRoleId || DEFAULT_ROLE_ID)}" />
      <input type="hidden" name="exerciseId" value="${escapeHtml(exercise.id)}" />
      <input type="hidden" name="exerciseName" value="${escapeHtml(exercise.name)}" />
      <button class="button primary" type="submit">${state.saving ? '保存中...' : '保存记录'}</button>
    </form>
  `;
}

function cardioTemplate(role) {
  return `
    <div class="cardio-action">
      <button class="button ghost" type="button" data-action="open-cardio">记录有氧训练</button>
    </div>
  `;
}

function cardioFormTemplate(role) {
  return `
    <form class="record-form" data-cardio-form>
      <div class="field">
        <label for="cardioType">有氧类型</label>
        <select id="cardioType" name="cardioType">
          <option value="跑步">跑步</option>
          <option value="单车">单车</option>
          <option value="游泳">游泳</option>
          <option value="散步">散步</option>
        </select>
      </div>
      <div class="form-grid">
        <div class="field">
          <label for="cardioDuration">时长 分钟</label>
          <input id="cardioDuration" name="durationMinutes" type="number" inputmode="numeric" placeholder="请填写" />
        </div>
        <div class="field">
          <label for="cardioDistance">距离 公里</label>
          <input id="cardioDistance" name="distanceKm" type="number" inputmode="decimal" step="0.1" placeholder="请填写" />
        </div>
      </div>
      <div class="field">
        <label for="cardioNotes">备注</label>
        <textarea id="cardioNotes" name="notes" placeholder="请填写"></textarea>
      </div>
      <input type="hidden" name="roleId" value="${escapeHtml(role.id)}" />
      <button class="button primary" type="submit">${state.saving ? '保存中...' : '保存有氧记录'}</button>
    </form>
  `;
}

function exercisesTemplate(role) {
  if (role.id === 'xiaotangbao') {
    const copy = getNoRecommendationCopy(role);
    return `
      <section class="training-hero add-hero">
        <h2>${escapeHtml(role.name)} 的成长日</h2>
        <p>这个阶段不安排训练动作，只记录被爱包围的小日子。</p>
      </section>

      ${trainingTabs('exercises')}

      <section class="state-card">
        <strong>${escapeHtml(copy.title)}</strong>
        <p>${escapeHtml(copy.message)}</p>
      </section>
    `;
  }

  return `
    <section class="training-hero add-hero">
      <h2>${escapeHtml(role.name)} 的全部动作</h2>
      <p>这里维护当前角色的动作库，推荐只会从这些动作里挑选。</p>
    </section>

    ${trainingTabs('exercises')}

    ${state.loading ? '<section class="state-card"><strong>正在读取动作...</strong></section>' : ''}
    ${state.error ? `<section class="state-card"><strong>动作读取失败</strong><p>${escapeHtml(state.error)}</p></section>` : ''}
    ${state.savedMessage ? `<p class="inline-message">${escapeHtml(state.savedMessage)}</p>` : ''}
    ${!state.loading && state.exercises.length === 0 ? '<section class="state-card"><strong>还没有动作</strong><p>先添加一个动作，这个角色就能开始训练推荐。</p></section>' : ''}

    <section class="exercise-list">
      ${state.exercises.map(exercise => `
        <article class="exercise-card">
          <div>
            <strong>${escapeHtml(exercise.name)}</strong>
            <div class="pill-row compact">
              <span class="pill">${escapeHtml(exercise.bodyPart || '训练')}</span>
              ${exercise.equipment ? `<span class="pill mint">${escapeHtml(exercise.equipment)}</span>` : ''}
            </div>
            ${exercise.notes ? `<p>${escapeHtml(exercise.notes)}</p>` : ''}
          </div>
          <div class="exercise-actions">
            <button class="icon-action" type="button" data-edit-exercise="${escapeHtml(exercise.id)}">编辑</button>
            <button class="icon-action danger" type="button" data-delete-exercise="${escapeHtml(exercise.id)}">删除</button>
          </div>
        </article>
      `).join('')}
    </section>

    <button class="button primary sticky-action" type="button" data-action="new-exercise">添加动作</button>
  `;
}

function exerciseFormTemplate(role) {
  const exercise = state.editingExercise;
  const isEditing = Boolean(exercise);

  return `
    <section class="training-hero add-hero">
      <h2>${isEditing ? '编辑动作' : `给 ${escapeHtml(role.name)} 添加动作`}</h2>
      <p>${isEditing ? '保存后会更新这个角色动作库里的动作。' : `添加后，这个动作只会进入 ${escapeHtml(role.name)} 的动作库和推荐池。`}</p>
    </section>

    ${trainingTabs('exercises')}

    <section class="training-panel">
      <form class="record-form" data-exercise-form>
        <input type="hidden" name="roleId" value="${escapeHtml(role.id)}" />
        <div class="field">
          <label for="exerciseName">动作名称</label>
          <input id="exerciseName" name="name" placeholder="例如：哑铃卧推" value="${escapeHtml(exercise?.name || '')}" />
        </div>
        <div class="form-grid">
          <div class="field">
            <label for="bodyPart">训练部位</label>
            <input id="bodyPart" name="bodyPart" placeholder="胸部" value="${escapeHtml(exercise?.bodyPart || '')}" />
          </div>
          <div class="field">
            <label for="equipment">器械</label>
            <input id="equipment" name="equipment" placeholder="哑铃 / 自重" value="${escapeHtml(exercise?.equipment || '')}" />
          </div>
        </div>
        <div class="field">
          <label for="exerciseNotes">备注</label>
          <textarea id="exerciseNotes" name="notes" placeholder="动作要点、注意事项">${escapeHtml(exercise?.notes || '')}</textarea>
        </div>
        <div class="field">
          <label for="imageUrl">图片链接</label>
          <input id="imageUrl" name="imageUrl" placeholder="可选" value="${escapeHtml(exercise?.imageUrl || '')}" />
        </div>
        <div class="field">
          <label for="videoUrl">视频链接</label>
          <input id="videoUrl" name="videoUrl" placeholder="可选" value="${escapeHtml(exercise?.videoUrl || '')}" />
        </div>
        <div class="button-row">
          <button class="button primary" type="submit">${state.saving ? '保存中...' : isEditing ? '保存修改' : '添加动作'}</button>
          <button class="button ghost" type="button" data-training-view="exercises">返回全部动作</button>
        </div>
      </form>
    </section>
  `;
}

function historyTemplate(role) {
  return `
    <section class="training-hero history-hero">
      <h2>${escapeHtml(role.name)} 的训练记录</h2>
      <p>先把每次完成记录下来，后续这里会继续增加趋势和分析。</p>
    </section>

    ${trainingTabs('history')}

    ${state.loading ? '<section class="state-card"><strong>正在读取记录...</strong></section>' : ''}
    ${!state.loading && state.records.length === 0 ? '<section class="state-card"><strong>还没有训练记录</strong><p>完成一次训练后，这里就会亮起来。</p></section>' : ''}
    <section class="history-list">
      ${state.records.map(historyRecordTemplate).join('')}
    </section>
  `;
}

function historyRecordTemplate(record) {
  if (record.recordType === 'cardio') {
    return `
      <article class="history-card cardio-history">
        <strong>有氧 - ${escapeHtml(record.cardioType)}</strong>
        <p>${formatTime(record.completedAt)}</p>
        <div class="history-metrics">
          ${record.durationMinutes ? `<span>${escapeHtml(record.durationMinutes)} 分钟</span>` : ''}
          ${record.distanceKm ? `<span>${escapeHtml(record.distanceKm)} 公里</span>` : ''}
        </div>
        ${record.notes ? `<p class="history-note">${escapeHtml(record.notes)}</p>` : ''}
      </article>
    `;
  }

  return `
    <article class="history-card">
      <strong>${escapeHtml(record.exerciseName)}</strong>
      <p>${formatTime(record.completedAt)}</p>
      <div class="history-metrics">
        ${record.sets ? `<span>${escapeHtml(record.sets)} 组</span>` : ''}
        ${record.reps ? `<span>${escapeHtml(record.reps)} 次</span>` : ''}
        ${record.weight ? `<span>${escapeHtml(record.weight)} kg</span>` : ''}
        ${record.durationMinutes ? `<span>${escapeHtml(record.durationMinutes)} 分钟</span>` : ''}
        ${record.feeling ? `<span>${escapeHtml(record.feeling)}</span>` : ''}
      </div>
      ${record.notes ? `<p class="history-note">${escapeHtml(record.notes)}</p>` : ''}
    </article>
  `;
}

function formatTime(value) {
  if (!value) return '';
  const date = new Date(value);
  const pad = item => String(item).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function bottomNav(active) {
  const items = [
    ['home', '🏠', '首页'],
    ['calendar', '📅', '日历'],
    ['notes', '📝', '笔记'],
    ['me', '👤', '我的']
  ];

  return `
    <nav class="bottom-nav" aria-label="底部导航">
      ${items.map(([id, icon, text]) => `
        <button class="nav-item ${active === id ? 'active' : ''}" type="button" data-nav="${id}">
          <span class="icon" aria-hidden="true">${icon}</span>
          <span>${text}</span>
        </button>
      `).join('')}
    </nav>
  `;
}

function bindEvents() {
  document.querySelectorAll('[data-module]').forEach(button => {
    button.addEventListener('click', () => handleModule(button.dataset.module));
  });

  document.querySelectorAll('[data-role]').forEach(button => {
    button.addEventListener('click', () => selectRole(button.dataset.role));
  });

  document.querySelectorAll('[data-training-view]').forEach(button => {
    button.addEventListener('click', () => setTrainingView(button.dataset.trainingView));
  });

  document.querySelectorAll('[data-action]').forEach(button => {
    button.addEventListener('click', () => handleAction(button.dataset.action));
  });

  document.querySelectorAll('[data-edit-exercise]').forEach(button => {
    button.addEventListener('click', () => editExercise(button.dataset.editExercise));
  });

  document.querySelectorAll('[data-delete-exercise]').forEach(button => {
    button.addEventListener('click', () => deleteExercise(button.dataset.deleteExercise));
  });

  document.querySelectorAll('[data-media-tab]').forEach(button => {
    button.addEventListener('click', () => switchMedia(button));
  });

  document.querySelectorAll('[data-image-preview]').forEach(button => {
    button.addEventListener('click', () => showImagePreview(button.dataset.imagePreview, button.dataset.imageName));
  });

  document.querySelectorAll('[data-nav]').forEach(button => {
    button.addEventListener('click', () => {
      if (button.dataset.nav === 'home') {
        setState({ screen: 'home', recording: false, savedMessage: '' });
        return;
      }
      showComingSoon(button.textContent.trim());
    });
  });

  const recordForm = document.querySelector('[data-record-form]');
  bindRecordForm(recordForm);

  const exerciseForm = document.querySelector('[data-exercise-form]');
  if (exerciseForm) {
    exerciseForm.addEventListener('submit', event => {
      event.preventDefault();
      saveExercise(new FormData(exerciseForm));
    });
  }
}

function switchMedia(button) {
  const viewer = button.closest('[data-media-viewer]');
  const frame = viewer?.querySelector('[data-media-frame]');
  if (!viewer || !frame) return;

  const mediaType = button.dataset.mediaTab;
  const mediaName = button.dataset.mediaName || '动作媒体';
  const imageUrl = button.dataset.imageUrl || '';
  const videoUrl = button.dataset.videoUrl || '';

  viewer.querySelectorAll('[data-media-tab]').forEach(tab => {
    tab.classList.toggle('active', tab === button);
  });

  if (mediaType === 'video') {
    frame.innerHTML = `<video class="media-frame-item media-frame-video" src="${escapeHtml(videoUrl)}" controls playsinline></video>`;
    return;
  }

  frame.innerHTML = `<button class="media-preview-button" type="button" data-image-preview="${escapeHtml(imageUrl)}" data-image-name="${escapeHtml(mediaName)}" aria-label="放大查看${escapeHtml(mediaName)}图片"><img class="media-frame-item media-frame-image" src="${escapeHtml(imageUrl)}" alt="${escapeHtml(mediaName)}" /></button>`;
  frame.querySelector('[data-image-preview]')?.addEventListener('click', event => {
    const trigger = event.currentTarget;
    showImagePreview(trigger.dataset.imagePreview, trigger.dataset.imageName);
  });
}

function handleModule(moduleId) {
  const action = getModuleAction(moduleId);
  if (action.type === 'route') {
    setState({
      screen: action.target,
      trainingView: state.selectedRoleId ? 'recommendation' : 'roles',
      savedMessage: '',
      error: ''
    });
    loadRoles().then(() => {
      if (state.selectedRoleId) loadRecommendation();
    });
    return;
  }

  showComingSoon(action.title);
}

function handleAction(action) {
  if (action === 'home') {
    setState({ screen: 'home', recording: false, savedMessage: '' });
    return;
  }

  if (action === 'load-roles') {
    loadRoles();
    return;
  }

  if (action === 'switch-role') {
    localStorage.removeItem(selectedRoleStorageKey);
    setState({
      selectedRoleId: '',
      trainingView: 'roles',
      exercise: null,
      exercises: [],
      editingExercise: null,
      records: [],
      recording: false,
      savedMessage: '',
      error: ''
    });
    return;
  }

  if (action === 'load-training') {
    loadRecommendation({ skipCurrent: true });
    return;
  }

  if (action === 'new-exercise') {
    setState({ trainingView: 'exercise-form', editingExercise: null, error: '', savedMessage: '' });
    return;
  }

  if (action === 'toggle-record') {
    if (state.exercise) showRecordModal(state.exercise);
  }

  if (action === 'open-cardio') {
    const role = selectedRole();
    if (role) showCardioModal(role);
  }
}

function setTrainingView(trainingView) {
  setState({
    trainingView,
    recording: false,
    savedMessage: '',
    error: '',
    editingExercise: null
  });

  if (trainingView === 'recommendation') loadRecommendation();
  if (trainingView === 'exercises') loadExercises();
  if (trainingView === 'history') loadHistory();
}

function selectRole(roleId) {
  localStorage.setItem(selectedRoleStorageKey, roleId);
  setState({
    selectedRoleId: roleId,
    trainingView: 'recommendation',
    exercise: null,
    records: [],
    exercises: [],
    editingExercise: null,
    savedMessage: '',
    error: ''
  });
  loadRecommendation();
}

function editExercise(exerciseId) {
  const exercise = state.exercises.find(item => item.id === exerciseId);
  if (!exercise) return;
  setState({ trainingView: 'exercise-form', editingExercise: exercise, error: '', savedMessage: '' });
}

async function deleteExercise(exerciseId) {
  const exercise = state.exercises.find(item => item.id === exerciseId);
  if (!exercise) return;

  if (!window.confirm(`确认删除「${exercise.name}」吗？`)) return;

  setState({ saving: true });
  try {
    await requestJson(`/api/exercises/${encodeURIComponent(exerciseId)}`, {
      method: 'DELETE'
    });
    setState({
      saving: false,
      exercise: state.exercise?.id === exerciseId ? null : state.exercise,
      savedMessage: '动作已删除。'
    });
    loadExercises();
  } catch (error) {
    setState({ saving: false, error: error.message });
  }
}

function showComingSoon(title) {
  modal.classList.remove('modal-sheet');
  modalTitle.textContent = title;
  modalContent.innerHTML = `
    <p>这一块还在认真准备中，敬请期待。</p>
    <button class="button primary" type="button" data-close-modal>知道啦</button>
  `;
  modal.hidden = false;
}

function hideModal() {
  modal.hidden = true;
  modal.classList.remove('modal-sheet');
  modal.classList.remove('modal-media');
  modalContent.innerHTML = '';
}

function showImagePreview(imageUrl, imageName = '动作图片') {
  if (!imageUrl) return;

  modal.classList.remove('modal-sheet');
  modal.classList.add('modal-media');
  modalTitle.textContent = imageName;
  modalContent.innerHTML = `
    <img class="modal-media-image" src="${escapeHtml(imageUrl)}" alt="${escapeHtml(imageName)}" />
  `;
  modal.hidden = false;
}

function showRecordModal(exercise) {
  modal.classList.add('modal-sheet');
  modalTitle.textContent = getRecordModalTitle(exercise);
  modalContent.innerHTML = `
    <p class="modal-subtitle">把这次训练记下来，之后就能在历史里回看。</p>
    ${recordFormTemplate(exercise)}
  `;
  modal.hidden = false;
  bindRecordForm(modalContent.querySelector('[data-record-form]'));
}

function showCardioModal(role) {
  modal.classList.add('modal-sheet');
  modalTitle.textContent = '记录有氧训练';
  modalContent.innerHTML = `
    <p class="modal-subtitle">跑步、单车、游泳、散步都可以。时间和距离至少填一个，后面可以用于每周复盘。</p>
    ${cardioFormTemplate(role)}
  `;
  modal.hidden = false;
  bindCardioForm(modalContent.querySelector('[data-cardio-form]'));
}

function bindRecordForm(recordForm) {
  if (!recordForm) return;
  recordForm.addEventListener('submit', event => {
    event.preventDefault();
    saveRecord(new FormData(recordForm));
  });
}

function bindCardioForm(cardioForm) {
  if (!cardioForm) return;
  cardioForm.addEventListener('submit', event => {
    event.preventDefault();
    saveCardio(new FormData(cardioForm));
  });
}

async function requestJson(path, options) {
  let lastError;

  for (const apiBaseUrl of apiBaseUrls) {
    try {
      const response = await fetch(buildApiUrl(apiBaseUrl, path), options);
      const data = await response.json().catch(() => ({}));
      if (response.ok) return data;
      lastError = new Error(data.error || '服务连接失败');
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error('服务连接失败');
}

async function loadFamilyGreeting() {
  try {
    const data = await requestJson('/api/family-greeting');
    setState({ greeting: normalizeGreeting(data) });
  } catch {
    setState({ greeting: DEFAULT_GREETING });
  }
}

async function loadRoles() {
  setState({ loading: true, error: '' });
  try {
    const data = await requestJson('/api/roles');
    const roles = normalizeRoles(data);
    setState({
      roles,
      selectedRoleId: roles.some(role => role.id === state.selectedRoleId) ? state.selectedRoleId : '',
      loading: false
    });
  } catch (error) {
    setState({ roles: [], error: error.message, loading: false, trainingView: 'roles' });
  }
}

async function loadRecommendation(options = {}) {
  if (!state.selectedRoleId) {
    setState({ trainingView: 'roles' });
    return;
  }

  setState({ loading: true, error: '', recording: false, savedMessage: '' });
  try {
    const data = await requestJson(buildRecommendationPath(
      state.selectedRoleId,
      options.skipCurrent ? state.exercise?.id : ''
    ));
    setState({
      exercise: normalizeRecommendation(data),
      loading: false,
      savedMessage: options.savedMessage || (data.cycled ? '今天已经换了一圈啦，重新从候选动作里推荐。' : '')
    });
  } catch (error) {
    setState({ exercise: null, error: error.message, loading: false });
  }
}

async function loadHistory() {
  if (!state.selectedRoleId) return;
  setState({ loading: true, error: '' });
  try {
    const roleQuery = `roleId=${encodeURIComponent(state.selectedRoleId)}`;
    const [workoutData, cardioData] = await Promise.all([
      requestJson(`/api/workout-records?${roleQuery}`),
      requestJson(`/api/cardio-records?${roleQuery}`)
    ]);
    setState({
      records: normalizeTrainingRecords({
        workoutRecords: workoutData.workoutRecords || [],
        cardioRecords: cardioData.cardioRecords || []
      }),
      loading: false
    });
  } catch (error) {
    setState({ records: [], error: error.message, loading: false });
  }
}

async function loadExercises() {
  if (!state.selectedRoleId) return;
  setState({ loading: true, error: '' });
  try {
    const data = await requestJson(`/api/exercises?roleId=${encodeURIComponent(state.selectedRoleId)}`);
    setState({ exercises: normalizeExercises(data), loading: false });
  } catch (error) {
    setState({ exercises: [], error: error.message, loading: false });
  }
}

async function saveExercise(formData) {
  if (state.saving) return;

  let payload;
  try {
    payload = validateExercisePayload(Object.fromEntries(formData.entries()));
  } catch (error) {
    showComingSoon('添加动作');
    modalContent.innerHTML = `
      <p>${escapeHtml(error.message)}</p>
      <button class="button primary" type="button" data-close-modal>知道啦</button>
    `;
    return;
  }

  setState({ saving: true });
  try {
    const isEditing = Boolean(state.editingExercise);
    await requestJson(isEditing ? `/api/exercises/${encodeURIComponent(state.editingExercise.id)}` : '/api/exercises', {
      method: isEditing ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    setState({
      saving: false,
      trainingView: 'exercises',
      editingExercise: null,
      savedMessage: isEditing ? '动作已更新。' : '动作已加入这个角色的动作库。'
    });
    loadExercises();
  } catch (error) {
    setState({ saving: false, error: error.message });
  }
}

async function saveRecord(formData) {
  if (state.saving) return;

  let payload;
  try {
    payload = validateWorkoutPayload(Object.fromEntries(formData.entries()));
  } catch (error) {
    modalContent.querySelectorAll('.form-error').forEach(item => item.remove());
    modalContent.insertAdjacentHTML('afterbegin', `<p class="form-error">${escapeHtml(error.message)}</p>`);
    return;
  }

  setState({ saving: true });
  try {
    await requestJson('/api/workout-records', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    hideModal();
    setState({ saving: false, recording: false });
    await loadRecommendation({
      skipCurrent: true,
      savedMessage: '记录完成，已经给你换好下一个动作。'
    });
  } catch (error) {
    setState({ saving: false, error: error.message });
  }
}

async function saveCardio(formData) {
  if (state.saving) return;

  let payload;
  try {
    payload = validateCardioPayload(Object.fromEntries(formData.entries()));
  } catch (error) {
    modalContent.querySelectorAll('.form-error').forEach(item => item.remove());
    modalContent.insertAdjacentHTML('afterbegin', `<p class="form-error">${escapeHtml(error.message)}</p>`);
    return;
  }

  setState({ saving: true });
  try {
    await requestJson('/api/cardio-records', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    setState({
      saving: false,
      savedMessage: '有氧记录完成，后面每周复盘就有素材啦。'
    });
    hideModal();
  } catch (error) {
    setState({ saving: false, error: error.message });
  }
}

modal.addEventListener('click', event => {
  if (event.target.matches('[data-close-modal]')) hideModal();
});

render();
loadFamilyGreeting();
