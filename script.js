// Acessing the elements from HTML

let student = document.getElementById("Name");
let studentID = document.getElementById("ID");
let email = document.getElementById("Email");
let contacts = document.getElementById("Contacts");
let submit = document.getElementById("submit");
let tablebody = document.getElementById("tb");
let clearall = document.getElementById("clear");


submit.addEventListener("click", submitData);

// Adding events on Submit button..
function submitData() {

    // Trim the input values

    let studentName = student.value.trim();
    let studentId = studentID.value.trim();
    let emailVal = email.value.trim();
    let contactVal = contacts.value.trim();

    //   if all blank then

    if (!studentName || !studentId || !emailVal || !contactVal) {
        alert("please fill the information, imformation is Manditory");
        return;
    }
    // if black input conditions / validate

    if (!studentName) {
        alert("Name should be full length and must be filled");
        return;
    }

    if (!studentId) {
        alert("Student ID is required");
        return;
    }

    if (!emailVal || !emailVal.includes("@") || !emailVal.includes(".")) {
        alert("Please enter a valid email");
        return;
    }

    if (!contactVal || contactVal.length < 10 || isNaN(contactVal)) {
        alert("Please enter a valid contact number (at least 10 digits)");
        return;
    }

    //  creating row

    let row = document.createElement("tr");
    let dataName = document.createElement("td");
    let dataId = document.createElement("td");
    let dataEmail = document.createElement("td");
    let dataContact = document.createElement("td");
    let actionbtn = document.createElement("td")

    let deleted = document.createElement("button", "button")

    deleted.textContent = "Delete";

    let Edited = document.createElement("button")
    Edited.textContent = "Edit";



    actionbtn.appendChild(deleted);
    actionbtn.appendChild(Edited);

    dataName.innerHTML = studentName;
    dataId.innerHTML = studentId;
    dataEmail.innerHTML = emailVal;
    dataContact.innerHTML = contactVal;


    row.appendChild(dataName);
    row.appendChild(dataId);
    row.appendChild(dataEmail);
    row.appendChild(dataContact);
    row.appendChild(actionbtn);


    // append all this in table body

    tablebody.appendChild(row)


    alert("Form submitted successfully!");

    // Afer submitting form input must be blank..

    student.value = "";
    studentID.value = "";
    email.value = "";
    contacts.value = "";

    // delete button work..

    deleted.onclick = function () {
        row.remove();
    };


    //edit button work.... 

    Edited.onclick = editdata;

    function editdata() {

        row.remove();

        document.getElementById("Name").value = row.cells[0].textContent;
        document.getElementById("ID").value = row.cells[1].textContent;
        document.getElementById("Email").value = row.cells[2].textContent;
        document.querySelector("#contacts").value = row.cells[3].textContent; 
    }


}

// clearall button work

clearall.addEventListener("click", call)
function call() {
    tablebody.innerHTML = "";
}

// reset button work..

let resetbtn = document.querySelector(".Reset");
resetbtn.addEventListener("click", rest)

function rest() {
    student.value = "";
    studentID.value = "";
    email.value = "";
    contacts.value = "";
}

// Function to save all table rows into localStorage
function saveToLocalStorage() {
    let tableData = [];
    for (let i = 0; i < tablebody.rows.length; i++) {
        let row = tablebody.rows[i];
        tableData.push({
            name: row.cells[0].textContent,
            id: row.cells[1].textContent,
            email: row.cells[2].textContent,
            contact: row.cells[3].textContent
        });
    }
    localStorage.setItem("students", JSON.stringify(tableData));
}

// Function to load data from localStorage and display

function loadFromLocalStorage() {
    let data = localStorage.getItem("students");
    if (data) {
        let students = JSON.parse(data);
        students.forEach(stu => {
            let row = document.createElement("tr");
            let dataName = document.createElement("td");
            let dataId = document.createElement("td");
            let dataEmail = document.createElement("td");
            let dataContact = document.createElement("td");
            let actionbtn = document.createElement("td");

            let deleted = document.createElement("button");
            deleted.textContent = "Delete";
            let Edited = document.createElement("button");
            Edited.textContent = "Edit";

            actionbtn.appendChild(deleted);
            actionbtn.appendChild(Edited);

            dataName.innerHTML = stu.name;
            dataId.innerHTML = stu.id;
            dataEmail.innerHTML = stu.email;
            dataContact.innerHTML = stu.contact;

            row.appendChild(dataName);
            row.appendChild(dataId);
            row.appendChild(dataEmail);
            row.appendChild(dataContact);
            row.appendChild(actionbtn);

            tablebody.appendChild(row);

            // Delete button
            deleted.onclick = function () {
                row.remove();
                saveToLocalStorage();
            };

            // Edit button
            Edited.onclick = function () {
                row.remove();
                document.getElementById("Name").value = row.cells[0].textContent;
                document.getElementById("ID").value = row.cells[1].textContent;
                document.getElementById("Email").value = row.cells[2].textContent;
                document.querySelector("#contacts").value = row.cells[3].textContent;
                saveToLocalStorage();
            };
        });
    }
}


loadFromLocalStorage();


submit.addEventListener("click", () => {
    setTimeout(saveToLocalStorage, 100); 
});


clearall.addEventListener("click", () => {
    localStorage.removeItem("students");
});



  







