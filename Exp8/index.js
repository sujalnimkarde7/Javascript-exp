// State variable to track if the input is focused
let isFocused = false; 

// Get elements
const infoLine = document.getElementById('infoLine');
const focusInput = document.getElementById('focusInput');
const mainBody = document.body;

// --- Hover events for the infoLine (now with the anti-override check) ---

// Mouse over event for the info line
infoLine.addEventListener('mouseover', function() {
    // Only change background if the input is NOT currently focused
    if (!isFocused) {
        mainBody.style.backgroundColor = '#9ef51cff'; // yellow
    }
});

// Mouse out event for the info line
infoLine.addEventListener('mouseout', function() {
    // Only return to default if the input is NOT currently focused
    if (!isFocused) {
        mainBody.style.backgroundColor = '#f9f9f9'; // default
    }
});


// --- Focus events for the input ---

// Focus event for the input
focusInput.addEventListener('focus', function() {
    isFocused = true; // Set state to focused (prevents hover override)
    mainBody.style.backgroundColor = '#9dfff4ff'; // light blue body background
    focusInput.style.backgroundColor = '#cc96ffff'; // input background color
});

// Blur event for the input
focusInput.addEventListener('blur', function() {
    isFocused = false; // Set state to not focused
    mainBody.style.backgroundColor = '#f9f9f9'; // default body background
    focusInput.style.backgroundColor = '#f9f9f9'; // default input background
});