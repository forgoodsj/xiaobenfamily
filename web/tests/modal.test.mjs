import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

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

const indexHtml = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const appJs = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const stylesCss = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');

test('modal has a visible close button in the top corner', () => {
  assert.match(indexHtml, /class="modal-close"/);
  assert.match(indexHtml, /aria-label="关闭弹窗"/);
  assert.match(indexHtml, /data-close-modal/);
});

test('cardio recording opens from a button instead of an inline form', () => {
  const cardioTemplateStart = appJs.indexOf('function cardioTemplate');
  const cardioTemplateEnd = appJs.indexOf('function cardioFormTemplate');
  const cardioTemplate = appJs.slice(cardioTemplateStart, cardioTemplateEnd);

  assert.match(appJs, /data-action="open-cardio"/);
  assert.match(appJs, /记录有氧训练/);
  assert.doesNotMatch(cardioTemplate, /data-cardio-form/);
});

test('numeric form placeholders ask the user to fill them in', () => {
  assert.doesNotMatch(appJs, /placeholder="(?:0|4|12|15|30|3\.5)"/);
  assert.match(appJs, /name="sets"[\s\S]*placeholder="请填写"/);
  assert.match(appJs, /name="durationMinutes"[\s\S]*placeholder="请填写"/);
  assert.match(appJs, /name="distanceKm"[\s\S]*placeholder="请填写"/);
});

test('recommendation card does not show low-value strategy stats', () => {
  assert.doesNotMatch(appJs, /stat-grid/);
  assert.doesNotMatch(appJs, /推荐策略/);
  assert.doesNotMatch(appJs, /只做选择/);
});

test('recommendation media uses a segmented image and video viewer', () => {
  assert.match(appJs, /function mediaTemplate/);
  assert.match(appJs, /media-segmented/);
  assert.match(appJs, /data-media-tab="image"/);
  assert.match(appJs, /data-media-tab="video"/);
  assert.match(appJs, /class="media-frame"/);
  assert.match(appJs, /data-image-preview/);
  assert.match(stylesCss, /\.media-frame-image[\s\S]*object-fit: contain/);
  assert.match(stylesCss, /\.media-frame-video[\s\S]*object-fit: contain/);
  assert.doesNotMatch(appJs, /object-fit: cover/);
  assert.doesNotMatch(appJs, /<img class="visual-placeholder"/);
  assert.doesNotMatch(appJs, /<video class="visual-placeholder"/);
});

test('saving a workout automatically loads the next recommendation', () => {
  const saveRecordStart = appJs.indexOf('async function saveRecord');
  const saveRecordEnd = appJs.indexOf('async function saveCardio');
  const saveRecord = appJs.slice(saveRecordStart, saveRecordEnd);

  assert.match(saveRecord, /await requestJson\('\/api\/workout-records'/);
  assert.match(saveRecord, /hideModal\(\)/);
  assert.match(saveRecord, /await loadRecommendation\(\{\s*skipCurrent: true/);
  assert.match(saveRecord, /已经给你换好下一个动作/);
});
