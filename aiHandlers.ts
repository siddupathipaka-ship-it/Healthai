import type { IncomingMessage, ServerResponse } from 'node:http';
import { GoogleGenAI } from '@google/genai';

export type SupportedLanguage = 'en' | 'te';
export type ChatTopic = 'general' | 'symptoms' | 'medicines' | 'nutrition' | 'diet' | 'emergency';

interface HistoryTurn {
  role: 'user' | 'assistant';
  text: string;
}

interface ChatRequestBody {
  message?: unknown;
  language?: unknown;
  topic?: unknown;
  history?: unknown;
}

interface GuideRequestBody {
  type?: unknown;
  query?: unknown;
  language?: unknown;
  profile?: unknown;
}

export type NodeRequestWithBody = IncomingMessage & { body?: unknown };

const MODEL_NAME = 'gemini-4-hydrogen';
const MAX_BODY_BYTES = 1024 * 1024;

function createGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function normalizeLanguage(lang: unknown): SupportedLanguage {
  return lang === 'te' ? 'te' : 'en';
}

function normalizeTopic(topic: unknown): ChatTopic {
  if (
    topic === 'symptoms' ||
    topic === 'medicines' ||
    topic === 'nutrition' ||
    topic === 'diet' ||
    topic === 'emergency' ||
    topic === 'general'
  ) {
    return topic;
  }
  return 'general';
}

function getLanguageDirective(lang: SupportedLanguage): string {
  if (lang === 'te') {
    return 'Respond strictly in clear, simple, natural Telugu (తెలుగు) suitable for all age groups. Keep English clinical names in parentheses only when helpful (e.g., రక్తపోటు (Blood Pressure)).';
  }
  return 'Respond in clear, empathetic, plain-language English suitable for all age groups.';
}

function getTopicDirective(topic: ChatTopic): string {
  switch (topic) {
    case 'symptoms':
      return 'Focus area: Symptom Guidance. Provide general educational information, possible non-diagnostic context, warning signs to watch for, and recommend appropriate professional medical evaluation. Never claim a medical diagnosis.';
    case 'medicines':
      return 'Focus area: Medication Safety Education. Explain general concepts only. Never recommend medicines, never prescribe, and never advise starting, stopping, or changing prescribed medication doses.';
    case 'nutrition':
    case 'diet':
      return 'Focus area: AI Diet & Fitness Assistant. Explain calories, protein, carbohydrates, and fibre clearly, offer balanced vegetarian or non-vegetarian everyday healthy eating suggestions, and strictly avoid unsafe or overly restrictive crash diets.';
    case 'emergency':
      return 'Focus area: Emergency Warning Guidance. Immediately emphasize calling 112 (India emergency) or local emergency services (e.g., 108 / 911) first for urgent red-flag symptoms.';
    default:
      return 'Focus area: General Health, Nutrition, Fitness, and Wellness Education. Give simple, practical, safe guidance.';
  }
}

function buildSystemInstruction(lang: SupportedLanguage, topic: ChatTopic): string {
  return [
    'You are HealthAI — "Your Personal Health Companion", an educational health assistant.',
    getLanguageDirective(lang),
    getTopicDirective(topic),
    'Strict Clinical Safety Guardrails:',
    '1. Educational purposes only. HealthAI is NOT a substitute for a doctor.',
    '2. NEVER diagnose any disease or condition.',
    '3. NEVER prescribe medicines or recommend specific medications or dosages.',
    '4. NEVER recommend changing or stopping a doctor-prescribed medication dose.',
    '5. If the user describes severe or emergency symptoms (chest pain, difficulty breathing, sudden weakness/facial droop/slurred speech, severe bleeding, unconsciousness, poisoning, seizures, severe allergic reaction, or self-harm thoughts), place an urgent alert at the VERY TOP of your response instructing them to call 112 immediately (India) or their local emergency helpline (108 / 911) and visit the nearest emergency department.',
    '6. Keep formatting clean and easy to scan using short Markdown headings (###), bullet points, and calm supportive language suitable for seniors, adults, and families.',
  ].join('\n');
}

const EMERGENCY_PATTERNS: RegExp[] = [
  /\b(chest pain|chest pressure|heart attack|cardiac arrest|can'?t breathe|cannot breathe|difficulty breathing|shortness of breath|trouble breathing|choking|stroke|facial droop|slurred speech|severe bleeding|heavy bleeding|unconscious|passed out|seizure|anaphylaxis|throat swelling|poisoning|overdose|suicidal|suicide|kill myself|self[- ]harm)\b/i,
  /(ఛాతీ నొప్పి|గుండెపోటు|శ్వాస తీసుకోవడం కష్టం|ఊపిరి ఆడటం|రక్తస్రావం|పక్షవాతం|స్పృహ కోల్పో|ఫిట్స్|విషం|ఆత్మహత్య)/,
];

function detectEmergencySignal(text: string): boolean {
  return EMERGENCY_PATTERNS.some((pattern) => pattern.test(text));
}

function buildConversationInput(history: HistoryTurn[], currentMessage: string) {
  const recent = history.slice(-10);
  if (recent.length === 0) {
    return currentMessage;
  }

  return [
    ...recent.map((turn) => ({
      type: turn.role === 'user' ? ('user_input' as const) : ('model_output' as const),
      content: [{ type: 'text' as const, text: turn.text }],
    })),
    {
      type: 'user_input' as const,
      content: [{ type: 'text' as const, text: currentMessage }],
    },
  ];
}

function formatApiError(err: unknown): { status: number; message: string } {
  const errorObj = err as { status?: number; message?: string };
  const status = typeof errorObj?.status === 'number' ? errorObj.status : 500;
  const rawMessage = errorObj?.message || 'Unable to reach HealthAI assistant right now.';

  if (rawMessage.includes('GEMINI_API_KEY is not configured')) {
    return {
      status: 503,
      message: 'Server Gemini API key is not configured. Please check environment secrets.',
    };
  }
  if (status === 401 || status === 403 || rawMessage.includes('PERMISSION_DENIED')) {
    return {
      status: 403,
      message: 'Gemini API authentication failed. Please verify GEMINI_API_KEY.',
    };
  }
  if (status === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'HealthAI is receiving high traffic right now. Please wait a moment and try again.',
    };
  }
  return {
    status: status >= 400 && status < 600 ? status : 500,
    message: rawMessage,
  };
}

function applySecurityHeaders(res: ServerResponse): void {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
}

function sendJson(res: ServerResponse, statusCode: number, payload: unknown): void {
  applySecurityHeaders(res);
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req: NodeRequestWithBody): Promise<Record<string, unknown>> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      try {
        const parsed = JSON.parse(req.body);
        return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
      } catch {
        return {};
      }
    }
    return req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};
  }

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;

    req.on('data', (chunk: Buffer) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        reject(new Error('Request payload exceeds 1MB limit.'));
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        const parsed = JSON.parse(raw);
        resolve(parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {});
      } catch {
        resolve({});
      }
    });

    req.on('error', reject);
  });
}

export async function handleHealthCheck(req: NodeRequestWithBody, res: ServerResponse): Promise<void> {
  if (req.method && req.method !== 'GET' && req.method !== 'HEAD') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  sendJson(res, 200, {
    status: 'ok',
    service: 'HealthAI',
    configured: Boolean(process.env.GEMINI_API_KEY),
  });
}

export async function handleChatRequest(req: NodeRequestWithBody, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  const body = (await readJsonBody(req)) as ChatRequestBody;
  const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';

  if (!rawMessage) {
    sendJson(res, 400, { error: 'Please enter a health question.' });
    return;
  }
  if (rawMessage.length > 4000) {
    sendJson(res, 400, { error: 'Message is too long. Keep questions under 4,000 characters.' });
    return;
  }

  const language = normalizeLanguage(body.language);
  const topic = normalizeTopic(body.topic);
  const rawHistory = Array.isArray(body.history) ? body.history : [];
  const history: HistoryTurn[] = rawHistory
    .filter(
      (item): item is HistoryTurn =>
        Boolean(item) &&
        typeof item === 'object' &&
        ((item as HistoryTurn).role === 'user' || (item as HistoryTurn).role === 'assistant') &&
        typeof (item as HistoryTurn).text === 'string' &&
        (item as HistoryTurn).text.trim().length > 0
    )
    .slice(-10)
    .map((item) => ({
      role: item.role,
      text: item.text.slice(0, 4000),
    }));

  const isEmergency = detectEmergencySignal(rawMessage);

  applySecurityHeaders(res);
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  (res as ServerResponse & { flushHeaders?: () => void }).flushHeaders?.();

  const sendEvent = (payload: Record<string, unknown>) => {
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
  };

  try {
    const ai = createGeminiClient();
    if (isEmergency) {
      sendEvent({ type: 'emergency', detected: true });
    }

    const systemInstruction = buildSystemInstruction(language, topic);
    const inputPayload = buildConversationInput(history, rawMessage);

    const stream = await ai.interactions.create({
      model: MODEL_NAME,
      input: inputPayload,
      system_instruction: systemInstruction,
      generation_config: { thinking_level: 'low' },
      stream: true,
      store: false,
    });

    let fullText = '';
    for await (const event of stream) {
      if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
        fullText += event.delta.text;
        sendEvent({ type: 'delta', text: event.delta.text });
      }
    }

    if (!isEmergency && detectEmergencySignal(fullText)) {
      sendEvent({ type: 'emergency', detected: true });
    }

    sendEvent({ type: 'done' });
    res.end();
  } catch (err) {
    const formatted = formatApiError(err);
    sendEvent({ type: 'error', error: formatted.message, status: formatted.status });
    res.end();
  }
}

export async function handleGuideRequest(req: NodeRequestWithBody, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  const body = (await readJsonBody(req)) as GuideRequestBody;
  const guideType = body.type === 'symptom' || body.type === 'diet' ? body.type : null;
  const query = typeof body.query === 'string' ? body.query.trim() : '';
  const language = normalizeLanguage(body.language);
  const profile = (body.profile && typeof body.profile === 'object' ? body.profile : {}) as Record<
    string,
    unknown
  >;

  if (!guideType) {
    sendJson(res, 400, { error: 'Invalid guidance request type.' });
    return;
  }

  if (guideType === 'symptom' && !query) {
    sendJson(res, 400, { error: 'Please describe your symptom.' });
    return;
  }

  if (query.length > 1500) {
    sendJson(res, 400, { error: 'Input is too long.' });
    return;
  }

  try {
    const ai = createGeminiClient();
    const langDirective = getLanguageDirective(language);

    if (guideType === 'symptom') {
      const duration = typeof profile.duration === 'string' ? profile.duration.slice(0, 100) : 'Not specified';
      const severity = typeof profile.severity === 'string' ? profile.severity.slice(0, 40) : 'mild';
      const emergencyFlagged = severity.toLowerCase() === 'severe' || detectEmergencySignal(query);

      const prompt = [
        `Symptom description: "${query}"`,
        `Duration: ${duration}`,
        `User-reported severity: ${severity}`,
      ].join('\n');

      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        input: prompt,
        system_instruction: [
          langDirective,
          'You are HealthAI Symptom Guidance. Provide general educational information ONLY.',
          'NEVER claim a diagnosis, NEVER prescribe medicines, and NEVER suggest dosages.',
          'Explain general educational context, safe comfort measures, warning signs to watch for, and recommend appropriate professional medical attention.',
          'For severe or emergency warning signs in India, highlight calling 112 (and 108 ambulance) immediately.',
          'Return JSON strictly matching the requested schema.',
        ].join('\n'),
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              educationalOverview: { type: 'string' },
              generalFactors: { type: 'array', items: { type: 'string' } },
              comfortSteps: { type: 'array', items: { type: 'string' } },
              warningSigns: { type: 'array', items: { type: 'string' } },
              recommendedCare: { type: 'string' },
              needsUrgentAttention: { type: 'boolean' },
            },
            required: [
              'title',
              'educationalOverview',
              'generalFactors',
              'comfortSteps',
              'warningSigns',
              'recommendedCare',
              'needsUrgentAttention',
            ],
          },
        },
      });

      const parsed = JSON.parse(interaction.output_text?.trim() || '{}') as Record<string, unknown>;
      parsed.needsUrgentAttention = Boolean(parsed.needsUrgentAttention) || emergencyFlagged;
      sendJson(res, 200, { data: parsed });
      return;
    }

    const dietType = typeof profile.dietType === 'string' ? profile.dietType : 'Vegetarian';
    const goal = typeof profile.goal === 'string' ? profile.goal : 'Balanced Everyday Health';
    const prompt = [
      `Diet preference: ${dietType}`,
      `Wellness goal: ${goal}`,
      `User focus: ${query || 'Balanced daily nutrition and sustainable healthy eating'}`,
    ].join('\n');

    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      input: prompt,
      system_instruction: [
        langDirective,
        'You are HealthAI Diet Assistant. Provide safe, balanced, sustainable nutrition education supporting vegetarian and non-vegetarian diets.',
        'NEVER recommend unsafe, extreme, starvation, or overly restrictive crash diets.',
        'Include clear everyday explanations of calories, protein, carbohydrates, and fibre.',
        'Return JSON strictly matching the requested schema.',
      ].join('\n'),
      generation_config: { thinking_level: 'low' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            headline: { type: 'string' },
            macroGuide: {
              type: 'object',
              properties: {
                calories: { type: 'string' },
                protein: { type: 'string' },
                carbohydrates: { type: 'string' },
                fibre: { type: 'string' },
              },
              required: ['calories', 'protein', 'carbohydrates', 'fibre'],
            },
            meals: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  mealTime: { type: 'string' },
                  suggestion: { type: 'string' },
                  nutritionNote: { type: 'string' },
                },
                required: ['mealTime', 'suggestion', 'nutritionNote'],
              },
            },
            healthyHabits: { type: 'array', items: { type: 'string' } },
            safetyNote: { type: 'string' },
          },
          required: ['headline', 'macroGuide', 'meals', 'healthyHabits', 'safetyNote'],
        },
      },
    });

    const parsed = JSON.parse(interaction.output_text?.trim() || '{}');
    sendJson(res, 200, { data: parsed });
  } catch (err) {
    const formatted = formatApiError(err);
    sendJson(res, formatted.status, { error: formatted.message });
  }
}
