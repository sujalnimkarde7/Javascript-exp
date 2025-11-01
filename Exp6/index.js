let arr = [];
let MAX_SIZE = 0; // 0 means no limit initially

// Helper function to clear all result boxes
function clearResults(currentId) {
    // Removed 'setResult'
    const ids = ['sizeResult', 'removeResult', 'checkResult', 'emptyResult', 'addResult']; 
    ids.forEach(id => {
        const element = document.getElementById(id);
        if (element && id !== currentId) {
            element.textContent = '';
            // Reset to default blue for cleared boxes (optional, but good practice)
            element.style.borderLeftColor = '#007bff'; 
        }
    });
}

function displayArray() {
    document.getElementById('arrayDisplay').textContent = `[ ${arr.join(', ')} ]`;
}

function setArraySize() {
    const sizeInput = document.getElementById('arraySize').value;
    const newSize = parseInt(sizeInput);
    const sizeResultBox = document.getElementById('sizeResult');
    
    // 1. Array Size Validation
    if (isNaN(newSize) || newSize < 0) {
        sizeResultBox.textContent = 'Error: Please enter a non-negative number for the size limit.';
        sizeResultBox.style.borderLeftColor = '#dc3545'; // Red for error
        clearResults('sizeResult');
        return;
    }

    // New size must not be less than the current array length (if not 0)
    if (newSize > 0 && newSize < arr.length) {
        sizeResultBox.textContent = `Error: Cannot set size to ${newSize}. The current array has ${arr.length} elements. Empty the array first or set a larger size.`;
        sizeResultBox.style.borderLeftColor = '#dc3545'; // Red for error
        clearResults('sizeResult');
        return;
    }

    MAX_SIZE = newSize;
    if (MAX_SIZE === 0) {
        sizeResultBox.textContent = 'Size limit removed (max size: 0).';
    } else {
        sizeResultBox.textContent = `Size limit set to ${MAX_SIZE}.`;
    }
    sizeResultBox.style.borderLeftColor = '#007bff'; // Blue for success
    clearResults('sizeResult');
}

// ⭐ REMOVED setArray() FUNCTION ⭐


// ⭐ MODIFIED addElement() for single entry as the main input method ⭐
function addElement() {
    const value = document.getElementById('addInput').value.trim();
    const addResultBox = document.getElementById('addResult');
    
    // --- 1. Input Validation ---
    if (!value) {
        // Check if the input is empty
        addResultBox.textContent = 'Error: Please enter a value to add.';
        addResultBox.style.borderLeftColor = '#dc3545'; // Red for error
        clearResults('addResult');
        return;
    }

    // --- 2. Check for Incorrect/Invalid Element (example) ---
    // The example check remains: If the input is the word "INVALID" (case-insensitive)
    if (value.toUpperCase() === 'INVALID') {
        addResultBox.textContent = `Error: The element "${value}" is incorrect/invalid.`;
        addResultBox.style.borderLeftColor = '#dc3545'; // Red for error
        clearResults('addResult');
        return;
    }
    
    // --- 3. Size Limit Check ---
    if (MAX_SIZE > 0 && arr.length >= MAX_SIZE) {
        addResultBox.textContent = `Error: Cannot add element. Array is full (Max size: ${MAX_SIZE}).`;
        addResultBox.style.borderLeftColor = '#dc3545'; // Red for error
        clearResults('addResult');
        return;
    }

    // --- 4. Success: Add Element ---
    arr.push(value);
    document.getElementById('addInput').value = ''; // Clear the input field
    
    addResultBox.textContent = `Added "${value}". Current size: ${arr.length}.`;
    addResultBox.style.borderLeftColor = '#007bff'; // Blue for success
    
    displayArray();
    clearResults('addResult');
}


function removeElement() {
    const value = document.getElementById('removeInput').value.trim();
    const removeResultBox = document.getElementById('removeResult');
    
    if (!value) {
        removeResultBox.textContent = 'Please enter a value to remove.';
        removeResultBox.style.borderLeftColor = '#ffc107';
        clearResults('removeResult');
        return;
    }

    // Find the index of the first occurrence
    const index = arr.indexOf(value);
    
    if (index !== -1) {
        arr.splice(index, 1);
        removeResultBox.textContent = 
            `Removed "${value}" at index ${index}.`;
        removeResultBox.style.borderLeftColor = '#007bff';
    } else {
        removeResultBox.textContent = 
            `"${value}" not found in array.`;
        removeResultBox.style.borderLeftColor = '#dc3545';
    }
    
    displayArray();
    clearResults('removeResult');
}

function checkValue() {
    const value = document.getElementById('checkInput').value.trim();
    const checkResultBox = document.getElementById('checkResult');

    if (!value) {
        checkResultBox.textContent = 'Please enter a value to check.';
        checkResultBox.style.borderLeftColor = '#ffc107';
        clearResults('checkResult');
        return;
    }

    // Find the index of the first occurrence
    const index = arr.indexOf(value);
    
    if (index !== -1) {
        checkResultBox.textContent = 
            `Array contains "${value}" at index ${index}.`;
        checkResultBox.style.borderLeftColor = '#007bff';
    } else {
        checkResultBox.textContent = 
            `Array does not contain "${value}".`;
        checkResultBox.style.borderLeftColor = '#dc3545';
    }
    
    clearResults('checkResult');
}

function emptyArray() {
    arr = [];
    displayArray();
    const emptyResultBox = document.getElementById('emptyResult');
    emptyResultBox.textContent = 'Array emptied. Array: [ ]';
    emptyResultBox.style.borderLeftColor = '#007bff';
    clearResults('emptyResult');
}