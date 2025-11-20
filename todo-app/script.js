const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskDateTime = document.getElementById("taskDateTime");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

// Add Task Function
function addTask() {
    const text = taskInput.value.trim();
    const dateTime = taskDateTime.value;

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <div>
            <span class="task-text">${text}</span><br>
            <small>${dateTime ? "⏰ " + dateTime : ""}</small>
        </div>

        <div class="btns">
            <button class="complete">✓</button>
            <button class="edit">Edit</button>
            <button class="del">X</button>
        </div>
    `;

    // Event Listeners for buttons
    li.querySelector(".complete").addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    li.querySelector(".edit").addEventListener("click", () => {
        const newText = prompt("Edit your task:", text);
        if (newText !== null && newText.trim() !== "") {
            li.querySelector(".task-text").textContent = newText;
        }
    });

    li.querySelector(".del").addEventListener("click", () => {
        li.remove();
    });

    taskList.appendChild(li);

    // Reset fields
    taskInput.value = "";
    taskDateTime.value = "";
}
