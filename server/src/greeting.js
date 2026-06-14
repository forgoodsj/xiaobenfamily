export const DEFAULT_GREETING = '今天也是小笨家族元气满满的一天！';

export function sanitizeGreeting(value) {
  const firstLine = String(value || '')
    .split(/\r?\n/)
    .find(line => line.trim()) || '';

  return firstLine
    .trim()
    .replace(/^["“”'‘’]+|["“”'‘’]+$/g, '')
    .slice(0, 48) || DEFAULT_GREETING;
}

export function extractResponseText(data) {
  if (typeof data?.output_text === 'string') {
    return data.output_text;
  }

  for (const item of data?.output || []) {
    for (const content of item?.content || []) {
      if (content?.type === 'output_text' && typeof content.text === 'string') {
        return content.text;
      }
    }
  }

  return '';
}

export function buildGreetingRequestBody({ model }) {
  return {
    model,
    input: [
      '请为一个名叫“小笨家族”的家庭 H5 首页生成一句中文欢迎语。',
      '要求：温暖、轻快、有生活气；像家人之间的问候；只输出一句话；不要引号；不要超过 28 个汉字；不要提到 AI。'
    ].join('\n'),
    max_output_tokens: 80
  };
}

export async function generateFamilyGreeting({
  apiKey = process.env.OPENAI_API_KEY,
  model = process.env.OPENAI_MODEL || 'gpt-5.4-nano',
  fetchImpl = fetch
} = {}) {
  if (!apiKey) {
    return {
      greeting: DEFAULT_GREETING,
      generated: false,
      reason: 'missing-api-key'
    };
  }

  try {
    const response = await fetchImpl('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(buildGreetingRequestBody({ model }))
    });

    if (!response.ok) {
      return {
        greeting: DEFAULT_GREETING,
        generated: false,
        reason: `openai-${response.status}`
      };
    }

    const data = await response.json();
    return {
      greeting: sanitizeGreeting(extractResponseText(data)),
      generated: true,
      reason: ''
    };
  } catch {
    return {
      greeting: DEFAULT_GREETING,
      generated: false,
      reason: 'request-failed'
    };
  }
}
