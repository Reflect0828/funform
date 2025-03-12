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
