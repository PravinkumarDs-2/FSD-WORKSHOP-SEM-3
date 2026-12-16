let courses = [];

const courseForm = document.getElementById("courseForm");
const courseTable = document.getElementById("courseTable");

courseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("courseId").value;
    const name = document.getElementById("courseName").value;
    const code = document.getElementById("courseCode").value;
    const department = document.getElementById("department").value;

    const existingCourse = courses.find(course => course.id === id);

    if (existingCourse) {
        alert("Course ID already exists!");
        return;
    }

    // CREATE
    const course = {
        id: 101,
        coursename: Full Stack Development,
        coursecode: FSD201,
        department:CSE(DS)
    };

    courses.push(course);

    displayCourses();
    courseForm.reset();
});

// READ
function displayCourses() {
    courseTable.innerHTML = "";

    courses.forEach(function(course, index) {
        courseTable.innerHTML += `
            <tr>
                <td>${course.id}</td>
                <td>${course.name}</td>
                <td>${course.code}</td>
                <td>${course.department}</td>
                <td>
                    <button class="edit-btn" onclick="editCourse(${index})">Edit</button>
                    <button class="delete-btn" onclick="deleteCourse(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

// UPDATE
function editCourse(index) {
    const course = courses[index];

    document.getElementById("courseId").value = course.id;
    document.getElementById("courseName").value = course.name;
    document.getElementById("courseCode").value = course.code;
    document.getElementById("department").value = course.department;

    courses.splice(index, 1);

    displayCourses();

    document.getElementById("submitBtn").textContent = "Update Course";
}

// DELETE
function deleteCourse(index) {
    if (confirm("Are you sure you want to delete this course?")) {
        courses.splice(index, 1);
        displayCourses();
    }
}