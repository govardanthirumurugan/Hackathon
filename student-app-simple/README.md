# Student Schedule Manager - Hackathon Project

A simple, student-friendly schedule management app built with vanilla JavaScript. Perfect for 9th graders to understand and build upon!

## Features

✅ **Home/Today View** - See today's activities  
✅ **Add Activity** - Create new activities with details  
✅ **Weekly Schedule** - View all activities by day  
✅ **Activity Details** - View full info with checklist  
✅ **Completion Tracking** - Mark activities as done  
✅ **Data Persistence** - Activities saved in browser (localStorage)

## Project Structure

```
student-app-simple/
├── index.html                 # Home page (today's schedule)
├── add-activity.html          # Form to add new activity
├── weekly-view.html           # View activities by day
├── activity-details.html      # Activity details & checklist
├── success.html               # Completion feedback
├── css/
│   └── style.css              # All styles (shared)
├── js/
│   ├── app.js                 # Shared functions
│   ├── state.js               # Data management
│   └── services.js            # Helper functions
├── package.json
└── vite.config.js
```

## How It Works (Simple Explanation)

### **state.js** - The Data Brain
- Stores all activities in an object
- Saves to browser's `localStorage` (persists when page reloads)
- Functions to add, update, and get activities

### **services.js** - The Helper
- Format times, dates
- Get activity icons/emojis
- Placeholder for future API calls

### **app.js** - The Manager
- Shared functions used by all pages
- Render activities
- Navigation helpers

### **Each HTML Page**
- Has a header and main content
- Imports shared JS files
- Uses localStorage to access/save data
- Links to other pages

## Running the App

### Quick Start (No Installation)
1. Open `index.html` in your browser
2. That's it! Works offline with no build needed.

### With Vite (Recommended for Development)
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## How to Add Features

### 1. **Add a New Field to Activities**
Edit `js/state.js`:
```javascript
// Add to activity object
{
  name: 'Math Tuition',
  type: 'tuition',
  notes: 'New field here!' // Add this
  // ... other fields
}
```

### 2. **Add a New Page**
1. Create `new-page.html`
2. Copy the header/structure from `index.html`
3. Add your content in `main-content` div
4. Use this to navigate:
```html
<a href="new-page.html">Go to New Page</a>
```

### 3. **Modify Styling**
Edit `css/style.css` - all styles in one file!

### 4. **Connect to Real API**
Replace mock data in `services.js`:
```javascript
// Old (mock data):
async getActivities() {
  return mockData;
}

// New (real API):
async getActivities() {
  const response = await fetch('https://your-api.com/activities');
  return response.json();
}
```

## Understanding the Code

### localStorage (Browser Storage)
Activities are saved in browser memory:
```javascript
// Save
localStorage.setItem('activities', JSON.stringify(State.activities));

// Load
const saved = localStorage.getItem('activities');
State.activities = JSON.parse(saved);
```

### Navigation (Simple Links)
No router needed! Just use regular HTML links:
```html
<a href="activity-details.html?id=1">View Activity</a>
```

Get the ID on the details page:
```javascript
const id = new URLSearchParams(window.location.search).get('id');
```

### Event Listeners
HTML:
```html
<button onclick="addActivity()">Add</button>
```

JavaScript:
```javascript
window.addActivity = function() {
  // Your code here
};
```

## Sample Data

The app comes with 3 sample activities:
- Math Tuition (Monday)
- Football Practice (Tuesday)
- Science Tuition (Wednesday)

Edit in `js/state.js` → `getDefaultActivities()`

## Common Issues & Solutions

### 1. **Activities not saving**
Check that `State.save()` is called after changes

### 2. **Page won't navigate**
Make sure file names match exactly (case-sensitive!)

### 3. **Styles not loading**
Make sure `css/style.css` path is correct from each HTML file

### 4. **Tailwind not working**
Run `npm install` to install dependencies

## Tips for Success

✅ **Read the comments** - Each file has helpful comments  
✅ **Keep it simple** - Start with one feature at a time  
✅ **Test in browser** - Open files directly in browser  
✅ **Use console** - Press F12 to see errors  
✅ **Make a backup** - Before big changes!

## Next Steps (After Hackathon)

1. Connect to a real backend API
2. Add user authentication (login)
3. Add parent reminders
4. Add notifications
5. Deploy to a hosting service

## Files Made Simple

| File | What It Does |
|------|-------------|
| **index.html** | Shows today's activities |
| **add-activity.html** | Form to create activities |
| **weekly-view.html** | See activities by day |
| **activity-details.html** | View full activity info |
| **success.html** | Completion screen |
| **state.js** | Stores and manages data |
| **services.js** | Helper functions |
| **app.js** | Shared code for all pages |
| **style.css** | Makes it look nice |

## Need Help?

- Look for comments (`//`) in the code
- Check browser console (F12 → Console tab)
- Try opening files directly in browser first

Good luck with your hackathon! 🚀
