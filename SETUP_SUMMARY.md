# LynkSurf Vercel Backend Setup — Summary

## What Was Done ✅

Your extension has been updated to use a **secure backend proxy** instead of exposing your Groq API key directly in the extension code.

### Architecture Change

```
BEFORE (Insecure):
┌─────────────────────┐
│  Chrome Extension   │
│  (hardcoded API key)│ ──→ Groq API
└─────────────────────┘
   ❌ API key exposed in code

AFTER (Secure):
┌─────────────────────┐
│  Chrome Extension   │
│  (no API key)       │ ──→ Vercel Serverless ──→ Groq API
└─────────────────────┘                  ✅ API key hidden
```

---

## Files Created

### 1. `/api/groq/chat.js` (Vercel Serverless Function)
- Proxies requests from extension to Groq API
- Validates extension key (`x-extension-key` header)
- Caps max_tokens at 800 to prevent abuse
- Handles CORS for Chrome extension requests

### 2. `VERCEL_DEPLOYMENT.md` (Detailed Guide)
- Step-by-step deployment instructions
- Environment variable setup
- Local testing with `vercel dev`
- Troubleshooting guide

### 3. `DEPLOYMENT_CHECKLIST.md` (Quick Reference)
- 🔴 Urgent: API key rotation steps
- 5-step deployment process
- Security verification checklist
- Quick troubleshooting

---

## Files Modified

### `/content.js` (Extension Code)
**Removed:**
- Hardcoded `GROQ_API_KEY` (line 9 — **COMPROMISED**)
- Direct calls to `https://api.groq.com/...`

**Added:**
- `BACKEND_AI_ENDPOINT` configuration (line 8)
- `BACKEND_CLIENT_KEY` configuration (line 9)
- `callBackendAI()` helper function (lines 18-38)

**Updated:**
- 6 API calls now use `callBackendAI()` instead of direct fetch:
  1. `generateComment()` — Auto Draft feature
  2. `enhanceCommentWithAI()` — Comment Enhancer
  3. `enhancePostWithAI()` — Post Enhancer
  4. `generatePostWithAI()` — Post Generator
  5. `generateAISummary()` — Profile Analyzer
  6. `generateProfileAnalysis()` — Profile Analyzer

---

## What You Need to Do Now

### 🔴 URGENT (Do First)

**Rotate your Groq API key immediately** — the old key is exposed in git history.

1. Go to [Groq Console](https://console.groq.com)
2. Delete the old key: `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`
3. Create a new API key
4. Save it (you'll need it in Step 2 below)

### Step 1: Set Vercel Environment Variables

Go to [vercel.com](https://vercel.com) → Your Project → Settings → Environment Variables

Add three variables:

| Name | Value | Notes |
|------|-------|-------|
| `GROQ_API_KEY` | `<your-new-groq-key>` | From step above |
| `BACKEND_CLIENT_KEY` | `sk_ext_abc123...` | Random 32+ char string |
| `GROQ_API_ENDPOINT` | `https://api.groq.com/openai/v1/chat/completions` | Optional |

**Generate a random key:**
```bash
# On Mac/Linux:
openssl rand -hex 32
# Output: a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6
```

### Step 2: Update content.js

Edit lines 8-9 in `/content.js`:

```javascript
const BACKEND_AI_ENDPOINT = 'https://your-vercel-project.vercel.app/api/groq/chat';
const BACKEND_CLIENT_KEY = 'sk_ext_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6';
```

Replace:
- `your-vercel-project` with your actual Vercel project name
- `sk_ext_...` with the same key from Step 1

### Step 3: Deploy to Vercel

```bash
cd /Users/abhinavamrute/ChromeExtenstion\ Proj/linksage
vercel --prod
```

After deployment, you'll see: `✓ Production: https://your-project.vercel.app`

### Step 4: Load Extension in Chrome

1. Go to `chrome://extensions/`
2. Enable "Developer mode" (top right)
3. Click "Load unpacked"
4. Select `/Users/abhinavamrute/ChromeExtenstion Proj/linksage`

### Step 5: Test

1. Go to any LinkedIn post
2. Click **✨ Auto Draft** → should generate a comment
3. Click **🚀 Enhance** → should enhance existing comment
4. Try **Post Enhancer** on a share box
5. Try **Profile Analyzer** on a profile page

---

## Security Improvements

| Aspect | Before | After |
|--------|--------|-------|
| **API Key Location** | Hardcoded in extension | Server environment variable |
| **Key Exposure** | Public (in code) | Hidden (backend only) |
| **Request Validation** | None | x-extension-key header |
| **Token Abuse** | Unlimited | Capped at 800 tokens |
| **CORS** | Not configured | Properly configured |

---

## Key Endpoints

**Extension → Backend:**
```
POST https://your-vercel-project.vercel.app/api/groq/chat
Headers:
  Content-Type: application/json
  x-extension-key: sk_ext_...
Body:
  {
    "model": "llama-3.3-70b-versatile",
    "messages": [...],
    "temperature": 0.7,
    "max_tokens": 100
  }
```

**Backend → Groq:**
```
POST https://api.groq.com/openai/v1/chat/completions
Headers:
  Authorization: Bearer <GROQ_API_KEY>
  Content-Type: application/json
```

---

## Troubleshooting Quick Links

- **Extension not working?** → Check `BACKEND_AI_ENDPOINT` URL in `content.js`
- **401 Unauthorized?** → Verify `BACKEND_CLIENT_KEY` matches in Vercel and `content.js`
- **500 Server Error?** → Check `GROQ_API_KEY` is set in Vercel env
- **More help?** → See `VERCEL_DEPLOYMENT.md` or `DEPLOYMENT_CHECKLIST.md`

---

## Files Reference

| File | Purpose | Status |
|------|---------|--------|
| `/api/groq/chat.js` | Vercel serverless proxy | ✅ Created |
| `/content.js` | Extension code | ✅ Updated |
| `VERCEL_DEPLOYMENT.md` | Detailed guide | ✅ Created |
| `DEPLOYMENT_CHECKLIST.md` | Quick checklist | ✅ Created |
| `SETUP_SUMMARY.md` | This file | ✅ Created |

---

## Next Steps

1. **Rotate API key** (5 min) — Delete old key, create new one
2. **Set Vercel env vars** (5 min) — Add GROQ_API_KEY and BACKEND_CLIENT_KEY
3. **Update content.js** (2 min) — Already done, just update URLs
4. **Deploy** (2 min) — Run `vercel --prod`
5. **Test** (5 min) — Load extension and test all features

**Total time: ~20 minutes**

---

**Ready to deploy?** Start with the `DEPLOYMENT_CHECKLIST.md` for step-by-step instructions.
