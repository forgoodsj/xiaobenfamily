import http from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { basename, dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import { generateFamilyGreeting } from './greeting.js';
import {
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
  pickRecommendationResult,
  recordRecommendationSkip,
  validateCardio,
  validateExercise,
  validateRecord
} from './training.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, '..', 'data');
const uploadDir = join(__dirname, '..', 'uploads');
const dataFile = join(dataDir, 'db.json');
const port = Number(process.env.PORT || 3000);
const maxJsonSize = 1024 * 1024;
const maxUploadSize = 80 * 1024 * 1024;

async function ensureStore() {
  await mkdir(dataDir, { recursive: true });
  await mkdir(uploadDir, { recursive: true });

  try {
    const text = await readFile(dataFile, 'utf8');
    const normalized = normalizeStore(JSON.parse(text));
    if (normalized.changed) {
      await writeStore(normalized.store);
    }
    return normalized.store;
  } catch {
    const seedData = createSeedData();
    await writeStore(seedData);
    return seedData;
  }
}

async function writeStore(store) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(dataFile, JSON.stringify(store, null, 2), 'utf8');
}

function sendJson(res, statusCode, body) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(body));
}

function sendFile(req, res, path) {
  const safeName = basename(path);
  const filePath = join(uploadDir, safeName);
  const extension = extname(safeName).toLowerCase();
  const contentType = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
    '.mp4': 'video/mp4',
    '.mov': 'video/quicktime',
    '.webm': 'video/webm'
  }[extension] || 'application/octet-stream';

  res.writeHead(200, {
    'Content-Type': contentType,
    'Access-Control-Allow-Origin': '*'
  });
  createReadStream(filePath).on('error', () => notFound(res)).pipe(res);
}

function notFound(res) {
  sendJson(res, 404, { error: 'Not found' });
}

function readRequestBuffer(req, maxSize) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', chunk => {
      size += chunk.length;
      if (size > maxSize) {
        reject(new Error('请求内容过大'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

async function readBody(req) {
  const buffer = await readRequestBuffer(req, maxJsonSize);
  if (buffer.length === 0) return {};

  try {
    return JSON.parse(buffer.toString('utf8'));
  } catch {
    throw new Error('Invalid JSON body');
  }
}

function parseMultipart(buffer, contentType) {
  const boundary = contentType.match(/boundary=([^;]+)/)?.[1];
  if (!boundary) throw new Error('缺少上传边界');

  const marker = `--${boundary}`;
  const parts = buffer.toString('binary').split(marker).slice(1, -1);
  const files = [];
  const fields = {};

  for (const part of parts) {
    const trimmed = part.replace(/^\r\n/, '').replace(/\r\n$/, '');
    const splitAt = trimmed.indexOf('\r\n\r\n');
    if (splitAt === -1) continue;

    const headerText = trimmed.slice(0, splitAt);
    const bodyText = trimmed.slice(splitAt + 4);
    const name = headerText.match(/name="([^"]+)"/)?.[1];
    const filename = headerText.match(/filename="([^"]*)"/)?.[1];
    const mimeType = headerText.match(/Content-Type:\s*([^\r\n]+)/i)?.[1] || '';
    const body = Buffer.from(bodyText, 'binary');

    if (filename) {
      files.push({ name, filename, mimeType, body });
    } else if (name) {
      fields[name] = body.toString('utf8');
    }
  }

  return { files, fields };
}

function publicUrl(req, fileName) {
  const host = req.headers.host || `127.0.0.1:${port}`;
  return `http://${host}/uploads/${fileName}`;
}

async function handleUpload(req, res, mediaType) {
  const contentType = req.headers['content-type'] || '';
  const buffer = await readRequestBuffer(req, maxUploadSize);
  const { files } = parseMultipart(buffer, contentType);
  const file = files[0];
  if (!file) {
    sendJson(res, 400, { error: '请选择要上传的文件' });
    return;
  }

  const originalExtension = extname(file.filename).toLowerCase();
  const fallbackExtension = mediaType === 'video' ? '.mp4' : '.jpg';
  const extension = originalExtension || fallbackExtension;
  const fileName = `${mediaType}-${Date.now()}-${crypto.randomUUID()}${extension}`;
  const filePath = join(uploadDir, fileName);

  await mkdir(uploadDir, { recursive: true });
  await writeFile(filePath, file.body);

  sendJson(res, 201, {
    url: publicUrl(req, fileName),
    fileName,
    mediaType
  });
}

async function handleRequest(req, res) {
  if (req.method === 'OPTIONS') {
    sendJson(res, 204, {});
    return;
  }

  const url = new URL(req.url || '/', `http://${req.headers.host}`);
  const path = url.pathname;

  if (req.method === 'GET' && path.startsWith('/uploads/')) {
    sendFile(req, res, path.replace('/uploads/', ''));
    return;
  }

  const store = await ensureStore();

  if (req.method === 'GET' && path === '/api/health') {
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === 'GET' && path === '/api/family-greeting') {
    sendJson(res, 200, await generateFamilyGreeting());
    return;
  }

  if (req.method === 'GET' && path === '/api/roles') {
    sendJson(res, 200, { roles: ROLES });
    return;
  }

  if (req.method === 'POST' && path === '/api/uploads/image') {
    await handleUpload(req, res, 'image');
    return;
  }

  if (req.method === 'POST' && path === '/api/uploads/video') {
    await handleUpload(req, res, 'video');
    return;
  }

  if (req.method === 'GET' && path === '/api/exercises') {
    const roleId = normalizeRoleId(url.searchParams.get('roleId'));
    sendJson(res, 200, { roleId, exercises: getRoleExercises(store, roleId) });
    return;
  }

  if (req.method === 'POST' && path === '/api/exercises') {
    const input = normalizeExerciseInput(await readBody(req));
    const error = validateExercise(input);
    if (error) {
      sendJson(res, 400, { error });
      return;
    }

    const exercise = {
      id: crypto.randomUUID(),
      ...input,
      createdAt: new Date().toISOString()
    };
    store.exercises.unshift(exercise);
    await writeStore(store);
    sendJson(res, 201, { exercise });
    return;
  }

  const exerciseMatch = path.match(/^\/api\/exercises\/([^/]+)$/);
  if (exerciseMatch && req.method === 'PUT') {
    const id = decodeURIComponent(exerciseMatch[1]);
    const index = store.exercises.findIndex(exercise => exercise.id === id);
    if (index === -1) {
      notFound(res);
      return;
    }

    const input = normalizeExerciseInput({
      ...store.exercises[index],
      ...(await readBody(req))
    });
    const error = validateExercise(input);
    if (error) {
      sendJson(res, 400, { error });
      return;
    }

    store.exercises[index] = {
      ...store.exercises[index],
      ...input,
      updatedAt: new Date().toISOString()
    };
    await writeStore(store);
    sendJson(res, 200, { exercise: store.exercises[index] });
    return;
  }

  if (exerciseMatch && req.method === 'DELETE') {
    const id = decodeURIComponent(exerciseMatch[1]);
    const before = store.exercises.length;
    store.exercises = store.exercises.filter(exercise => exercise.id !== id);
    if (store.exercises.length === before) {
      notFound(res);
      return;
    }
    await writeStore(store);
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === 'GET' && path === '/api/recommendation') {
    const roleId = normalizeRoleId(url.searchParams.get('roleId'));
    const skipExerciseId = url.searchParams.get('skipExerciseId');
    const skipped = skipExerciseId ? recordRecommendationSkip(store, roleId, skipExerciseId) : false;
    const recommendation = pickRecommendationResult(store, roleId, {
      resetSkippedWhenExhausted: true
    });
    if (skipped || recommendation.cycled) {
      await writeStore(store);
    }
    sendJson(res, 200, {
      roleId,
      exercise: recommendation.exercise,
      cycled: recommendation.cycled
    });
    return;
  }

  if (req.method === 'GET' && path === '/api/workout-records') {
    const roleId = normalizeRoleId(url.searchParams.get('roleId'));
    sendJson(res, 200, { roleId, workoutRecords: getRoleRecords(store, roleId) });
    return;
  }

  if (req.method === 'GET' && path === '/api/cardio-records') {
    const roleId = normalizeRoleId(url.searchParams.get('roleId'));
    sendJson(res, 200, { roleId, cardioRecords: getRoleCardioRecords(store, roleId) });
    return;
  }

  if (req.method === 'POST' && path === '/api/workout-records') {
    const input = normalizeRecordInput(await readBody(req));
    const error = validateRecord(input);
    if (error) {
      sendJson(res, 400, { error });
      return;
    }

    const record = {
      id: crypto.randomUUID(),
      ...input,
      completedAt: new Date().toISOString()
    };
    store.workoutRecords.unshift(record);
    await writeStore(store);
    sendJson(res, 201, { workoutRecord: record });
    return;
  }

  if (req.method === 'POST' && path === '/api/cardio-records') {
    const input = normalizeCardioInput(await readBody(req));
    const error = validateCardio(input);
    if (error) {
      sendJson(res, 400, { error });
      return;
    }

    const record = {
      id: crypto.randomUUID(),
      ...input,
      completedAt: new Date().toISOString()
    };
    store.cardioRecords = Array.isArray(store.cardioRecords) ? store.cardioRecords : [];
    store.cardioRecords.unshift(record);
    await writeStore(store);
    sendJson(res, 201, { cardioRecord: record });
    return;
  }

  notFound(res);
}

const server = http.createServer((req, res) => {
  handleRequest(req, res).catch(error => {
    sendJson(res, 500, { error: error.message || 'Server error' });
  });
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Gym training planner server is running at http://127.0.0.1:${port}`);
});
