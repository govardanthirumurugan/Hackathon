/**
 * Parent App Services
 * Helper functions and formatting utilities
 */

const Services = {
  // Format time from 24-hour to 12-hour format
  formatTime(time) {
    if (!time) return '';
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  },

  // Get today's formatted date
  getTodayFormatted() {
    const today = new Date();
    const day = today.toLocaleDateString('en-US', { weekday: 'long' });
    const date = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    return { day, date };
  },

  // Get icon for task type
  getTaskIcon(type) {
    const icons = {
      'driving': '🚗',
      'preparation': '📦',
      'pickup': '🏃',
      'dropoff': '🚪',
      'communication': '📱',
      'other': '📌'
    };
    return icons[type] || '📌';
  },

  // Get status badge color
  getStatusColor(status) {
    const colors = {
      'pending': '#ffc107',
      'in-progress': '#17a2b8',
      'completed': '#28a745'
    };
    return colors[status] || '#999';
  },

  // Calculate time until event
  getTimeUntil(time) {
    if (!time) return '';
    const [hours, minutes] = time.split(':');
    const now = new Date();
    const eventTime = new Date();
    eventTime.setHours(parseInt(hours), parseInt(minutes), 0);
    
    const diff = eventTime - now;
    if (diff < 0) return 'Past due';
    
    const hoursLeft = Math.floor(diff / (1000 * 60 * 60));
    const minsLeft = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hoursLeft > 0) {
      return `${hoursLeft}h ${minsLeft}m`;
    }
    return `${minsLeft}m`;
  },

  // Get day name from number
  getDayName(dayOfWeek) {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[dayOfWeek] || '';
  },

  // Get priority level for task
  getPriority(taskType) {
    const priorities = {
      'driving': 'high',
      'pickup': 'high',
      'dropoff': 'high',
      'preparation': 'medium',
      'communication': 'medium',
      'other': 'low'
    };
    return priorities[taskType] || 'medium';
  }
};

export default Services;
