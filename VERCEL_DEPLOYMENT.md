# Vercel Deployment Setup for LynkSurf

## Overview
This guide walks you through deploying a Vercel serverless function to proxy Groq API requests, keeping your API key secure on the backend.

---

## Step 1: Set Environment Variables in Vercel

### Via Vercel Dashboard:
1. Go to your Vercel project → **Settings** → **Environment Variables**
2. Add the following variables:

| Variable Name | Value | Notes |
|---|---|---|
| `GROQ_API_KEY` | Your new Groq API key | **Rotate your old key first** (the one in content.js is compromised) |
| `BACKEND_CLIENT_KEY` | Random 32+ char string | e.g., `sk_ext_abc123xyz789...` |
| `GROQ_API_ENDPOINT` | `https://api.groq.com/openai/v1/chat/completions` | Optional (defaults to this) |

### Via Vercel CLI:
```bash
npm i -g vercel
vercel login
vercel env add GROQ_API_KEY production
vercel env add BACKEND_CLIENT_KEY production
# Follow prompts to enter values
```

---

## Step 2: Update Content Script Configuration

Edit `/content.js` lines 8-9:

```javascript
const BACKEND_AI_ENDPOINT = 'https://your-vercel-app.vercel.app/api/groq/chat';
const BACKEND_CLIENT_KEY = 'paste-backend-client-key-here';
```

Replace:
- `your-vercel-app` with your actual Vercel project name
- `paste-backend-client-key-here` with the same key you set in Vercel env

---

## Step 3: Test Locally (Optional)

```bash
cd /Users/abhinavamrute/ChromeExtenstion\ Proj/linksage
vercel dev
```

This runs the serverless function locally. Test with:
```bash
curl -X POST http://localhost:3000/api/groq/chat \
  -H "Content-Type: application/json" \
  -H "x-extension-key: your-backend-client-key" \
  -d '{"model":"llama-3.3-70b-versatile","messages":[{"role":"user","content":"Hello"}]}'
```

---

## Step 4: Deploy to Vercel

```bash
cd /Users/abhinavamrute/ChromeExtenstion\ Proj/linksage
vercel --prod
```

After deployment, you'll get a URL like: `https://your-project.vercel.app`

---

## Step 5: Update Extension & Load

1. Update `BACKEND_AI_ENDPOINT` in `content.js` with your deployed URL
2. Load the extension in Chrome:
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the linksage folder
3. Test on LinkedIn (comment generation, post enhancement, profile analysis)

---

## Security Checklist

- [ ] **Rotate Groq API key immediately** — the old key in content.js is compromised
- [ ] **Set GROQ_API_KEY** in Vercel environment variables (new key)
- [ ] **Set BACKEND_CLIENT_KEY** in Vercel env and content.js (random 32+ char string)
- [ ] **Verify HTTPS** — Vercel provides HTTPS automatically
- [ ] **Monitor usage** — check Groq dashboard for unusual spikes
- [ ] **Test locally** with `vercel dev` before deploying to production
- [ ] **Verify extension works** — test all features after deployment

---

## API Endpoint Details

**Endpoint:** `POST /api/groq/chat`

**Request Headers:**
```
Content-Type: application/json
x-extension-key: <BACKEND_CLIENT_KEY>
```

**Request Body:**
```json
{
  "model": "llama-3.3-70b-versatile",
  "messages": [
    {"role": "system", "content": "..."},
    {"role": "user", "content": "..."}
  ],
  "temperature": 0.7,
  "max_tokens": 100,
  "top_p": 0.9
}
```

**Response:**
```json
{
  "choices": [
    {
      "message": {
        "content": "Generated response..."
      }
    }
  ]
}
```

---

## Troubleshooting

### 401 Unauthorized
- Check `x-extension-key` header matches `BACKEND_CLIENT_KEY` in Vercel env
- Verify `BACKEND_CLIENT_KEY` is set in both Vercel and content.js

### 500 Internal Server Error
- Check `GROQ_API_KEY` is set in Vercel environment variables
- Verify Groq API key is valid (not expired or revoked)
- Check Vercel logs: `vercel logs`

### Extension not calling backend
- Verify `BACKEND_AI_ENDPOINT` URL is correct in content.js
- Check browser console for fetch errors
- Ensure extension is reloaded after changes

### Rate limiting
- Groq API has rate limits; monitor usage in Groq dashboard
- Consider implementing per-user quotas if extension is widely used

---

## Files Changed

- **Created:** `/api/groq/chat.js` — Vercel serverless function
- **Modified:** `/content.js` — Updated to use backend proxy instead of direct API calls
  - Removed hardcoded `GROQ_API_KEY`
  - Added `callBackendAI()` helper function
  - Updated all 6 API calls to use the backend proxy

---

## Next Steps (Optional)

1. **Add rate limiting** — Use Upstash Redis with Vercel for per-IP rate limiting
2. **Add logging** — Send request metadata to Sentry or Datadog
3. **Implement user auth** — Require login for stronger protection
4. **Monitor costs** — Set up billing alerts in Groq dashboard
