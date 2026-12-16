const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const storageBucket = 'intrix-ai-generation-temp';
const allowedStyles = new Set([
  'Modern Luxury',
  'Minimalist',
  'Scandinavian',
  'Contemporary',
  'Industrial',
  'Japandi',
  'Royal Classic',
  'Futuristic',
  'Modern Indian',
  'Bohemian',
  'Art Deco',
  'Mediterranean',
  'Luxury Hotel Style',
  'Warm Minimalist',
  'Smart Home Futuristic',
]);
const allowedRoomTypes = new Set([
  'Living Room',
  'Bedroom',
  'Kitchen',
  'Bathroom',
  'Dining Room',
  'Home Office',
  'Kids Room',
  'Balcony',
]);
const allowedBudgets = new Set(['Essential', 'Comfort', 'Premium', 'Luxury']);
const allowedColors = new Set([
  'Warm Neutrals',
  'Cool Greys',
  'Earthy Tones',
  'Jewel Tones',
  'Monochrome',
  'Soft Pastels',
]);
const allowedLuxuryLevels = new Set(['Cozy', 'Polished', 'Upscale', 'Palatial']);
const allowedOrigins = new Set(['Indian Styles', 'International Styles', 'A Blend of Both']);

type RequestBody = {
  image?: unknown;
  style?: unknown;
  roomType?: unknown;
  budget?: unknown;
  color?: unknown;
  luxury?: unknown;
  origin?: unknown;
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

function serviceHeaders(serviceKey: string) {
  return {
    Authorization: `Bearer ${serviceKey}`,
    apikey: serviceKey,
  };
}

function getServiceKey() {
  const legacyKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (legacyKey) return legacyKey;

  const secretKeysValue = Deno.env.get('SUPABASE_SECRET_KEYS');
  if (!secretKeysValue) return Deno.env.get('SUPABASE_SECRET_KEY');
  const secretKeys = JSON.parse(secretKeysValue) as Record<string, unknown>;
  const defaultKey = secretKeys.default;
  if (typeof defaultKey !== 'string') {
    throw new Error('Supabase secret key environment variable is invalid.');
  }
  return defaultKey;
}

async function ensurePrivateBucket(supabaseUrl: string, serviceKey: string) {
  const headers = serviceHeaders(serviceKey);
  const bucketUrl = `${supabaseUrl}/storage/v1/bucket/${storageBucket}`;
  const existing = await fetch(bucketUrl, { headers });
  if (existing.ok) return;
  if (existing.status !== 404) {
    throw new Error(`Could not check temporary image storage (${existing.status}).`);
  }

  const created = await fetch(`${supabaseUrl}/storage/v1/bucket`, {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      id: storageBucket,
      name: storageBucket,
      public: false,
      file_size_limit: 8 * 1024 * 1024,
      allowed_mime_types: ['image/jpeg', 'image/png', 'image/webp'],
    }),
  });
  if (!created.ok && created.status !== 409) {
    throw new Error(`Could not create temporary image storage (${created.status}).`);
  }
}

async function uploadDataUrl(
  dataUrl: string,
  supabaseUrl: string,
  serviceKey: string,
): Promise<{ imageUrl: string; storagePath: string }> {
  if (dataUrl.length > 12 * 1024 * 1024) throw new Error('The image exceeds the upload limit.');
  const match = dataUrl.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/);
  if (!match) throw new Error('The uploaded image format is not supported.');

  const binary = atob(match[2]);
  if (binary.length > 8 * 1024 * 1024) throw new Error('The image exceeds the 8 MB size limit.');
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  const extension = match[1] === 'image/png' ? 'png' : match[1] === 'image/webp' ? 'webp' : 'jpg';
  const storagePath = `source/${crypto.randomUUID()}.${extension}`;
  let uploadedToStorage = false;
  try {
    await ensurePrivateBucket(supabaseUrl, serviceKey);

    const objectUrl = `${supabaseUrl}/storage/v1/object/${storageBucket}/${storagePath}`;
    const headers = {
      ...serviceHeaders(serviceKey),
      'Content-Type': match[1],
      'x-upsert': 'true',
    };
    const uploaded = await fetch(objectUrl, { method: 'POST', headers, body: bytes });
    if (!uploaded.ok) throw new Error(`Could not temporarily store the room photo (${uploaded.status}).`);
    uploadedToStorage = true;

    const signedResponse = await fetch(
      `${supabaseUrl}/storage/v1/object/sign/${storageBucket}/${storagePath}`,
      {
        method: 'POST',
        headers: { ...serviceHeaders(serviceKey), 'Content-Type': 'application/json' },
        body: JSON.stringify({ expiresIn: 600 }),
      },
    );
    if (!signedResponse.ok) throw new Error('Could not create a temporary image link for generation.');
    const signedData = await signedResponse.json();
    const signedPath = signedData.signedURL;
    if (typeof signedPath !== 'string') throw new Error('Storage returned an invalid temporary image link.');

    const imageUrl = signedPath.startsWith('https://')
      ? signedPath
      : `${supabaseUrl}/storage/v1${signedPath.startsWith('/') ? signedPath : `/${signedPath}`}`;
    return { imageUrl, storagePath };
  } catch (cause) {
    if (uploadedToStorage) await removeTemporaryImage(supabaseUrl, serviceKey, storagePath);
    throw cause;
  }
}

async function removeTemporaryImage(supabaseUrl: string, serviceKey: string, storagePath: string) {
  try {
    const response = await fetch(
      `${supabaseUrl}/storage/v1/object/${storageBucket}/${storagePath}`,
      { method: 'DELETE', headers: serviceHeaders(serviceKey) },
    );
    if (!response.ok) console.warn(`Could not remove temporary source image (${response.status}).`);
  } catch (cause) {
    console.warn('Could not remove temporary source image.', cause);
  }
}

async function createPrediction(inputImage: string, prompt: string, apiToken: string) {
  const response = await fetch(
    'https://api.replicate.com/v1/models/black-forest-labs/flux-kontext-pro/predictions',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
        Prefer: 'wait=60',
      },
      body: JSON.stringify({ input: { input_image: inputImage, prompt } }),
    },
  );

  if (!response.ok) {
    const detail = await response.text();
    console.error(`Replicate prediction request failed (${response.status}).`);
    throw new Error(`Image generation provider returned ${response.status}: ${detail.slice(0, 400)}`);
  }

  let prediction = await response.json();
  const deadline = Date.now() + 110_000;
  while (prediction.status === 'starting' || prediction.status === 'processing') {
    if (Date.now() >= deadline) throw new Error('Image generation timed out. Please try again.');
    const pollUrl = prediction.urls?.get;
    if (typeof pollUrl !== 'string') throw new Error('The image provider returned no status URL.');
    const parsedPollUrl = new URL(pollUrl);
    if (parsedPollUrl.origin !== 'https://api.replicate.com') {
      throw new Error('The image provider returned an invalid status URL.');
    }
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const poll = await fetch(pollUrl, { headers: { Authorization: `Bearer ${apiToken}` } });
    if (!poll.ok) throw new Error(`Could not check image generation status (${poll.status}).`);
    prediction = await poll.json();
  }

  if (prediction.status !== 'succeeded') {
    const reason = typeof prediction.error === 'string' ? prediction.error : 'The model did not complete the redesign.';
    throw new Error(reason);
  }

  const output = Array.isArray(prediction.output) ? prediction.output[0] : prediction.output;
  if (typeof output !== 'string') throw new Error('The model returned no redesigned image.');
  const outputUrl = new URL(output);
  if (
    outputUrl.protocol !== 'https:' ||
    (outputUrl.hostname !== 'replicate.delivery' && !outputUrl.hostname.endsWith('.replicate.delivery'))
  ) {
    throw new Error('The model returned an invalid image URL.');
  }
  return output;
}

async function consumeDailyGenerationLimit(request: Request, supabaseUrl: string, serviceKey: string) {
  const forwardedFor = request.headers.get('x-forwarded-for');
  const clientIp = (
    request.headers.get('cf-connecting-ip') ??
    request.headers.get('x-real-ip') ??
    forwardedFor?.split(',').pop() ??
    ''
  ).trim();
  if (!clientIp) throw new Error('Could not determine request origin for generation rate limiting.');

  const hmacKey = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(serviceKey),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const digest = await crypto.subtle.sign('HMAC', hmacKey, new TextEncoder().encode(clientIp));
  const requestKey = Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('');
  const response = await fetch(`${supabaseUrl}/rest/v1/rpc/consume_image_generation_request`, {
    method: 'POST',
    headers: {
      ...serviceHeaders(serviceKey),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ p_request_key: requestKey, p_limit: 30 }),
  });
  if (!response.ok) {
    console.error(`Generation rate-limit check failed (${response.status}).`);
    throw new Error('Image generation is temporarily unavailable because rate limiting is not configured.');
  }
  const allowed = await response.json();
  if (allowed !== true) throw new Error('Daily generation limit reached. Try again tomorrow.');
}

Deno.serve(async (request: Request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (request.method !== 'POST') return jsonResponse({ error: 'Method not allowed.' }, 405);

  let body: RequestBody;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Request body must be valid JSON.' }, 400);
  }

  if (
    typeof body.image !== 'string' ||
    body.image.length > 12 * 1024 * 1024 ||
    typeof body.style !== 'string' ||
    !allowedStyles.has(body.style) ||
    typeof body.roomType !== 'string' ||
    !allowedRoomTypes.has(body.roomType) ||
    typeof body.budget !== 'string' ||
    !allowedBudgets.has(body.budget) ||
    typeof body.color !== 'string' ||
    !allowedColors.has(body.color) ||
    typeof body.luxury !== 'string' ||
    !allowedLuxuryLevels.has(body.luxury) ||
    typeof body.origin !== 'string' ||
    !allowedOrigins.has(body.origin)
  ) {
    return jsonResponse({ error: 'A valid room image and all design preferences are required.' }, 400);
  }

  const replicateToken = Deno.env.get('REPLICATE_API_TOKEN');
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  let serviceKey: string | undefined;
  try {
    serviceKey = getServiceKey();
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : 'Supabase secret key is invalid.';
    console.error(message);
    return jsonResponse({ error: message }, 503);
  }
  if (!replicateToken || !supabaseUrl || !serviceKey) {
    console.error('Image generation secrets are not configured in the Edge Function environment.');
    return jsonResponse({ error: 'Image generation is not configured on the server.' }, 503);
  }

  try {
    await consumeDailyGenerationLimit(request, supabaseUrl, serviceKey);
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : 'Generation rate limit check failed.';
    return jsonResponse({ error: message }, message.includes('limit reached') ? 429 : 503);
  }

  let inputImage = body.image;
  let temporaryStoragePath: string | undefined;
  if (body.image.startsWith('data:')) {
    try {
      const uploaded = await uploadDataUrl(body.image, supabaseUrl, serviceKey);
      inputImage = uploaded.imageUrl;
      temporaryStoragePath = uploaded.storagePath;
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : 'Could not prepare the source image.';
      return jsonResponse({ error: message }, 500);
    }
  } else {
    try {
      const url = new URL(body.image);
      if (url.protocol !== 'https:') return jsonResponse({ error: 'Room image URL must use HTTPS.' }, 400);
    } catch {
      return jsonResponse({ error: 'Room image URL is invalid.' }, 400);
    }
  }

  const prompt = [
    `Edit the supplied photograph of the user's actual ${body.roomType}.`,
    `Create a photorealistic ${body.style} interior redesign with ${body.color} colors, ${body.luxury} finish, ${body.origin} influences, and furnishings appropriate to a ${body.budget} budget.`,
    'This is a constrained image-to-image renovation, not a new-room generation.',
    'Preserve the exact existing room identity, camera position, camera angle, perspective, framing, proportions, walls, corners, ceiling height, doors, windows, pillars, openings, and all permanent architectural features in their original positions.',
    'Do not add, remove, resize, move, or reshape any architectural feature. Do not change the room layout or viewpoint.',
    'Only redesign movable furniture, wall finish, curtains, lighting fixtures, flooring finish, textiles, artwork, and decor. Keep all changes realistic and fitted to the existing room.',
    'Return one photorealistic image from the same viewpoint as the input photograph.',
  ].join(' ');

  try {
    const imageUrl = await createPrediction(inputImage, prompt, replicateToken);
    return jsonResponse({ imageUrl });
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : 'Image generation failed.';
    return jsonResponse({ error: message }, 502);
  } finally {
    if (temporaryStoragePath) {
      await removeTemporaryImage(supabaseUrl, serviceKey, temporaryStoragePath);
    }
  }
});
