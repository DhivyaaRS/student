const clasButton = document.getElementById('classbtn');
console.log(clasButton);

clasButton.addEventListener('submit', function(event) {
    event.preventDefault();
  // Get form values
  const claName = document.getElementById('claname').value;
  const claTeacher = document.getElementById('claTeacher').value;
  const classLimit = document.getElementById('claLimit').value;
  console.log("classname ======"+claName);
  console.log("claTeacher ======"+claTeacher);
  console.log("classLimit ======"+classLimit);

  // Validate inputs
  if (claName.trim() === '' || claTeacher.trim() === '' || classLimit.trim() === '') {
    alert('Please fill out all fields.');
    return;                 
  }

  // Create a new row
  const table = document.getElementById('classTable').getElementsByTagName('tbody')[0];
  const newRow = table.insertRow();

  // Insert cells and add data
  var count = 0;
  const classID = count++;
  const classNumberCell = newRow.insertCell(0);
  const claNameCell = newRow.insertCell(1);
  const claTeacherCell = newRow.insertCell(2);
  const classLimitCell = newRow.insertCell(3);
  const classActionCell = newRow.insertCell(4);

  classNumberCell.textContent = classID;
  claNameCell.textContent = claName;
  claTeacherCell.textContent = claTeacher;
  classLimitCell.textContent = classLimit;
  classActionCell.textContent = "Action";

  // Clear form fields
  document.getElementById('classForm').reset();
});
