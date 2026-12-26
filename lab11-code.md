# Лабораторна 11 — вихідний код

Нижче наведено файли проєкту з їхніми відносними шляхами.

## `data.js`

```javascript
const todos = [
  {id:"1",userId:13,title:"Вивчити Express.js",description:"Створити маршрути",tag:"Навчання",deadline:"2026-12-10",createdAt:1796200000,isDone:false},
  {id:"2",userId:13,title:"Створити REST API",description:"Перевірити CRUD",tag:"Практика",deadline:"2026-12-15",createdAt:1796200500,isDone:false}
];
module.exports = { todos };
```

## `package.json`

```json
{"name":"lab11-todo-api","version":"1.0.0","private":true,"scripts":{"start":"node server.js","dev":"node --watch server.js","test":"node test.cjs"},"dependencies":{"express":"^5.1.0","swagger-jsdoc":"^6.2.8","swagger-ui-express":"^5.0.1"}}
```

## `server.js`

```javascript
const express = require('express');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const path = require('node:path');
const { todos } = require('./data');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
const spec = swaggerJsdoc({
  definition: {
    openapi:'3.0.3', info:{title:'Todo API · ЛР11',version:'1.0.0'},
    servers:[{url:'/'}],
    components:{schemas:{
      TodoItemInput:{type:'object',required:['userId','title','description','tag','deadline','isDone'],
        properties:{userId:{type:'integer',example:13},title:{type:'string',example:'Підготувати звіт'},
          description:{type:'string'},tag:{type:'string'},deadline:{type:'string',format:'date'},
          isDone:{type:'boolean',example:false}}},
      TodoItem:{allOf:[{$ref:'#/components/schemas/TodoItemInput'},{type:'object',properties:{
        id:{type:'string'},createdAt:{type:'integer'}}}]}
    }}
  }, apis:[path.join(__dirname,'server.js')]
});
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec));
let nextId = 3;
const valid = t => t && Number.isInteger(t.userId) && typeof t.title === 'string' && t.title.trim() &&
  typeof t.description === 'string' && typeof t.tag === 'string' && typeof t.deadline === 'string' &&
  typeof t.isDone === 'boolean';
const fields = t => ({userId:t.userId,title:t.title,description:t.description,tag:t.tag,deadline:t.deadline,isDone:t.isDone});
/**
 * @openapi
 * /api/v1/todoItem:
 *   get:
 *     tags: [TodoItem]
 *     summary: Список завдань
 *     responses:
 *       200:
 *         description: Список завдань
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/TodoItem'
 *   post:
 *     tags: [TodoItem]
 *     summary: Створити завдання
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TodoItemInput'
 *     responses:
 *       201:
 *         description: Створено
 *       400:
 *         description: Некоректні дані
 * /api/v1/todoItem/{id}:
 *   parameters:
 *     - in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: string
 *   get:
 *     tags: [TodoItem]
 *     summary: Отримати завдання
 *     responses:
 *       200:
 *         description: Завдання
 *       404:
 *         description: Завдання не знайдено
 *   put:
 *     tags: [TodoItem]
 *     summary: Оновити завдання
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TodoItemInput'
 *     responses:
 *       200:
 *         description: Оновлено
 *       400:
 *         description: Некоректні дані
 *       404:
 *         description: Завдання не знайдено
 *   delete:
 *     tags: [TodoItem]
 *     summary: Видалити завдання
 *     responses:
 *       204:
 *         description: Видалено
 *       404:
 *         description: Завдання не знайдено
 */
const base = '/api/v1/todoItem';
const missing = res => res.status(404).json({message:'Завдання не знайдено'});
app.get(base, (req,res) => res.json(todos));
app.get(base+'/:id', (req,res) => {
  const todo = todos.find(t => t.id === req.params.id);
  return todo ? res.json(todo) : missing(res);
});
app.post(base, (req,res) => {
  if (!valid(req.body)) return res.status(400).json({message:'Некоректні вхідні дані'});
  const todo = {id:String(nextId++),...fields(req.body),createdAt:Math.floor(Date.now()/1000)};
  todos.push(todo); return res.status(201).json(todo);
});
app.put(base+'/:id', (req,res) => {
  const i = todos.findIndex(t => t.id === req.params.id);
  if (i < 0) return missing(res);
  if (!valid(req.body)) return res.status(400).json({message:'Некоректні вхідні дані'});
  todos[i] = {...fields(req.body),id:todos[i].id,createdAt:todos[i].createdAt};
  return res.json(todos[i]);
});
app.delete(base+'/:id', (req,res) => {
  const i = todos.findIndex(t => t.id === req.params.id);
  if (i < 0) return missing(res);
  todos.splice(i,1); return res.status(204).end();
});
app.use((req,res) => res.status(404).json({message:'Маршрут не знайдено'}));
if (require.main === module) app.listen(PORT,'0.0.0.0',() => console.log('Сервер запущено на порту '+PORT));
module.exports = app;
```

## `test.cjs`

```javascript
const assert = require('node:assert/strict');
const app = require('./server');
const server = app.listen(0, async () => {
  const origin = 'http://127.0.0.1:'+server.address().port;
  const base = origin+'/api/v1/todoItem';
  const data = {userId:13,title:'Тест',description:'Перевірка',tag:'Практика',deadline:'2026-12-25',isDone:false};
  const send = (url,method,body) => fetch(url,{method,headers:{'Content-Type':'application/json'},body:body && JSON.stringify(body)});
  try {
    assert.equal((await fetch(base)).status,200);
    assert.equal((await fetch(base+'/1')).status,200);
    assert.equal((await fetch(base+'/999')).status,404);
    assert.equal((await send(base,'POST',{})).status,400);
    const created = await send(base,'POST',data); assert.equal(created.status,201);
    const {id,createdAt} = await created.json();
    const updated = await send(base+'/'+id,'PUT',{...data,isDone:true});
    assert.equal(updated.status,200); const todo = await updated.json();
    assert.equal(todo.isDone,true); assert.equal(todo.createdAt,createdAt);
    assert.equal((await send(base+'/'+id,'DELETE')).status,204);
    assert.equal((await fetch(base+'/'+id)).status,404);
    assert.equal((await send(base+'/'+id,'DELETE')).status,404);
    assert.equal((await fetch(origin+'/api-docs/')).status,200);
    console.log('GET 200/404, POST 201/400, PUT 200, DELETE 204/404, Swagger 200 — OK');
  } finally { server.close(); }
});
```
