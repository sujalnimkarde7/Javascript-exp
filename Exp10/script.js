// Get the number passed as a command-line argument
// process.argv[2] holds the first argument after 'node script.js'
const numStr = process.argv[2];
const number = parseInt(numStr);

// Check if an argument was provided and if it is a valid integer
if (isNaN(number) || numStr === undefined) {
    console.error("Error: Please provide a valid number as an argument.");
    // Exit with an error code
    process.exit(1);
}

// Check for the error condition: input is 0
if (number === 0) {
    console.error("Error: Cannot print the multiplication table for 0.");
    // Exit with an error code
    process.exit(1);
}

// -------------------------------------------------------------------
// 1. Print Table using a FOR Loop (The original method)
// -------------------------------------------------------------------
console.log(`\n--- Multiplication Table for ${number} (FOR Loop) ---\n`);

for (let i = 1; i <= 10; i++) {
    const result = number * i;
    console.log(`${number} x ${i} = ${result}`);
}

// -------------------------------------------------------------------
// 2. Print Table using a WHILE Loop
// -------------------------------------------------------------------
console.log(`\n--- Multiplication Table for ${number} (WHILE Loop) ---\n`);

let j = 1; // Initialize the counter outside the loop
while (j <= 10) {
    const result = number * j;
    console.log(`${number} x ${j} = ${result}`);
    j++; // Increment the counter inside the loop
}

// -------------------------------------------------------------------
// 3. Print Table using a DO-WHILE Loop
// -------------------------------------------------------------------
console.log(`\n--- Multiplication Table for ${number} (DO-WHILE Loop) ---\n`);

let k = 1; // Initialize the counter outside the loop
do {
    const result = number * k;
    console.log(`${number} x ${k} = ${result}`);
    k++; // Increment the counter inside the loop
} while (k <= 10); // Condition is checked after the first iteration

console.log("\n");