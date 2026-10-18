// Storage Key for LocalStorage persistence
const STORAGE_KEY = 'student_results_db';

document.addEventListener('DOMContentLoaded', displayStudents);

const studentForm = document.getElementById('student-form');
studentForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const rollNo = parseInt(document.getElementById('rollNo').value);
    const name = document.getElementById('studentName').value.trim();
    const math = parseInt(document.getElementById('math').value);
    const science = parseInt(document.getElementById('science').value);
    const english = parseInt(document.getElementById('english').value);

    let students = getStudentsFromStorage();

    // Check if Roll No already exists
    if (students.some(student => student.rollNo === rollNo)) {
        alert('❌ A student with this Roll Number already exists!');
        return;
    }

    // Calculation logic
    const total = math + science + english;
    const percentage = (total / 3).toFixed(2);
    const grade = calculateGrade(percentage);

    const newStudent = { rollNo, name, math, science, english, total, percentage, grade };
    students.push(newStudent);

    saveStudentsToStorage(students);
    displayStudents();
    studentForm.reset();
});

function calculateGrade(percentage) {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B';
    if (percentage >= 60) return 'C';
    if (percentage >= 50) return 'D';
    return 'F';
}

function getStudentsFromStorage() {
    return localStorage.getItem(STORAGE_KEY) ? JSON.parse(localStorage.getItem(STORAGE_KEY)) : [];
}

function saveStudentsToStorage(students) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function displayStudents() {
    const students = getStudentsFromStorage();
    const tableBody = document.getElementById('tableBody');
    const noDataMessage = document.getElementById('noDataMessage');

    tableBody.innerHTML = '';

    if (students.length === 0) {
        noDataMessage.style.display = 'block';
        return;
    }

    noDataMessage.style.display = 'none';

    students.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.rollNo}</td>
            <td>${student.name}</td>
            <td>${student.math}</td>
            <td>${student.science}</td>
            <td>${student.english}</td>
            <td>${student.total}</td>
            <td>${student.percentage}%</td>
            <td><span class="badge badge-${student.grade.replace('+', '-plus')}">${student.grade}</span></td>
            <td><button class="action-btn" onclick="deleteStudent(${student.rollNo})">Delete</button></td>
        `;
        tableBody.appendChild(row);
    });
}

function deleteStudent(rollNo) {
    if (confirm(`Are you sure you want to delete record for Roll No: ${rollNo}?`)) {
        let students = getStudentsFromStorage();
        students = students.filter(student => student.rollNo !== rollNo);
        saveStudentsToStorage(students);
        displayStudents();
    }
}

function searchStudents() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const rows = document.querySelectorAll('#tableBody tr');

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(query) ? '' : 'none';
    });
}

function clearAllRecords() {
    if (confirm('⚠️ Are you sure you want to delete ALL records?')) {
        localStorage.removeItem(STORAGE_KEY);
        displayStudents();
    }
}