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
