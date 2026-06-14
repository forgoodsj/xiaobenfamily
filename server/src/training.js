export const DEFAULT_ROLE_ID = 'dabenyou';
export const STORE_SCHEMA_VERSION = 3;

export const ROLES = [
  {
    id: 'dabenyou',
    name: '大笨友',
    emoji: '🧑',
    description: '羽毛球和拳击爱好者，重点提升脚步、旋转发力、核心控制和上肢稳定。'
  },
  {
    id: 'xiaobenbao',
    name: '小笨宝',
    emoji: '🌟',
    description: '保持健康、体态轻盈和日常活力。'
  },
  {
    id: 'xiaobenma',
    name: '小笨妈',
    emoji: '🌷',
    description: '低冲击、关节友好，重在活动度、平衡和轻量激活。'
  },
  {
    id: 'xiaotangbao',
    name: '小汤包',
    emoji: '🍼',
    description: '现在最重要的是好好吃饭、睡觉和被爱包围。'
  }
];

const roleIds = new Set(ROLES.map(role => role.id));

export const BABY_ROLE_ID = 'xiaotangbao';
export const BABY_ENCOURAGEMENT = '小汤包今天只需要好好长大，吃饱睡好，被大家温柔抱抱就已经很棒啦。';

const roleSeedExercises = [
  {
    id: 'seed_dabenyou_cable_pallof_press',
    roleId: 'dabenyou',
    name: '龙门架 Pallof 抗旋推',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '核心抗旋',
    equipment: '龙门架',
    notes: '侧身站立，双手把手柄从胸前推出，抵抗身体被拉转，服务于羽毛球和拳击的躯干稳定。'
  },
  {
    id: 'seed_dabenyou_cable_rotational_punch',
    roleId: 'dabenyou',
    name: '龙门架转体出拳',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '旋转发力',
    equipment: '龙门架',
    notes: '从脚蹬地、髋转动到肩和拳推出，重量轻一些，练发力顺序而不是推大重量。'
  },
  {
    id: 'seed_dabenyou_cable_diagonal_chop',
    roleId: 'dabenyou',
    name: '龙门架斜向劈砍',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '核心旋转',
    equipment: '龙门架',
    notes: '高位向低位斜拉，髋和核心先动，手臂跟随，模拟杀球、挥拍和拳击转体。'
  },
  {
    id: 'seed_dabenyou_cable_face_pull',
    roleId: 'dabenyou',
    name: '龙门架面拉外旋',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '肩胛肩袖',
    equipment: '龙门架',
    notes: '拉向眉眼高度，肘略高，末端轻微外旋，帮助保护挥拍和出拳时的肩。'
  },
  {
    id: 'seed_dabenyou_single_arm_cable_row',
    roleId: 'dabenyou',
    name: '单臂龙门架划船抗旋',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '背部抗旋',
    equipment: '龙门架',
    notes: '一手划船，身体不被拉转，练背部、核心和击球/出拳后的回收稳定。'
  },
  {
    id: 'seed_dabenyou_dumbbell_single_leg_rdl',
    roleId: 'dabenyou',
    name: '哑铃单腿硬拉',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '髋踝稳定',
    equipment: '哑铃',
    notes: '单腿站稳，髋向后折叠，重量轻中等，训练落地稳定、后链和单脚控制。'
  },
  {
    id: 'seed_dabenyou_dumbbell_suitcase_carry',
    roleId: 'dabenyou',
    name: '单侧哑铃手提走',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '核心侧向稳定',
    equipment: '哑铃',
    notes: '单手提哑铃走路，身体保持直立不歪，提升拳击和羽毛球移动时的躯干控制。'
  },
  {
    id: 'seed_dabenyou_dumbbell_push_press',
    roleId: 'dabenyou',
    name: '单臂哑铃借力推举',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '下肢到上肢发力',
    equipment: '哑铃',
    notes: '小幅屈膝蹬地把哑铃推起，练全身协同，不做慢速肌肥大推举。'
  },
  {
    id: 'seed_dabenyou_lateral_lunge_reach',
    roleId: 'dabenyou',
    name: '侧弓步触地回位',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '侧向制动',
    equipment: '自重',
    notes: '侧向迈步、髋向后坐、触地后主动蹬回，服务于羽毛球左右防守和拳击横移。'
  },
  {
    id: 'seed_dabenyou_boxing_shadow_footwork',
    roleId: 'dabenyou',
    name: '拳击影子步伐组合',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '脚步节奏',
    equipment: '自重',
    notes: '前后滑步、左右移动、轻出拳组合，保持重心弹性和呼吸，不追求打得重。'
  },
  {
    id: 'seed_dabenyou_badminton_split_step',
    roleId: 'dabenyou',
    name: '羽毛球分腿垫步启动',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '启动反应',
    equipment: '自重',
    notes: '轻跳落地后随机向前后左右启动，训练接球前的第一步反应。'
  },
  {
    id: 'seed_dabenyou_ankle_pogo',
    roleId: 'dabenyou',
    name: '脚踝弹性小跳',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '踝关节弹性',
    equipment: '自重',
    notes: '膝盖微屈，用脚踝轻快弹起，落地安静，提升羽毛球启动和拳击步伐弹性。'
  },
  {
    id: 'seed_xiaobenbao_cat_cow',
    roleId: 'xiaobenbao',
    name: '猫牛式活动',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '脊柱活动',
    equipment: '瑜伽垫',
    notes: '配合呼吸拱背和塌背，温和唤醒背部和核心。'
  },
  {
    id: 'seed_xiaobenbao_glute_bridge',
    roleId: 'xiaobenbao',
    name: '臀桥',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '臀腿',
    equipment: '瑜伽垫',
    notes: '脚跟踩稳，臀部发力抬起，避免腰部用力顶。'
  },
  {
    id: 'seed_xiaobenbao_clamshell',
    roleId: 'xiaobenbao',
    name: '侧卧蚌式开合',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '臀中肌',
    equipment: '瑜伽垫',
    notes: '骨盆保持稳定，膝盖轻轻打开，改善髋部稳定和日常姿态。'
  },
  {
    id: 'seed_xiaobenbao_wall_squat',
    roleId: 'xiaobenbao',
    name: '靠墙半蹲',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '腿部',
    equipment: '墙面',
    notes: '背靠墙，膝盖不过度前顶，停留到微微发热即可。'
  },
  {
    id: 'seed_xiaobenbao_bird_dog',
    roleId: 'xiaobenbao',
    name: '鸟狗式',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '核心稳定',
    equipment: '瑜伽垫',
    notes: '对侧手脚伸展，骨盆不要左右晃，练习温和核心控制。'
  },
  {
    id: 'seed_xiaobenbao_wall_angel',
    roleId: 'xiaobenbao',
    name: '靠墙天使',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '肩背体态',
    equipment: '墙面',
    notes: '后脑、背部尽量贴墙，手臂慢慢上下滑动，放松肩颈。'
  },
  {
    id: 'seed_xiaobenbao_neck_release',
    roleId: 'xiaobenbao',
    name: '肩颈放松拉伸',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '肩颈',
    equipment: '自重',
    notes: '动作慢一点，拉伸到舒服即可，不要强拉。'
  },
  {
    id: 'seed_xiaobenbao_march',
    roleId: 'xiaobenbao',
    name: '原地踏步摆臂',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '心肺活力',
    equipment: '自重',
    notes: '保持轻松呼吸，摆臂自然，适合工作间隙恢复活力。'
  },
  {
    id: 'seed_xiaobenbao_child_pose',
    roleId: 'xiaobenbao',
    name: '婴儿式放松',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '全身放松',
    equipment: '瑜伽垫',
    notes: '臀部向脚跟坐，手臂向前伸，给身体一个安静收尾。'
  },
  {
    id: 'seed_xiaobenma_neck_stretch',
    roleId: 'xiaobenma',
    name: '坐姿肩颈拉伸',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '肩颈',
    equipment: '椅子',
    notes: '坐稳后轻轻侧屈头部，拉到舒服即可，避免突然用力。'
  },
  {
    id: 'seed_xiaobenma_chair_march',
    roleId: 'xiaobenma',
    name: '坐姿抬腿踏步',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '髋腿激活',
    equipment: '椅子',
    notes: '坐在椅子前半段，左右脚交替抬起，保持呼吸稳定。'
  },
  {
    id: 'seed_xiaobenma_ankle_circle',
    roleId: 'xiaobenma',
    name: '脚踝绕环',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '踝关节',
    equipment: '椅子',
    notes: '坐姿完成，脚尖慢慢画圈，帮助脚踝活动和下肢循环。'
  },
  {
    id: 'seed_xiaobenma_wall_pushup',
    roleId: 'xiaobenma',
    name: '墙面俯卧撑',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '上肢轻力量',
    equipment: '墙面',
    notes: '双手扶墙，身体成一直线，轻轻推回，不追求次数和强度。'
  },
  {
    id: 'seed_xiaobenma_sit_to_stand',
    roleId: 'xiaobenma',
    name: '椅子坐站',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '腿部功能',
    equipment: '椅子',
    notes: '从椅子上慢慢站起再坐下，膝盖方向跟脚尖一致，必要时扶桌子。'
  },
  {
    id: 'seed_xiaobenma_heel_raise',
    roleId: 'xiaobenma',
    name: '扶椅提踵',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '小腿和平衡',
    equipment: '椅子',
    notes: '双手扶椅背，脚跟慢慢抬起再落下，动作稳定比高度更重要。'
  },
  {
    id: 'seed_xiaobenma_tandem_balance',
    roleId: 'xiaobenma',
    name: '扶椅前后脚站立',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '平衡',
    equipment: '椅子',
    notes: '一脚在前一脚在后，轻扶椅背，练习安全的静态平衡。'
  },
  {
    id: 'seed_xiaobenma_open_book',
    roleId: 'xiaobenma',
    name: '开书式胸椎活动',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '胸椎活动',
    equipment: '瑜伽垫',
    notes: '侧卧打开上侧手臂，视线跟随手移动，动作小一点也可以。'
  },
  {
    id: 'seed_xiaobenma_calf_stretch',
    roleId: 'xiaobenma',
    name: '靠墙小腿拉伸',
    imageUrl: '',
    videoUrl: '',
    bodyPart: '小腿放松',
    equipment: '墙面',
    notes: '双手扶墙，一脚在后脚跟踩地，温和拉伸小腿后侧。'
  }
];

export function createSeedData() {
  return {
    schemaVersion: STORE_SCHEMA_VERSION,
    roles: ROLES,
    exercises: structuredClone(roleSeedExercises),
    workoutRecords: [],
    cardioRecords: [],
    recommendationSkips: []
  };
}

export function normalizeRoleId(value) {
  const roleId = String(value || '').trim();
  return roleIds.has(roleId) ? roleId : DEFAULT_ROLE_ID;
}

function normalizeExerciseItem(exercise, fallbackRoleId = DEFAULT_ROLE_ID) {
  return {
    id: String(exercise.id || ''),
    roleId: normalizeRoleId(exercise.roleId || fallbackRoleId),
    name: String(exercise.name || '').trim(),
    imageUrl: String(exercise.imageUrl || '').trim(),
    videoUrl: String(exercise.videoUrl || '').trim(),
    bodyPart: String(exercise.bodyPart || '').trim(),
    equipment: String(exercise.equipment || '').trim(),
    notes: String(exercise.notes || '').trim(),
    createdAt: exercise.createdAt,
    updatedAt: exercise.updatedAt
  };
}

function normalizeRecordItem(record, fallbackRoleId = DEFAULT_ROLE_ID) {
  return {
    ...record,
    recordType: 'workout',
    roleId: normalizeRoleId(record.roleId || fallbackRoleId),
    exerciseId: String(record.exerciseId || '').trim(),
    exerciseName: String(record.exerciseName || '').trim()
  };
}

function normalizeCardioItem(record, fallbackRoleId = DEFAULT_ROLE_ID) {
  return {
    ...record,
    recordType: 'cardio',
    roleId: normalizeRoleId(record.roleId || fallbackRoleId),
    cardioType: String(record.cardioType || '').trim(),
    durationMinutes: Number(record.durationMinutes || 0),
    distanceKm: Number(record.distanceKm || 0),
    notes: String(record.notes || '').trim()
  };
}

function normalizeRecommendationSkipItem(skip) {
  return {
    roleId: normalizeRoleId(skip.roleId),
    exerciseId: String(skip.exerciseId || '').trim(),
    dateKey: String(skip.dateKey || '').trim(),
    skippedAt: skip.skippedAt
  };
}

function addMissingRoleSeeds(exercises) {
  const existingIds = new Set(exercises.map(exercise => exercise.id));
  const existingRoleIds = new Set(exercises.map(exercise => exercise.roleId));
  const missingSeeds = roleSeedExercises.filter(seed => {
    if (existingIds.has(seed.id)) return false;
    if (seed.roleId === BABY_ROLE_ID) return false;
    return !existingRoleIds.has(seed.roleId) || seed.roleId === DEFAULT_ROLE_ID;
  });
  return [...exercises, ...structuredClone(missingSeeds)];
}

function replaceDefaultRoleSeeds(exercises) {
  const defaultRoleSeeds = roleSeedExercises.filter(seed => seed.roleId === DEFAULT_ROLE_ID);
  return [
    ...exercises.filter(exercise => exercise.roleId !== DEFAULT_ROLE_ID),
    ...structuredClone(defaultRoleSeeds)
  ];
}

export function normalizeStore(store) {
  const schemaVersion = Number(store?.schemaVersion || 0);
  const isCurrentSchema = schemaVersion === STORE_SCHEMA_VERSION;
  let changed = !isCurrentSchema;
  let exercises = Array.isArray(store?.exercises) ? store.exercises : [];
  let workoutRecords = Array.isArray(store?.workoutRecords) ? store.workoutRecords : [];
  let cardioRecords = Array.isArray(store?.cardioRecords) ? store.cardioRecords : [];
  let recommendationSkips = Array.isArray(store?.recommendationSkips) ? store.recommendationSkips : [];

  if (!exercises.length && !isCurrentSchema) {
    exercises = structuredClone(roleSeedExercises);
  } else {
    exercises = exercises
      .map(exercise => normalizeExerciseItem(exercise, DEFAULT_ROLE_ID))
      .filter(exercise => exercise.roleId !== BABY_ROLE_ID);
    if (schemaVersion < STORE_SCHEMA_VERSION) {
      exercises = replaceDefaultRoleSeeds(exercises);
    }
    if (!isCurrentSchema) {
      exercises = addMissingRoleSeeds(exercises);
    }
  }

  workoutRecords = workoutRecords.map(record => normalizeRecordItem(record, DEFAULT_ROLE_ID));
  cardioRecords = cardioRecords.map(record => normalizeCardioItem(record, DEFAULT_ROLE_ID));
  recommendationSkips = recommendationSkips
    .map(normalizeRecommendationSkipItem)
    .filter(skip => skip.exerciseId && skip.dateKey);

  const normalized = {
    schemaVersion: STORE_SCHEMA_VERSION,
    roles: ROLES,
    exercises,
    workoutRecords,
    cardioRecords,
    recommendationSkips
  };

  if (store?.roles?.length !== ROLES.length) changed = true;
  if (!isCurrentSchema) changed = true;

  return { store: normalized, changed };
}

export function getRoleExercises(store, roleId) {
  const normalizedRoleId = normalizeRoleId(roleId);
  if (normalizedRoleId === BABY_ROLE_ID) return [];
  return (store.exercises || []).filter(exercise => exercise.roleId === normalizedRoleId);
}

export function getRoleRecords(store, roleId) {
  const normalizedRoleId = normalizeRoleId(roleId);
  return (store.workoutRecords || []).filter(record => record.roleId === normalizedRoleId);
}

export function getRoleCardioRecords(store, roleId) {
  const normalizedRoleId = normalizeRoleId(roleId);
  return (store.cardioRecords || []).filter(record => record.roleId === normalizedRoleId);
}

export function normalizeExerciseInput(input) {
  return {
    roleId: normalizeRoleId(input.roleId),
    name: String(input.name || '').trim(),
    imageUrl: String(input.imageUrl || '').trim(),
    videoUrl: String(input.videoUrl || '').trim(),
    bodyPart: String(input.bodyPart || '').trim(),
    equipment: String(input.equipment || '').trim(),
    notes: String(input.notes || '').trim()
  };
}

export function validateExercise(input) {
  if (input.roleId === BABY_ROLE_ID) return '小汤包还不需要训练动作';
  if (!input.name) return '请填写动作名称';
  if (!input.bodyPart) return '请填写训练部位';
  return '';
}

export function normalizeRecordInput(input) {
  return {
    roleId: normalizeRoleId(input.roleId),
    exerciseId: String(input.exerciseId || '').trim(),
    exerciseName: String(input.exerciseName || '').trim(),
    sets: Number(input.sets || 0),
    reps: Number(input.reps || 0),
    weight: Number(input.weight || 0),
    durationMinutes: Number(input.durationMinutes || 0),
    feeling: String(input.feeling || '').trim(),
    notes: String(input.notes || '').trim()
  };
}

export function validateRecord(input) {
  if (input.roleId === BABY_ROLE_ID) return '小汤包还不需要训练记录';
  if (!input.exerciseId) return '缺少动作 ID';
  if (!input.exerciseName) return '缺少动作名称';
  if (input.sets < 0 || input.reps < 0 || input.weight < 0 || input.durationMinutes < 0) {
    return '训练数据不能为负数';
  }
  if (!input.sets && !input.reps && !input.durationMinutes) {
    return '请至少填写组数、次数或训练时长';
  }
  return '';
}

const CARDIO_TYPES = new Set(['跑步', '单车', '游泳', '散步']);

export function normalizeCardioInput(input) {
  return {
    recordType: 'cardio',
    roleId: normalizeRoleId(input.roleId),
    cardioType: String(input.cardioType || '').trim(),
    durationMinutes: Number(input.durationMinutes || 0),
    distanceKm: Number(input.distanceKm || 0),
    notes: String(input.notes || '').trim()
  };
}

export function validateCardio(input) {
  if (input.roleId === BABY_ROLE_ID) return '小汤包还不需要训练记录';
  if (!CARDIO_TYPES.has(input.cardioType)) return '请选择有氧类型';
  if (input.durationMinutes < 0 || input.distanceKm < 0) return '有氧数据不能为负数';
  if (!input.durationMinutes && !input.distanceKm) return '请至少填写有氧时间或距离';
  return '';
}

export function getChinaDateKey(value = new Date()) {
  const parts = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(value);
  const map = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return `${map.year}-${map.month}-${map.day}`;
}

function getLastRecordTimeByExercise(store, roleId) {
  const lastRecordByExercise = new Map();
  for (const record of getRoleRecords(store, roleId)) {
    const old = lastRecordByExercise.get(record.exerciseId);
    if (!old || old < record.completedAt) {
      lastRecordByExercise.set(record.exerciseId, record.completedAt);
    }
  }
  return lastRecordByExercise;
}

function getTodaySkippedIds(store, roleId, now = new Date()) {
  const normalizedRoleId = normalizeRoleId(roleId);
  const dateKey = getChinaDateKey(now);
  return new Set((store.recommendationSkips || [])
    .filter(skip => skip.roleId === normalizedRoleId && skip.dateKey === dateKey)
    .map(skip => skip.exerciseId));
}

export function recordRecommendationSkip(store, roleId, exerciseId, now = new Date()) {
  const normalizedRoleId = normalizeRoleId(roleId);
  const normalizedExerciseId = String(exerciseId || '').trim();
  if (!normalizedExerciseId || normalizedRoleId === BABY_ROLE_ID) return false;

  const exists = getRoleExercises(store, normalizedRoleId)
    .some(exercise => exercise.id === normalizedExerciseId);
  if (!exists) return false;

  const dateKey = getChinaDateKey(now);
  store.recommendationSkips = Array.isArray(store.recommendationSkips) ? store.recommendationSkips : [];
  const alreadySkipped = store.recommendationSkips.some(skip =>
    skip.roleId === normalizedRoleId &&
    skip.exerciseId === normalizedExerciseId &&
    skip.dateKey === dateKey
  );
  if (alreadySkipped) return false;

  store.recommendationSkips.push({
    roleId: normalizedRoleId,
    exerciseId: normalizedExerciseId,
    dateKey,
    skippedAt: now.toISOString()
  });
  return true;
}

export function clearRecommendationSkipsForToday(store, roleId, now = new Date()) {
  const normalizedRoleId = normalizeRoleId(roleId);
  const dateKey = getChinaDateKey(now);
  const skips = Array.isArray(store.recommendationSkips) ? store.recommendationSkips : [];
  const before = skips.length;
  store.recommendationSkips = skips.filter(skip =>
    skip.roleId !== normalizedRoleId || skip.dateKey !== dateKey
  );
  return store.recommendationSkips.length !== before;
}

function chooseRandom(items, random = Math.random) {
  if (!items.length) return null;
  const index = Math.min(items.length - 1, Math.floor(random() * items.length));
  return items[index];
}

export function pickRecommendationResult(store, roleId, options = {}) {
  const now = options.now || new Date();
  const random = options.random || Math.random;
  const exercises = getRoleExercises(store, roleId);
  if (exercises.length === 0) return { exercise: null, cycled: false };

  const lastRecordByExercise = getLastRecordTimeByExercise(store, roleId);
  const recentThreshold = now.getTime() - 30 * 24 * 60 * 60 * 1000;
  const notTrainedRecently = [];
  const trainedRecently = [];

  for (const exercise of exercises) {
    const lastTime = lastRecordByExercise.get(exercise.id);
    const trainedWithin30Days = lastTime && new Date(lastTime).getTime() >= recentThreshold;
    if (trainedWithin30Days) {
      trainedRecently.push(exercise);
    } else {
      notTrainedRecently.push(exercise);
    }
  }

  const skippedIds = getTodaySkippedIds(store, roleId, now);
  const poolOrder = notTrainedRecently.length
    ? [notTrainedRecently, trainedRecently]
    : [trainedRecently];
  let availablePool = [];
  let cycled = false;

  for (const pool of poolOrder) {
    availablePool = pool.filter(exercise => !skippedIds.has(exercise.id));
    if (availablePool.length) break;
  }

  if (!availablePool.length && exercises.length && skippedIds.size) {
    cycled = true;
    if (options.resetSkippedWhenExhausted) {
      clearRecommendationSkipsForToday(store, roleId, now);
    }
    availablePool = notTrainedRecently.length ? notTrainedRecently : trainedRecently;
  }

  return {
    exercise: chooseRandom(availablePool, random),
    cycled
  };
}

export function pickRecommendation(store, roleId, options = {}) {
  return pickRecommendationResult(store, roleId, options).exercise;
}
