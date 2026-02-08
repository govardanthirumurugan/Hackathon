/**
 * Shared Application Functions
 * Functions that are used across multiple pages
 */

import State from './state.js';
import Services from './services.js';

// Initialize app on every page
export function initApp() {
  State.init();
  updateParentName();
  updateCurrentDateTime();
}

// Update parent name in header
export function updateParentName() {
  const nameElement = document.getElementById('parentName');
  if (nameElement) {
    nameElement.textContent = State.parent.name;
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

// Render task card HTML
export function renderTaskCard(task) {
  const icon = Services.getTaskIcon(task.type);
  const formattedTime = task.parentTaskTime ? Services.formatTime(task.parentTaskTime) : task.day;
  
  return `
    <div class="task-card">
      <div class="task-time">${icon} ${formattedTime}</div>
      <div class="task-name">${task.name}</div>
      <div class="task-details">
        <span class="task-badge">${task.type === 'driving' ? '🚗 Driving' : '📦 Prep'}</span>
        ${task.relatedActivity ? `<span class="task-detail-info">${task.relatedActivity}</span>` : ''}
      </div>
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
  alert(message);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initApp);

export { State, Services };
