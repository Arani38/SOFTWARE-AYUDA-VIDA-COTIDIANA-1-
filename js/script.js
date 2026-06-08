const currentDate = document.querySelector("#currentDate");
const currentTime = document.querySelector("#currentTime");
const reminderForm = document.querySelector("#reminderForm");
const reminderList = document.querySelector("#reminderList");
const reminderCount = document.querySelector("#reminderCount");
const taskCount = document.querySelector("#taskCount");
const taskList = document.querySelector("#taskList");
const completeFirstTask = document.querySelector("#completeFirstTask");
const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");
const messages = document.querySelector("#messages");
const contrastToggle = document.querySelector("#contrastToggle");
const largeTextToggle = document.querySelector("#largeTextToggle");

function updateClock() {
  const now = new Date();
  currentDate.textContent = now.toLocaleDateString("es-CO", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });
  currentTime.textContent = now.toLocaleTimeString("es-CO", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function updateCounters() {
  const pendingTasks = taskList.querySelectorAll("li:not(.completed)").length;
  const reminders = reminderList.querySelectorAll("li").length;

  taskCount.textContent = pendingTasks;
  reminderCount.textContent = reminders;
}

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}

function getAssistantResponse(userText) {
  const text = userText.toLowerCase();

  if (text.includes("agenda")) {
    return "Tu agenda tiene tareas personales, academicas y de bienestar. Te recomiendo iniciar por la evidencia del proyecto.";
  }

  if (text.includes("recordatorio")) {
    return "Puedes crear un recordatorio indicando actividad, hora y prioridad en el formulario del panel.";
  }

  if (text.includes("bienestar") || text.includes("salud")) {
    return "Recuerda hacer una pausa activa, tomar agua y reservar unos minutos para descansar.";
  }

  return "Puedo ayudarte con agenda, recordatorios y bienestar. Escribe una de esas palabras para orientarte mejor.";
}

reminderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = document.querySelector("#reminderTitle").value.trim();
  const time = document.querySelector("#reminderTime").value;
  const priority = document.querySelector("#reminderPriority").value;

  if (!title || !time) {
    return;
  }

  const item = document.createElement("li");
  item.innerHTML = `<span>${title} - ${time}</span><strong>${priority}</strong>`;
  reminderList.appendChild(item);
  reminderForm.reset();
  updateCounters();
});

taskList.addEventListener("change", (event) => {
  if (event.target.type === "checkbox") {
    event.target.closest("li").classList.toggle("completed", event.target.checked);
    updateCounters();
  }
});

completeFirstTask.addEventListener("click", () => {
  const firstPending = taskList.querySelector("li:not(.completed)");

  if (firstPending) {
    const checkbox = firstPending.querySelector("input");
    checkbox.checked = true;
    firstPending.classList.add("completed");
    updateCounters();
  }
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const userText = chatInput.value.trim();

  if (!userText) {
    return;
  }

  addMessage(userText, "user");
  addMessage(getAssistantResponse(userText), "bot");
  chatInput.value = "";
});

contrastToggle.addEventListener("change", () => {
  document.body.classList.toggle("high-contrast", contrastToggle.checked);
});

largeTextToggle.addEventListener("change", () => {
  document.body.classList.toggle("large-text", largeTextToggle.checked);
});

updateClock();
updateCounters();
setInterval(updateClock, 1000);
