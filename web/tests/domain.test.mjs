import assert from 'node:assert/strict';
import {
  buildApiUrl,
  buildRecommendationPath,
  DEFAULT_GREETING,
  getNoRecommendationCopy,
  getRecordModalTitle,
  getModuleAction,
  normalizeMediaUrl,
  normalizeRole,
  normalizeRoles,
  normalizeGreeting,
  normalizeExercises,
  normalizeRecommendation,
  normalizeTrainingRecords,
  validateCardioPayload,
  validateExercisePayload,
  validateWorkoutPayload
} from '../src/domain.js';

function test(name, fn) {
  try {
    fn();
    console.log(`ok - ${name}`);
  } catch (error) {
    console.error(`not ok - ${name}`);
    console.error(error);
    process.exitCode = 1;
  }
}

test('routes training module into the training screen', () => {
  assert.deepEqual(getModuleAction('training'), {
    type: 'route',
    target: 'training'
  });
});

test('routes unfinished modules into a coming soon modal', () => {
  assert.deepEqual(getModuleAction('photos'), {
    type: 'coming-soon',
    title: '照片墙'
  });
  assert.deepEqual(getModuleAction('recipe'), {
    type: 'coming-soon',
    title: '每日菜谱'
  });
  assert.deepEqual(getModuleAction('growth'), {
    type: 'coming-soon',
    title: '自我提升'
  });
});

test('builds API URLs without duplicate slashes', () => {
  assert.equal(
    buildApiUrl('', '/api/roles'),
    '/api/roles'
  );
  assert.equal(
    buildApiUrl('http://127.0.0.1:3000/', '/api/recommendation'),
    'http://127.0.0.1:3000/api/recommendation'
  );
});

test('builds recommendation path with optional skipped exercise', () => {
  assert.equal(
    buildRecommendationPath('dabenyou'),
    '/api/recommendation?roleId=dabenyou'
  );
  assert.equal(
    buildRecommendationPath('dabenyou', 'seed_a'),
    '/api/recommendation?roleId=dabenyou&skipExerciseId=seed_a'
  );
});

test('normalizes available recommendations', () => {
  assert.deepEqual(
    normalizeRecommendation({
      exercise: {
        id: 'ex_1',
        name: '哑铃卧推',
        bodyPart: '胸部',
        equipment: '哑铃',
        notes: '保持肩胛稳定'
      }
    }),
    {
      id: 'ex_1',
      name: '哑铃卧推',
      bodyPart: '胸部',
      equipment: '哑铃',
      notes: '保持肩胛稳定',
      imageUrl: '',
      videoUrl: ''
    }
  );
});

test('normalizes media URLs from uploads paths and quoted values', () => {
  assert.equal(normalizeMediaUrl('/uploads/demo.png'), '/uploads/demo.png');
  assert.equal(normalizeMediaUrl('http://127.0.0.1:3001/uploads/demo.mp4'), 'http://127.0.0.1:3001/uploads/demo.mp4');
  assert.equal(normalizeMediaUrl('"C:/uploads/demo.mp4'), '/uploads/demo.mp4');
  assert.equal(normalizeMediaUrl("'C:\\uploads\\demo.png'"), '/uploads/demo.png');
});

test('normalizes recommendation media URLs', () => {
  assert.deepEqual(
    normalizeRecommendation({
      exercise: {
        id: 'ex_media',
        name: 'media exercise',
        imageUrl: '"C:/uploads/demo.png"',
        videoUrl: 'C:\\uploads\\demo.mp4'
      }
    }),
    {
      id: 'ex_media',
      name: 'media exercise',
      bodyPart: '',
      equipment: '',
      notes: '',
      imageUrl: '/uploads/demo.png',
      videoUrl: '/uploads/demo.mp4'
    }
  );
});

test('normalizes exercise lists from the backend', () => {
  assert.deepEqual(
    normalizeExercises({
      exercises: [
        {
          id: 'ex_1',
          roleId: 'xiaobenma',
          name: '肩颈拉伸',
          bodyPart: '肩颈',
          equipment: '瑜伽垫',
          notes: '慢慢呼吸'
        }
      ]
    }),
    [
      {
        id: 'ex_1',
        roleId: 'xiaobenma',
        name: '肩颈拉伸',
        bodyPart: '肩颈',
        equipment: '瑜伽垫',
        notes: '慢慢呼吸',
        imageUrl: '',
        videoUrl: ''
      }
    ]
  );
});

test('builds record modal title from the selected exercise', () => {
  assert.equal(
    getRecordModalTitle({ name: '哑铃卧推' }),
    '记录哑铃卧推'
  );
  assert.equal(getRecordModalTitle(null), '记录训练');
});

test('uses baby encouragement when no recommendation exists for xiaotangbao', () => {
  assert.deepEqual(
    getNoRecommendationCopy({ id: 'xiaotangbao', name: '小汤包' }),
    {
      title: '小汤包今天不用训练',
      message: '好好吃饭、睡觉、被大家温柔抱抱，就是小汤包今天最重要的任务。',
      action: null
    }
  );
});

test('normalizes roles from the backend', () => {
  assert.deepEqual(
    normalizeRoles({
      roles: [
        { id: 'dabenyou', name: '大笨友', emoji: '🧢', description: '稳稳变强' }
      ]
    }),
    [
      { id: 'dabenyou', name: '大笨友', emoji: '🧢', description: '稳稳变强' }
    ]
  );
});

test('normalizes missing role to null', () => {
  assert.equal(normalizeRole(null), null);
});

test('returns null when no recommendation exists', () => {
  assert.equal(normalizeRecommendation({ exercise: null }), null);
});

test('rejects empty workout records', () => {
  assert.throws(
    () => validateWorkoutPayload({
      exerciseId: 'ex_1',
      exerciseName: '哑铃卧推',
      sets: '',
      reps: '',
      weight: '',
      durationMinutes: ''
    }),
    /至少填一项训练数据/
  );
});

test('accepts records with one measurable value', () => {
  assert.deepEqual(
    validateWorkoutPayload({
      roleId: 'xiaobenma',
      exerciseId: 'ex_1',
      exerciseName: '哑铃卧推',
      sets: '4',
      reps: '',
      weight: '',
      durationMinutes: '',
      feeling: '正常',
      notes: ''
    }),
    {
      roleId: 'xiaobenma',
      exerciseId: 'ex_1',
      exerciseName: '哑铃卧推',
      sets: '4',
      reps: '',
      weight: '',
      durationMinutes: '',
      feeling: '正常',
      notes: ''
    }
  );
});

test('accepts cardio records with time or distance', () => {
  assert.deepEqual(
    validateCardioPayload({
      roleId: 'dabenyou',
      cardioType: '跑步',
      durationMinutes: '30',
      distanceKm: '',
      notes: '轻松跑'
    }),
    {
      roleId: 'dabenyou',
      cardioType: '跑步',
      durationMinutes: '30',
      distanceKm: '',
      notes: '轻松跑'
    }
  );
});

test('rejects empty cardio records', () => {
  assert.throws(
    () => validateCardioPayload({
      cardioType: '游泳',
      durationMinutes: '',
      distanceKm: ''
    }),
    /至少填写有氧时间或距离/
  );
});

test('normalizes workout and cardio history together', () => {
  assert.deepEqual(
    normalizeTrainingRecords({
      workoutRecords: [{ id: 'w1', exerciseName: 'Pallof 抗旋推', completedAt: '2026-06-13T10:00:00.000Z' }],
      cardioRecords: [{ id: 'c1', cardioType: '散步', completedAt: '2026-06-14T10:00:00.000Z' }]
    }).map(record => [record.id, record.recordType]),
    [
      ['c1', 'cardio'],
      ['w1', 'workout']
    ]
  );
});

test('validates exercise payloads with role ownership', () => {
  assert.deepEqual(
    validateExercisePayload({
      roleId: 'xiaotangbao',
      name: '小椅子深蹲',
      bodyPart: '腿部',
      equipment: '自重',
      notes: ''
    }),
    {
      roleId: 'xiaotangbao',
      name: '小椅子深蹲',
      bodyPart: '腿部',
      equipment: '自重',
      notes: '',
      imageUrl: '',
      videoUrl: ''
    }
  );
});

test('normalizes generated family greetings', () => {
  assert.equal(
    normalizeGreeting({ greeting: '今天也要把小日子过得热气腾腾。' }),
    '今天也要把小日子过得热气腾腾。'
  );
});

test('falls back to the default greeting when generated greeting is missing', () => {
  assert.equal(normalizeGreeting({}), DEFAULT_GREETING);
  assert.equal(normalizeGreeting({ greeting: '   ' }), DEFAULT_GREETING);
});
