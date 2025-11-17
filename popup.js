/**
 * LynkSurf Popup Script
 * Handles tab navigation, tone selection, and post enhancement
 */

let selectedTone = 'professional';

// Initialize when popup opens
document.addEventListener('DOMContentLoaded', () => {
  initializeTabs();
  initializeToneCards();
  initializeButtons();
  loadSettings();
  loadProfiles();
});

/**
 * Initialize tab switching functionality
 */
function initializeTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabName = btn.getAttribute('data-tab');
      
      // Remove active class from all tabs and panes
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));
      
      // Add active class to clicked tab and corresponding pane
      btn.classList.add('active');
      document.getElementById(`${tabName}-tab`).classList.add('active');
    });
  });
}

/**
 * Initialize tone card selection
 */
function initializeToneCards() {
  const toneCards = document.querySelectorAll('.tone-card');
  
  toneCards.forEach(card => {
    card.addEventListener('click', () => {
      // Remove selected class from all cards
      toneCards.forEach(c => c.classList.remove('selected'));
      
      // Add selected class to clicked card
      card.classList.add('selected');
      selectedTone = card.getAttribute('data-tone');
      
      // Save to storage
      chrome.storage.local.set({ selectedTone });
    });
  });
}

/**
 * Initialize button event listeners
 */
function initializeButtons() {
  const closeBtn = document.getElementById('closeBtn');
  const saveBtn = document.getElementById('enhanceBtn');

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      window.close();
    });
  }

  if (saveBtn) {
    saveBtn.addEventListener('click', saveChanges);
  }
}

/**
 * Load saved settings from chrome.storage.local
 */
function loadSettings() {
  chrome.storage.local.get(['selectedTone'], (result) => {
    if (result.selectedTone) {
      selectedTone = result.selectedTone;
      const card = document.querySelector(`[data-tone="${selectedTone}"]`);
      if (card) {
        card.classList.add('selected');
      }
    } else {
      // Default to professional
      const card = document.querySelector('[data-tone="professional"]');
      if (card) {
        card.classList.add('selected');
      }
    }
  });
}

/**
 * Save the selected tone changes
 */
function saveChanges() {
  const saveBtn = document.getElementById('enhanceBtn');
  saveBtn.disabled = true;
  saveBtn.innerHTML = '<span class="btn-icon">✨</span><span>Saving...</span>';

  // Save the selected tone to storage
  chrome.storage.local.set({ selectedTone }, () => {
    saveBtn.disabled = false;
    saveBtn.innerHTML = '<span class="btn-icon">✨</span><span>Save Changes</span>';
    
    // Show confirmation
    alert('Changes saved successfully!');
  });
}

/**
 * Load profiles from storage and display in table
 */
function loadProfiles() {
  chrome.storage.local.get(['savedProfiles'], (result) => {
    const profiles = result.savedProfiles || [];
    displayProfiles(profiles);
  });
}

/**
 * Display profiles in the table
 */
function displayProfiles(profiles) {
  const tableBody = document.getElementById('profilesTableBody');
  
  if (!profiles || profiles.length === 0) {
    tableBody.innerHTML = '<tr class="empty-row"><td colspan="3">No profiles saved yet</td></tr>';
    return;
  }

  tableBody.innerHTML = profiles.map((profile, index) => `
    <tr data-index="${index}">
      <td class="profile-name-cell">
        <span class="profile-name-text">${escapeHtml(profile.name)}</span>
      </td>
      <td class="profile-email-cell">
        <span class="profile-email-text">${escapeHtml(profile.email)}</span>
      </td>
      <td>
        <div class="profile-actions">
          <button class="action-btn edit-btn" onclick="editProfile(${index})">Edit</button>
          <button class="action-btn delete-btn" onclick="deleteProfile(${index})">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

/**
 * Edit a profile
 */
function editProfile(index) {
  chrome.storage.local.get(['savedProfiles'], (result) => {
    const profiles = result.savedProfiles || [];
    const profile = profiles[index];
    
    const row = document.querySelector(`tr[data-index="${index}"]`);
    const nameCell = row.querySelector('.profile-name-cell');
    const emailCell = row.querySelector('.profile-email-cell');
    const actionsCell = row.querySelector('td:last-child');

    // Replace text with input fields
    nameCell.innerHTML = `<input type="text" class="profile-name-input" value="${escapeHtml(profile.name)}">`;
    emailCell.innerHTML = `<input type="email" class="profile-email-input" value="${escapeHtml(profile.email)}">`;
    actionsCell.innerHTML = `
      <div class="profile-actions">
        <button class="action-btn save-btn" onclick="saveProfile(${index})">Save</button>
        <button class="action-btn cancel-btn" onclick="cancelEdit(${index})">Cancel</button>
      </div>
    `;
  });
}

/**
 * Save edited profile
 */
function saveProfile(index) {
  const row = document.querySelector(`tr[data-index="${index}"]`);
  const newName = row.querySelector('.profile-name-input').value.trim();
  const newEmail = row.querySelector('.profile-email-input').value.trim();

  if (!newName || !newEmail) {
    alert('Please fill in all fields');
    return;
  }

  chrome.storage.local.get(['savedProfiles'], (result) => {
    const profiles = result.savedProfiles || [];
    profiles[index] = { name: newName, email: newEmail };
    
    chrome.storage.local.set({ savedProfiles: profiles }, () => {
      loadProfiles();
    });
  });
}

/**
 * Cancel editing a profile
 */
function cancelEdit(index) {
  loadProfiles();
}

/**
 * Delete a profile
 */
function deleteProfile(index) {
  if (confirm('Are you sure you want to delete this profile?')) {
    chrome.storage.local.get(['savedProfiles'], (result) => {
      const profiles = result.savedProfiles || [];
      profiles.splice(index, 1);
      
      chrome.storage.local.set({ savedProfiles: profiles }, () => {
        loadProfiles();
      });
    });
  }
}

/**
 * Escape HTML special characters
 */
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

/**
 * Add a new profile (called from content script when Save Profile is clicked)
 */
function addProfile(name, email) {
  chrome.storage.local.get(['savedProfiles'], (result) => {
    const profiles = result.savedProfiles || [];
    
    // Check if profile already exists
    const exists = profiles.some(p => p.email === email);
    if (exists) {
      console.log('Profile already exists');
      return;
    }

    profiles.push({ name, email });
    chrome.storage.local.set({ savedProfiles: profiles }, () => {
      loadProfiles();
    });
  });
}
