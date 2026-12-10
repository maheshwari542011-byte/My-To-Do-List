const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

let total = 0;
let completed = 0;

// Add a new task
function addTask() {

    let taskText = taskInput.value.trim();

    // Input validation
    if (taskText === "") {
        message.textContent = "Please enter a task!";
        return;
    }

    message.textContent = "";

    // Create list item
    let li = document.createElement("li");

    // Create task content
    let taskContent = document.createElement("div");
    taskContent.className = "task-content";

    // Create checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    let span = document.createElement("span");
    span.textContent = taskText;

    // Mark task as completed
    checkbox.addEventListener("change", function() {

        span.classList.toggle("completed", checkbox.checked);

        updateCount();

    });

    // Create delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    // Delete task
    deleteBtn.addEventListener("click", function() {

        li.remove();
        updateCount();

    });

    // Add elements together
    taskContent.appendChild(checkbox);
    taskContent.appendChild(span);

    li.appendChild(taskContent);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    // Clear input field
    taskInput.value = "";

    updateCount();
}

// Update task count
function updateCount() {

    let tasks = taskList.querySelectorAll("li");

    let completedTasks = taskList.querySelectorAll(
        "input[type='checkbox']:checked"
    );

    document.getElementById("totalTasks").textContent =
        tasks.length;

    document.getElementById("completedTasks").textContent =
        completedTasks.length;
}

// Add task using Enter key
taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});