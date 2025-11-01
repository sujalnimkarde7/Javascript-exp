// Global variables for the array and its size
let arraySize = null;
let myArray = [];

// --- Utility Functions ---

/** Clears all message containers */
function clearMessages() {
    document.getElementById('size-message-container').innerHTML = '';
    document.getElementById('add-element-message-container').innerHTML = '';
    document.getElementById('index-check-message-container').innerHTML = '';
    document.getElementById('remove-element-message-container').innerHTML = ''; // ⭐ NEW ⭐
}

/** Displays a success message */
function showMessage(containerId, text) {
    document.getElementById(containerId).innerHTML = `<div class="message">${text}</div>`;
}

/** Displays an error message */
function showError(containerId, text) {
    document.getElementById(containerId).innerHTML = `<div class="error">${text}</div>`;
}

/** Updates the live array display (Part 8) */
function updateArrayDisplay() {
    // Converts any non-string elements (like objects, arrays) to a readable string format
    const content = myArray.map(item => {
        if (typeof item === 'object' && item !== null) {
            // Use JSON.stringify for better representation of arrays/objects
            return JSON.stringify(item);
        }
        // Wrap strings in quotes for clarity
        return typeof item === 'string' ? `"${item}"` : String(item);
    }).join(', ');
    
    document.getElementById('array-content').textContent = `[${content}]`;
}

// --- Event Handlers ---

// 1. Set Array Size Handler (Part 1 & 2)
document.getElementById('set-size-btn').addEventListener('click', () => {
    clearMessages(); // Clear previous messages
    const sizeInput = document.getElementById('array-size-input').value;
    const size = parseInt(sizeInput);

    // Check if input is a valid positive integer (Part 2: validation)
    if (isNaN(size) || size <= 0 || !Number.isInteger(parseFloat(sizeInput))) {
        showError('size-message-container', '🛑 Error: Array size must be a positive whole number.');
        arraySize = null;
        document.getElementById('max-size-display').textContent = 'Not Set';
        return;
    }

    // Successfully set the size (Part 2: success)
    arraySize = size;
    myArray = []; // Reset array
    document.getElementById('max-size-display').textContent = arraySize;
    showMessage('size-message-container', `✅ Success: Array size set to ${arraySize}. You can now add elements.`);
    updateArrayDisplay();

    // Enable element addition and index checking (Part 3 & 9 setup)
    document.getElementById('element-input').disabled = false;
    document.getElementById('add-element-btn').disabled = false;
    document.getElementById('index-check-input').disabled = false;
    document.getElementById('check-index-btn').disabled = false;
    document.getElementById('remove-index-input').disabled = false; // ⭐ NEW: Enable Remove Input ⭐
    document.getElementById('remove-element-btn').disabled = false; // ⭐ NEW: Enable Remove Button ⭐
});

// 2. Add Element Handler (Part 3-7)
document.getElementById('add-element-btn').addEventListener('click', () => {
    document.getElementById('add-element-message-container').innerHTML = ''; // Clear previous add message
    const elementInput = document.getElementById('element-input');
    const elementValue = elementInput.value.trim();

    if (arraySize === null) {
        showError('add-element-message-container', '🛑 Error: Please set the array size first.');
        return;
    }

    // Part 7: Truncation Check (Array full)
    if (myArray.length >= arraySize) {
        showError('add-element-message-container', `🚫 Truncated Error: Array is already full! (Max size: ${arraySize})`);
        elementInput.value = ''; // Clear input
        return;
    }

    if (elementValue === '') {
        showError('add-element-message-container', '🛑 Error: Element cannot be empty.');
        return;
    }

    let elementToAdd;
    try {
        // Attempt to parse the input as a number, boolean, object, or array
        elementToAdd = JSON.parse(elementValue);
        
        // If it was successfully parsed as a non-string type, elementToAdd is the parsed value.
        // If it was successfully parsed as a string (e.g., if user entered '"string"'), it remains the parsed string.
    } catch (e) {
        // If parsing fails (e.g., user entered 'simple string' without quotes), treat it as a literal string.
        elementToAdd = elementValue;
    }

    // Part 6: Success
    const index = myArray.length;
    myArray.push(elementToAdd);
    showMessage('add-element-message-container', `✅ Success: Element entered at index **${index}**.`);
    
    elementInput.value = ''; // Clear input field
    updateArrayDisplay(); // Update live state (Part 8)
});

// 3. Index Check Handler (Part 9)
document.getElementById('check-index-btn').addEventListener('click', () => {
    document.getElementById('index-check-message-container').innerHTML = ''; // Clear previous check message
    const indexInput = document.getElementById('index-check-input').value;
    const index = parseInt(indexInput);

    if (arraySize === null || myArray.length === 0) {
        showError('index-check-message-container', '🛑 Error: Please set the array size and add elements first.');
        return;
    }

    // Part 9: Incorrect Index Error
    if (isNaN(index) || index < 0 || index >= myArray.length) {
        showError('index-check-message-container', `🛑 Error: Incorrect index '${indexInput}'. Valid indices are from 0 to ${myArray.length - 1}.`);
        return;
    }

    // Part 9: isArray check
    const element = myArray[index];
    const isAnArray = Array.isArray(element);
    
    // Stringify for clear display of complex types
    const elementValueString = JSON.stringify(element); 
    
    const resultMessage = isAnArray 
        ? `🎉 At index **${index}**, the element **is an Array**!`
        : `❌ At index **${index}**, the element is **NOT an Array**. It is a **${typeof element}** (Value: ${elementValueString})`;

    showMessage('index-check-message-container', resultMessage);
});

// ⭐ 4. Remove Element by Index Handler (NEW) ⭐
document.getElementById('remove-element-btn').addEventListener('click', () => {
    document.getElementById('remove-element-message-container').innerHTML = ''; // Clear previous message
    const indexInput = document.getElementById('remove-index-input').value;
    const index = parseInt(indexInput);

    if (myArray.length === 0) {
        showError('remove-element-message-container', '🛑 Error: Array is empty. Nothing to remove.');
        return;
    }

    // Validation: Check for incorrect index (not a number, negative, or out of bounds)
    if (isNaN(index) || index < 0 || index >= myArray.length) {
        showError('remove-element-message-container', `🛑 Error: Incorrect index '${indexInput}'. Valid indices are from 0 to ${myArray.length - 1}.`);
        return;
    }

    // Successful removal using splice(index, 1)
    const removedElement = myArray.splice(index, 1);
    
    showMessage('remove-element-message-container', `✅ Success: Element **removed at index ${index}**.`);

    document.getElementById('remove-index-input').value = ''; // Clear input field
    updateArrayDisplay();
});