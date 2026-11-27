function showSprint(box) {
  const statuses = ["Надо сделать", "В работе", "Готово"];

  // Собираем список людей из массива team
  let usersOptions = "";
  for (let i = 0; i < team.length; i++) {
    usersOptions += `<option value="${team[i].name}">${team[i].name}</option>`;
  }

  let html = `
    <div class="form">
      <input type="text" id="sprint-title" placeholder="Название задачи...">
      <select id="sprint-user">
        ${usersOptions}
      </select>
      <button onclick="addSprintTask()">Добавить в спринт</button>
    </div>
    <div class="grid">
  `;

  for (let i = 0; i < statuses.length; i++) {
    html += `<div class="col"><h3>${statuses[i]}</h3>`;

    for (let j = 0; j < sprints.length; j++) {
      if (sprints[j].status === statuses[i]) {
        html += `
          <div class="item">
            <b>${sprints[j].title}</b>
            <p>Исполнитель: ${sprints[j].user}</p>
            <div class="item-btns">
              ${sprints[j].status !== "Готово" ? `<button onclick="nextStatus(${j})">Дальше →</button>` : ""}
              <button onclick="deleteSprintTask(${j})">Удалить</button>
            </div>
          </div>
        `;
      }
    }
    html += '</div>';
  }

  html += '</div>';
  box.innerHTML = html;
}

function showBacklog(box) {
  let html = `
    <h2>Бэклог</h2>
    <div class="form" style="margin-top: 10px;">
      <input type="text" id="backlog-title" placeholder="Идея задачи...">
      <select id="backlog-priority">
        <option value="Высокий">Высокий</option>
        <option value="Средний">Средний</option>
        <option value="Низкий">Низкий</option>
      </select>
      <button onclick="addBacklogTask()">Добавить в бэклог</button>
    </div>
  `;

  for (let i = 0; i < backlog.length; i++) {
    html += `
      <div class="item">
        <b>${backlog[i].title}</b> — Приоритет: ${backlog[i].priority}
        <div class="item-btns">
          <button onclick="deleteBacklogTask(${i})">Удалить</button>
        </div>
      </div>
    `;
  }
  box.innerHTML = html;
}

function showReleases(box) {
  let html = '<h2>Релизы</h2>';
  for (let i = 0; i < releases.length; i++) {
    html += `
      <div class="item">
        <b>${releases[i].version}</b> (${releases[i].date}) — ${releases[i].info}
      </div>
    `;
  }
  box.innerHTML = html;
}

function showTeam(box) {
  let html = '<h2>Нагрузка команды</h2>';
  for (let i = 0; i < team.length; i++) {
    html += `
      <div class="item">
        <b>${team[i].name}</b> (${team[i].role}) — Загрузка: ${team[i].load}
      </div>
    `;
  }
  box.innerHTML = html;
}
