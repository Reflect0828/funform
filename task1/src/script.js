// Get all the form elements
const fullNameInput = document.getElementById("fullName");
const studentIdInput = document.getElementById("studentId");
const graduationDateInput = document.getElementById("graduationDate");
const majorSelect = document.getElementById("major");
const selectAllCheckbox = document.getElementById("selectAll");
const typescriptCheckbox = document.getElementById("typescript");
const pythonCheckbox = document.getElementById("python");
const cppCheckbox = document.getElementById("cpp");
const resetButton = document.getElementById("resetButton");
const outputTextarea = document.getElementById("outputText");

// Add event listeners for blur events
fullNameInput.addEventListener("blur", render);
studentIdInput.addEventListener("blur", render);
graduationDateInput.addEventListener("blur", render);

// Add event listeners for change events
majorSelect.addEventListener("change", render);
typescriptCheckbox.addEventListener("change", render);
pythonCheckbox.addEventListener("change", render);
cppCheckbox.addEventListener("change", render);
selectAllCheckbox.addEventListener("change", handleSelectAll);

// Add event listener for reset button
resetButton.addEventListener("click", resetForm);

// Function to validate full name
function isValidFullName(name) {
  return name && name.length >= 3 && name.length <= 50;
}

// Function to validate student ID
function isValidStudentId(id) {
  return /^z[0-9]{7}$/.test(id);
}

// Function to validate graduation date
function isValidGraduationDate(date) {
  if (!/^[0-9]{2}\/[0-9]{2}\/[0-9]{4}$/.test(date)) {
    return false;
  }

  const [day, month, year] = date.split("/").map(Number);
  const parsedDate = new Date(year, month - 1, day);

  return (
    !isNaN(parsedDate.getTime()) &&
    parsedDate.getDate() === day &&
    parsedDate.getMonth() === month - 1 &&
    parsedDate.getFullYear() === year
  );
}

// Function to get the graduation status
function getGraduationStatus(graduationDate) {
  const [day, month, year] = graduationDate.split("/").map(Number);
  const gradDate = new Date(year, month - 1, day);
  gradDate.setHours(0, 0, 0, 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffTime = gradDate.getTime() - today.getTime();
  const diffDays = Math.abs(Math.floor(diffTime / (1000 * 60 * 60 * 24)));

  if (gradDate.getTime() === today.getTime()) {
    return {
      verb: "graduate",
      timePhrase: "today",
      tense: "present",
    };
  } else if (gradDate > today) {
    return {
      verb: "graduate",
      timePhrase: `in ${diffDays} day${diffDays !== 1 ? "s" : ""}`,
      tense: "future",
    };
  } else {
    return {
      verb: "graduated",
      timePhrase: `${diffDays} day${diffDays !== 1 ? "s" : ""} ago`,
      tense: "past",
    };
  }
}

// Function to get the major verb
function getMajorVerb(graduationTense) {
  return graduationTense === "past" ? "majored" : "major";
}

// Function to get the favorite programming languages text
function getFavLanguagesText() {
  const selectedLanguages = [];

  if (typescriptCheckbox.checked) selectedLanguages.push("TypeScript");
  if (pythonCheckbox.checked) selectedLanguages.push("Python");
  if (cppCheckbox.checked) selectedLanguages.push("C++");

  if (selectedLanguages.length === 0) {
    return "I have no favourite programming language";
  } else if (selectedLanguages.length === 1) {
    return `my favourite programming language is ${selectedLanguages[0]}`;
  } else {
    const lastLang = selectedLanguages.pop();
    return `my favourite programming languages are ${selectedLanguages.join(
      ", "
    )}, and ${lastLang}`;
  }
}

// Function to handle the "Select All" checkbox
function handleSelectAll() {
  typescriptCheckbox.checked = selectAllCheckbox.checked;
  pythonCheckbox.checked = selectAllCheckbox.checked;
  cppCheckbox.checked = selectAllCheckbox.checked;
  render();
}

// Function to check if all programming languages are selected
function updateSelectAllCheckbox() {
  selectAllCheckbox.checked =
    typescriptCheckbox.checked && pythonCheckbox.checked && cppCheckbox.checked;
}

// Add event listeners to update the "Select All" checkbox
typescriptCheckbox.addEventListener("change", updateSelectAllCheckbox);
pythonCheckbox.addEventListener("change", updateSelectAllCheckbox);
cppCheckbox.addEventListener("change", updateSelectAllCheckbox);

// Function to reset the form
function resetForm() {
  fullNameInput.value = "";
  studentIdInput.value = "";
  graduationDateInput.value = "";
  majorSelect.value = "Computer Science";
  selectAllCheckbox.checked = false;
  typescriptCheckbox.checked = false;
  pythonCheckbox.checked = false;
  cppCheckbox.checked = false;
  outputTextarea.value = "";
}

// render function
function render() {
  updateSelectAllCheckbox();

  if (!isValidFullName(fullNameInput.value)) {
    outputTextarea.value = "Please input a valid full name";
    return;
  }

  if (!isValidStudentId(studentIdInput.value)) {
    outputTextarea.value = "Please input a valid student ID";
    return;
  }

  if (!isValidGraduationDate(graduationDateInput.value)) {
    outputTextarea.value = "Please input a valid graduation date";
    return;
  }

  const graduationStatus = getGraduationStatus(graduationDateInput.value);

  const fullName = fullNameInput.value;
  const studentId = studentIdInput.value;
  const major = majorSelect.value;
  const majorVerb = getMajorVerb(graduationStatus.tense);
  const favLanguagesText = getFavLanguagesText();

  outputTextarea.value = `My name is ${fullName} (${studentId}), and I ${graduationStatus.verb} ${graduationStatus.timePhrase}. I ${majorVerb} in ${major}, and ${favLanguagesText}.`;
}
