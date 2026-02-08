/**
 * Services / Mock Data
 * This file handles data operations
 * Currently uses mock data - can be replaced with real API calls later
 */

const Services = {
  // Get all activities
  async getActivities() {
    // TODO: Replace with real API call
    // const response = await fetch('http://api.example.com/activities');
    // return response.json();
    
    // For now, return from state
    return new Promise(resolve => {
      setTimeout(() => resolve([]), 100);
    });
  },

  // Get student profile
  async getStudent() {
    // TODO: Replace with real API call
    // const response = await fetch('http://api.example.com/student');
    // return response.json();
    
    return new Promise(resolve => {
      setTimeout(() => resolve({
        name: 'Govardan',
        grade: 8,
        email: 'aarav@example.com'
      }), 100);
    });
  },

  // Get today's date formatted
  getTodayFormatted() {
    const today = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    return {
      day: days[today.getDay()],
      date: `${months[today.getMonth()]} ${today.getDate()}`,
      dayOfWeek: today.getDay()
    };
  },

  // Format time
  formatTime(time) {
    if (!time) return '';
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  },

  // Get activity icon
  getActivityIcon(type) {
    const icons = {
      tuition: '📚',
      sports: '⚽',
      event: '🎉',
      other: '✨'
    };
    return icons[type] || '📌';
  }
};

export default Services;
