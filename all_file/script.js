let students = JSON.parse(localStorage.getItem('students')) || [];
let editIndex = null;

// Page Switch
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  if (page === 'add') {
    document.getElementById('add-page').classList.add('active');
    document.getElementById('student-form').reset();
    editIndex = null;
    document.querySelector('button[type="submit"]').textContent = 'Add Student';
  } else {
    document.getElementById('list-page').classList.add('active');
    displayStudents();
  }
}

// Display Students
function displayStudents() {
  const listDiv = document.getElementById('Storage-Key');
  listDiv.innerHTML = '';

  if (students.length === 0) {
    listDiv.innerHTML = '<p style="text-align:center;color:gray;">No student added</p>';
    return;
  }

  students.forEach((student, index) => {
    const card = document.createElement('div');
    card.className = 'student-card';

    card.innerHTML = `
      <div class="student-info">
        <strong>${student.name}</strong> (ID: ${student.student_id})<br>
        Email: ${student.email} | Phone: ${student.phone} | Course: ${student.course}
      </div>
      <div class="actions">
        <button class="edit-btn" onclick="editStudent(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
      </div>
    `;

    listDiv.appendChild(card);
  });
}

// Add / Update Student
document.getElementById('student-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const studentData = {
    name: document.getElementById('name').value,
    student_id: document.getElementById('student_id').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    course: document.getElementById('course').value
  };

  if (editIndex === null) {
    students.push(studentData);
    alert('Student Added!');
  } else {
    students[editIndex] = studentData;
    alert('Student Updated!');
    editIndex = null;
  }

  localStorage.setItem('students', JSON.stringify(students));
  this.reset();
  showPage('list');
});

// Edit Student
function editStudent(index) {
  const student = students[index];

  document.getElementById('name').value = student.name;
  document.getElementById('student_id').value = student.student_id;
  document.getElementById('email').value = student.email;
  document.getElementById('phone').value = student.phone;
  document.getElementById('course').value = student.course;

  editIndex = index;
  document.querySelector('button[type="submit"]').textContent = 'Update Student';

  showPage('add');
}

// Delete Student
function deleteStudent(index) {
  if (confirm('Do you want to delete this student?')) {
    students.splice(index, 1);
    localStorage.setItem('students', JSON.stringify(students));
    displayStudents();
  }
}

// Load Default Page
window.onload = () => {
  showPage('list');
};