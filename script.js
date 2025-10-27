// // Variables to track time and state
// let startTime = 0;
// let elapsedTime = 0;
// let timerInterval = null;
// let isRunning = false;
// let lapCount = 1;

// // DOM elements
// const minutesDisplay = document.getElementById('minutes');
// const secondsDisplay = document.getElementById('seconds');
// const millisecondsDisplay = document.getElementById('milliseconds');
// const startPauseBtn = document.getElementById('startPauseBtn');
// const resetBtn = document.getElementById('resetBtn');
// const lapBtn = document.getElementById('lapBtn');
// const lapList = document.getElementById('lapList');

// // Format time to always show two digits
// function formatTime(time) {
//     return time < 10 ? `0${time}` : time;
// }

// // Update the timer display
// function updateDisplay() {
//     const minutes = Math.floor(elapsedTime / 60000);
//     const seconds = Math.floor((elapsedTime % 60000) / 1000);
//     const milliseconds = Math.floor((elapsedTime % 1000) / 10);
    
//     minutesDisplay.textContent = formatTime(minutes);
//     secondsDisplay.textContent = formatTime(seconds);
//     millisecondsDisplay.textContent = formatTime(milliseconds);
// }

// // Start the stopwatch
// function startTimer() {
//     if (!isRunning) {
//         isRunning = true;
//         startTime = Date.now() - elapsedTime;
//         timerInterval = setInterval(() => {
//             elapsedTime = Date.now() - startTime;
//             updateDisplay();
//         }, 10);
        
//         // Update button text and style
//         startPauseBtn.textContent = 'Pause';
//         startPauseBtn.classList.remove('start');
//         startPauseBtn.classList.add('pause');
//     }
// }

// // Pause the stopwatch
// function pauseTimer() {
//     if (isRunning) {
//         isRunning = false;
//         clearInterval(timerInterval);
        
//         // Update button text and style
//         startPauseBtn.textContent = 'Start';
//         startPauseBtn.classList.remove('pause');
//         startPauseBtn.classList.add('start');
//     }
// }

// // Reset the stopwatch
// function resetTimer() {
//     isRunning = false;
//     clearInterval(timerInterval);
//     elapsedTime = 0;
//     lapCount = 1;
//     updateDisplay();
    
//     // Update button text and style
//     startPauseBtn.textContent = 'Start';
//     startPauseBtn.classList.remove('pause');
//     startPauseBtn.classList.add('start');
    
//     // Clear lap times
//     lapList.innerHTML = '';
// }

// // Record a lap time
// function recordLap() {
//     if (isRunning) {
//         const minutes = Math.floor(elapsedTime / 60000);
//         const seconds = Math.floor((elapsedTime % 60000) / 1000);
//         const milliseconds = Math.floor((elapsedTime % 1000) / 10);
        
//         const lapTime = `${formatTime(minutes)}:${formatTime(seconds)}:${formatTime(milliseconds)}`;
        
//         // Create new lap item
//         const lapItem = document.createElement('li');
//         lapItem.className = 'lap-item';
//         lapItem.innerHTML = `
//             <span class="lap-number">Lap ${lapCount}</span>
//             <span class="lap-time">${lapTime}</span>
//         `;
        
//         // Add to the top of the list
//         lapList.prepend(lapItem);
        
//         // Increment lap count
//         lapCount++;
//     }
// }

// // Event listeners for buttons
// startPauseBtn.addEventListener('click', function() {
//     if (isRunning) {
//         pauseTimer();
//     } else {
//         startTimer();
//     }
// });

// resetBtn.addEventListener('click', resetTimer);

// lapBtn.addEventListener('click', recordLap);

// // Initialize display
// updateDisplay();