# Лабораторна 7 — вихідний код

Нижче наведено файли проєкту з їхніми відносними шляхами.

## `css/style.css`

```css
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --color-primary: #4a90e2;
  --color-success: #2ecc71;
  --color-danger: #e74c3c;
  --color-edit: #f39c12;
  --color-bg: #f9fafb;
  --color-card-bg: #ffffff;
  --color-text: #111827;
  --color-text-light: #6b7280;
  --color-border: #e5e7eb;
  --color-secondary: #9ca3af;
}

body {
  font-family: "Inter", sans-serif;
  background-color: var(--color-bg);
  color: var(--color-text);
  line-height: 1.5;
  padding: 20px;
  -webkit-font-smoothing: antialiased;
}

.app-container {
  max-width: 700px;
  margin: 0 auto;
}
.app-header {
  margin-bottom: 30px;
  text-align: center;
}
.app-header__title {
  font-weight: 700;
  font-size: 1.8rem;
  letter-spacing: -0.02em;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid transparent;
  border-radius: 6px;
  cursor: pointer;
  font-family: inherit;
  font-weight: 500;
  font-size: 0.9rem;
  transition:
    background-color 0.2s,
    opacity 0.2s;
}
.btn:active {
  transform: translateY(1px);
}
.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn__icon {
  width: 18px;
  height: 18px;
  fill: currentColor;
}

.btn--primary {
  background-color: var(--color-primary);
  color: white;
}
.btn--primary:hover {
  background-color: #357abd;
}

.btn--secondary {
  background-color: #f3f4f6;
  color: var(--color-text);
  border-color: var(--color-border);
}
.btn--secondary:hover {
  background-color: #e5e7eb;
}

.btn--danger {
  background-color: transparent;
  color: var(--color-danger);
  border: 1px solid var(--color-border);
}
.btn--danger:hover {
  background-color: #fef2f2;
  border-color: var(--color-danger);
}

.btn--success {
  background-color: transparent;
  color: var(--color-success);
  border: 1px solid var(--color-border);
}
.btn--success:hover {
  background-color: #f0fdf4;
  border-color: var(--color-success);
}

.btn--edit {
  background-color: transparent;
  color: var(--color-edit);
  border: 1px solid var(--color-border);
}
.btn--edit:hover {
  background-color: #fffbeb;
  border-color: var(--color-edit);
}

.todo-form {
  background: var(--color-card-bg);
  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  margin-bottom: 32px;
}
.todo-form__group {
  margin-bottom: 16px;
}
.todo-form__row {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}
.todo-form__actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

@media (max-width: 600px) {
  .todo-form__row {
    flex-direction: column;
    gap: 16px;
  }
  .todo-form__actions {
    flex-direction: column;
  }
  .btn {
    width: 100%;
  }
}

.todo-form__input,
.todo-form__textarea,
.todo-form__select {
  display: block;
  width: 100%;
  padding: 10px 12px;
  font-family: inherit;
  font-size: 0.95rem;
  color: var(--color-text);
  background-color: #fff;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  appearance: none;
}
.todo-form__input:focus,
.todo-form__textarea:focus,
.todo-form__select:focus {
  outline: none;
  border-color: var(--color-primary);
  background-color: #feffff;
}

.task-card {
  background: var(--color-card-bg);
  border: 1px solid var(--color-border);
  border-left: 4px solid var(--color-primary);
  padding: 20px;
  margin-bottom: 12px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  transition: border-color 0.2s;
}

/* Modifier: Done */
.task-card--done {
  border-left-color: var(--color-success);
  background-color: #f9fafb;
  opacity: 0.8;
}
.task-card--done .task-card__title {
  text-decoration: line-through;
  color: var(--color-text-light);
}
.task-card__content {
  flex-grow: 1;
  margin-right: 20px;
}

.task-card__header {
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.task-card__title {
  font-weight: 600;
  font-size: 1.1rem;
  color: var(--color-text);
}
.task-card__tag {
  display: inline-block;
  background: #f3f4f6;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--color-text-light);
  border: 1px solid #e5e7eb;
}
.task-card__desc {
  margin-bottom: 12px;
  color: #4b5563;
  font-size: 0.95rem;
}
.task-card__meta {
  font-size: 0.85rem;
  color: var(--color-text-light);
}
.task-card__actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
```

## `img/sprite.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" style="display: none;">
    <symbol id="icon-save" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></symbol>
    <symbol id="icon-delete" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></symbol>
    <symbol id="icon-edit" viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></symbol>
    <symbol id="icon-checked" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></symbol>
    <symbol id="icon-reset" viewBox="0 0 24 24"><path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></symbol>
</svg>
```

## `index.html`

```html
<!doctype html>
<html lang="uk">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Lab : Todo API Fetch</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="css/style.css" />
  </head>
  <body>
    <div class="app-container">
      <header class="app-header">
        <h1 class="app-header__title" id="mainHeader">TODO список (API)</h1>
      </header>

      <section class="todo-form">
        <form id="todoForm">
          <div class="todo-form__group">
            <input
              type="text"
              name="title"
              class="todo-form__input"
              placeholder="Назва задачі"
              required
              autocomplete="off"
            />
          </div>
          <div class="todo-form__group">
            <textarea
              name="description"
              class="todo-form__textarea"
              placeholder="Детальний опис задачі"
              rows="2"
            ></textarea>
          </div>
          <div class="todo-form__row">
            <select name="tag" class="todo-form__select">
              <option value="Навчання">Навчання</option>
              <option value="Робота">Робота</option>
              <option value="Хобі">Хобі</option>
            </select>
            <input type="date" name="deadline" class="todo-form__input" />
          </div>
          <div class="todo-form__actions">
            <button type="reset" class="btn btn--secondary">
              <svg class="btn__icon">
                <use href="img/sprite.svg#icon-reset"></use>
              </svg>
              Очистити
            </button>
            <button type="submit" class="btn btn--primary">
              <svg class="btn__icon">
                <use href="img/sprite.svg#icon-save"></use>
              </svg>
              <span class="btn__text">Додати задачу</span>
            </button>
          </div>
        </form>
      </section>

      <div
        id="loadingIndicator"
        style="
          text-align: center;
          display: none;
          margin-bottom: 20px;
          color: #6b7280;
          font-weight: 500;
        "
      >
        ⏳ Завантаження даних з сервера...
      </div>

      <section id="todoList" class="task-list"></section>
    </div>

    <template id="task-template">
      <div class="task-card">
        <div class="task-card__content">
          <div class="task-card__header">
            <span class="task-card__title"></span>
            <span class="task-card__tag"></span>
          </div>
          <p class="task-card__desc"></p>
          <div class="task-card__meta">
            👤 Студент ID: <strong class="task-card__userid"></strong> | 🔑
            Запис #<span class="task-card__id"></span> <br />
            ⏳ Створено: <span class="task-card__created"></span> <br />
            📅 Дедлайн: <span class="task-card__deadline"></span> <br />
            <span class="task-card__status">Статус: В роботі</span>
          </div>
        </div>
        <div class="task-card__actions">
          <button class="btn btn--success btn--complete" title="Виконано">
            <svg class="btn__icon">
              <use href="img/sprite.svg#icon-checked"></use>
            </svg>
          </button>
          <button class="btn btn--edit btn--edit-action" title="Редагувати">
            <svg class="btn__icon">
              <use href="img/sprite.svg#icon-edit"></use>
            </svg>
          </button>
          <button class="btn btn--danger btn--delete" title="Видалити">
            <svg class="btn__icon">
              <use href="img/sprite.svg#icon-delete"></use>
            </svg>
          </button>
        </div>
      </div>
    </template>

    <script src="js/index.js"></script>
  </body>
</html>
```

## `js/index.js`

```javascript
const API_URL = "https://69b11abdadac80b427c3fff2.mockapi.io/api/v1/todoItem";

// Впищіть номер за журналом
const USER_ID = 13;

document.addEventListener("DOMContentLoaded", () => {
  const mainHeader = document.getElementById("mainHeader");
  if (mainHeader) mainHeader.textContent += ` - Студент #${USER_ID}`;

  const form = document.getElementById("todoForm");
  const list = document.getElementById("todoList");
  const template = document.getElementById("task-template");
  const submitBtn = form.querySelector('button[type="submit"]');
  const loadingIndicator = document.getElementById("loadingIndicator");

  let isEditing = false;
  let currentEditId = null;
  let editingDone = false;

  async function fetchTodos() {
    loadingIndicator.style.display = "block";
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Помилка завантаження");
      const data = await response.json();

      list.innerHTML = "";
      data.filter(task => Number(task.userId) === USER_ID).forEach((task) => addTaskToDOM(task, true));
    } catch (error) {
      console.error(error);
      alert("Не вдалося завантажити завдання з сервера.");
    } finally {
      loadingIndicator.style.display = "none";
    }
  }

  function formatDate(timestamp) {
    if (!timestamp) return "Невідомо";
    const date = new Date(Number(timestamp) * 1000);
    return isNaN(date.getTime()) ? timestamp : date.toLocaleDateString("uk-UA");
  }

  function addTaskToDOM(task, append = false) {
    const fragment = template.content.cloneNode(true);
    const el = fragment.querySelector(".task-card");

    el.dataset.id = task.id;

    if (task.isDone) el.classList.add("task-card--done");

    el.querySelector(".task-card__id").textContent = task.id;
    el.querySelector(".task-card__userid").textContent = task.userId;
    el.querySelector(".task-card__title").textContent = task.title;
    el.querySelector(".task-card__tag").textContent = task.tag;
    el.querySelector(".task-card__desc").textContent = task.description;
    el.querySelector(".task-card__deadline").textContent =
      task.deadline || "Без дати";
    el.querySelector(".task-card__created").textContent = formatDate(
      task.createdAt,
    );

    if (task.isDone) {
      el.querySelector(".task-card__status").textContent = `✅ Виконано`;
      el.querySelector(".btn--complete").style.opacity = "0.5";
    }

    if (append) list.appendChild(el);
    else list.prepend(el);
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);

    const taskData = {
      userId: USER_ID,
      title: formData.get("title"),
      description: formData.get("description"),
      tag: formData.get("tag"),
      deadline: formData.get("deadline"),
      createdAt: isEditing ? undefined : Math.floor(Date.now() / 1000),
      isDone: isEditing ? editingDone : false,
    };

    submitBtn.disabled = true;

    if (isEditing && currentEditId) {
      try {
        const response = await fetch(`${API_URL}/${currentEditId}`, {
          method: "PUT", headers: { "Content-Type": "application/json" },
          body: JSON.stringify(taskData)
        });
        if (!response.ok) throw new Error("Помилка збереження");
        resetFormState();
        await fetchTodos();
      } catch (error) {
        console.error(error);
        alert("Не вдалося зберегти зміни.");
      }
    } else {
      try {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(taskData),
        });

        if (!response.ok) throw new Error("Помилка сервера");

        const createdTask = await response.json();
        addTaskToDOM(createdTask);
        form.reset();
      } catch (error) {
        console.error("Помилка створення:", error);
        alert("Не вдалося створити запис.");
      }
    }
    submitBtn.disabled = false;
  });

  form.addEventListener("reset", () => { isEditing = false; currentEditId = null; submitBtn.classList.remove("btn--edit"); submitBtn.classList.add("btn--primary"); submitBtn.innerHTML = "Додати задачу"; });

  function resetFormState() {
    isEditing = false;
    currentEditId = null;
    form.reset();
    submitBtn.innerHTML = `<svg class="btn__icon"><use href="img/sprite.svg#icon-save"></use></svg> <span class="btn__text">Додати задачу</span>`;
    submitBtn.classList.remove("btn--edit");
    submitBtn.classList.add("btn--primary");
  }

  list.addEventListener("click", async (event) => {
    const btn = event.target.closest(".btn");
    if (!btn) return;

    const card = btn.closest(".task-card");
    const taskId = card.dataset.id;

    if (btn.classList.contains("btn--delete")) {
      if (confirm("Видалити цю задачу з сервера?")) {
        try {
          const response = await fetch(`${API_URL}/${taskId}`, { method: "DELETE" });
          if (!response.ok) throw new Error("Помилка видалення");
          card.remove();
          if (currentEditId === taskId) resetFormState();
        } catch (error) {
          console.error(error);
          alert("Не вдалося видалити задачу.");
        }
      }
    }

    // complete
    if (btn.classList.contains("btn--complete")) {
      const isCurrentlyDone = card.classList.contains("task-card--done");

      try {
        await fetch(`${API_URL}/${taskId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isDone: !isCurrentlyDone }),
        });

        card.classList.toggle("task-card--done");
        const status = card.querySelector(".task-card__status");
        if (!isCurrentlyDone) {
          status.textContent = `✅ Виконано`;
          btn.style.opacity = "0.5";
        } else {
          status.textContent = `Статус: В роботі`;
          btn.style.opacity = "1";
        }
      } catch (error) {
        console.error("Помилка зміни статусу:", error);
      }
    }

    // edit
    if (btn.classList.contains("btn--edit-action")) {
      isEditing = true;
      currentEditId = taskId;
      editingDone = card.classList.contains("task-card--done");

      form.elements["title"].value =
        card.querySelector(".task-card__title").textContent;
      form.elements["description"].value =
        card.querySelector(".task-card__desc").textContent;
      form.elements["tag"].value =
        card.querySelector(".task-card__tag").textContent;

      let deadline = card.querySelector(".task-card__deadline").textContent;
      form.elements["deadline"].value = deadline === "Без дати" ? "" : deadline;

      submitBtn.innerHTML = `<svg class="btn__icon"><use href="img/sprite.svg#icon-edit"></use></svg> <span class="btn__text">Зберегти зміни</span>`;
      submitBtn.classList.remove("btn--primary");
      submitBtn.classList.add("btn--edit");
      form.scrollIntoView({ behavior: "smooth" });
    }
  });

  fetchTodos();
});
```
