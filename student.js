const form = document.getElementById("studentForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get values
    let regNo = document.getElementById("regNo").value;
    let name = document.getElementById("studentName").value;
    let department = document.getElementById("department").value;
    let cgpa = document.getElementById("cgpa").value;
    let status = document.getElementById("status").value;

    // Validate all fields
    if (
        regNo === "" ||
        name === "" ||
        department === "" ||
        cgpa === "" ||
        status === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    // Validate CGPA
    if (cgpa < 0 || cgpa > 10) {
        alert("CGPA must be between 0 and 10");
        return;
    }

    // Get table
    let table = document.getElementById("studentTable");

    // Create new row
    let row = table.insertRow();

    // Add data
    row.innerHTML = `
        <td>${regNo}</td>
        <td>${name}</td>
        <td>${department}</td>
        <td>${cgpa}</td>
        <td class="${status === "Placed" ? "placed" : "not-placed"}">
            ${status}
        </td>
        <td>
            <button class="delete-btn"
                    onclick="deleteStudent(this)">
                Delete
            </button>
        </td>
    `;

    // Clear form
    form.reset();

    // Update statistics
    updateCounts();

});


/* Delete Student */

function deleteStudent(button) {

    let row = button.parentElement.parentElement;

    row.remove();

    updateCounts();
}


/* Update Student Counts */

function updateCounts() {

    let rows = document.querySelectorAll("#studentTable tr");

    let placed = 0;
    let notPlaced = 0;

    rows.forEach(function(row) {

        let status = row.cells[4].innerText.trim();

        if (status === "Placed") {
            placed++;
        }
        else if (status === "Not Placed") {
            notPlaced++;
        }

    });

    document.getElementById("totalStudents").innerText =
        rows.length;

    document.getElementById("placedStudents").innerText =
        placed;

    document.getElementById("notPlacedStudents").innerText =
        notPlaced;
}


/* Display initial counts */

updateCounts();