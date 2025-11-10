# Profile Analyzer Feature Guide

## 🎯 Overview
The Profile Analyzer automatically extracts structured data from LinkedIn profiles for CRM enrichment.

## 📍 Button Location

### Primary Location (Inline)
The button tries to inject next to the "Message" and "More" buttons using these selectors:
- `.pv-top-card-v2-ctas`
- `.pvs-profile-actions`
- `.pv-top-card--list`
- `.artdeco-card .pv-top-card__cta-container`
- `section.artdeco-card .ph5 .pv-top-card-v2-ctas`
- `.scaffold-layout__main section:first-child .pv-top-card-v2-ctas`

### Fallback Location (Floating)
If the standard location is not found, a **floating button appears in the bottom-right corner** of the page.

## 🚀 How to Use

1. **Navigate** to any LinkedIn profile: `https://www.linkedin.com/in/username`
2. **Wait** 2-3 seconds for the button to appear
3. **Click** the "🧠 Analyze Profile" button
4. **View** the extracted data in the overlay modal
5. **Copy JSON** to clipboard or export to CRM

## 📊 Extracted Data

```json
{
  "Name": "John Doe",
  "Current Role": "Software Engineer at Google",
  "Headline": "Software Engineer | AI Enthusiast",
  "Skills": ["JavaScript", "Python", "React"],
  "Interests": [],
  "Experience": [
    {
      "role": "Software Engineer",
      "company": "Google",
      "duration": "2020 - Present"
    }
  ],
  "Education": [
    {
      "school": "Stanford University",
      "degree": "BS Computer Science"
    }
  ],
  "Accomplishments": [],
  "Location": "San Francisco, CA",
  "Contact Info": {
    "Email": [
      {"value": "john.doe@google.com", "confidence": "Medium"},
      {"value": "john@google.com", "confidence": "Low"}
    ],
    "Phone": [],
    "Company Website": "https://google.com"
  },
  "Summary": "Passionate about building scalable systems..."
}
```

## 🔍 Contact Inference

### Email Patterns
When no direct email is found, the system generates likely patterns:
1. `firstname.lastname@domain.com` (Medium confidence)
2. `firstname@domain.com` (Low confidence)
3. `f.lastname@domain.com` (Low confidence)

### Confidence Levels
- **High**: Found directly on profile
- **Medium**: Pattern-based inference with company domain
- **Low**: Educated guess

## 🐛 Troubleshooting

### Button Not Appearing
1. **Check URL**: Must be `linkedin.com/in/username`
2. **Open Console** (F12): Look for debug logs starting with "🧠 LinkSage:"
3. **Reload Extension**: Go to `chrome://extensions/` and click refresh
4. **Wait Longer**: Button checks every 3 seconds
5. **Look for Floating Button**: Bottom-right corner if inline injection fails

### Console Logs to Check
```
🧠 LinkSage: Initialized on LinkedIn
🧠 LinkSage: Attempting to inject Profile Analyzer button
🧠 LinkSage: Found actions section with selector: .pv-top-card-v2-ctas
🧠 LinkSage: Profile Analyzer button injected successfully ✓
```

### If You See "Could not find profile actions section"
The floating button will appear in the bottom-right corner instead.

## 🔧 Technical Details

- **Detection**: MutationObserver + 3-second polling
- **Extraction**: DOM scraping with multiple selector fallbacks
- **Contact Modal**: Programmatically clicks contact info button
- **Email Inference**: Pattern matching with known company domains
- **UI**: Fixed overlay modal with JSON display

## 📝 Notes

- Works on public and connected profiles
- Some data may be limited based on LinkedIn privacy settings
- Email inference is probabilistic, not guaranteed
- Phone numbers extracted if publicly visible
