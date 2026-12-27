const express=require('express');
const fs=require('fs');
const path=require('path');
const app=express();
app.use(express.json());
app.use(express.static(path.join(__dirname,'public')));
const DB=path.join(__dirname,'players.json');
function readDB(){try{return JSON.parse(fs.readFileSync(DB,'utf8'))}catch{return {}}}
function writeDB(db){fs.writeFileSync(DB,JSON.stringify(db,null,2))}
const defaultPlayer=()=>({gold:500,elixir:300,trophies:0,troops:5,buildings:[
 {type:'town',level:1,pos:12},{type:'mine',level:1,pos:6},{type:'store',level:1,pos:8},{type:'tower',level:1,pos:16},{type:'barracks',level:1,pos:18}
]});
app.post('/api/login',(req,res)=>{let id=String(req.body.playerId||'').trim().toLowerCase();if(!/^[a-z0-9_-]{3,20}$/.test(id))return res.status(400).json({error:'ID 3-20 karakter, huruf/angka/_/-'});let db=readDB();if(!db[id])db[id]=defaultPlayer();writeDB(db);res.json({playerId:id,state:db[id]})});
app.get('/api/state/:id',(req,res)=>{let db=readDB(),id=req.params.id;if(!db[id])return res.status(404).json({error:'Akun belum ada'});res.json(db[id])});
app.post('/api/action/:id',(req,res)=>{let id=req.params.id,action=req.body.action,db=readDB(),p=db[id];if(!p)return res.status(404).json({error:'Login dahulu'});
if(action==='collect'){p.gold+=100;p.elixir+=50}
else if(action==='train'){if(p.elixir<50)return res.status(400).json({error:'Elixir kurang'});p.elixir-=50;p.troops++}
else if(action==='attack'){if(p.troops<1)return res.status(400).json({error:'Pasukan habis'});p.troops--;p.gold+=80+Math.floor(Math.random()*121);p.trophies+=10}
else if(action==='upgrade'){let b=p.buildings.find(x=>x.pos===Number(req.body.pos));if(!b)return res.status(400).json({error:'Bangunan tidak ditemukan'});let cost=b.level*100;if(p.gold<cost)return res.status(400).json({error:'Emas kurang'});p.gold-=cost;b.level++}
else if(action==='build'){let pos=Number(req.body.pos);if(p.buildings.length>=10||p.buildings.some(x=>x.pos===pos)||pos<0||pos>24)return res.status(400).json({error:'Posisi tidak valid'});if(p.gold<150)return res.status(400).json({error:'Emas kurang'});p.gold-=150;p.buildings.push({type:'tower',level:1,pos})}
else return res.status(400).json({error:'Aksi tidak dikenal'});
db[id]=p;writeDB(db);res.json(p)});
app.listen(process.env.PORT||3000,()=>console.log('Server online siap di port '+(process.env.PORT||3000)));
