// Get all the form elements
const fullNameInput = document.getElementById('fullName');
const studentIdInput = document.getElementById('studentId');
const graduationDateInput = document.getElementById('graduationDate');
const majorSelect = document.getElementById('major');
const selectAllCheckbox = document.getElementById('selectAll');
const typescriptCheckbox = document.getElementById('typescript');
const pythonCheckbox = document.getElementById('python');
const cppCheckbox = document.getElementById('cpp');
const resetButton = document.getElementById('resetButton');
const outputTextarea = document.getElementById('outputText');

// Add event listeners for blur events
fullNameInput.addEventListener('blur', render);
studentIdInput.addEventListener('blur', render);
graduationDateInput.addEventListener('blur', render);

// Add event listeners for change events
majorSelect.addEventListener('change', render);
typescriptCheckbox.addEventListener('change', render);
pythonCheckbox.addEventListener('change', render);
cppCheckbox.addEventListener('change', render);
selectAllCheckbox.addEventListener('change', handleSelectAll);

// Add event listener for reset button
resetButton.addEventListener('click', resetForm);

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

  const [day, month, year] = date.split('/').map(Number);
  const parsedDate = new Date(year, month - 1, day);
  
  return !isNaN(parsedDate.getTime()) &&
    parsedDate.getDate() === day &&
    parsedDate.getMonth() === month - 1 &&
    parsedDate.getFullYear() === year;
}
