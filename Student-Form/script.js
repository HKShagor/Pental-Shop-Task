let serialCount = 0; // Protibar student add hole eita 1 kore barbe

function addStudent() {
    let inputName = document.getElementById("name").value;
    let inputRoll = document.getElementById("roll").value;
    let inputDept = document.getElementById("dept").value;
    
    let tableBody = document.getElementById("tableBody");

    serialCount++;

    tableBody.innerHTML += `
        <tr>
            <td>${serialCount}</td>
            <td>${inputName}</td>
            <td>${inputRoll}</td>
            <td>${inputDept}</td>
        </tr>
    `;


    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("dept").value = "";
}