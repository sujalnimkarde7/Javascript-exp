// Function to display results
function displayResult(title, content, className = '') {
    const resultDiv = document.createElement('div');
    resultDiv.className = 'result-item';
    const titleElement = document.createElement('h3');
    titleElement.textContent = title;
    const contentElement = document.createElement('p');
    contentElement.textContent = content;
    if (className) contentElement.className = className;
    resultDiv.appendChild(titleElement);
    resultDiv.appendChild(contentElement);
    // Clear previous results and add new one
    const results = document.getElementById('results');
    results.innerHTML = '';
    results.appendChild(resultDiv);
}

// Reverse String Function
function reverseString() {
    const input = document.getElementById('reverseInput').value.trim();
    if (!input) {
        alert('Please enter a string to reverse!');
        return;
    }
    let reversed = '';
    for (let i = input.length - 1; i >= 0; i--) {
        reversed += input[i];
    }
    displayResult('Reversed String', reversed);
}

// Check Palindrome Function
function checkPalindrome() {
    const input = document.getElementById('palindromeInput').value.trim();
    if (!input) {
        alert('Please enter a string to check!');
        return;
    }
    const cleanString = input.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
    const isPalindrome = cleanString === cleanString.split('').reverse().join('');
    const result = isPalindrome ? 
        `"${input}" is a palindrome!` : 
        `"${input}" is not a palindrome.`;
    const className = isPalindrome ? 'palindrome-true' : 'palindrome-false';
    displayResult('Palindrome Check', result, className);
}

// Perform single replacement
function performReplace() {
    const input = document.getElementById('replaceInput').value;
    const oldString = document.getElementById('oldChar').value;
    const newString = document.getElementById('newChar').value;
    if (!input) {
        alert('Please enter a string for replacement!');
        return;
    }
    if (!oldString || !newString) {
        alert('Please enter both strings!');
        return;
    }
    // The replace() method without the 'g' flag only replaces the first occurrence of the string.
    const replaced = input.replace(oldString, newString);
    displayResult('String with First Occurrence Replaced', 
        `Original: "${input}"\nReplaced first "${oldString}" with "${newString}"\nResult: "${replaced}"`);
}

// Perform global replacement
function performReplaceAll() {
    const input = document.getElementById('replaceInput').value;
    const oldString = document.getElementById('oldChar').value;
    const newString = document.getElementById('newChar').value;
    if (!input) {
        alert('Please enter a string for replacement!');
        return;
    }
    if (!oldString || !newString) {
        alert('Please enter both strings!');
        return;
    }
    // The replace() method with a global regular expression ('g') replaces all occurrences.
    // The regular expression constructor is used to ensure the 'oldString' is treated as a pattern.
    const replaced = input.replace(new RegExp(oldString, 'g'), newString);
    displayResult('String with All Occurrences Replaced', 
        `Original: "${input}"\nReplaced all "${oldString}" with "${newString}"\nResult: "${replaced}"`);
}