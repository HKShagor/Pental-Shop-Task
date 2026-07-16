function checkValidation() {
    let fName = document.getElementById("fname").value;
    let lName = document.getElementById("lname").value;
    let sId = document.getElementById("sid").value;
    let sEmail = document.getElementById("email").value;
    let sCredit = document.getElementById("credit").value;
    let sDept = document.getElementById("dept").value;


    if (fName == "" || lName == "") {
        alert("First Name and Last Name must be filled out!");
        return;
    }

    if (sId.includes("-") == false) {
        alert("Student ID must contain a '-' sign.");
        return;
    }

    if (sEmail.endsWith("@student.aiub.edu") == false) {
        alert("Email must end with @student.aiub.edu");
        return;
    }

    if (sCredit < 0 || sCredit >= 148 || sCredit == "") {
        alert("Credit completed must be between 0 and 147.");
        return;
    }

    if (sDept == "") {
        alert("Please select your Department.");
        return;
    }

    let tableBody = document.getElementById("tableBody");

    tableBody.innerHTML += `
        <tr>
            <td>${fName}</td>
            <td>${lName}</td>
            <td>${sId}</td>
            <td>${sEmail}</td>
            <td>${sCredit}</td>
            <td>${sDept}</td>
        </tr>
    `;

    document.getElementById("fname").value = "";
    document.getElementById("lname").value = "";
    document.getElementById("sid").value = "";
    document.getElementById("email").value = "";
    document.getElementById("credit").value = "";
    document.getElementById("dept").value = "";

    alert("Registration Successful!");
}