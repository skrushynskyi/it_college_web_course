# Лабораторна 8 — вихідний код

Нижче наведено файли проєкту з їхніми відносними шляхами.

## `index.html`

```html
<!doctype html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Лабораторна 8</title></head><body>
<header><h1>Менеджер завдань · TypeScript</h1><p>Студент #13</p></header><main>
<section><h2>Завдання</h2><form id="todoForm"><input name="title" placeholder="Назва" required><textarea name="description" placeholder="Опис"></textarea><select name="tag"><option>Навчання</option><option>Робота</option><option>Хобі</option></select><input name="deadline" type="date" required><div><button id="submit" type="submit">Додати</button><button id="cancel" type="button">Скасувати</button></div></form></section>
<p id="message" role="status"></p><section id="todoList"></section></main><script src="dist/bundle.js"></script></body></html>
```

## `package.json`

```json
{"name":"lab8-todo-typescript","private":true,"scripts":{"build":"webpack --mode production","dev":"webpack --mode development --watch"},"devDependencies":{"typescript":"^5.9.3","webpack":"^5.99.0","webpack-cli":"^6.0.1","ts-loader":"^9.5.2","sass":"^1.77.0","sass-loader":"^16.0.0","css-loader":"^7.1.2","style-loader":"^4.0.0"}}
```

## `src/index.ts`

```typescript
import "./scss/style.scss";
import { Todo } from "./models/Todo";
import { TodoRepository } from "./repositories/TodoRepository";
import { ApiTodoRepository } from "./repositories/ApiTodoRepository";
const USER_ID = 13;
const repository: TodoRepository = new ApiTodoRepository();
const form = document.querySelector<HTMLFormElement>("#todoForm")!;
const list = document.querySelector<HTMLElement>("#todoList")!;
const message = document.querySelector<HTMLElement>("#message")!;
let editing: Todo | null = null;
function resetFormState() {
  editing = null;
  form.reset();
  document.querySelector<HTMLButtonElement>("#submit")!.textContent = "Додати";
}
async function fetchTodos() {
  message.textContent = "Завантаження…";
  try {
    const todos = (await repository.getAll()).filter(t => Number(t.userId) === USER_ID);
    list.replaceChildren();
    todos.reverse().forEach(addCard);
    message.textContent = todos.length ? "" : "Завдань поки немає";
  } catch (error) { message.textContent = String(error); }
}
function addCard(todo: Todo) {
  const card = document.createElement("article");
  const title = document.createElement("h3"); title.textContent = todo.title;
  const desc = document.createElement("p"); desc.textContent = todo.description;
  const meta = document.createElement("p"); meta.textContent = todo.tag + " · " + todo.deadline;
  card.append(title, desc, meta);
  const button = (text: string, action: () => void) => {
    const el = document.createElement("button"); el.textContent = text;
    el.onclick = action; card.append(el);
  };
  button("Редагувати", () => {
    editing = todo;
    for (const key of ["title", "description", "tag", "deadline"] as const)
      (form.elements.namedItem(key) as HTMLInputElement).value = todo[key] || "";
    document.querySelector("#submit")!.textContent = "Зберегти";
    form.scrollIntoView();
  });
  button(todo.isDone ? "Повернути" : "Виконано", () => void change(() => repository.update(todo.id!, {isDone: !todo.isDone})));
  button("Видалити", () => { if (confirm("Видалити завдання?")) void change(() => repository.remove(todo.id!)); });
  list.append(card);
}
async function change(action: () => Promise<unknown>) {
  try { await action(); await fetchTodos(); }
  catch (error) { message.textContent = String(error); }
}
form.addEventListener("submit", async event => {
  event.preventDefault();
  const data = new FormData(form);
  const todo: Todo = { userId: USER_ID, title: String(data.get("title")),
    description: String(data.get("description")), tag: String(data.get("tag")),
    deadline: String(data.get("deadline")), isDone: editing?.isDone ?? false,
    createdAt: editing?.createdAt ?? Math.floor(Date.now() / 1000) };
  await change(async () => {
    if (editing?.id) await repository.update(editing.id, todo);
    else await repository.add(todo);
    resetFormState();
  });
});
document.querySelector("#cancel")!.addEventListener("click", resetFormState);
void fetchTodos();
```

## `src/models/Todo.ts`

```typescript
export interface Todo {
  id?: string;
  userId: number;
  title: string;
  description: string;
  tag: string;
  deadline: string;
  createdAt?: number | string;
  isDone: boolean;
}
```

## `src/repositories/ApiTodoRepository.ts`

```typescript
import { Todo } from "../models/Todo";
import { TodoRepository } from "./TodoRepository";
export class ApiTodoRepository implements TodoRepository {
  private apiUrl = "https://69b11abdadac80b427c3fff2.mockapi.io/api/v1/todoItem";
  private async request<T>(path: string, options?: RequestInit): Promise<T> {
    const response = await fetch(this.apiUrl + path, options);
    if (!response.ok) throw new Error("HTTP " + response.status);
    if (response.status === 204) return undefined as T;
    return await response.json() as T;
  }
  getAll() { return this.request<Todo[]>(""); }
  add(todo: Todo) { return this.request<Todo>("", this.json("POST", todo)); }
  update(id: string, data: Partial<Todo>) {
    return this.request<Todo>("/" + encodeURIComponent(id), this.json("PUT", data));
  }
  async remove(id: string): Promise<void> {
    await this.request<unknown>("/" + encodeURIComponent(id), { method: "DELETE" });
  }
  private json(method: string, data: unknown): RequestInit {
    return { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) };
  }
}
```

## `src/repositories/TodoRepository.ts`

```typescript
import { Todo } from "../models/Todo";
export interface TodoRepository {
  getAll(): Promise<Todo[]>;
  add(todo: Todo): Promise<Todo>;
  update(id: string, data: Partial<Todo>): Promise<Todo>;
  remove(id: string): Promise<void>;
}
```

## `src/scss/style.scss`

```scss
$ink: #17334e;
* { box-sizing: border-box; }
body { margin: 0; background: #eff4f7; color: $ink; font: 16px/1.5 system-ui, sans-serif; }
header { background: $ink; color: white; padding: 2rem max(1rem, calc((100% - 800px)/2)); }
main { max-width: 840px; margin: auto; padding: 1rem; }
section, article { background: white; padding: 1.2rem; border: 1px solid #d1dce3; border-radius: 10px; margin-bottom: 1rem; }
form { display: grid; gap: .7rem; }
input, textarea, select, button { font: inherit; padding: .55rem; border: 1px solid #aabac5; border-radius: 6px; }
button { background: $ink; color: white; cursor: pointer; margin: .2rem; }
```

## `tsconfig.json`

```json
{"compilerOptions":{"target":"ES2022","module":"ESNext","moduleResolution":"Bundler","strict":true,"esModuleInterop":true,"skipLibCheck":true,"lib":["ES2022","DOM"]},"include":["src/**/*.ts"]}
```

## `webpack.config.cjs`

```javascript
const path = require("node:path");
module.exports = {
  entry: "./src/index.ts",
  output: { path: path.resolve(__dirname, "dist"), filename: "bundle.js" },
  resolve: { extensions: [".ts", ".js"] },
  module: { rules: [
    { test: /\.ts$/, use: "ts-loader", exclude: /node_modules/ },
    { test: /\.scss$/, use: ["style-loader", "css-loader", "sass-loader"] }
  ] }
};
```
