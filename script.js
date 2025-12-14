let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
  const text = taskInput.value;
  const time = taskTime.value;
  const priority = document.getElementById("priority").value;

  if (!text) return alert("Enter a task!");

  const task = {
    id: Date.now(),
    text,
    time,
    priority,
    completed: false
  };

  tasks.push(task);
  saveTasks();
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";
  let completedCount = 0;

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      <strong>${task.text}</strong><br>
      ⏰ ${task.time || "No time"} | 🔥 ${task.priority}<br>
      <button onclick="toggleTask(${task.id})">✔</button>
      <button onclick="editTask(${task.id})">✏</button>
      <button onclick="deleteTask(${task.id})">🗑</button>
    `;

    if (task.completed) completedCount++;
    taskList.appendChild(li);
  });

  let score = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  document.getElementById("score").innerText = score + "%";
}

function toggleTask(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  saveTasks();
  renderTasks();
}

function editTask(id) {
  const newText = prompt("Edit task:");
  tasks = tasks.map(t =>
    t.id === id && newText ? { ...t, text: newText } : t
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

renderTasks();
