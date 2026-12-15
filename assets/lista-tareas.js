const STORAGE_KEY = "hectiking.tasks.v1";

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const taskEmpty = document.querySelector("#task-empty");
const taskMessage = document.querySelector("#task-message");
const clearCompleted = document.querySelector("#clear-completed");
const filterButtons = [...document.querySelectorAll("[data-filter]")];

let tasks = loadTasks();
let activeFilter = "all";

function createId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((task) => task && typeof task.text === "string")
      .map((task) => ({
        id: String(task.id || createId()),
        text: task.text,
        done: Boolean(task.done),
      }));
  } catch (error) {
    console.warn("No se pudieron leer las tareas guardadas.", error);
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.warn("No se pudieron guardar las tareas.", error);
  }
}

function visibleTasks() {
  if (activeFilter === "active") return tasks.filter((task) => !task.done);
  if (activeFilter === "completed") return tasks.filter((task) => task.done);
  return tasks;
}

function emptyMessage() {
  if (activeFilter === "active") return "No quedan tareas activas.";
  if (activeFilter === "completed") return "Todavía no has completado ninguna.";
  return "Todavía no hay tareas. Añade la primera arriba.";
}

function updateSummary() {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.done).length;

  taskCount.textContent = total === 0 ? "0 tareas" : `${completed} de ${total} completadas`;
  clearCompleted.hidden = completed === 0;
}

function render() {
  taskList.replaceChildren();

  visibleTasks().forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item${task.done ? " is-done" : ""}`;
    item.dataset.id = task.id;

    const label = document.createElement("label");
    label.className = "task-check";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute(
      "aria-label",
      task.done ? `Marcar como pendiente: ${task.text}` : `Marcar como completada: ${task.text}`,
    );
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    label.append(checkbox, text);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "task-delete";
    remove.textContent = "Eliminar";
    remove.setAttribute("aria-label", `Eliminar tarea: ${task.text}`);
    remove.addEventListener("click", () => deleteTask(task.id));

    item.append(label, remove);
    taskList.append(item);
  });

  taskEmpty.hidden = taskList.children.length > 0;
  taskEmpty.textContent = emptyMessage();

  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === activeFilter));
  });

  updateSummary();
}

function toggleTask(id) {
  tasks = tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task));
  saveTasks();
  render();

  const stillVisible = taskList.querySelector(`.task-item[data-id="${id}"] input[type="checkbox"]`);
  if (stillVisible) {
    stillVisible.focus();
  } else {
    document.querySelector(`[data-filter="${activeFilter}"]`)?.focus();
  }
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  render();
  taskInput.focus();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = taskInput.value.trim();

  if (!text) {
    taskInput.setCustomValidity("Escribe una tarea antes de añadirla.");
    taskInput.reportValidity();
    return;
  }

  taskInput.setCustomValidity("");
  tasks.unshift({ id: createId(), text, done: false });
  saveTasks();
  taskInput.value = "";
  taskMessage.textContent = "";
  render();
  taskInput.focus();
});

taskInput.addEventListener("input", () => {
  taskInput.setCustomValidity("");
  taskMessage.textContent = "";
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    render();
  });
});

clearCompleted.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.done);
  saveTasks();
  render();
});

render();
