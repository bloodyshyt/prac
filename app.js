const content = document.getElementById("content");
const themeBtn = document.getElementById("theme-btn");

// 1. Тема из localStorage
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

themeBtn.onclick = function () {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
};

// 2. Переключение вкладок
function openTab(tabName, btn) {
  const buttons = document.querySelectorAll(".menu button");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  btn.classList.add("active");

  if (tabName === "sprint") showSprint(content);
  if (tabName === "backlog") showBacklog(content);
  if (tabName === "releases") showReleases(content);
  if (tabName === "team") showTeam(content);
}

// 3. Добавление задачи в спринт
function addSprintTask() {
  const title = document.getElementById("sprint-title").value;
  const user = document.getElementById("sprint-user").value;

  if (title === "") return;

  sprints.push({
    title: title,
    status: "Надо сделать",
    user: user
  });

  showSprint(content);
}

// 4. Перенос задачи в следующую колонку
function nextStatus(index) {
  if (sprints[index].status === "Надо сделать") {
    sprints[index].status = "В работе";
  } else if (sprints[index].status === "В работе") {
    sprints[index].status = "Готово";
  }
  showSprint(content);
}

// 5. Удаление задачи из спринта
function deleteSprintTask(index) {
  sprints.splice(index, 1);
  showSprint(content);
}

// 6. Добавление и удаление в бэклоге
function addBacklogTask() {
  const title = document.getElementById("backlog-title").value;
  const priority = document.getElementById("backlog-priority").value;

  if (title === "") return;

  backlog.push({
    title: title,
    priority: priority
  });

  showBacklog(content);
}

function deleteBacklogTask(index) {
  backlog.splice(index, 1);
  showBacklog(content);
}

// Старт
showSprint(content);
