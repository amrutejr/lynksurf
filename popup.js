/**
 * LinkSage Popup Script
 * Handles API key and settings management
 */

// Load saved settings when popup opens
document.addEventListener('DOMContentLoaded', loadSettings);

// Save button click handler
document.getElementById('saveBtn').addEventListener('click', saveSettings);

/**
 * Load saved tone from chrome.storage.local
 */
function loadSettings() {
  chrome.storage.local.get(['commentTone', 'userPersona'], (result) => {
    if (result.commentTone) {
      document.getElementById('tone').value = result.commentTone;
    }
    if (result.userPersona) {
      document.getElementById('persona').value = result.userPersona;
    }
  });
}

/**
 * Save tone preference to chrome.storage.local
 */
function saveSettings() {
  const tone = document.getElementById('tone').value;
  const persona = document.getElementById('persona').value;
  const statusDiv = document.getElementById('status');

  // Save to storage
  chrome.storage.local.set(
    {
      commentTone: tone,
      userPersona: persona
    },
    () => {
      if (chrome.runtime.lastError) {
        showStatus('Error saving settings: ' + chrome.runtime.lastError.message, 'error');
      } else {
        showStatus('Settings saved successfully! ✓', 'success');
        
        // Hide status after 3 seconds
        setTimeout(() => {
          statusDiv.style.display = 'none';
        }, 3000);
      }
    }
  );
}

/**
 * Display status message to user
 * @param {string} message - Message to display
 * @param {string} type - 'success' or 'error'
 */
function showStatus(message, type) {
  const statusDiv = document.getElementById('status');
  statusDiv.textContent = message;
  statusDiv.className = `status ${type}`;
  statusDiv.style.display = 'block';
}
