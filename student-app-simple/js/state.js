/**
 * State Management
 * Simple object-based state stored in localStorage
 * This makes it easy to persist data across page navigation
 */

const State = {
  // Initialize activities from localStorage or use defaults
  activities: [],
  student: {
    name: 'Govardan',
    grade: 8
  },

  // Initialize state from localStorage
  init() {
    const saved = localStorage.getItem('activities');
    if (saved) {
      this.activities = JSON.parse(saved);
    } else {
      this.activities = this.getDefaultActivities();
      this.save();
    }
  },

  // Get default sample activities
  getDefaultActivities() {
    return [
      {
        id: 1,
        name: 'Math Tuition',
        type: 'tuition',
        day: 'Monday',
        dayOfWeek: 1,
        time: '16:30',
        endTime: '17:30',
        location: 'Center A',
        repeat: 'weekly',
        responsibility: 'me',
        checklist: [
          { id: 1, item: 'Math textbook', completed: true },
          { id: 2, item: 'Notebook', completed: true },
          { id: 3, item: 'Pen', completed: false }
        ],
        completed: false
      },
      {
        id: 2,
        name: 'Football Practice',
        type: 'sports',
        day: 'Tuesday',
        dayOfWeek: 2,
        time: '18:00',
        endTime: '19:00',
        location: 'School Ground',
        repeat: 'weekly',
        responsibility: 'me',
        checklist: [
          { id: 1, item: 'Sports shoes', completed: true },
          { id: 2, item: 'Sports kit', completed: true },
          { id: 3, item: 'Water bottle', completed: false }
        ],
        completed: false
      },
      {
        id: 3,
        name: 'Science Tuition',
        type: 'tuition',
        day: 'Wednesday',
        dayOfWeek: 3,
        time: '17:00',
        endTime: '18:00',
        location: 'Center B',
        repeat: 'weekly',
        responsibility: 'me',
        checklist: [
          { id: 1, item: 'Science textbook', completed: false },
          { id: 2, item: 'Lab notebook', completed: false }
        ],
        completed: false
      }
    ];
  },

  // Save activities to localStorage
  save() {
    localStorage.setItem('activities', JSON.stringify(this.activities));
  },

  // Get today's activities
  getTodayActivities() {
    const today = new Date();
    const dayOfWeek = today.getDay();
    return this.activities.filter(a => a.dayOfWeek === dayOfWeek);
  },

  // Add new activity
  addActivity(activity) {
    const newId = Math.max(...this.activities.map(a => a.id), 0) + 1;
    const newActivity = {
      ...activity,
      id: newId,
      completed: false,
      checklist: []
    };
    this.activities.push(newActivity);
    this.save();
    return newActivity;
  },

  // Get activity by id
  getActivityById(id) {
    return this.activities.find(a => a.id === id);
  },

  // Update activity
  updateActivity(id, updates) {
    const activity = this.getActivityById(id);
    if (activity) {
      Object.assign(activity, updates);
      this.save();
    }
    return activity;
  },

  // Mark activity as completed
  completeActivity(id) {
    return this.updateActivity(id, { completed: true });
  },

  // Get activities by day
  getActivitiesByDay(day) {
    return this.activities.filter(a => a.day === day);
  },

  // Get all days with activities
  getAllDaysWithActivities() {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    return days.filter(day => this.getActivitiesByDay(day).length > 0);
  }
};

// Initialize on load
State.init();

export default State;
