// 1. Initial Data Store Configuration (Our Student Database array)
let students = [
    { name: "Rahul Patel", roll: "AIML-101", grade: "8.9" },
    { name: "Sneha Reddy", roll: "AIML-102", grade: "9.5" }
];

// 2. Select Core HTML DOM Elements
const studentForm = document.getElementById('studentForm');
const studentTableBody = document.getElementById('studentTableBody');
const totalStudentsCount = document.getElementById('totalStudentsCount');
const averageCgpaCount = document.getElementById('averageCgpaCount');

// 3. New Analytics Function: Calculate and Update Live Insights
function updateAnalytics() {
    // Total Count is simply the length of our array dataset
    const totalCount = students.length;
    totalStudentsCount.textContent = totalCount;

    // Edge-case safety check: If there are 0 students, average CGPA is 0
    if (totalCount === 0) {
        averageCgpaCount.textContent = "0.00";
        return;
    }

    // Loop through the data to add up all grades
    let totalCgpaSum = 0;
    students.forEach(student => {
        // Use parseFloat because grades are saved as string characters
        totalCgpaSum += parseFloat(student.grade);
    });

    // Calculate the mathematical average
    const dynamicAverage = totalCgpaSum / totalCount;

    // Output the total fixed safely to 2 decimal places
    averageCgpaCount.textContent = dynamicAverage.toFixed(2);
}

// 4. Main Function: Render the Data Array to the Screen Table Matrix
function displayStudents() {
    // Clear out the old rows to prevent duplication
    studentTableBody.innerHTML = "";

    // Loop through our dataset array and create row components dynamically
    students.forEach((student, index) => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td><strong>${student.name}</strong></td>
            <td>${student.roll}</td>
            <td>⭐ ${student.grade}</td>
            <td>
                <button class="delete-btn" onclick="removeStudent(${index})">Delete</button>
            </td>
        `;

        studentTableBody.appendChild(row);
    });

    // Run our analytics engine every single time the table re-renders!
    updateAnalytics();
}

// 5. Action Event: Create and Register a New Student Entry
studentForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevents the browser page from forcing a refresh layout

    // Grab input values directly from the text boxes
    const nameValue = document.getElementById('studentName').value.trim();
    const rollValue = document.getElementById('rollNumber').value.trim();
    const gradeValue = document.getElementById('studentGrade').value.trim();

    // Bundle them into a clean data entry object
    const newStudent = {
        name: nameValue,
        roll: rollValue,
        grade: gradeValue
    };

    // Add (Push) our new object into our students database array
    students.push(newStudent);

    // Reset the form fields for clean subsequent registrations
    studentForm.reset();

    // Redraw the table matrix display instantly
    displayStudents();
});

// 6. Action Event: Delete a Student Record Row via its Array Position index
function removeStudent(positionIndex) {
    // Remove 1 item from the specified index target position in the array
    students.splice(positionIndex, 1);
    
    // Refresh the table directory grid canvas
    displayStudents();
}

// 7. Bootstrap Initial Setup Run Sequence
displayStudents();