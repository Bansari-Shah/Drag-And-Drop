let draggedTask = null;

// Add Task
function addTask(columnId) {
  const column = document.getElementById(columnId);
  const input = column.querySelector("input");
  const taskText = input.value.trim();

  if (taskText === "") return;

  const task = document.createElement("div");
  task.className = "task";
  task.draggable = true;

  // ✅ Wrap text + button properly
  const span = document.createElement("span");
  span.innerText = taskText;

  const delBtn = document.createElement("button");
  delBtn.innerText = "❌";
  delBtn.className = "delete-btn";

  delBtn.onclick = () => task.remove();

  task.appendChild(span);
  task.appendChild(delBtn);

  addDragEvents(task);

  column.querySelector(".task-list").appendChild(task);
  input.value = "";
}

// Drag Events
function addDragEvents(task) {
  task.addEventListener("dragstart", () => {
    draggedTask = task;
    task.style.opacity = "0.5";   // instead of display none
  });

  task.addEventListener("dragend", () => {
    task.style.opacity = "1";     // restore
    draggedTask = null;
  });
}

// Drop Zones
const columns = document.querySelectorAll(".task-list");

columns.forEach(column => {
  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  column.addEventListener("drop", () => {
    column.appendChild(draggedTask);
  });
});