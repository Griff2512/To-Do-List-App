const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks when page loads
window.onload = loadTasks;

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const task = {
    text: taskText,
    completed: false
  };

  addTaskToDOM(task);
  saveTask(task);
  taskInput.value = "";
}

function addTaskToDOM(task) {
  const li = document.createElement("li");
  if (task.completed) li.classList.add("completed");

  li.innerHTML = `
    <input type="checkbox" ${task.completed ? "checked" : ""} onclick="toggleComplete(this)">
    <span>${task.text}</span>
    <button class="delete-btn" onclick="deleteTask(this)">X</button>
  `;

  taskList.appendChild(li);
}

function toggleComplete(checkbox) {
  const li = checkbox.parentElement;
  li.classList.toggle("completed", checkbox.checked);
  updateTasks();
}

function deleteTask(button) {
  button.parentElement.remove();
  updateTasks();
}

function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(addTaskToDOM);
}

function updateTasks() {
  let tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").innerText,
      completed: li.querySelector("input").checked
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 🔹 Filter tasks
function filterTasks(type) {
  const tasks = document.querySelectorAll("#taskList li");

  tasks.forEach(li => {
    switch (type) {
      case "all":
        li.style.display = "flex";
        break;
      case "active":
        li.style.display = li.classList.contains("completed") ? "none" : "flex";
        break;
      case "completed":
        li.style.display = li.classList.contains("completed") ? "flex" : "none";
        break;
    }
  });
}

// 🔹 Clear all completed tasks
function clearCompleted() {
  document.querySelectorAll("#taskList li.completed").forEach(li => li.remove());
  updateTasks();
}
