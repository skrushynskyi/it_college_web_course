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
