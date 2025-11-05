// The A2Z clock widget, it displays the current local time in the top-right corner of every page like the client asked for.
// To make sure it looks good we have used 12-hour format with AM/PM and minutes without seconds.
// This is supprisingly quite a complicated function, you would think there was an easier way to do this.

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12; 
  const timeString = `${hours}:${minutes} ${ampm}`;
  const clockElement = document.getElementById("clock");

  if (clockElement) {
    clockElement.textContent = timeString;
  }
}

setInterval(updateClock, 1000 * 30);
updateClock();