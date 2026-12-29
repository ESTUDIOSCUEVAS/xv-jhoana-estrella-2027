export default {async fetch(r,env){
 const path=new URL(r.url).pathname
 if(path!=='/api')return env.ASSETS.fetch(r)
 if(r.method!=='POST')return new Response(null,{status:405})
 if(!env.DB)return new Response(null,{status:503})
 
 const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}})
 if(r.headers.get('content-type')!=='application/json'||r.headers.get('sec-fetch-site')==='cross-site')return reply(null,403)
 const db=env.DB
 const {op,id,count,name,seats,plural,pass}=await r.json()
 if(op==='read'||op==='respond'){
 if(typeof id!=='string'||id.length!==36)return reply(null,400)
 const fields='name,seats,plural,count,pass'
 if(op==='respond'){
 if(!Number.isInteger(count)||count<0)return reply(null,400)
 const updated=await db.prepare('UPDATE guests SET count=?,pass=CASE WHEN ?=0 THEN NULL ELSE COALESCE(pass,?) END WHERE id=? AND seats>=? RETURNING '+fields).bind(count,count,crypto.randomUUID(),id,count).first()
 return updated?reply(updated):reply(null,400)}
 const item=await db.prepare('SELECT '+fields+' FROM guests WHERE id=?').bind(id).first()
 return item?reply(item):reply(null,404)}
 if(!env.ADMIN_KEY||r.headers.get('Authorization')!=='Bearer '+env.ADMIN_KEY)return reply(null,401)
 const owner='jhoana'
 if(op==='create'){
 if(typeof name!=='string'||!name.trim()||name.length>90||!Number.isSafeInteger(seats)||seats<1)return reply(null,400)
 await db.prepare('INSERT INTO guests (owner,id,name,seats,plural) VALUES(?,?,?,?,?)').bind(owner,crypto.randomUUID(),name.trim(),seats,plural?1:0).run()
 }else if(op==='check'){
 return reply(await db.prepare('SELECT name,count FROM guests WHERE owner=? AND pass=? AND count>0').bind(owner,pass).first())
 }else if(op!=='list')return reply(null,400)
 return reply((await db.prepare('SELECT id,name,seats,count FROM guests WHERE owner=? ORDER BY rowid DESC').bind(owner).all()).results)
}
}