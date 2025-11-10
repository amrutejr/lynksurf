
# 🔧 LinkSage Troubleshooting Guide

## Issue: Auto Draft Button Not Appearing

### Quick Fixes (Try These First)

1. **Reload the Extension**
   - Go to `chrome://extensions/`
   - Find LinkSage
   - Click the refresh icon (🔄)
   - Refresh your LinkedIn page (F5)

2. **Hard Refresh LinkedIn**
   - Press `Cmd + Shift + R` (Mac) or `Ctrl + Shift + F5` (Windows)
   - This clears the cache and reloads the page

3. **Check Extension is Enabled**
   - Go to `chrome://extensions/`
   - Make sure LinkSage toggle is ON (blue)

### Debugging Steps

#### Step 1: Open Developer Console

1. On LinkedIn, press `F12` or `Cmd + Option + I` (Mac)
2. Click the **Console** tab
3. Look for messages starting with `🧠 LinkSage:`

#### Step 2: Check What You Should See

When you click a comment box, you should see logs like:

```
🧠 LinkSage: Initialized on LinkedIn
🧠 LinkSage: Found 3 textbox(es)
🧠 LinkSage: Box 1 - isCommentBox: true, isInFeed: true, isShareBox: false
🧠 LinkSage: Injecting button for box 1
🧠 LinkSage: Inserting after comment box
🧠 LinkSage: Button injected successfully ✓
```

#### Step 3: Diagnose the Issue

**If you see "Found 0 textbox(es)":**
- LinkedIn's structure might have changed
- Try clicking directly inside the comment input area
- Wait 2-3 seconds after clicking

**If you see "Found X textbox(es)" but no injection:**
- Check the `isCommentBox`, `isInFeed`, `isShareBox` values
- The detection logic might be filtering it out

**If you see "Button injected" but no button visible:**
- There might be a CSS conflict
- Try inspecting the page (right-click → Inspect)
- Look for elements with class `linksage-auto-draft-btn`

### Advanced Debugging

#### Test Button Injection Manually

1. Open Console on LinkedIn (F12)
2. Click a comment box
3. Run this command:

```javascript
// Check if content script is loaded
console.log('Testing LinkSage...');

// Find all textboxes
const boxes = document.querySelectorAll('div[role="textbox"][contenteditable="true"]');
console.log('Found textboxes:', boxes.length);

// Check for existing buttons
const buttons = document.querySelectorAll('.linksage-auto-draft-btn');
console.log('Found LinkSage buttons:', buttons.length);

// List all textboxes with details
boxes.forEach((box, i) => {
  console.log(`Box ${i + 1}:`, {
    ariaLabel: box.getAttribute('aria-label'),
    placeholder: box.getAttribute('data-placeholder'),
    closestComment: !!box.closest('.comments-comment-box'),
    closestFeed: !!box.closest('.feed-shared-update-v2')
  });
});
```

#### Force Button Injection

If the button still doesn't appear, try forcing it:

1. Open Console (F12)
2. Click a comment box
3. Run:

```javascript
// Get the focused element (should be the comment box)
const box = document.activeElement;
console.log('Active element:', box);

// Create and inject button manually
if (box && box.getAttribute('role') === 'textbox') {
  const button = document.createElement('button');
  button.className = 'linksage-auto-draft-btn';
  button.innerHTML = '✨ Auto Draft';
  button.style.cssText = 'background: #0073b1; color: white; border: none; border-radius: 16px; padding: 8px 16px; cursor: pointer; margin: 8px;';
  box.parentElement.appendChild(button);
  console.log('Button manually injected!');
}
```

### Common Issues & Solutions

#### Issue: LinkedIn Updated Their HTML Structure

**Solution:** The selectors in `content.js` might need updating.

Check the current LinkedIn comment box structure:
1. Right-click a comment box → Inspect
2. Look at the HTML structure
3. Note the class names and attributes
4. Update the selectors in `content.js` if needed

#### Issue: Extension Permissions

**Solution:** Make sure the extension has the right permissions.

1. Go to `chrome://extensions/`
2. Click "Details" on LinkSage
3. Scroll to "Site access"
4. Make sure it says "On linkedin.com" or "On all sites"

#### Issue: Content Script Not Loading

**Solution:** Check if the content script is injected.

1. Open LinkedIn
2. Press F12 → Console
3. Type: `console.log('Test')`
4. If console works, type: `document.querySelector('.linksage-auto-draft-btn')`
5. If it returns `null`, the script isn't running

**Fix:**
- Reload extension in `chrome://extensions/`
- Check manifest.json has correct `matches` pattern
- Ensure `content.js` has no syntax errors

#### Issue: Button Appears But Disappears Quickly

**Solution:** LinkedIn might be removing it dynamically.

The improved code now:
- Uses `z-index: 9999` to stay on top
- Adds `!important` to visibility
- Checks for existing buttons before injecting

### Still Not Working?

#### Option 1: Check Browser Console for Errors

Look for red error messages in the Console (F12). Common errors:

- **"Cannot read property of undefined"** → Script timing issue
- **"Permission denied"** → Extension permissions issue
- **"Failed to fetch"** → API key or network issue

#### Option 2: Verify File Contents

Make sure all files are present:

```bash
cd linksage
ls -la
```

You should see:
- manifest.json
- content.js
- popup.html
- popup.js
- styles.css
- icons/icon128.png

#### Option 3: Test on Different LinkedIn Pages

Try these different pages:
- LinkedIn Feed (homepage)
- A specific post (click "See more" on a post)
- Company page posts
- Profile posts

The button should work on all of them.

#### Option 4: Check for Conflicting Extensions

Other extensions might interfere:
1. Go to `chrome://extensions/`
2. Disable all other extensions temporarily
3. Refresh LinkedIn
4. Test if button appears

### Manual Testing Checklist

- [ ] Extension installed and enabled
- [ ] Extension reloaded after code changes
- [ ] LinkedIn page refreshed (hard refresh)
- [ ] Console shows "LinkSage: Initialized"
- [ ] Clicked inside a comment box
- [ ] Waited 2-3 seconds
- [ ] Console shows "Found X textbox(es)"
- [ ] Console shows "Button injected"
- [ ] Button visible on page
- [ ] Button clickable

### Report the Issue

If none of the above works, gather this info:

1. **Console logs** - Copy all messages starting with 🧠
2. **LinkedIn page URL** - Which page you're testing on
3. **Chrome version** - Go to `chrome://version/`
4. **Extension version** - Check manifest.json
5. **Screenshot** - Of the comment box area
6. **HTML structure** - Right-click comment box → Inspect → Copy HTML

### Quick Test Command

Run this in Console to test everything:

```javascript
// LinkSage Diagnostic
console.log('=== LinkSage Diagnostic ===');
console.log('Extension loaded:', typeof injectButtonsToCommentBoxes !== 'undefined');
console.log('Textboxes found:', document.querySelectorAll('div[role="textbox"]').length);
console.log('Buttons found:', document.querySelectorAll('.linksage-auto-draft-btn').length);
console.log('Content script CSS:', !!document.querySelector('style[data-linksage]'));

// Try to find comment boxes
const boxes = document.querySelectorAll('div[role="textbox"][contenteditable="true"]');
boxes.forEach((box, i) => {
  const info = {
    index: i + 1,
    visible: box.offsetParent !== null,
    ariaLabel: box.getAttribute('aria-label'),
    inFeed: !!box.closest('.feed-shared-update-v2'),
    inComments: !!box.closest('.comments-comment-box'),
    hasButton: !!box.parentElement?.querySelector('.linksage-auto-draft-btn')
  };
  console.log(`Box ${i + 1}:`, info);
});
```

---

**Need more help? Check the console logs and compare with the expected output above.**
