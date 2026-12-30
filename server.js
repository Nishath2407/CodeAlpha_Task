const {app,server,db,all,run,auth,who,start}=require('./core');
db.exec('CREATE TABLE IF NOT EXISTS meetings(user TEXT,code TEXT,at INTEGER,PRIMARY KEY(user,code))');
const io=new (require('socket.io').Server)(server),boards=new Map(),waiting=new Map(),MAX=6;
io.use((s,next)=>{s.data.name=who(s.handshake.auth.token);next(s.data.name?undefined:Error('auth'))});
app.get('/api/home',auth,(q,r)=>r.json(all('SELECT code,at FROM meetings WHERE user=? ORDER BY at DESC LIMIT 5',q.user).map(m=>({...m,live:io.sockets.adapter.rooms.get('r:'+m.code)?.size||0}))));
const info=s=>({id:s.id,name:s.data.name,...s.data.state});
io.on('connection',s=>{
  let room;
  s.data.state={mic:false,cam:false,hand:false,screen:false,rec:false};
  let knocking;
  const hostId=k=>[...(io.sockets.adapter.rooms.get(k)||[])][0];
  const ids=()=>[...(io.sockets.adapter.rooms.get(room)||[])];
  const enter=key=>{
    const others=[...(io.sockets.adapter.rooms.get(key)||[])];
    if(others.length>=MAX)return s.emit('full');
    room=key;knocking=null;run('INSERT OR REPLACE INTO meetings VALUES(?,?,?)',s.data.name,key.slice(2),Date.now());waiting.delete(s.id);s.join(room);
    s.to(room).emit('user',info(s));
    others.forEach(i=>s.emit('user',info(io.sockets.sockets.get(i))));
    s.emit('peers',others);s.emit('board',boards.get(room)||[]);
    io.to(room).emit('host',hostId(room));
  };
  s.data.enter=enter;
  s.on('join',(code,state)=>{
    if(room||knocking||!/^[a-z0-9-]{3,30}$/.test(code))return;
    const key='r:'+code;apply(state);
    if(!hostId(key))return enter(key);
    knocking=key;waiting.set(s.id,key);s.emit('wait');io.to(hostId(key)).emit('knock',s.id,s.data.name);
  });
  const isHost=()=>room&&hostId(room)===s.id;
  s.on('admit',(id,yes)=>{const g=io.sockets.sockets.get(id);if(!isHost()||waiting.get(id)!==room||!g)return;if(yes)g.data.enter(room);else{waiting.delete(id);g.emit('bye','The host didn’t let you in.')}});
  s.on('remove',id=>{if(isHost()&&id!==s.id&&ids().includes(id)){const g=io.sockets.sockets.get(id);g.emit('bye','The host removed you.');g.disconnect(true)}});
  const apply=v=>{for(const k in s.data.state)if(typeof v?.[k]==='boolean')s.data.state[k]=v[k]};
  s.on('state',v=>{apply(v);if(room)s.to(room).emit('user',info(s))});
  s.on('signal',(to,d)=>{if(room&&ids().includes(to))io.to(to).emit('signal',s.id,d)});
  s.on('chat',m=>{m=String(m||'').trim().slice(0,500);if(room&&m)io.to(room).emit('chat',{name:s.data.name,m,at:Date.now()})});
  s.on('react',e=>{if(room&&['💖','😂','👏','🎉','👍','✨'].includes(e))io.to(room).emit('react',s.data.name,e)});
  s.on('draw',l=>{if(!room||!Array.isArray(l)||l.length<6||l.length>7||![0,1,2,3,5].every(i=>Number.isFinite(l[i]))||!/^#[0-9a-f]{6}$/i.test(l[4])||(l[6]!==undefined&&(typeof l[6]!=='string'||l[6].length>100)))return;const b=boards.get(room)||[];if(b.length<20000)b.push(l);boards.set(room,b);s.to(room).emit('draw',l)});
  s.on('clear',()=>{if(room){boards.delete(room);io.to(room).emit('board',[])}});
  s.on('disconnect',()=>{
    if(knocking){waiting.delete(s.id);const h=hostId(knocking);if(h)io.to(h).emit('unknock',s.id)}
    if(!room)return;s.to(room).emit('left',s.id);const h=hostId(room);
    if(h){io.to(room).emit('host',h);for(const [id,k] of waiting)if(k===room)io.to(h).emit('knock',id,io.sockets.sockets.get(id)?.data.name)}
    else{boards.delete(room);for(const [id,k] of waiting)if(k===room)io.sockets.sockets.get(id)?.data.enter(k)}
  });
});
start();
