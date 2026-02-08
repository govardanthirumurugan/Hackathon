/**
 * Shared Application Functions
 * Functions that are used across multiple pages
 */

import State from './state.js';
import Services from './services.js';

// Initialize app on every page
export function initApp() {
  updateStudentName();
  updateCurrentDateTime();
}

// Update student name in header
export function updateStudentName() {
  const nameElement = document.getElementById('studentName');
  if (nameElement) {
    nameElement.textContent = State.student.name;
  }
}

// Update current date/time display
export function updateCurrentDateTime() {
  const dateElement = document.getElementById('currentDate');
  if (dateElement) {
    const today = Services.getTodayFormatted();
    dateElement.textContent = `${today.day}, ${today.date}`;
  }
}

// Render activity card HTML
export function renderActivityCard(activity) {
  const icon = Services.getActivityIcon(activity.type);
  const formattedTime = Services.formatTime(activity.time);
  
  return `
    <div class="activity-card">
      <div class="activity-time">${icon} ${formattedTime}</div>
      <div class="activity-name">${activity.name}</div>
      <div class="activity-details">📍 ${activity.location}</div>
    </div>
  `;
}

// Format day name
export function getDayName(dayOfWeek) {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[dayOfWeek] || '';
}

// Get query parameter from URL
export function getQueryParam(param) {
  const params = new URLSearchParams(window.location.search);
  return params.get(param);
}

// Navigate to page with data
export function navigateTo(page, params = {}) {
  let url = page + '.html';
  if (Object.keys(params).length > 0) {
    const query = new URLSearchParams(params).toString();
    url += '?' + query;
  }
  window.location.href = url;
}

// Go back to previous page
export function goBack() {
  window.history.back();
}

// Show notification/alert
export function showNotification(message, type = 'info') {
  alert(message); // Simple for 9th grade - can be replaced with better notification
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initApp);

export { State, Services };
