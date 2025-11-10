# 🚀 Quick Installation Guide

## Prerequisites

- Google Chrome browser
- That's it! No API key needed!

## Installation Steps

### 1️⃣ No API Key Required! 🎉

The extension is **pre-configured** with a working API key. You can start using it immediately after installation!

### 2️⃣ Load the Extension (1 minute)

1. Open Chrome and type `chrome://extensions/` in the address bar
2. Turn ON **"Developer mode"** (toggle switch in top-right corner)
3. Click **"Load unpacked"** button
4. Navigate to and select the `linksage` folder
5. You should see the LinkSage extension card appear

### 3️⃣ Customize Tone (Optional - 30 seconds)

1. Click the **LinkSage icon** (🧠) in your Chrome toolbar (top-right)
2. Choose your preferred comment tone:
   - **Professional** - Business-appropriate (default)
   - **Friendly** - Warm and approachable
   - **Thoughtful** - Insightful and reflective
3. Click **"Save Settings"**
4. Wait for the success message ✓

**Note:** This step is optional! The extension works immediately with the default Professional tone.

### 4️⃣ Test It Out! (1 minute)

1. Go to [LinkedIn.com](https://www.linkedin.com)
2. Scroll to any post in your feed
3. Click the **comment box** below the post
4. Look for the blue **"✨ Auto Draft"** button
5. Click it and watch the magic happen! 🎉

## ✅ Verification Checklist

- [ ] Extension appears in `chrome://extensions/`
- [ ] LinkSage icon visible in Chrome toolbar
- [ ] API key saved successfully
- [ ] LinkedIn page loads normally
- [ ] "✨ Auto Draft" button appears when clicking comment boxes
- [ ] Generated comments appear in the comment box

## ⚠️ Common Issues

### Button Not Showing?

**Quick Fixes:**
1. **Reload the extension**: Go to `chrome://extensions/` → Find LinkSage → Click refresh icon (🔄)
2. **Hard refresh LinkedIn**: Press `Cmd + Shift + R` (Mac) or `Ctrl + Shift + F5` (Windows)
3. **Click inside the comment box**: Make sure you click directly in the text area
4. **Wait 2-3 seconds**: The button may take a moment to appear

**Check Console Logs:**
1. Press `F12` to open Developer Tools
2. Click the **Console** tab
3. Look for messages like: `🧠 LinkSage: Found X textbox(es)`
4. If you see `Found 0 textbox(es)`, try clicking the comment box again

**Still not working?** See the detailed [TROUBLESHOOTING.md](TROUBLESHOOTING.md) guide

### API Error?

- Verify your API key is **correct** (starts with `gsk_`, no extra spaces)
- Check you have **API quota** at [Groq Console](https://console.groq.com/)
- Make sure you're **connected to the internet**
- Try using the pre-configured API key first

### Extension Not Loading?

- Make sure you selected the **`linksage` folder** (not a parent folder)
- Check that all files are present (manifest.json, content.js, etc.)
- Try **removing and re-adding** the extension

## 🎯 Usage Tips

1. **Review Before Posting**: Always read the generated comment before posting
2. **Edit as Needed**: Feel free to modify the AI-generated text
3. **Try Different Tones**: Experiment with Professional, Friendly, and Thoughtful tones
4. **Be Authentic**: Use the AI as a starting point, add your personal touch

## 🔒 Privacy Note

- Your API key stays **local** in your browser
- No data is stored on any server
- Only post content is sent to Gemini API for comment generation
- No tracking or analytics

## 📞 Need Help?

1. Open Chrome DevTools (F12)
2. Go to the **Console** tab
3. Look for messages starting with `🧠 LinkSage:`
4. Check for any error messages

---

**Enjoy smarter LinkedIn engagement! 🧠✨**
