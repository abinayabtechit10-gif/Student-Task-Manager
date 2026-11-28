let students = JSON.parse(
    localStorage.getItem("students")
) || [];

function addStudent() {

    let name = document.getElementById("name").value.trim();
    let reg = document.getElementById("reg").value.trim();
    let dept = document.getElementById("dept").value.trim();
    let year = document.getElementById("year").value.trim();
    let email = document.getElementById("email").value.trim();

    if (!name || !reg || !dept || !year || !email) {
        alert("Please fill all details");
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
    alert("Enter a valid email");
    return;
}

if (isNaN(year) || year < 1 || year > 4) {
    alert("Enter valid year (1 to 4)");
    return;
}

    if (students.some(s => s.reg === reg)) {
        alert("Register number already exists");
        return;
    }

    students.push({
        name: name,
        reg: reg,
        dept: dept,
        year: year,
        email: email
    });

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    alert("Student Added Successfully!");

    document.getElementById("name").value = "";
    document.getElementById("reg").value = "";
    document.getElementById("dept").value = "";
    document.getElementById("year").value = "";
    document.getElementById("email").value = "";

    displayStudents();
}

function displayStudents() {

    let list = document.getElementById("studentList");
    let search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    let filtered = students.filter(s =>
        s.name.toLowerCase().includes(search) ||
        s.reg.toLowerCase().includes(search)
    );

    filtered.forEach((s) => {

        let row = document.createElement("tr");

        [s.name, s.reg, s.dept, s.year, s.email].forEach(value => {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        let action = document.createElement("td");
let edit = document.createElement("button");
edit.textContent = "Edit";

edit.onclick = function() {
    editStudent(s.reg);
};

action.appendChild(edit);

        let del = document.createElement("button");
        del.textContent = "Delete";

        del.onclick = function() {
            students = students.filter(
                student => student !== s
            );

            localStorage.setItem(
                "students",
                JSON.stringify(students)
            );

            displayStudents();
        };

        action.appendChild(del);
        row.appendChild(action);
        list.appendChild(row);
    });

    document.getElementById("total").textContent =
        "Total Students: " + students.length;

        document.getElementById("totalCount").textContent =
    students.length;

document.getElementById("itCount").textContent =
    students.filter(s => s.dept.toLowerCase() === "it").length;

document.getElementById("otherCount").textContent =
    students.filter(s => s.dept.toLowerCase() !== "it").length;
}
function editStudent(reg) {

    let student = students.find(s => s.reg === reg);

    let name = prompt("Enter New Name", student.name);
    if (name === null) return;

    let dept = prompt("Enter New Department", student.dept);
    if (dept === null) return;

    let year = prompt("Enter New Year", student.year);
    if (year === null) return;

    let email = prompt("Enter New Email", student.email);
    if (email === null) return;

    student.name = name;
    student.dept = dept;
    student.year = year;
    student.email = email;

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();

    alert("Student Updated Successfully!");
}

function logout() {
    alert("Logged Out Successfully!");
    window.location.href = "login.html";
}


function downloadStudents() {

    let csv = "Name,Register No,Department,Year,Email\n";

    students.forEach(s => {
        csv += `${s.name},${s.reg},${s.dept},${s.year},${s.email}\n`;
    });

    let file = new Blob([csv], {type: "text/csv"});

    let link = document.createElement("a");

    link.href = URL.createObjectURL(file);
    link.download = "Students.csv";

    link.click();

}

displayStudents();
