// --- Helper Function for Input Validation ---
/**
 * Validates if a given value is a positive number.
 * @param {*} value - The input value to validate.
 * @param {string} fieldName - The name of the field for error messages.
 * @param {HTMLElement} outputElement - The HTML element to display error messages.
 * @returns {boolean} True if valid (positive number), false otherwise.
 */
function isValidPositiveNumber(value, fieldName, outputElement) {
    if (isNaN(value) || value === null || value === "") {
        outputElement.innerText = `Error: Please enter a number for ${fieldName}.`;
        outputElement.classList.add('error');
        return false;
    }
    if (value <= 0) {
        outputElement.innerText = `Error: ${fieldName} must be a positive number.`;
        outputElement.classList.add('error');
        return false;
    }
    outputElement.classList.remove('error'); // Remove error class if previously set
    return true;
}

// --- Area Calculation Functions ---

/**
 * Calculates the area of a triangle using Heron's formula.
 * Validates triangle inequality theorem.
 * @param {number} a - Length of side A.
 * @param {number} b - Length of side B.
 * @param {number} c - Length of side C.
 * @returns {number | string} The area of the triangle or an error message.
 */
function calculateTriangleArea(a, b, c) {
    // Triangle Inequality Theorem: Sum of any two sides must be greater than the third side
    if (!((a + b > c) && (a + c > b) && (b + c > a))) {
        return "Error: The given side lengths do not form a valid triangle.";
    }

    // Heron's Formula
    const s = (a + b + c) / 2; // Semi-perimeter
    const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));

    // Check if the area calculation resulted in NaN (e.g., due to floating point precision issues with very small sides, or very large invalid sides)
    if (isNaN(area)) {
        return "Error: Could not calculate area. Please check side lengths.";
    }

    return area;
}

/**
 * Calculates the area of a rectangle.
 * @param {number} length - The length of the rectangle.
 * @param {number} width - The width of the rectangle.
 * @returns {number} The area of the rectangle.
 */
function calculateRectangleArea(length, width) {
    return length * width;
}

/**
 * Calculates the area of a circle.
 * @param {number} radius - The radius of the circle.
 * @returns {number} The area of the circle.
 */
function calculateCircleArea(radius) {
    return Math.PI * radius * radius;
}

// --- Get HTML Elements ---
// Triangle
const triangleSideAInput = document.getElementById('triangleSideA');
const triangleSideBInput = document.getElementById('triangleSideB');
const triangleSideCInput = document.getElementById('triangleSideC');
const calculateTriangleButton = document.getElementById('calculateTriangle');
const triangleResultOutput = document.getElementById('triangleResult');

// Rectangle
const rectangleLengthInput = document.getElementById('rectangleLength');
const rectangleWidthInput = document.getElementById('rectangleWidth');
const calculateRectangleButton = document.getElementById('calculateRectangle');
const rectangleResultOutput = document.getElementById('rectangleResult');

// Circle
const circleRadiusInput = document.getElementById('circleRadius');
const calculateCircleButton = document.getElementById('calculateCircle');
const circleResultOutput = document.getElementById('circleResult');

// --- Event Listeners and Handlers ---

calculateTriangleButton.addEventListener('click', () => {
    // Clear previous output/error
    triangleResultOutput.innerText = '';
    triangleResultOutput.classList.remove('error');

    const sideA = parseFloat(triangleSideAInput.value);
    const sideB = parseFloat(triangleSideBInput.value);
    const sideC = parseFloat(triangleSideCInput.value);

    // Validate inputs
    if (
        !isValidPositiveNumber(sideA, "Side A", triangleResultOutput) ||
        !isValidPositiveNumber(sideB, "Side B", triangleResultOutput) ||
        !isValidPositiveNumber(sideC, "Side C", triangleResultOutput)
    ) {
        return; // Stop if any input is invalid
    }

    const area = calculateTriangleArea(sideA, sideB, sideC);

    if (typeof area === 'string' && area.startsWith("Error:")) {
        triangleResultOutput.innerText = area;
        triangleResultOutput.classList.add('error');
    } else {
        triangleResultOutput.innerText = `Area: ${area.toFixed(2)} sq. units`;
    }
});

calculateRectangleButton.addEventListener('click', () => {
    // Clear previous output/error
    rectangleResultOutput.innerText = '';
    rectangleResultOutput.classList.remove('error');

    const length = parseFloat(rectangleLengthInput.value);
    const width = parseFloat(rectangleWidthInput.value);

    // Validate inputs
    if (
        !isValidPositiveNumber(length, "Length", rectangleResultOutput) ||
        !isValidPositiveNumber(width, "Width", rectangleResultOutput)
    ) {
        return; // Stop if any input is invalid
    }

    const area = calculateRectangleArea(length, width);
    rectangleResultOutput.innerText = `Area: ${area.toFixed(2)} sq. units`;
});

calculateCircleButton.addEventListener('click', () => {
    // Clear previous output/error
    circleResultOutput.innerText = '';
    circleResultOutput.classList.remove('error');

    const radius = parseFloat(circleRadiusInput.value);

    // Validate input
    if (!isValidPositiveNumber(radius, "Radius", circleResultOutput)) {
        return; // Stop if input is invalid
    }

    const area = calculateCircleArea(radius);
    circleResultOutput.innerText = `Area: ${area.toFixed(2)} sq. units`;
});

// Initial console log for guidance
console.log("Welcome to the Area Calculator! Interact directly on the webpage.");
console.log("Check the console for any debugging messages if needed.");