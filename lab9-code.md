# Лабораторна 9 — вихідний код

Нижче наведено файли проєкту з їхніми відносними шляхами.

## `angular.json`

```json
{"version":1,"projects":{"lab9":{"projectType":"application","root":"","sourceRoot":"src","architect":{"build":{"builder":"@angular/build:application","options":{"browser":"src/main.ts","index":"src/index.html","tsConfig":"tsconfig.app.json","styles":["src/styles.scss"],"outputPath":"dist/lab9"}},"serve":{"builder":"@angular/build:dev-server","options":{"buildTarget":"lab9:build"}}}}}}
```

## `package.json`

```json
{"name":"lab9-angular-todo","private":true,"scripts":{"build":"ng build --base-href ./","start":"ng serve"},"dependencies":{"@angular/common":"^21.0.0","@angular/compiler":"^21.0.0","@angular/core":"^21.0.0","@angular/forms":"^21.0.0","@angular/platform-browser":"^21.0.0","rxjs":"^7.8.2","tslib":"^2.8.1"},"devDependencies":{"@angular/cli":"^21.0.0","@angular/build":"^21.0.0","@angular/compiler-cli":"^21.0.0","typescript":"~5.9.3"}}
```

## `src/app/app.config.ts`

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
export const appConfig: ApplicationConfig = { providers: [provideHttpClient()] };
```

## `src/app/app.html`

```html
<header><p>Angular · Лабораторна №9</p><h1>Менеджер завдань</h1><p>Студент #{{ USER_ID }}</p></header>
<main>
<section><h2>{{ currentEditId() ? 'Редагування' : 'Нове завдання' }}</h2>
<form (ngSubmit)="onSubmit()">
<label>Назва<input name="title" [(ngModel)]="title" required></label>
<label>Опис<textarea name="description" [(ngModel)]="description"></textarea></label>
<label>Категорія<select name="tag" [(ngModel)]="tag"><option>Навчання</option><option>Робота</option><option>Хобі</option></select></label>
<label>Дедлайн<input type="date" name="deadline" [(ngModel)]="deadline" required></label>
<div><button type="submit">{{ currentEditId() ? 'Зберегти' : 'Додати' }}</button>
<button type="button" (click)="resetForm()">Скасувати</button></div></form></section>
<p role="status">{{ message() }}</p>
@if (isLoading()) { <p>Завантаження…</p> }
@for (task of todos(); track task.id) {
<article><h3>{{ task.title }}</h3><p>{{ task.description }}</p><p>{{ task.tag }} · {{ task.deadline }} · {{ task.isDone ? 'Виконано' : 'У роботі' }}</p>
<button (click)="editTask(task)">Редагувати</button><button (click)="toggleDone(task)">Змінити статус</button><button (click)="deleteTask(task.id)">Видалити</button></article>
} @empty { @if (!isLoading()) { <p>Завдань поки немає.</p> } }
</main>
```

## `src/app/app.ts`

```typescript
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from './services/todo.service';
import { Todo } from './models/todo.model';
import { finalize } from 'rxjs';
@Component({selector:'app-root', imports:[FormsModule], templateUrl:'./app.html'})
export class App implements OnInit {
  readonly USER_ID = 13;
  private service = inject(TodoService);
  todos = signal<Todo[]>([]);
  isLoading = signal(false);
  currentEditId = signal<string|null>(null);
  message = signal('');
  title = signal(''); description = signal(''); tag = signal('Навчання'); deadline = signal('');
  ngOnInit() { this.fetchTodos(); }
  fetchTodos() {
    this.isLoading.set(true);
    this.service.getAll().pipe(finalize(() => this.isLoading.set(false))).subscribe({
      next: data => { this.todos.set(data.filter(t => Number(t.userId) === this.USER_ID).reverse()); this.message.set(''); },
      error: () => this.message.set('Не вдалося завантажити завдання.')
    });
  }
  resetForm() {
    this.currentEditId.set(null); this.title.set(''); this.description.set('');
    this.tag.set('Навчання'); this.deadline.set('');
  }
  onSubmit() {
    const id = this.currentEditId();
    const current = this.todos().find(t => t.id === id);
    const data: Todo = { ...current, userId: this.USER_ID, title: this.title(), description: this.description(),
      tag: this.tag(), deadline: this.deadline(), isDone: current?.isDone ?? false,
      createdAt: current?.createdAt ?? Math.floor(Date.now()/1000) };
    (id ? this.service.update(id, data) : this.service.add(data)).subscribe({
      next: () => { this.resetForm(); this.fetchTodos(); },
      error: () => this.message.set('Не вдалося зберегти завдання.')
    });
  }
  editTask(task: Todo) {
    this.currentEditId.set(task.id ?? null); this.title.set(task.title);
    this.description.set(task.description); this.tag.set(task.tag); this.deadline.set(task.deadline);
    window.scrollTo({top:0, behavior:'smooth'});
  }
  deleteTask(id?: string) {
    if (!id || !confirm('Видалити завдання?')) return;
    this.service.remove(id).subscribe({
      next: () => { this.todos.update(list => list.filter(t => t.id !== id)); if(this.currentEditId() === id) this.resetForm(); },
      error: () => this.message.set('Не вдалося видалити завдання.')
    });
  }
  toggleDone(task: Todo) {
    if (!task.id) return;
    this.service.update(task.id, {...task, isDone: !task.isDone}).subscribe({
      next: updated => this.todos.update(list => list.map(t => t.id === task.id ? updated : t)),
      error: () => this.message.set('Не вдалося змінити статус.')
    });
  }
}
```

## `src/app/models/todo.model.ts`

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

## `src/app/services/todo.service.ts`

```typescript
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Todo } from '../models/todo.model';
@Injectable({providedIn: 'root'})
export class TodoService {
  private http = inject(HttpClient);
  private apiUrl = 'https://69b11abdadac80b427c3fff2.mockapi.io/api/v1/todoItem';
  getAll(): Observable<Todo[]> { return this.http.get<Todo[]>(this.apiUrl); }
  add(todo: Todo): Observable<Todo> { return this.http.post<Todo>(this.apiUrl, todo); }
  update(id: string, data: Partial<Todo>): Observable<Todo> {
    return this.http.put<Todo>(this.apiUrl + '/' + encodeURIComponent(id), data);
  }
  remove(id: string): Observable<void> {
    return this.http.delete<void>(this.apiUrl + '/' + encodeURIComponent(id));
  }
}
```

## `src/index.html`

```html
<!doctype html><html lang="uk"><head><meta charset="utf-8"><title>Todo Angular · ЛР9</title><base href="./"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body><app-root></app-root></body></html>
```

## `src/main.ts`

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';
bootstrapApplication(App, appConfig).catch(console.error);
```

## `src/styles.scss`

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
main { max-width: 760px; margin: auto; padding: 1rem; }
label { display: grid; gap: .25rem; }
```

## `tsconfig.app.json`

```json
{"extends":"./tsconfig.json","compilerOptions":{"outDir":"./out-tsc/app","types":[]},"files":["src/main.ts"],"include":["src/**/*.d.ts"]}
```

## `tsconfig.json`

```json
{"compilerOptions":{"target":"ES2022","module":"preserve","moduleResolution":"bundler","strict":true,"skipLibCheck":true,"experimentalDecorators":true,"useDefineForClassFields":false},"angularCompilerOptions":{"strictTemplates":true}}
```
