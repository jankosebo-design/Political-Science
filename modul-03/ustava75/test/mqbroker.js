const aedes=require('aedes')(); const http=require('http'); const ws=require('websocket-stream');
const s=http.createServer(); ws.createServer({server:s},aedes.handle); s.listen(8888,'127.0.0.1',()=>console.log('mq up'));
