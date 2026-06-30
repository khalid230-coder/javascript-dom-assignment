function updateClock() {
    const now = new Date();
    
    // Formatting time directly using built-in localization features
    const timeString = now.toLocaleTimeString();
    
    document.getElementById('clock').textContent = timeString;
}

// Updating the DOM time state every 1000ms (1 second)
setInterval(updateClock, 1000);

// Initialize clock immediately on load
updateClock();