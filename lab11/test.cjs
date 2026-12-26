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
