import assert from 'node:assert/strict';
import {
  DEFAULT_ROLE_ID,
  ROLES,
  createSeedData,
  getRoleCardioRecords,
  getRoleExercises,
  getRoleRecords,
  normalizeCardioInput,
  normalizeExerciseInput,
  normalizeRecordInput,
  normalizeRoleId,
  normalizeStore,
  pickRecommendation,
  pickRecommendationResult,
  recordRecommendationSkip,
  validateCardio,
  validateExercise
} from '../src/training.js';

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

test('defines the four family training roles', () => {
  assert.deepEqual(
    ROLES.map(role => role.name),
    ['大笨友', '小笨宝', '小笨妈', '小汤包']
  );
  assert.equal(ROLES.some(role => /\d/.test(role.description)), false);
});

test('seeds family-specific training libraries', () => {
  const store = createSeedData();

  assert.ok(getRoleExercises(store, 'dabenyou').length >= 10);
  assert.equal(getRoleExercises(store, 'dabenyou').some(item => item.equipment === '龙门架'), true);
  assert.equal(getRoleExercises(store, 'dabenyou').some(item => item.name.includes('拳')), true);
  assert.equal(getRoleExercises(store, 'dabenyou').some(item => item.name.includes('羽毛球')), true);
  assert.ok(getRoleExercises(store, 'xiaobenbao').length >= 8);
  assert.ok(getRoleExercises(store, 'xiaobenma').length >= 8);
  assert.deepEqual(getRoleExercises(store, 'xiaotangbao'), []);
  assert.equal(pickRecommendation(store, 'xiaotangbao'), null);
});

test('normalizes unknown roles to the default role', () => {
  assert.equal(normalizeRoleId('missing'), DEFAULT_ROLE_ID);
  assert.equal(normalizeRoleId('xiaobenma'), 'xiaobenma');
});

test('migrates legacy exercises and records to the default role', () => {
  const { store, changed } = normalizeStore({
    exercises: [
      { id: 'ex_1', name: '俯卧撑', bodyPart: '胸部' }
    ],
    workoutRecords: [
      { id: 'rec_1', exerciseId: 'ex_1', exerciseName: '俯卧撑' }
    ]
  });

  assert.equal(changed, true);
  assert.equal(store.schemaVersion, 3);
  assert.equal(store.exercises.some(item => item.id === 'ex_1'), false);
  assert.equal(getRoleExercises(store, DEFAULT_ROLE_ID).some(item => item.name.includes('羽毛球')), true);
  assert.equal(store.workoutRecords[0].roleId, DEFAULT_ROLE_ID);
});

test('filters exercises by role', () => {
  const store = normalizeStore({
    schemaVersion: 3,
    exercises: [
      { id: 'a', roleId: 'dabenyou', name: '俯卧撑', bodyPart: '胸部' },
      { id: 'b', roleId: 'xiaobenbao', name: '猫牛式活动', bodyPart: '脊柱活动' }
    ],
    workoutRecords: []
  }).store;

  assert.deepEqual(getRoleExercises(store, 'xiaobenbao').map(item => item.id), ['b']);
});

test('rejects exercise maintenance for the baby role', () => {
  assert.equal(
    validateExercise(normalizeExerciseInput({
      roleId: 'xiaotangbao',
      name: '婴儿训练',
      bodyPart: '全身'
    })),
    '小汤包还不需要训练动作'
  );
});

test('picks recommendations within the selected role only', () => {
  const store = normalizeStore({
    schemaVersion: 3,
    exercises: [
      { id: 'a', roleId: 'dabenyou', name: '俯卧撑', bodyPart: '胸部' },
      { id: 'b', roleId: 'xiaobenma', name: '哑铃划船', bodyPart: '背部' }
    ],
    workoutRecords: []
  }).store;

  assert.equal(pickRecommendation(store, 'xiaobenma').id, 'b');
});

test('prioritizes exercises not trained in the last 30 days', () => {
  const store = normalizeStore({
    schemaVersion: 3,
    exercises: [
      { id: 'recent', roleId: 'dabenyou', name: 'A recent', bodyPart: 'core' },
      { id: 'old', roleId: 'dabenyou', name: 'Z old', bodyPart: 'core' }
    ],
    workoutRecords: [
      {
        id: 'r1',
        roleId: 'dabenyou',
        exerciseId: 'recent',
        exerciseName: 'A recent',
        completedAt: '2026-06-05T00:00:00.000Z'
      },
      {
        id: 'r2',
        roleId: 'dabenyou',
        exerciseId: 'old',
        exerciseName: 'Z old',
        completedAt: '2026-04-01T00:00:00.000Z'
      }
    ],
    recommendationSkips: []
  }).store;

  assert.equal(
    pickRecommendation(store, 'dabenyou', {
      now: new Date('2026-06-13T12:00:00+08:00'),
      random: () => 0
    }).id,
    'old'
  );
});

test('skips an exercise for the current China day after changing recommendation', () => {
  const store = normalizeStore({
    schemaVersion: 3,
    exercises: [
      { id: 'a', roleId: 'dabenyou', name: 'A', bodyPart: 'core' },
      { id: 'b', roleId: 'dabenyou', name: 'B', bodyPart: 'core' }
    ],
    workoutRecords: [],
    recommendationSkips: []
  }).store;

  recordRecommendationSkip(store, 'dabenyou', 'a', new Date('2026-06-13T12:00:00+08:00'));

  assert.equal(
    pickRecommendation(store, 'dabenyou', {
      now: new Date('2026-06-13T13:00:00+08:00'),
      random: () => 0
    }).id,
    'b'
  );
  assert.equal(
    pickRecommendation(store, 'dabenyou', {
      now: new Date('2026-06-14T00:10:00+08:00'),
      random: () => 0
    }).id,
    'a'
  );
});

test('resets today skips after all candidate exercises have been changed away', () => {
  const store = normalizeStore({
    schemaVersion: 3,
    exercises: [
      { id: 'a', roleId: 'dabenyou', name: 'A', bodyPart: 'core' },
      { id: 'b', roleId: 'dabenyou', name: 'B', bodyPart: 'core' }
    ],
    workoutRecords: [],
    recommendationSkips: []
  }).store;
  const now = new Date('2026-06-13T12:00:00+08:00');

  recordRecommendationSkip(store, 'dabenyou', 'a', now);
  recordRecommendationSkip(store, 'dabenyou', 'b', now);

  const result = pickRecommendationResult(store, 'dabenyou', {
    now,
    random: () => 0,
    resetSkippedWhenExhausted: true
  });

  assert.equal(result.exercise.id, 'a');
  assert.equal(result.cycled, true);
  assert.equal(store.recommendationSkips.length, 0);
});

test('falls back to recently trained group before resetting skipped recommendations', () => {
  const store = normalizeStore({
    schemaVersion: 3,
    exercises: [
      { id: 'old', roleId: 'dabenyou', name: 'Old', bodyPart: 'core' },
      { id: 'recent', roleId: 'dabenyou', name: 'Recent', bodyPart: 'core' }
    ],
    workoutRecords: [
      {
        id: 'r1',
        roleId: 'dabenyou',
        exerciseId: 'recent',
        exerciseName: 'Recent',
        completedAt: '2026-06-05T00:00:00.000Z'
      }
    ],
    recommendationSkips: []
  }).store;
  const now = new Date('2026-06-13T12:00:00+08:00');

  recordRecommendationSkip(store, 'dabenyou', 'old', now);
  const result = pickRecommendationResult(store, 'dabenyou', {
    now,
    random: () => 0,
    resetSkippedWhenExhausted: true
  });

  assert.equal(result.exercise.id, 'recent');
  assert.equal(result.cycled, false);
});

test('filters workout records by role', () => {
  const store = normalizeStore({
    schemaVersion: 2,
    exercises: [],
    workoutRecords: [
      { id: 'r1', roleId: 'dabenyou', exerciseName: '俯卧撑' },
      { id: 'r2', roleId: 'xiaobenbao', exerciseName: '跳绳' }
    ]
  }).store;

  assert.deepEqual(getRoleRecords(store, 'xiaobenbao').map(item => item.id), ['r2']);
});

test('normalizes exercise input with roleId', () => {
  assert.deepEqual(
    normalizeExerciseInput({
      roleId: 'xiaobenbao',
      name: '跳绳',
      bodyPart: '心肺'
    }),
    {
      roleId: 'xiaobenbao',
      name: '跳绳',
      imageUrl: '',
      videoUrl: '',
      bodyPart: '心肺',
      equipment: '',
      notes: ''
    }
  );
});

test('normalizes workout record input with roleId', () => {
  assert.equal(
    normalizeRecordInput({
      roleId: 'xiaotangbao',
      exerciseId: 'ex_1',
      exerciseName: '亲子拉伸',
      sets: '2'
    }).roleId,
    'xiaotangbao'
  );
});

test('normalizes and validates cardio records', () => {
  assert.deepEqual(
    normalizeCardioInput({
      roleId: 'dabenyou',
      cardioType: '跑步',
      durationMinutes: '30',
      distanceKm: '',
      notes: '轻松跑'
    }),
    {
      recordType: 'cardio',
      roleId: 'dabenyou',
      cardioType: '跑步',
      durationMinutes: 30,
      distanceKm: 0,
      notes: '轻松跑'
    }
  );
  assert.equal(validateCardio(normalizeCardioInput({
    roleId: 'dabenyou',
    cardioType: '游泳',
    durationMinutes: '',
    distanceKm: ''
  })), '请至少填写有氧时间或距离');
});

test('filters cardio records by role', () => {
  const store = normalizeStore({
    schemaVersion: 3,
    exercises: [],
    workoutRecords: [],
    cardioRecords: [
      { id: 'c1', recordType: 'cardio', roleId: 'dabenyou', cardioType: '跑步' },
      { id: 'c2', recordType: 'cardio', roleId: 'xiaobenbao', cardioType: '散步' }
    ]
  }).store;

  assert.deepEqual(getRoleCardioRecords(store, 'xiaobenbao').map(item => item.id), ['c2']);
});
