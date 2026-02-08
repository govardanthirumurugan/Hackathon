# Quick Start Guide

## Option 1: Open in Browser (Fastest - No Installation)

1. Go to the folder: `/Users/gova/Downloads/Hackathon/student-app-simple/`
2. Double-click `index.html`
3. Done! App opens in your browser

**Note:** All data saves locally in your browser. Works offline!

---

## Option 2: Use Vite Server (Better for Development)

### Step 1: Open Terminal
On Mac: Press `Cmd + Space`, type "Terminal", press Enter

### Step 2: Navigate to Project
```bash
cd "/Users/gova/Downloads/Hackathon/student-app-simple"
```

### Step 3: Install Dependencies (First Time Only)
```bash
npm install
```

### Step 4: Start Development Server
```bash
npm run dev
```

You'll see:
```
  ➜  Local:   http://localhost:3000/
```

Click the link or open http://localhost:3000 in your browser!

### Step 5: Make Changes
- Edit any `.html`, `.js`, or `.css` file
- Browser auto-reloads! No need to refresh manually

### Step 6: Stop Server
Press `Ctrl + C` in terminal

---

## File Structure Overview

```
student-app-simple/
├── index.html              ← Start here!
├── add-activity.html       ← Add new activity
├── weekly-view.html        ← See all activities
├── activity-details.html   ← View activity details
├── success.html            ← Completion screen
├── css/
│   └── style.css           ← All styling
├── js/
│   ├── app.js              ← Shared functions
│   ├── state.js            ← Data management
│   └── services.js         ← Helper functions
└── README.md               ← Full documentation
```

---

## Understanding the Pages

### 1. **index.html** - Home
Shows today's activities. Click on any activity to see details.

### 2. **add-activity.html** - Add Activity
Form to create a new activity. Fill in all fields and click "Save Activity".

### 3. **weekly-view.html** - Weekly Schedule
See all activities for each day of the week. Click day tabs to switch.

### 4. **activity-details.html** - Activity Details
Full details of one activity. Check off items in the checklist, then click "Mark as Done".

### 5. **success.html** - Completion Feedback
Celebration screen after completing an activity!

---

## How Data Works

### Where is My Data Saved?
In your **browser's localStorage** (like a small database on your computer)

### Does It Persist?
YES! When you close and reopen the app, your activities are still there.

### How to Clear Data?
Press F12 → Application tab → LocalStorage → Delete "activities"

---

## Making Changes

### Want to Change Colors?
Edit `css/style.css` - look for `#667eea` (purple) and `#764ba2` (darker purple)

### Want to Add a New Field?
1. Edit `js/state.js` - add to activity object
2. Edit `add-activity.html` - add form field
3. Edit `activity-details.html` - display the field

### Want to Change Sample Data?
Edit `js/state.js` → `getDefaultActivities()` function

---

## Troubleshooting

### "Page not found" Error
- Make sure you're in the correct folder
- Check file names are exactly correct (case-sensitive)
- Make sure files end with `.html`, `.js`, `.css`

### Styles look broken
- Make sure `css/style.css` path is correct
- Try clearing browser cache (Ctrl+Shift+Delete)

### Data disappeared
- Check if you cleared localStorage
- Try opening in Incognito/Private window to test

### npm install fails
- Make sure you have Node.js installed
- Try `npm install --legacy-peer-deps`

---

## Tips for Debugging

1. **Open Browser Console**: Press `F12` → Console tab
2. **Look for Red Errors**: They tell you what's wrong
3. **Add console.log()**: 
   ```javascript
   console.log('Debug:', State.activities);
   ```
4. **Check File Paths**: Make sure all links are correct

---

## Common Beginner Questions

**Q: Why does the app ask me to save?**  
A: You have to click "Save Activity" button to add activities to your schedule.

**Q: Can I use this without internet?**  
A: Yes! Completely offline. Data stays in your browser.

**Q: How do I share my data?**  
A: Currently saved locally. To share, you'd need a backend API (future feature!).

**Q: Can I add more than one activity per day?**  
A: Yes! Add as many as you want. They'll all show up on that day.

---

## Next Steps

1. ✅ Get the app running
2. ✅ Add some test activities
3. ✅ Try all the features
4. ✅ Read the code comments
5. ✅ Make small changes
6. ✅ Build your cool features!

---

## Need More Help?

- Read `README.md` for full documentation
- Check comments in the code (lines with `//`)
- Try the browser console (F12) to see error messages
- Try opening `index.html` directly first (simplest way)

Good luck! 🚀
