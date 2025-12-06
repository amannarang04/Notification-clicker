// 1. Select Elements
const timeInput = document.getElementById('timeInput');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn'); // ✅ NEW Button
const timerDisplay = document.getElementById('timerDisplay');
const statusMessage = document.getElementById('statusMessage');

// Select Modal Elements
const customModal = document.getElementById('customModal');
const closeModalBtn = document.getElementById('closeModalBtn');

let countdownInterval;

// Make sure 'beep.mp3' is in the SAME folder
const beepSound = new Audio("beep.mp3"); 

// Request Permission
if (Notification.permission !== "granted") {
    Notification.requestPermission();
}

// Format Seconds to HH:MM:SS
function formatTime(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const pad = (num) => num.toString().padStart(2, '0');

    if (hours > 0) {
        return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    } else {
        return `${pad(minutes)}:${pad(seconds)}`;
    }
}

function startTimer() {
    let seconds = parseInt(timeInput.value);

    if (isNaN(seconds) || seconds <= 0) {
        alert("Please enter some seconds first! 😅");
        return;
    }

    // Stop any existing timer first
    clearInterval(countdownInterval);
    
    timerDisplay.textContent = formatTime(seconds);
    statusMessage.textContent = "Tick Tock...";
    
    // Lock start button
    startBtn.disabled = true;
    startBtn.textContent = "Running...";
    
    beepSound.load(); 

    // THE LOOP
    countdownInterval = setInterval(() => {
        seconds--; 
        timerDisplay.textContent = formatTime(seconds);

        if (seconds <= 0) {
            clearInterval(countdownInterval);
            timerFinished();
        }
    }, 1000);
}

// ✅ NEW: Reset Function (Stops everything)
function resetTimer() {
    clearInterval(countdownInterval); // Stop the loop
    timerDisplay.textContent = "00:00"; // Clear display
    statusMessage.textContent = "Set time & wait!";
    timeInput.value = ""; // Clear input box
    
    // Unlock Start Button
    startBtn.disabled = false;
    startBtn.textContent = "Start";
    
    // Stop Sound if playing
    beepSound.pause();
    beepSound.currentTime = 0;
    
    // Hide Modal if open
    customModal.style.display = "none";
}

function timerFinished() {
    timerDisplay.textContent = "00:00";
    statusMessage.textContent = "Done!";
    
    startBtn.disabled = false;
    startBtn.textContent = "Start";

    // Play Sound
    beepSound.play().catch(err => console.log("Sound Error:", err));

    if (Notification.permission === "granted") {
        new Notification("Timer Finished! 🎉");
    }

    if (customModal) {
        customModal.style.display = "flex"; 
    }
}

// Close Modal Logic
if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
        customModal.style.display = "none";
        beepSound.pause();       
        beepSound.currentTime = 0; 
    });
}

// Event Listeners
startBtn.addEventListener('click', startTimer);
resetBtn.addEventListener('click', resetTimer); // ✅ Activate Reset Button