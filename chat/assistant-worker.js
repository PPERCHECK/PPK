const modelId = 'onnx-community/Qwen2.5-0.5B-Instruct';
const revision = '22942cb7d7ba4cc81bb4673549ca4d4614469b5e';
const runtimeUrl = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js';
const tasks = {
  draft: 'Напиши короткий черновик ответа на русском по просьбе пользователя.',
  rewrite: 'Перепиши текст пользователя ясно и естественно по-русски, сохрани смысл.',
  summary: 'Кратко перескажи данный текст по-русски. Не добавляй новых фактов.',
};
let generator;
let running = false;

async function getModel() {
  if (generator) return generator;
  const { env, pipeline } = await import(runtimeUrl);
  env.allowLocalModels = false;
  env.useBrowserCache = true;
  env.backends.onnx.wasm.numThreads = 1;
  generator = await pipeline('text-generation', modelId, {
    revision,
    device: 'wasm',
    dtype: 'q8',
    progress_callback: event => {
      if (event.status === 'progress' && event.file.endsWith('.onnx')) {
        self.postMessage({ type: 'progress', percent: Math.floor(event.progress) });
      }
    },
  });
  return generator;
}

self.onmessage = async ({ data }) => {
  if (running || !Object.hasOwn(tasks, data.mode) || typeof data.text !== 'string') return;
  running = true;
  try {
    const model = await getModel();
    self.postMessage({ type: 'generating' });
    const output = await model([
      { role: 'system', content: tasks[data.mode] },
      { role: 'user', content: data.text.slice(0, 1800) },
    ], { max_new_tokens: 96, return_full_text: false, do_sample: false });
    const raw = output[0]?.generated_text;
    const text = typeof raw === 'string' ? raw : raw?.at(-1)?.content;
    if (!text?.trim()) throw new Error('Empty response');
    self.postMessage({ type: 'result', text: text.trim() });
  } catch {
    self.postMessage({ type: 'error' });
  } finally {
    running = false;
  }
};
