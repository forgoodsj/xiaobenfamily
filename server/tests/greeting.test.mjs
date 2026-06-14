import assert from 'node:assert/strict';
import {
  DEFAULT_GREETING,
  buildGreetingRequestBody,
  extractResponseText,
  generateFamilyGreeting,
  sanitizeGreeting
} from '../src/greeting.js';

async function test(name, fn) {
  try {
    await fn();
    console.log(`ok - ${name}`);
  } catch (error) {
    console.error(`not ok - ${name}`);
    console.error(error);
    process.exitCode = 1;
  }
}

await test('sanitizes greetings into one short sentence', () => {
  assert.equal(sanitizeGreeting(' “今天也要一起好好吃饭。\n第二句不要。” '), '今天也要一起好好吃饭。');
});

await test('extracts text from Responses API output_text', () => {
  assert.equal(
    extractResponseText({ output_text: '今天也把小家照顾得亮晶晶。' }),
    '今天也把小家照顾得亮晶晶。'
  );
});

await test('extracts text from Responses API output content array', () => {
  assert.equal(
    extractResponseText({
      output: [
        {
          content: [
            {
              type: 'output_text',
              text: '慢慢来，小笨家族今天也在变好。'
            }
          ]
        }
      ]
    }),
    '慢慢来，小笨家族今天也在变好。'
  );
});

await test('builds a compact Responses API request body', () => {
  const body = buildGreetingRequestBody({ model: 'test-model' });
  assert.equal(body.model, 'test-model');
  assert.equal(body.max_output_tokens, 80);
  assert.match(body.input, /小笨家族/);
});

await test('returns default greeting when API key is missing', async () => {
  const result = await generateFamilyGreeting({ apiKey: '', fetchImpl: async () => {
    throw new Error('fetch should not run');
  } });
  assert.deepEqual(result, {
    greeting: DEFAULT_GREETING,
    generated: false,
    reason: 'missing-api-key'
  });
});

await test('calls Responses API and returns sanitized generated greeting', async () => {
  let request;
  const result = await generateFamilyGreeting({
    apiKey: 'sk-test',
    model: 'test-model',
    fetchImpl: async (url, options) => {
      request = { url, options };
      return {
        ok: true,
        async json() {
          return { output_text: '“今天也一起把小日子过成喜欢的样子。”' };
        }
      };
    }
  });

  assert.equal(request.url, 'https://api.openai.com/v1/responses');
  assert.equal(request.options.headers.Authorization, 'Bearer sk-test');
  assert.deepEqual(result, {
    greeting: '今天也一起把小日子过成喜欢的样子。',
    generated: true,
    reason: ''
  });
});
