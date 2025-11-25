// api/groq/chat.js
// Vercel Serverless function — proxies requests to GROQ/OpenAI-style endpoint
// Make sure to set GROQ_API_KEY and BACKEND_CLIENT_KEY in Vercel env

export default async function handler(req, res) {
  // Allow only POST
  if (req.method === 'OPTIONS') {
    // CORS preflight response
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-extension-key');
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Basic incoming checks
    const BACKEND_CLIENT_KEY = process.env.BACKEND_CLIENT_KEY || '';
    const clientKey = req.headers['x-extension-key'] || '';

    if (BACKEND_CLIENT_KEY && clientKey !== BACKEND_CLIENT_KEY) {
      return jsonError(res, 401, 'Unauthorized: invalid extension key');
    }

    // Basic body validation
    const body = req.body;
    if (!body || !body.model || !Array.isArray(body.messages)) {
      return jsonError(res, 400, 'Invalid request body: expected { model, messages }');
    }

    // Whitelist model names if you want (optional)
    // const allowedModels = ['llama-3.3-70b-versatile', 'gpt-4o']; // example
    // if (!allowedModels.includes(body.model)) return jsonError(res, 400, 'Model not allowed');

    // Forward to Groq/OpenAI-like endpoint
    const GROQ_API_ENDPOINT = process.env.GROQ_API_ENDPOINT || 'https://api.groq.com/openai/v1/chat/completions';
    const GROQ_API_KEY = process.env.GROQ_API_KEY;
    if (!GROQ_API_KEY) return jsonError(res, 500, 'Server misconfigured: missing GROQ_API_KEY');

    // Build payload - restrict max tokens client can request to avoid abuse
    const safePayload = {
      model: body.model,
      messages: body.messages,
      temperature: Number(body.temperature ?? 0.7),
      max_tokens: Math.min(Number(body.max_tokens ?? 150), 800), // cap
      top_p: Number(body.top_p ?? 0.9),
      stream: false
    };

    const response = await fetch(GROQ_API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}` 
      },
      body: JSON.stringify(safePayload),
      // no-cache to keep logs fresh
    });

    const text = await response.text();

    // mirror status code and content-type
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-extension-key');

    // Try parse JSON
    try {
      const json = JSON.parse(text);
      return res.status(response.status).json(json);
    } catch {
      // raw text fallback
      res.status(response.status).send(text);
    }
  } catch (err) {
    console.error('Proxy error:', err);
    return jsonError(res, 500, 'Internal server error');
  }
}

function jsonError(res, status, message) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-extension-key');
  return res.status(status).json({ error: message });
}
