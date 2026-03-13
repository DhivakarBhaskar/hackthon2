// Global Script for BloodLink website

// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  // 1. Set Active Nav Link based on URL
  const currentLocation = location.pathname.split("/").pop();
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    // if empty it's index.html
    const linkPath = link.getAttribute('href');
    if ((currentLocation === "" && linkPath === "index.html") || linkPath === currentLocation) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // TODO: Add global API configurations here (e.g., fetch Interceptors, const API_BASE_URL)
});

// Utility to show Bootstrap Alert
function showAlert(message, type = 'success', containerId = 'alert-container') {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  const alertHtml = `
    <div class="alert alert-${type} alert-dismissible fade show shadow-sm" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;
  container.innerHTML = alertHtml;
  
  // Auto-hide after 5 seconds
  setTimeout(() => {
    container.innerHTML = '';
  }, 5000);
}
