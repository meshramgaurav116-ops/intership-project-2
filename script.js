// Form Validation
document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message");

    if (name === "" || email === "") {
        message.textContent = "All fields are required!";
        message.style.color = "red";
    } 
    else if (!email.includes("@")) {
        message.textContent = "Enter valid email!";
        message.style.color = "red";
    } 
    else {
        message.textContent = "Form submitted successfully!";
        message.style.color = "green";
    }
});


// To-Do List
function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") {
        alert("Enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    // Delete on click
    li.onclick = function() {
        li.remove();
    };

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}
