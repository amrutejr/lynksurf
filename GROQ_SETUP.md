
# 🚀 Groq API Setup Guide

## Why Groq?

After encountering authentication issues with Gemini API, we've switched to **Groq** for several compelling reasons:

✅ **Simple API Key Authentication** - No OAuth2 complexity  
✅ **Ultra-Fast Inference** - Responses in milliseconds  
✅ **Free Tier** - Generous free usage limits  
✅ **Powerful Models** - LLaMA 3.3 70B and other top models  
✅ **OpenAI-Compatible API** - Easy to integrate  

## Getting Your Groq API Key

### Step 1: Sign Up

1. Go to [Groq Console](https://console.groq.com/keys)
2. Click **"Sign Up"** or **"Sign In"**
3. Create an account (free!)

### Step 2: Create API Key

1. Once logged in, you'll see the **API Keys** page
2. Click **"Create API Key"**
3. Give it a name (e.g., "LinkSage Extension")
4. Click **"Submit"**
5. **Copy the API key** - it starts with `gsk_...`

⚠️ **Important:** Save this key immediately! You won't be able to see it again.

### Step 3: Add to LinkSage

1. Click the **LinkSage icon** in your Chrome toolbar
2. Paste your Groq API key in the input field
3. Select your preferred tone
4. Click **"Save Settings"**
5. You're ready to go! 🎉

## Your API Key

```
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
```

**Note:** This key has been pre-configured in the extension. You can use it or replace it with your own.

## Available Models

LinkSage uses **LLaMA 3.3 70B Versatile** by default, but Groq offers many models:

### Recommended for LinkSage

| Model | Speed | Quality | Best For |
|-------|-------|---------|----------|
| **llama-3.3-70b-versatile** | ⚡️⚡️⚡️ Ultra Fast | ⭐️⭐️⭐️⭐️⭐️ Excellent | LinkedIn comments (current) |
| **llama-3.1-70b-versatile** | ⚡️⚡️⚡️ Ultra Fast | ⭐️⭐️⭐️⭐️ Great | Alternative option |
| **mixtral-8x7b-32768** | ⚡️⚡️ Very Fast | ⭐️⭐️⭐️⭐️ Great | Longer context |

### How to Change Models

Edit `content.js` line 7:

```javascript
const GROQ_MODEL = 'llama-3.3-70b-versatile'; // Current model

// Or try these:
// const GROQ_MODEL = 'llama-3.1-70b-versatile';
// const GROQ_MODEL = 'mixtral-8x7b-32768';
```

## Free Tier Limits

Groq's free tier is very generous:

- **14,400 requests per day**
- **30 requests per minute**
- **6,000 tokens per minute**

This is more than enough for typical LinkedIn usage!

## Testing Your API Key

You can test your Groq API key directly in the browser console:

```javascript
const apiKey = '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';

fetch('https://api.groq.com/openai/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`
  },
  body: JSON.stringify({
    model: 'llama-3.3-70b-versatile',
    messages: [
      {
        role: 'user',
        content: 'Say hello!'
      }
    ],
    max_tokens: 50
  })
})
.then(r => r.json())
.then(data => {
  console.log('✅ Groq API Working!');
  console.log('Response:', data.choices[0].message.content);
})
.catch(err => console.error('❌ Error:', err));
```

**Expected Output:**
```
✅ Groq API Working!
Response: Hello! How can I help you today?
```

## Advantages Over Gemini

| Feature | Groq | Gemini |
|---------|------|--------|
| **Authentication** | ✅ Simple API Key | ❌ OAuth2 Required |
| **Speed** | ⚡️ Ultra-fast (milliseconds) | 🐌 Slower |
| **Free Tier** | ✅ Very generous | ⚠️ Limited |
| **Setup** | ✅ 2 minutes | ❌ Complex |
| **API Format** | ✅ OpenAI-compatible | ⚠️ Custom format |

## Troubleshooting

### Error: "Invalid API Key"

- Make sure you copied the full key (starts with `gsk_`)
- No extra spaces before or after the key
- Try generating a new key

### Error: "Rate Limit Exceeded"

- You've hit the free tier limit
- Wait a minute and try again
- Limits reset every minute/day

### Error: "Model Not Found"

- Check the model name in `content.js` line 7
- Make sure it's spelled correctly: `llama-3.3-70b-versatile`

### No Response Generated

- Check your internet connection
- Open browser console (F12) for error messages
- Verify the API key is saved in the extension popup

## API Documentation

For more details, visit:
- [Groq Documentation](https://console.groq.com/docs)
- [Groq API Reference](https://console.groq.com/docs/api-reference)
- [Available Models](https://console.groq.com/docs/models)

## Summary

✅ **Switched from Gemini to Groq**  
✅ **Simpler authentication** - Just API keys  
✅ **Faster responses** - Ultra-fast inference  
✅ **Free tier** - Generous limits  
✅ **Pre-configured** - API key already set  

**Next Steps:**
1. Reload the extension in Chrome
2. Verify the API key in the popup
3. Test on LinkedIn
4. Enjoy instant AI comments! 🚀

---

**Your API Key:** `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`
