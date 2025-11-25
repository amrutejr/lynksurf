# LynkSurf Vercel Deployment Checklist

## ✅ Completed Tasks

- [x] Created Vercel serverless function at `/api/groq/chat.js`
- [x] Updated `content.js` to use backend proxy
  - [x] Removed hardcoded `GROQ_API_KEY` (line 9 was compromised)
  - [x] Added `callBackendAI()` helper function
  - [x] Updated all 6 API calls to use backend proxy:
    - `generateComment()` 
    - `enhanceCommentWithAI()`
    - `enhancePostWithAI()`
    - `generatePostWithAI()`
    - `generateAISummary()`
    - `generateProfileAnalysis()`

---

## 🔴 URGENT: Rotate API Key

**Your Groq API key is exposed in the git history!**

1. Go to [Groq Console](https://console.groq.com)
2. Delete the old key: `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`
3. Create a new API key
4. Save it somewhere safe (you'll need it in Step 2 below)

---

## 📋 Deployment Steps (Do These Now)

### Step 1: Set Environment Variables in Vercel

**Option A: Via Vercel Dashboard**
1. Go to [vercel.com](https://vercel.com) → Your Project → Settings → Environment Variables
2. Add three variables:
   - **Name:** `GROQ_API_KEY` | **Value:** `<your-new-groq-key>`
   - **Name:** `BACKEND_CLIENT_KEY` | **Value:** `<random-32-char-string>` (e.g., `sk_ext_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)
   - **Name:** `GROQ_API_ENDPOINT` | **Value:** `https://api.groq.com/openai/v1/chat/completions` (optional)
3. Select "Production" for all
4. Save

**Option B: Via Vercel CLI**
```bash
npm i -g vercel
vercel login
vercel env add GROQ_API_KEY production
vercel env add BACKEND_CLIENT_KEY production
# Follow prompts
```

### Step 2: Update Content Script

Edit `/content.js` lines 8-9:

```javascript
const BACKEND_AI_ENDPOINT = 'https://your-vercel-project-name.vercel.app/api/groq/chat';
const BACKEND_CLIENT_KEY = 'sk_ext_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6'; // Same as Vercel env
```

Replace:
- `your-vercel-project-name` with your actual Vercel project name
- `sk_ext_...` with the same `BACKEND_CLIENT_KEY` you set in Vercel

### Step 3: Deploy to Vercel

```bash
cd /Users/abhinavamrute/ChromeExtenstion\ Proj/linksage
vercel --prod
```

After deployment, note your URL: `https://your-project.vercel.app`

### Step 4: Load Extension in Chrome

1. Go to `chrome://extensions/`
2. Enable "Developer mode" (top right)
3. Click "Load unpacked"
4. Select the `/Users/abhinavamrute/ChromeExtenstion Proj/linksage` folder
5. The extension should appear in your extensions list

### Step 5: Test on LinkedIn

1. Go to any LinkedIn post with comments
2. Click the **✨ Auto Draft** button → should generate a comment
3. Click the **🚀 Enhance** button → should enhance existing comment
4. Try **Post Enhancer** on a share box
5. Try **Profile Analyzer** on a profile page

---

## 🔐 Security Checklist

- [ ] Old Groq API key rotated (deleted from Groq dashboard)
- [ ] New `GROQ_API_KEY` set in Vercel environment variables
- [ ] `BACKEND_CLIENT_KEY` set in Vercel environment variables (random 32+ char)
- [ ] `BACKEND_CLIENT_KEY` updated in `content.js` (same value)
- [ ] `BACKEND_AI_ENDPOINT` updated in `content.js` with deployed Vercel URL
- [ ] Extension loaded in Chrome (unpacked)
- [ ] All features tested on LinkedIn
- [ ] Groq dashboard monitored for unusual usage spikes

---

## 📊 What Changed

| File | Change | Reason |
|------|--------|--------|
| `/api/groq/chat.js` | **Created** | Vercel serverless proxy function |
| `/content.js` | Removed hardcoded API key | Security: key was exposed |
| `/content.js` | Added `callBackendAI()` helper | Centralized backend calls |
| `/content.js` | Updated 6 API calls | Use backend proxy instead of direct Groq |

---

## 🆘 Troubleshooting

**Extension not working after deployment?**
- [ ] Check `BACKEND_AI_ENDPOINT` URL is correct in `content.js`
- [ ] Verify `BACKEND_CLIENT_KEY` matches in both Vercel and `content.js`
- [ ] Reload extension in Chrome (`chrome://extensions/`)
- [ ] Check browser console for fetch errors (F12 → Console)
- [ ] Check Vercel logs: `vercel logs`

**401 Unauthorized errors?**
- [ ] Verify `x-extension-key` header is being sent (check Network tab in DevTools)
- [ ] Confirm `BACKEND_CLIENT_KEY` in Vercel env matches `content.js`

**500 Internal Server Error?**
- [ ] Check `GROQ_API_KEY` is set in Vercel env
- [ ] Verify Groq API key is valid (not expired)
- [ ] Check Vercel logs for details

---

## 📝 Files to Review

- **New:** `/api/groq/chat.js` — Vercel serverless function
- **Modified:** `/content.js` — Backend proxy integration
- **Reference:** `VERCEL_DEPLOYMENT.md` — Detailed deployment guide

---

## ⏱️ Estimated Time

- Rotate API key: **5 min**
- Set Vercel env vars: **5 min**
- Update content.js: **2 min** (already done)
- Deploy to Vercel: **2 min**
- Test on LinkedIn: **5 min**

**Total: ~20 minutes**

---

## ✨ After Deployment

Once everything is working:

1. **Monitor usage** — Check Groq dashboard weekly for spikes
2. **Optional: Add rate limiting** — Use Upstash Redis for per-IP limits
3. **Optional: Add logging** — Send errors to Sentry or Datadog
4. **Optional: Implement auth** — Require user login for stronger protection

---

**Questions?** Check `VERCEL_DEPLOYMENT.md` for detailed instructions.
