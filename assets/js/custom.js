document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("lab11-contact-form");
  if (!form) return;

  const firstNameInput = document.getElementById("firstName");
  const lastNameInput = document.getElementById("lastName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const addressInput = document.getElementById("address");
  const rating1Input = document.getElementById("rating1");
  const rating2Input = document.getElementById("rating2");
  const rating3Input = document.getElementById("rating3");

  const submitBtn = document.getElementById("submitBtn");
  const clearBtn = document.getElementById("clearBtn");
  const resultBox = document.getElementById("form-result");
  const dataBox = document.getElementById("submitted-data");
  const avgBox = document.getElementById("average-rating");

  const nameRegex = /^[A-Za-zÀ-ž\s'-]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (message) {
      input.classList.add("is-invalid");
      input.classList.remove("is-valid");
      if (errorEl) errorEl.textContent = message;
      return false;
    }
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    if (errorEl) errorEl.textContent = "";
    return true;
  }

  function formatLithuanianPhone(rawValue) {
    let digits = rawValue.replace(/\D/g, "");

    if (digits.startsWith("370")) {
      digits = digits.slice(3);
    } else if (digits.startsWith("8") && digits.length > 8) {
      digits = digits.slice(1);
    }

    digits = digits.slice(0, 8);

    if (digits.length === 0) return "";
    if (digits.length <= 3) return `+370 ${digits}`;
    return `+370 ${digits.slice(0, 3)} ${digits.slice(3)}`;
  }

  function validateFirstName() {
    const val = firstNameInput.value.trim();
    if (!val) return setError(firstNameInput, "firstNameError", "First name is required.");
    if (!nameRegex.test(val)) return setError(firstNameInput, "firstNameError", "Letters only.");
    return setError(firstNameInput, "firstNameError", "");
  }

  function validateLastName() {
    const val = lastNameInput.value.trim();
    if (!val) return setError(lastNameInput, "lastNameError", "Last name is required.");
    if (!nameRegex.test(val)) return setError(lastNameInput, "lastNameError", "Letters only.");
    return setError(lastNameInput, "lastNameError", "");
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    if (!val) return setError(emailInput, "emailError", "Email is required.");
    if (!emailRegex.test(val)) return setError(emailInput, "emailError", "Enter a valid email address.");
    return setError(emailInput, "emailError", "");
  }

  function validatePhone() {
    const formatted = formatLithuanianPhone(phoneInput.value);
    phoneInput.value = formatted;
    const digits = formatted.replace(/\D/g, "");
    if (!digits) return setError(phoneInput, "phoneError", "Phone number is required.");
    if (digits.length !== 11 || !digits.startsWith("3706")) {
      return setError(phoneInput, "phoneError", "Use format +370 6xx xxxxx.");
    }
    return setError(phoneInput, "phoneError", "");
  }

  function validateAddress() {
    const val = addressInput.value.trim();
    if (!val) return setError(addressInput, "addressError", "Address is required.");
    return setError(addressInput, "addressError", "");
  }

  function validateRating(input, errorId) {
    const num = Number(input.value);
    if (input.value.trim() === "") return setError(input, errorId, "Rating is required (1-10).");
    if (!Number.isFinite(num) || num < 1 || num > 10) {
      return setError(input, errorId, "Must be between 1 and 10.");
    }
    return setError(input, errorId, "");
  }

  function updateSubmitState() {
    const isValid =
      validateFirstName() &&
      validateLastName() &&
      validateEmail() &&
      validatePhone() &&
      validateAddress() &&
      validateRating(rating1Input, "rating1Error") &&
      validateRating(rating2Input, "rating2Error") &&
      validateRating(rating3Input, "rating3Error");

    submitBtn.disabled = !isValid;
    return isValid;
  }

  firstNameInput.addEventListener("input", updateSubmitState);
  lastNameInput.addEventListener("input", updateSubmitState);
  emailInput.addEventListener("input", updateSubmitState);
  phoneInput.addEventListener("input", updateSubmitState);
  addressInput.addEventListener("input", updateSubmitState);
  rating1Input.addEventListener("input", updateSubmitState);
  rating2Input.addEventListener("input", updateSubmitState);
  rating3Input.addEventListener("input", updateSubmitState);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!updateSubmitState()) return;

    const r1 = Number(rating1Input.value);
    const r2 = Number(rating2Input.value);
    const r3 = Number(rating3Input.value);
    const average = Number(((r1 + r2 + r3) / 3).toFixed(2));

    const formData = {
      firstName: firstNameInput.value.trim(),
      lastName: lastNameInput.value.trim(),
      email: emailInput.value.trim(),
      phoneNumber: phoneInput.value.trim(),
      address: addressInput.value.trim(),
      ratings: {
        q1: r1,
        q2: r2,
        q3: r3
      },
      averageRating: average
    };

    console.log(formData);

    dataBox.innerHTML = `
      <p>First name: ${formData.firstName}</p>
      <p>Last name: ${formData.lastName}</p>
      <p>Email: ${formData.email}</p>
      <p>Phone number: ${formData.phoneNumber}</p>
      <p>Address: ${formData.address}</p>
      <p>Rating 1: ${formData.ratings.q1}</p>
      <p>Rating 2: ${formData.ratings.q2}</p>
      <p>Rating 3: ${formData.ratings.q3}</p>
    `;
    avgBox.textContent = `${formData.firstName} ${formData.lastName}: ${average}`;
    resultBox.style.display = "block";
  });

  clearBtn.addEventListener("click", () => {
    form.reset();

    const inputs = [
      firstNameInput, lastNameInput, emailInput, phoneInput,
      addressInput, rating1Input, rating2Input, rating3Input
    ];
    const errorIds = [
      "firstNameError", "lastNameError", "emailError", "phoneError",
      "addressError", "rating1Error", "rating2Error", "rating3Error"
    ];

    inputs.forEach((inp) => inp.classList.remove("is-invalid", "is-valid"));
    errorIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "";
    });

    dataBox.innerHTML = "";
    avgBox.textContent = "";
    resultBox.style.display = "none";
    submitBtn.disabled = true;
  });

  updateSubmitState();
});