document.getElementById('stringForm').addEventListener('submit', function (event) {
    event.preventDefault();

    let string1 = document.getElementById('string1').value;
    let string2 = document.getElementById('string2').value;

    // 1. Strict Equality Comparison
    let strictEquality = (string1 === string2);
    // 2. loose Equality Comparison
    let looseEquality = (string1 == string2);

    // 3. Compare lengths
    let lengthComparison = "";
    if (string1.length > string2.length) {
        lengthComparison = `"${string1}" is longer than "${string2}"`;
    } else if (string1.length < string2.length) {
        lengthComparison = `"${string2}" is longer than "${string1}"`;
    } else {
        lengthComparison = `"${string1}" and "${string2}" are of equal length`;
    }

    // 4. Alphabetical order using localeCompare
    let alphabeticalOrder = "";
    let cmp = string1.localeCompare(string2);
    if (cmp < 0) {
        alphabeticalOrder = `"${string1}" and "${string2}" are not the same..`;
    } else if (cmp > 0) {
        alphabeticalOrder = `"${string2}" and "${string1}" are not the same..`;
    } else {
        alphabeticalOrder = `"${string1}" and "${string2}" are the same.`;
    }

    // 5. Devlopers Logic
    let dev_result = "";
    if (string1.toLowerCase() === string2.toLowerCase()) {
        dev_result = `"${string1}" & "${string2}" are equal according to devlopers logic.`;
    } else {
        dev_result = `"${string1}" & "${string2}" are not equal according to devlopers logic.`;
    }


    // Output results
    document.getElementById('output').innerHTML = `
        <p><strong>String 1:</strong> ${string1}</p>
        <p><strong>String 2:</strong> ${string2}</p>
        <p><strong>Strict Equality (===):</strong> ${strictEquality}</p>
        <p><strong>Loose Equality (==):</strong> ${looseEquality}</p>
        <p><strong>Length Comparison:</strong> ${lengthComparison}</p>
        <p><strong>Alphabetical Order (localeCompare):</strong> ${alphabeticalOrder}</p>
        <p><strong>Devlopers Logic Compare:</strong> ${dev_result}</p>
    `;
});