
let targetTime = null;
let timer = null;

function displayMessage(message, isError = false) {
    const errorElement = document.getElementById('error-message');
    errorElement.textContent = message;
    errorElement.style.display = isError ? 'block' : 'none';
}

function setTimer() {
    const input = document.getElementById('datetimeInput').value;
    if (!input) {
        displayMessage('Please enter a valid date and time.', true);
        return;
    }
    
    const selectedTime = new Date(input);
    const now = new Date();

    if (selectedTime <= now) {
        displayMessage('Please select a future date and time.', true);
        return;
    }

    targetTime = selectedTime;
    displayMessage('Countdown set! Press Start to begin.', false);
    document.getElementById('timerDisplay').textContent = 'Ready to start...';
}

function startTimer() {
    if (!targetTime) {
        displayMessage('Please set a date and time first.', true);
        return;
    }

    clearInterval(timer);
    updateDisplay();
    timer = setInterval(updateDisplay, 1000);
    displayMessage('', false);
}

function resetTimer() {
    clearInterval(timer);
    targetTime = null;
    document.getElementById('datetimeInput').value = '';
    document.getElementById('timerDisplay').textContent = '00:00:00';
    displayMessage('', false);
}

function updateDisplay() {
    const now = new Date();
    if (!targetTime) {
        document.getElementById('timerDisplay').textContent = '00:00:00';
        return;
    }
    
    const diff = targetTime.getTime() - now.getTime();
    if (diff <= 0) {
        clearInterval(timer);
        document.getElementById('timerDisplay').textContent = "Timer Expired!";
        displayMessage('The countdown has finished.', false);
        return;
    }

    let years = targetTime.getFullYear() - now.getFullYear();
    let months = targetTime.getMonth() - now.getMonth();
    let days = targetTime.getDate() - now.getDate();
    let hours = targetTime.getHours() - now.getHours();
    let minutes = targetTime.getMinutes() - now.getMinutes();
    let seconds = targetTime.getSeconds() - now.getSeconds();

    // Cascade the values from smallest to largest unit
    if (seconds < 0) {
        seconds += 60;
        minutes--;
    }
    if (minutes < 0) {
        minutes += 60;
        hours--;
    }
    if (hours < 0) {
        hours += 24;
        days--;
    }
    if (days < 0) {
        const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += lastMonth.getDate();
        months--;
    }
    if (months < 0) {
        months += 12;
        years--;
    }
    
    // Construct the display string
    let display = '';
    if (years > 0) {
        display += `${years} year${years > 1 ? 's' : ''}, `;
    }
    if (months > 0) {
        display += `${months} month${months > 1 ? 's' : ''}, `;
    }
    if (days > 0) {
        display += `${days} day${days > 1 ? 's' : ''}, `;
    }
    
    display += `${String(hours).padStart(2, '0')}:`;
    display += `${String(minutes).padStart(2, '0')}:`;
    display += `${String(seconds).padStart(2, '0')}`;
    
    document.getElementById('timerDisplay').textContent = display;
}