// Helper function for debouncing (Kept, but not used by input fields anymore)
const debounce = (func, delay = 500) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
};

// --- Get DOM Elements ---
const formContainer = document.getElementById("formContainer");
const form = document.getElementById("studentForm");
const successScreen = document.getElementById("successScreen");
const logoutButton = document.getElementById("logoutButton"); 
const resetBtn = document.getElementById("resetBtn");

const nameInput = document.getElementById("name");
const addressInput = document.getElementById("address");
const pincodeInput = document.getElementById("pincode");
const stateInput = document.getElementById("state"); 
const genderSelect = document.getElementById("gender");
const mobileInput = document.getElementById("mobile");
const emailInput = document.getElementById("email");
const userNameDisplay = document.getElementById("userNameDisplay");

const allInputs = form.querySelectorAll("input, select");

const nameError = document.getElementById("nameError");
const addressError = document.getElementById("addressError");
const pincodeError = document.getElementById("pincodeError");
const stateError = document.getElementById("stateError");
const genderError = document.getElementById("genderError");
const mobileError = document.getElementById("mobileError");
const emailError = document.getElementById("emailError");
const allErrors = document.querySelectorAll(".error-message");

const setValidationState = (input, isValid) => {
  if (isValid) {
    input.classList.add("valid");
    input.classList.remove("invalid");
  } else {
    input.classList.add("invalid");
    input.classList.remove("valid");
  }
};

// --- Validation Functions (No Change) ---
const validateName = () => {
  const nameRegex = /^[a-zA-Z\s]+$/;
  const nameValue = nameInput.value.trim();
  const isValid = nameValue.length >= 2 && nameRegex.test(nameValue);
  nameError.textContent = isValid
    ? ""
    : "Name must be at least 2 letters and contain only alphabets/spaces.";
  setValidationState(nameInput, isValid);
  return isValid;
};

const validateAddress = () => {
  const isValid = addressInput.value.trim().length >= 5;
  addressError.textContent = isValid
    ? ""
    : "Address must be at least 5 characters.";
  setValidationState(addressInput, isValid);
  return isValid;
};

const validatePincode = () => {
  const pincodeRegex = /^[1-9]\d{5}$/;
  const isValid = pincodeRegex.test(pincodeInput.value.trim());
  pincodeError.textContent = isValid
    ? ""
    : "Pincode must be 6 digits (1-9 followed by 5 digits).";
  setValidationState(pincodeInput, isValid);
  return isValid;
};

const validateState = () => {
  const isValid = stateInput.value !== "";
  stateError.textContent = isValid
    ? ""
    : "Please select your state / UT.";
  setValidationState(stateInput, isValid);
  return isValid;
};

const validateGender = () => {
  const isValid = genderSelect.value !== "";
  genderError.textContent = isValid ? "" : "Please select your gender.";
  setValidationState(genderSelect, isValid);
  return isValid;
};

const validateMobile = () => {
  const mobileRegex = /^[789]\d{9}$/;
  const isValid = mobileRegex.test(mobileInput.value.trim());
  mobileError.textContent = isValid
    ? ""
    : "Must be a 10-digit number starting with 7, 8, or 9.";
  setValidationState(mobileInput, isValid);
  return isValid;
};

const validateEmail = () => {
  const emailValue = emailInput.value.trim();
  const emailRegex = /^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  let isValid = emailRegex.test(emailValue);

  if (!isValid) {
     emailError.textContent = "Please enter a valid email address.";
  } else {
     emailError.textContent = "";
  }
  
  setValidationState(emailInput, isValid);
  return isValid;
};

const resetForm = () => {
  form.reset();
  allErrors.forEach((error) => (error.textContent = ""));
  allInputs.forEach((input) => {
    input.classList.remove("valid", "invalid");
  });
};

// Function to handle moving back to the form (e.g., on logout)
const returnToForm = () => {
    successScreen.style.display = "none";
    formContainer.style.display = "grid"; 
    // HIDE Logout button when returning to form
    logoutButton.classList.add("initially-hidden"); 
    resetForm();
}


// --- Attach Event Listeners ---

// Prevents form submission when pressing ENTER key
form.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
    }
});


// Input filtering for Name (only letters/spaces)
nameInput.addEventListener("keydown", (event) => {
  if (event.key.length === 1 && !/^[a-zA-Z\s]$/.test(event.key)) {
    event.preventDefault();
  }
});

// Input filtering for Mobile and Pincode (only digits)
mobileInput.addEventListener("input", () => {
  mobileInput.value = mobileInput.value.replace(/\D/g, "");
});

pincodeInput.addEventListener("input", () => {
  pincodeInput.value = pincodeInput.value.replace(/\D/g, "");
});

// *** IMPORTANT: REMOVED ALL DEBOUNCED INPUT/BLUR/CHANGE LISTENERS ***
// *** Validation now ONLY occurs inside the form.addEventListener("submit") block ***


// Reset functionality
resetBtn.addEventListener("click", resetForm);

// Form Submission
form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Run all validation functions and store results - THIS IS THE ONLY TIME VALIDATION RUNS
  const isNameValid = validateName();
  const isAddressValid = validateAddress();
  const isPincodeValid = validatePincode();
  const isStateValid = validateState();
  const isGenderValid = validateGender();
  const isMobileValid = validateMobile();
  const isEmailValid = validateEmail();

  // Check if ALL validations passed
  if (
    isNameValid &&
    isAddressValid &&
    isPincodeValid &&
    isStateValid &&
    isGenderValid &&
    isMobileValid &&
    isEmailValid
  ) {
    // Show success screen
    userNameDisplay.textContent = nameInput.value.trim();
    formContainer.style.display = "none";
    successScreen.style.display = "block";
    // SHOW Logout button when success screen is displayed
    logoutButton.classList.remove("initially-hidden"); 
  }
});

// Logout Button Listener
logoutButton.addEventListener("click", returnToForm);