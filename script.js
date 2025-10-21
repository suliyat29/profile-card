// const timeDisplay = document.querySelector('[data-testid="profile-time"]');

// function updateTime() {
//   const now = new Date();
//   timeDisplay.textContent = "Current Time (local): " + now.toLocaleTimeString();
// }

// setInterval(updateTime, 1000);
// updateTime();




document.addEventListener("DOMContentLoaded", () => {
  const timeDisplay = document.querySelector('[data-testid="profile-time"]');

  function updateTime() {
    const now = new Date();
    const formatted = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    timeDisplay.textContent = "Current Time (local): " + formatted;
  }

  // update immediately and then every second
  updateTime();
  setInterval(updateTime, 1000);
});
