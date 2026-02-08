# Parent Schedule Manager - Simple App

A lightweight, student-friendly parent scheduling application for tracking driving, preparation, and other parent responsibilities related to their child's activities.

## 📋 Overview

This app helps parents:
- ✅ Track driving and pickup responsibilities
- ✅ Manage preparation tasks (ordering supplies, packing, etc.)
- ✅ Organize activities by day and type
- ✅ Use checklists to stay organized
- ✅ Save everything locally (no internet needed for basic use)

## 🎯 Target User

A parent juggling multiple responsibilities and needing a simple way to organize their tasks.

## 📁 Project Structure

```
parent-app-simple/
├── index.html              ← Home/Dashboard
├── parent-tasks.html       ← All tasks list
├── task-details.html       ← Task details + checklist
├── driving.html            ← Driving in progress
├── completion.html         ← Task completion screen
├── package.json            ← Dependencies
├── vite.config.js          ← Dev server config
├── tailwind.config.js      ← Tailwind CSS config
├── postcss.config.js       ← PostCSS config
├── css/
│   └── style.css           ← All styling
├── js/
│   ├── app.js              ← Shared functions
│   ├── state.js            ← Data management
│   └── services.js         ← Helper functions
├── README.md               ← This file
└── GETTING-STARTED.md      ← Quick start guide
```

## ⚡ Quick Start

### Option 1: Open in Browser (Fastest)
```bash
1. Open index.html in your browser
2. Start managing tasks!
```

### Option 2: Use Development Server
```bash
npm install
npm run dev
```

## 🎮 How It Works

### Core Features

**1. Dashboard (index.html)**
- View today's parent tasks
- See upcoming responsibilities
- Quick access to all tasks

**2. All Tasks (parent-tasks.html)**
- List all parent tasks
- Filter by type (Driving, Preparation)
- Navigate to any task

**3. Task Details (task-details.html)**
- Full task information
- Interactive checklist
- Start task execution

**4. Driving Progress (driving.html)**
- Track driving/pickup status
- See time remaining
- Get helpful reminders

**5. Completion (completion.html)**
- Celebrate completed tasks
- See next upcoming task
- Return to dashboard

### Task Types

- **🚗 Driving** - Driving and pickup responsibilities
- **📦 Preparation** - Tasks like ordering supplies, packing, etc.
- **🏃 Pickup** - Picking up child from activity
- **🚪 Dropoff** - Dropping off child at activity

### Data Structure

Each task has:
- `id` - Unique identifier
- `name` - Task name
- `type` - Task type (driving, preparation, etc.)
- `relatedActivity` - Child's activity it relates to
- `day` - Day of week
- `parentTaskTime` - When parent should do the task
- `studentScheduledTime` - When child's activity is
- `location` - Where it happens
- `checklist` - Items to complete
- `status` - pending, in-progress, completed
- `completed` - Boolean flag

## 🔧 Customization

### Change Colors
Edit `css/style.css`:
- Find `#ff6b6b` (current pink/red)
- Replace with your color hex code

### Add New Task Type
1. Add to `state.js` task object
2. Update icon in `services.js` → `getTaskIcon()`
3. Add to checklist in `task-details.html`

### Edit Sample Data
In `js/state.js`, find `getDefaultTasks()` and modify the array.

### Change Parent Name
In `js/state.js`, update:
```javascript
parent: {
  name: 'Your Name',
  childName: 'Child Name',
  // ...
}
```

## 💾 How Data is Saved

All data is stored in browser's **localStorage**:
- Automatically saves when you add/update tasks
- Persists even after closing browser
- Data stays until you clear browser cache

### View Saved Data
1. Press F12 → Application tab
2. Look for "Local Storage"
3. Click your domain
4. See `parentTasks` stored as JSON

### Clear Data
1. F12 → Application
2. Right-click Local Storage → Clear

## 🐛 Troubleshooting

### Data disappeared
- Check if localStorage was cleared
- Try opening in Incognito window

### Styles look broken
- Make sure `css/style.css` path is correct
- Try hard refresh (Cmd+Shift+R on Mac)

### Page not loading
- Check browser console (F12)
- Verify file paths are correct
- Make sure all files are in right folders

### npm install fails
- Try: `npm install --legacy-peer-deps`
- Or delete `node_modules` and `package-lock.json`, then reinstall

## 📚 Learning Resources

### Understanding the Code

1. **state.js** - Data storage and management
   - How to add new tasks
   - How to update task status
   - How localStorage works

2. **services.js** - Helper functions
   - Formatting dates and times
   - Getting icons and colors
   - Utility functions

3. **app.js** - Shared functions
   - Functions used across pages
   - Initialization code
   - Navigation functions

### Making Changes

**Add a new task field:**
1. Update task object in `state.js`
2. Add input in task creation form
3. Update `task-details.html` to show it
4. Update `renderTaskCard()` in `app.js` if needed

**Change button colors:**
1. Find `.btn-primary` in `css/style.css`
2. Change the `background` property
3. Also update `box-shadow` color

**Add a new page:**
1. Create `new-page.html`
2. Copy structure from existing page
3. Create JavaScript to load data
4. Add link from existing pages

## 🚀 Future Enhancements

These are ideas to extend the app:
- ⏰ Push notifications for upcoming tasks
- 📅 Week view with calendar
- 📱 SMS reminders to child
- 📊 Task completion statistics
- 🎯 Recurring tasks (weekly, monthly)
- 📝 Task templates
- 👥 Multiple family members
- ☁️ Cloud sync (requires backend)

## 📞 Support

If something isn't working:
1. Check browser console (F12)
2. Look for error messages (red text)
3. Read error carefully
4. Check file paths are correct
5. Try clearing cache and reloading

## 📄 Code Comments

Every file has comments explaining:
- What each function does
- How data flows
- Where to make changes

Read the comments to understand the code better!

## ✅ Common Beginner Tasks

1. **Change the app title**
   - Edit `<title>` tag in HTML files

2. **Add your parent name**
   - Edit `state.js` → `parent.name`

3. **Edit task times**
   - Edit sample tasks in `state.js`

4. **Change button text**
   - Find text in HTML files, edit it

5. **Add new task type**
   - Add to `getDefaultTasks()` in `state.js`

## 🎓 Learning Outcomes

By reading and modifying this code, you'll learn:
- ✅ How to structure an app
- ✅ How to manage data with localStorage
- ✅ How to create reusable functions
- ✅ How to build responsive UI
- ✅ How to navigate between pages
- ✅ How to debug JavaScript
- ✅ How to use CSS for styling

## 📖 File Size Reference

- `index.html` - ~3 KB
- `parent-tasks.html` - ~2.5 KB
- `task-details.html` - ~3 KB
- `driving.html` - ~2.5 KB
- `completion.html` - ~2.5 KB
- `js/state.js` - ~4 KB
- `js/services.js` - ~2 KB
- `js/app.js` - ~2 KB
- `css/style.css` - ~8 KB
- **Total** - ~30 KB (very small!)

## 🎉 You're All Set!

This app is ready to use. Start by opening `index.html` and exploring all the features. Don't be afraid to make changes and learn!

Happy coding! 🚀
