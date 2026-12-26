import http from 'node:http';
import { todos } from './data.js';
const PORT = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  if (req.method === 'GET' && path === '/') {
    res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
    res.end('<h1>Сервер Node.js працює</h1><a href="/api/v1/todoItem">Список завдань JSON</a>');
  } else if (req.method === 'GET' && path === '/api/v1/todoItem') {
    res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
    res.end(JSON.stringify(todos));
  } else {
    res.writeHead(404, {'Content-Type':'application/json; charset=utf-8'});
    res.end(JSON.stringify({message:'Маршрут не знайдено'}));
  }
});
server.listen(PORT, '0.0.0.0', () => console.log('Сервер запущено на порту ' + PORT));
