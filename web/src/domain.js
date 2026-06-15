const moduleTitles = {
  photos: '照片墙',
  recipe: '每日菜谱',
  training: '训练计划',
  growth: '自我提升'
};

export const DEFAULT_GREETING = '今天也是小笨家族元气满满的一天！';
export const DEFAULT_ROLE_ID = 'dabenyou';

export function getModuleAction(moduleId) {
  if (moduleId === 'training') {
    return {
      type: 'route',
      target: 'training'
    };
  }

  return {
    type: 'coming-soon',
    title: moduleTitles[moduleId] || '小笨家族'
  };
}

export function buildApiUrl(baseUrl, path) {
  const cleanBase = String(baseUrl || '').replace(/\/+$/, '');
  const cleanPath = String(path || '').replace(/^\/+/, '');
  return `${cleanBase}/${cleanPath}`;
}

export function normalizeMediaUrl(value) {
  const rawValue = String(value || '').trim();
  if (!rawValue) return '';

  const unquotedValue = rawValue.replace(/^["']+|["']+$/g, '').trim();
  if (!unquotedValue) return '';

  if (/^https?:\/\//i.test(unquotedValue) || unquotedValue.startsWith('/uploads/')) {
    return unquotedValue;
  }

  const uploadMatch = unquotedValue.match(/(?:^|[\\/])uploads[\\/]+([^\\/]+)$/i);
  if (uploadMatch) {
    return `/uploads/${uploadMatch[1]}`;
  }

  return unquotedValue;
}

export function buildRecommendationPath(roleId, skipExerciseId = '') {
  const params = new URLSearchParams({ roleId: String(roleId || DEFAULT_ROLE_ID) });
  if (skipExerciseId) {
    params.set('skipExerciseId', String(skipExerciseId));
  }
  return `/api/recommendation?${params.toString()}`;
}

export function normalizeRecommendation(data) {
  const exercise = data?.exercise;
  if (!exercise) return null;

  return {
    id: String(exercise.id || ''),
    name: String(exercise.name || ''),
    bodyPart: String(exercise.bodyPart || ''),
    equipment: String(exercise.equipment || ''),
    notes: String(exercise.notes || ''),
    imageUrl: normalizeMediaUrl(exercise.imageUrl),
    videoUrl: normalizeMediaUrl(exercise.videoUrl)
  };
}

export function normalizeExercises(data) {
  return (data?.exercises || []).map(exercise => ({
    id: String(exercise.id || ''),
    roleId: String(exercise.roleId || DEFAULT_ROLE_ID),
    name: String(exercise.name || ''),
    bodyPart: String(exercise.bodyPart || ''),
    equipment: String(exercise.equipment || ''),
    notes: String(exercise.notes || ''),
    imageUrl: normalizeMediaUrl(exercise.imageUrl),
    videoUrl: normalizeMediaUrl(exercise.videoUrl)
  }));
}

export function normalizeRole(role) {
  if (!role?.id || !role?.name) return null;
  return {
    id: String(role.id),
    name: String(role.name),
    emoji: String(role.emoji || '✨'),
    description: String(role.description || '')
  };
}

export function normalizeRoles(data) {
  return (data?.roles || [])
    .map(normalizeRole)
    .filter(Boolean);
}

export function normalizeGreeting(data) {
  const greeting = String(data?.greeting || '').trim();
  return greeting || DEFAULT_GREETING;
}

export function getRecordModalTitle(exercise) {
  const name = String(exercise?.name || '').trim();
  return name ? `记录${name}` : '记录训练';
}

export function getNoRecommendationCopy(role) {
  if (role?.id === 'xiaotangbao') {
    return {
      title: '小汤包今天不用训练',
      message: '好好吃饭、睡觉、被大家温柔抱抱，就是小汤包今天最重要的任务。',
      action: null
    };
  }

  return {
    title: '这个角色的动作库还是空的',
    message: '先添加一个动作，再回来生成推荐。',
    action: '添加动作'
  };
}

export function validateWorkoutPayload(input) {
  const payload = {
    roleId: String(input.roleId || DEFAULT_ROLE_ID),
    exerciseId: String(input.exerciseId || ''),
    exerciseName: String(input.exerciseName || ''),
    sets: String(input.sets || ''),
    reps: String(input.reps || ''),
    weight: String(input.weight || ''),
    durationMinutes: String(input.durationMinutes || ''),
    feeling: String(input.feeling || '正常'),
    notes: String(input.notes || '')
  };

  if (!payload.sets && !payload.reps && !payload.durationMinutes) {
    throw new Error('至少填一项训练数据');
  }

  return payload;
}

export function validateCardioPayload(input) {
  const payload = {
    roleId: String(input.roleId || DEFAULT_ROLE_ID),
    cardioType: String(input.cardioType || '跑步'),
    durationMinutes: String(input.durationMinutes || ''),
    distanceKm: String(input.distanceKm || ''),
    notes: String(input.notes || '')
  };

  if (!payload.durationMinutes && !payload.distanceKm) {
    throw new Error('请至少填写有氧时间或距离');
  }

  return payload;
}

function normalizeWorkoutRecord(record) {
  return {
    ...record,
    recordType: 'workout',
    id: String(record.id || ''),
    exerciseName: String(record.exerciseName || ''),
    completedAt: String(record.completedAt || ''),
    sets: Number(record.sets || 0),
    reps: Number(record.reps || 0),
    weight: Number(record.weight || 0),
    durationMinutes: Number(record.durationMinutes || 0),
    feeling: String(record.feeling || ''),
    notes: String(record.notes || '')
  };
}

function normalizeCardioRecord(record) {
  return {
    ...record,
    recordType: 'cardio',
    id: String(record.id || ''),
    cardioType: String(record.cardioType || ''),
    completedAt: String(record.completedAt || ''),
    durationMinutes: Number(record.durationMinutes || 0),
    distanceKm: Number(record.distanceKm || 0),
    notes: String(record.notes || '')
  };
}

export function normalizeTrainingRecords(data) {
  const workoutRecords = (data?.workoutRecords || []).map(normalizeWorkoutRecord);
  const cardioRecords = (data?.cardioRecords || []).map(normalizeCardioRecord);
  return [...workoutRecords, ...cardioRecords].sort((a, b) =>
    new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  );
}

export function validateExercisePayload(input) {
  const payload = {
    roleId: String(input.roleId || DEFAULT_ROLE_ID),
    name: String(input.name || '').trim(),
    bodyPart: String(input.bodyPart || '').trim(),
    equipment: String(input.equipment || '').trim(),
    notes: String(input.notes || '').trim(),
    imageUrl: normalizeMediaUrl(input.imageUrl),
    videoUrl: normalizeMediaUrl(input.videoUrl)
  };

  if (!payload.name) {
    throw new Error('请填写动作名称');
  }

  if (!payload.bodyPart) {
    throw new Error('请填写训练部位');
  }

  return payload;
}
