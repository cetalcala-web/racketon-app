import {useEffect,useRef,useState,createContext,useContext} from 'react'
import {MessageCircle,CalendarDays} from 'lucide-react'
import {supabase} from './supabase'
const lab=import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/,'')==='https://fktnnyqpwcxddusxdmqq.supabase.co'
type Ref31={league:string;a:number;b:number;id?:string;players?:string[]}
type Base={state:string;date:string|null;place:string;names:string}
type Item=Ref31&Base&{id:string;title:string;last:string;changed:string}
type Room=Base&{id:string|null;rev:number;count:number;total:number;mine:boolean;finished:boolean;messages:{id:number;mine:boolean;author:string;at:string;kind:string;body:string}[]}
export const Context31=createContext({user:'',book:()=>{}})
const time=(x:string)=>new Date(x).toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short',timeZone:'Europe/Madrid'})
const label=(v:string)=>({pending:'Pendiente de acuerdo',confirmed:'Confirmado',cancelled:'Cita cancelada',rejected:'Propuesta rechazada',open:'Sin fecha'} as Record<string,string>)[v]
async function call<T>(op:string,q:object):Promise<T>{
 if(!lab||!supabase)throw Error('Solo en LAB')
 const {data,error}=await supabase.rpc('rk_match31',{op,q})
 if(error)throw Error(error.message)
 return data as T
}
export function useMatches31(user:string){
 const [rows,set]=useState<Item[]>([]),[err,X]=useState('')
 useEffect(()=>{set([]);if(!lab||!user)return
 let live=true,waiting=false
 async function sync(){if(waiting)return;waiting=true
 try{const r=await call<Item[]>('feed',{});if(live){set(r);X('')}}
 catch(e){if(live)X((e as Error).message)}finally{waiting=false}}
 void sync();const t=setInterval(sync,12000);window.addEventListener('focus',sync)
 return()=>{live=false;clearInterval(t);window.removeEventListener('focus',sync)}
 },[user])
 return {rows,err}
}
const css=`
.r31{display:grid;min-width:0;gap:12px;padding:14px;background:#f4f6fb;border:1px solid #dfe4ef;border-radius:15px;color:#14203b;font-size:14px;overflow-wrap:anywhere}
.r31 .row31{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.r31 input{box-sizing:border-box;min-width:0;width:100%;padding:11px;background:white;border-radius:9px;border:1px solid #d5deea;font:inherit;color:#17233a}
.r31 button,.cal29 .r31 button{padding:10px 12px;background:white;border:1px solid #ccd5e4;border-radius:10px;color:#192642;font-weight:700;cursor:pointer}
.r31 button.hot31,.cal29 .r31 button.hot31{background:#bd1035;border-color:#bd1035;color:white}
.r31 button:disabled{opacity:.55}.r31 small{color:#576884}.r31 label{display:grid;gap:5px;font-weight:600}
.r31 .log31{display:grid;max-height:270px;overflow:auto;gap:9px}
.r31 .log31 div{max-width:90%;background:white;border-radius:12px;padding:10px;justify-self:start;white-space:pre-wrap}
.r31 .log31 div.own31{background:#172440;color:white;justify-self:end}
.r31 .log31 div.own31 small{color:#ddd}.r31 .log31 div.note31{background:#e5eaf4;max-width:100%;justify-self:stretch}
.r31 .log31 small{display:block;font-size:11px;margin-bottom:4px}
.r31 .date31{display:grid;gap:7px;background:white;border-radius:12px;padding:12px;border-left:4px solid #bd1035}
.cal29 .fixture30:has(.r31){grid-column:1/-1}
`
function Thread({target,book}:{target:Ref31;book:()=>void}){
 const [r,S]=useState<Room>(),[err,X]=useState(''),[busy,B]=useState(false),[text,T]=useState(''),[place,V]=useState(''),[date,D]=useState(''),[edit,E]=useState(false)
 const seq=useRef(0),lock=useRef(false),log=useRef<HTMLDivElement>(null)
 async function run(op='read'){
 if(lock.current)return
 const write=op!=='read',id=++seq.current
 if(write){lock.current=true;B(true);X('')}
 try{
 const room=await call<Room>(op,{...target,id:r?.id??target.id,rev:r?.rev??0,text,date,place})
 if(id!==seq.current)return
 S(room)
 if(op==='message')T('')
 else if(write){E(false);D('');V('')}
 }catch(e){if(id===seq.current)X((e as Error).message)}
 finally{if(write){lock.current=false;B(false)}}
 }
 useEffect(()=>{void run();const t=setInterval(()=>void run(),6000);return()=>{clearInterval(t);seq.current++}},[r?.id])
 useEffect(()=>{if(log.current)log.current.scrollTop=log.current.scrollHeight},[r?.messages[r.messages.length-1]?.id])
 const pending=r?.state==='pending',confirmed=r?.state==='confirmed'
 return <section className="r31"><style>{css}</style>
 {err&&<div role="alert">{err} <button onClick={()=>{X('');void run()}}>Actualizar</button></div>}
 {!r&&!err&&'Cargando partido…'}
 {r&&<><strong>{r.names}</strong>
 <div className="date31"><strong>{r.finished?'Partido finalizado':label(r.state)}</strong>
 {(pending||confirmed)&&r.date&&<><b>{time(r.date)} · Madrid</b>{r.place}<small>{r.count} de {r.total} han aceptado · Sin reserva automática</small></>}
 {!r.finished&&<div className="row31">
 {pending&&!r.mine&&<><button className="hot31" disabled={busy} onClick={()=>void run('accept')}>Aceptar</button><button disabled={busy} onClick={()=>void run('reject')}>Rechazar</button></>}
 {!confirmed&&<button disabled={busy} onClick={()=>E(!edit)}>{edit?'Cerrar formulario':pending?'Proponer otro horario':'Proponer fecha'}</button>}
 {(confirmed||(pending&&r.mine))&&<button disabled={busy} onClick={()=>{if(confirm('¿Cancelar para todos? Las reservas de pista se gestionan por separado.'))void run('cancel')}}>Cancelar cita</button>}
 <button disabled={busy} onClick={book}>Buscar pistas →</button></div>}
 {edit&&!confirmed&&!r.finished&&<form className="r31" onSubmit={e=>{e.preventDefault();void run('propose')}}>
 <label>Fecha y hora de Madrid<input required type="datetime-local" value={date} onChange={e=>D(e.target.value)}/></label>
 <label>Club o lugar<input required maxLength={140} value={place} onChange={e=>V(e.target.value)}/></label>
 <button className="hot31" disabled={busy||!place.trim()}>Enviar propuesta</button></form>}
 </div>
 <div className="log31" ref={log} role="log">{r.messages.map(m=><div key={m.id} className={m.kind!=='message'?'note31':m.mine?'own31':''}><small>{m.mine?'Tú':m.author} · {time(m.at)}</small>{m.body}</div>)}</div>
 <form className="row31" onSubmit={e=>{e.preventDefault();void run('message')}}><input style={{flex:1}} aria-label="Mensaje del partido" placeholder="Escribe un mensaje…" disabled={busy} maxLength={1000} value={text} onChange={e=>T(e.target.value)}/><button className="hot31" disabled={busy||!text.trim()}>Enviar</button></form></>}
 </section>
}
export function Match31({target}:{target:Ref31}){
 const {user,book}=useContext(Context31),[open,O]=useState(false)
 if(!lab||!target.players?.includes(user))return null
 return <><button type="button" className="primary29" aria-expanded={open} onClick={()=>O(!open)}><MessageCircle size={15}/> {open?'Cerrar conversación':'Chat y horario'}</button>{open&&<Thread target={target} book={book}/>}</>
}
export function Inbox31({user,book}:{user:string;book:()=>void}){
 const {rows,err}=useMatches31(user),[id,I]=useState('')
 if(!lab||(!rows.length&&!err))return null
 return <section className="r31"><style>{css}</style><strong><CalendarDays size={16}/> Partidos de liga</strong>{err&&<small>{err}</small>}
 {rows.map(x=><div key={x.id}><button style={{display:'grid',width:'100%',gap:6,textAlign:'left'}} onClick={()=>I(id===x.id?'':x.id)}>{x.title} · {x.names}<small>{label(x.state)} {x.date&&['confirmed','pending'].includes(x.state)?time(x.date):''}</small><span>{x.last}</span></button>
 {id===x.id&&<Thread target={{league:x.league,id:x.id,a:x.a,b:x.b}} book={book}/>}</div>)}</section>
}
