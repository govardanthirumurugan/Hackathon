/**
 * Parent State Management
 * Stores parent tasks and responsibilities
 */

const State = {
  tasks: [],
  parent: {
    name: 'Mom',
    childName: 'Aarav Mehta',
    childGrade: 8,
    phone: '+91 98765 43210'
  },

  // Initialize state from localStorage
  init() {
    const saved = localStorage.getItem('parentTasks');
    if (saved) {
      this.tasks = JSON.parse(saved);
    } else {
      this.tasks = this.getDefaultTasks();
      this.save();
    }
  },

  // Get default sample parent tasks
  getDefaultTasks() {
    return [
      {
        id: 1,
        name: 'Drive to Football Practice',
        type: 'driving',
        relatedActivity: 'Football Practice',
        studentScheduledTime: '18:00',
        parentTaskTime: '17:30',
        location: 'School Ground',
        description: 'Pick up Aarav from school and drive to football practice',
        day: 'Tuesday',
        dayOfWeek: 2,
        dueDate: '2024-02-08',
        checklist: [
          { id: 1, item: 'Check fuel level', completed: true },
          { id: 2, item: 'Confirm parking', completed: true },
          { id: 3, item: 'Call child (waiting spot confirmed)', completed: false },
          { id: 4, item: 'Keep water bottle ready', completed: false }
        ],
        completed: false,
        status: 'pending' // pending, in-progress, completed
      },
      {
        id: 2,
        name: 'Order Sports Socks',
        type: 'preparation',
        relatedActivity: 'Football Practice',
        studentScheduledTime: '18:00',
        parentTaskTime: null,
        location: 'Online / Store',
        description: 'Buy new sports socks for Aarav before next football practice',
        day: 'Wednesday',
        dayOfWeek: 3,
        dueDate: '2024-02-09',
        checklist: [
          { id: 1, item: 'Check size', completed: false },
          { id: 2, item: 'Order online or visit store', completed: false },
          { id: 3, item: 'Ensure delivery/pickup by practice day', completed: false }
        ],
        completed: false,
        status: 'pending'
      },
      {
        id: 3,
        name: 'Pack School Lunch',
        type: 'preparation',
        relatedActivity: 'School',
        studentScheduledTime: '08:00',
        parentTaskTime: '07:30',
        location: 'Home',
        description: 'Prepare lunch box and snacks for Aarav school day',
        day: 'Tuesday',
        dayOfWeek: 2,
        dueDate: '2024-02-08',
        checklist: [
          { id: 1, item: 'Check dietary preferences', completed: true },
          { id: 2, item: 'Pack balanced meal', completed: false },
          { id: 3, item: 'Add water bottle and snacks', completed: false },
          { id: 4, item: 'Label if needed', completed: false }
        ],
        completed: false,
        status: 'pending'
      }
    ];
  },

  // Get today's parent tasks
  getTodayTasks() {
    const today = new Date();
    const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });
    return this.tasks.filter(task => task.day === dayName);
  },

  // Get tasks by type
  getTasksByType(type) {
    return this.tasks.filter(task => task.type === type);
  },

  // Get task by ID
  getTaskById(id) {
    return this.tasks.find(task => task.id === parseInt(id));
  },

  // Add new task
  addTask(task) {
    const newId = Math.max(...this.tasks.map(t => t.id), 0) + 1;
    const newTask = {
      id: newId,
      ...task,
      completed: false,
      status: 'pending',
      checklist: task.checklist || []
    };
    this.tasks.push(newTask);
    this.save();
    return newTask;
  },

  // Update task
  updateTask(id, updates) {
    const task = this.getTaskById(id);
    if (task) {
      Object.assign(task, updates);
      this.save();
    }
    return task;
  },

  // Toggle checklist item
  toggleChecklistItem(taskId, itemId) {
    const task = this.getTaskById(taskId);
    if (task) {
      const item = task.checklist.find(i => i.id === itemId);
      if (item) {
        item.completed = !item.completed;
        this.save();
      }
    }
  },

  // Mark task as completed
  completeTask(id) {
    return this.updateTask(id, { completed: true, status: 'completed' });
  },

  // Get pending tasks count
  getPendingCount() {
    return this.tasks.filter(task => task.status === 'pending').length;
  },

  // Save to localStorage
  save() {
    localStorage.setItem('parentTasks', JSON.stringify(this.tasks));
  }
};

export default State;
