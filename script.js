const card = document.getElementById('profile-card');
const themeToggle = document.getElementById('theme-toggle');
const statusText = document.getElementById('status-text');
const statusButton = document.getElementById('status-button');
const followerCount = document.getElementById('follower-count');
const followButton = document.getElementById('follow-button');

themeToggle.addEventListener('click', () => {
  const isDark = card.classList.toggle('dark-mode');
  themeToggle.setAttribute('aria-pressed', String(isDark));
  document.body.classList.toggle('dark-mode', isDark);
});

statusButton.addEventListener('click', () => {
  const isAvailable = statusText.textContent.includes('Available');
  statusText.textContent = isAvailable
    ? 'Status: Busy coding!'
    : 'Status: Available for projects';
});


