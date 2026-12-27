import {useEffect,useState} from 'react'
import {supabase} from './supabase'
import {ChevronLeft,ChevronRight,MapPin,CalendarDays} from 'lucide-react'
const palette={Entrenamientos:'#087962',Desafíos:'#c31339',Competiciones:'#6b43b9',Reservas:'#1764bd'}
type Item={end75?:string;id:string;date:string;title:string;subtitle:string;category:keyof typeof palette;venue:string;status:string}
const statuses:Record<string,string>={accepted:'Aceptado',pending:'Pendiente',invited:'Invitación pendiente',confirmed:'Confirmado',result_pending:'Resultado en revisión',disputed:'Impugnado',cancelled:'Cancelado',canceled:'Cancelado',declined:'Rechazado',completed:'Finalizado',expired:'Caducado',scheduled:'Programado'}
export function local54(date:string){
 if(!/[zZ]$|[+-]\d\d:?\d\d$/.test(date))return date
 const d=new Date(date)
 if(!Number.isFinite(+d))return date
 return d.toLocaleDateString('sv-SE')+'T'+d.toTimeString().slice(0,8)
}
type Game={id:string;sport:string;starts?:string;proposed_at?:string;state?:string;status?:string;names?:string[];players?:{name:string}[];location?:string;venue?:string;decision?:string}
export function normalize54(items:Game[],doubles:boolean){
 return items.flatMap((g):Item[]=>{
 const date=doubles?g.proposed_at:g.starts
 const state=g.state||g.status||''
 if(!date||!Number.isFinite(Date.parse(date))||/cancel|declin|expired/.test(state))return []
 const names=doubles?g.players?.map(x=>x.name)||[]:g.names||[]
 const half=names.length/2
 return [{id:(doubles?'d107-':'g08-')+g.id,date:local54(date),category:'Desafíos',title:g.sport+' · '+(doubles||names.length===4?'Dobles':'Individual'),subtitle:names.length?names.slice(0,half).join(' / ')+' vs. '+names.slice(half).join(' / '):'',venue:g.location||g.venue||'',status:g.decision==='confirmed'?'Resultado confirmado':g.decision==='review'?'Resultado en revisión':state}]
 })
}
export function useGames54(uid:string,enabled:boolean){
 const [rows,L]=useState<Item[]>([]),[error,E]=useState(false)
 useEffect(()=>{if(!enabled||!supabase)return
 const db=supabase;let live=true,busy=false
 async function sync(){if(busy||document.hidden)return;busy=true
 const lists=await Promise.allSettled(['rk_list08','my_doubles_107','rk_open57'].map(async(fn,i)=>{
 const r=await (i===2?db.rpc(fn,{op:'list',p:{}}):db.rpc(fn)).abortSignal(AbortSignal.timeout(12000))
 if(r.error||!Array.isArray(r.data))throw Error()
 if(i===2)return (r.data as {id:string;starts:string;mine:boolean;cancelled:boolean;sport:string;capacity:number;free:number;venue:string;host:string}[]).filter(g=>g.mine&&!g.cancelled).map((g):Item=>({id:'open57-'+g.id,date:local54(g.starts),category:'Desafíos',title:g.sport+' · Partido abierto',subtitle:'Organiza '+g.host,venue:g.venue,status:g.free?'Faltan '+g.free+' · sin completar':'Confirmado · reserva aparte'}))
 return normalize54(r.data,i===1)
 }))
 if(live){L(lists.flatMap(x=>x.status==='fulfilled'?x.value:[]));E(lists.some(x=>x.status==='rejected'))}
 busy=false}
 void sync();const timer=setInterval(sync,60000);window.addEventListener('focus',sync)
 return()=>{live=false;clearInterval(timer);window.removeEventListener('focus',sync)}
 },[uid,enabled])
 return {rows,error}
}
export function coincidencias75(items:Item[]){
 const grouped=new Map<Item,string[]>()
 const times=items.filter(x=>x.date.includes('T')&&!/cancel|anulad|declined|rejected|rechazad|expired|caducad/i.test(x.status)&&Number.isFinite(time55(x))).sort((a,b)=>time55(a)-time55(b))
 function add(x:Item,y:Item){grouped.set(x,[...(grouped.get(x)||[]),y.title+' · '+y.date.slice(11,16)])}
 times.forEach((x,i)=>{
  const start=time55(x),end=Date.parse(x.end75||'')
  for(let j=i+1;j<times.length;j++){
   const y=times[j],t=time55(y)
   if(t!==start&&!(t<end))break
   if(x.id!==y.id){add(x,y);add(y,x)}
  }
 })
 return grouped
}
export function Agenda54({navigate,items:source75,month,change,day,select,open,move,warning,loading,progress}:{navigate?:(target:string)=>void;items:Item[];month:Date;change:(m:Date)=>void;day:number;select:(d:number)=>void;open:(x:Item)=>void;move:(x:Item)=>void;warning:string;loading:boolean;progress?:{planned:number;done:number}}){
 const items=source75.filter(x=>!/cancel|anulad|declined|rejected|rechazad|expired|caducad/i.test(x.status))
 const clashes=coincidencias75(items)
 const now=useClock55()
 const upcoming=upcoming55(items,now).filter(x=>x.date.length===10?x.date===new Date(now).toLocaleDateString('sv-SE'):time55(x)-now<=86400000)
 const [filter,F]=useState('Todos'),[list,V]=useState(false)
 const y=month.getFullYear(),m=month.getMonth(),today=new Date()
 const key=(n:number)=>new Date(y,m,n).toLocaleDateString('sv-SE')
 const stamp=key(1).slice(0,7)
 const all=items.filter(x=>x.date.startsWith(stamp)).sort((a,b)=>a.date.localeCompare(b.date))
 const filtered=all.filter(x=>filter==='Todos'||x.category===filter)
 const rows=filtered.filter(x=>list||x.date.startsWith(key(day)))
 const heading=(d:Date)=>d.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})
 function shift(n:number){change(new Date(y,m+n,1));select(1)}
 return <section className="agenda54">
 <style>{css}</style>
 <header><div><small>MI AGENDA · HORA LOCAL</small><h2>{month.toLocaleDateString('es-ES',{month:'long',year:'numeric'})}</h2><span>{all.length} {all.length===1?'actividad':'actividades'}{progress?.planned?' · '+progress.done+' de '+progress.planned+' entrenamientos completados':''}</span></div>
 <div className="buttons54"><button aria-label="Mes anterior" onClick={()=>shift(-1)}><ChevronLeft/></button><button onClick={()=>{change(new Date(today.getFullYear(),today.getMonth(),1));select(today.getDate());V(false);F('Todos')}}>Hoy</button><button aria-label="Mes siguiente" onClick={()=>shift(1)}><ChevronRight/></button></div></header>
 {upcoming.length>0&&<div className="soon55"><strong>Recordatorios · {upcoming.length}</strong><small> Próximas 24 h y actividades de hoy sin hora</small>
 {upcoming.map(x=><button type="button" key={x.id} onClick={()=>{const when=new Date(time55(x));change(new Date(when.getFullYear(),when.getMonth(),1));select(when.getDate());F('Todos');V(false);requestAnimationFrame(()=>document.getElementById('event55-'+x.id)?.scrollIntoView({block:'center',behavior:'smooth'}))}}><b>{label55(x,now)}</b><span>{x.title}{x.date.includes('T')?' · '+x.date.slice(11,16):''}</span><ChevronRight size={17}/></button>)}</div>}
 <div className="buttons54">{['Todos',...Object.keys(palette)].map(k=><button key={k} aria-pressed={filter===k} onClick={()=>F(k)}>{k!=='Todos'&&<i style={{background:palette[k as keyof typeof palette]}}/>}{k} · {all.filter(x=>k==='Todos'||x.category===k).length}</button>)}</div>
 {warning&&<div role="status">{warning}</div>}
 <div className="buttons54">{['Calendario','Lista del mes'].map((s,i)=><button key={s} onClick={()=>V(!!i)} aria-pressed={list===!!i}>{s}</button>)}</div>
 <div className={list?'':'columns54'}>
 {!list&&<div className="month54">{'LMXJVSD'.split('').map(s=><b key={s}>{s}</b>)}
 {Array.from({length:(new Date(y,m,1).getDay()+6)%7},(_,i)=><span key={'blank'+i}/>)}
 {Array.from({length:new Date(y,m+1,0).getDate()},(_,i)=>i+1).map(d=>{
 const events=filtered.filter(e=>e.date.startsWith(key(d)))
 return <button key={d} aria-current={key(d)===today.toLocaleDateString('sv-SE')?'date':undefined} aria-pressed={day===d} aria-label={heading(new Date(y,m,d))+', '+events.length+' actividades'} onClick={()=>select(d)}>{d}<span>{[...new Set(events.map(e=>e.category))].map(k=><i key={k} style={{background:palette[k]}}/>)}</span></button>})}</div>}
 <div className="events54" aria-live="polite"><h3>{list?'Actividad del mes':heading(new Date(y,m,day))}</h3>
 {loading&&<p>Cargando agenda…</p>}
 {!rows.length&&!loading&&<div style={{padding:'20px 0'}}><CalendarDays/><p>{filter!=='Todos'?'Sin actividades con este filtro.':'Sin actividades para '+(list?'este mes.':'este día.')}</p>{!list&&filtered.length>0&&<button onClick={()=>V(true)}>Ver las actividades del mes</button>}</div>}
 {rows.map(x=><article id={'event55-'+x.id} key={x.id} style={{borderLeft:'4px solid '+palette[x.category]}}>
 <div className="line54"><b style={{color:palette[x.category]}}>{x.category}</b><small>{statuses[x.status]||x.status}</small></div>
 <strong>{list?x.date.slice(0,10).split('-').reverse().join('/')+' · ':''}{x.date.includes('T')?x.date.slice(11,16):'Hora pendiente'}</strong>
 {clashes.has(x)&&<div style={{background:'#fff4dc',color:'#774004',padding:10,borderRadius:10,fontSize:13}}><b>Coincidencia de horario</b><div>{clashes.get(x)?.join(' · ')}</div><small>Comprueba si corresponden al mismo partido.</small></div>}
 <b>{x.title}</b><span>{x.subtitle}</span>
 {x.venue&&<small><MapPin size={14}/> {x.venue}</small>}
 {navigate&&destination55(x)&&<button type="button" onClick={()=>navigate(destination55(x))}>Abrir {destination55(x)} <ChevronRight size={16}/></button>}
 {x.category==='Entrenamientos'&&<div className="buttons54"><button onClick={()=>open(x)}>Ver sesión</button><button onClick={()=>move(x)}>Cambiar día</button></div>}
 </article>)}</div></div></section>
}
export function useClock55(){
 const [now,N]=useState(Date.now)
 useEffect(()=>{const tick=()=>N(Date.now()),timer=setInterval(tick,30000)
 window.addEventListener('focus',tick)
 return()=>{clearInterval(timer);window.removeEventListener('focus',tick)}},[])
 return now
}
export function time55(x:Item){return new Date(x.date.length===10?x.date+'T23:59:59':x.date).getTime()}
export function upcoming55(items:Item[],now:number){
 return items.filter(x=>time55(x)>=now&&/^(accepted|confirmed|scheduled|booked|programado|confirmad[ao]|aceptado|inscripción confirmada)(?:$| · )/i.test(x.status)).sort((a,b)=>time55(a)-time55(b))
}
export function label55(x:Item,now:number){
 const today=new Date(now),tomorrow=new Date(now);tomorrow.setDate(today.getDate()+1)
 const day=x.date.slice(0,10)
 if(x.date.length===10)return day===today.toLocaleDateString('sv-SE')?'Hoy · sin hora':day===tomorrow.toLocaleDateString('sv-SE')?'Mañana · sin hora':'Sin hora'
 const mins=Math.ceil((time55(x)-now)/60000)
 if(mins<=0)return 'Ahora'
 if(mins<60)return 'En '+mins+' min'
 if(mins<=1440)return 'En '+Math.floor(mins/60)+' h'+(mins%60?' '+mins%60+' min':'')
 return new Date(time55(x)).toLocaleDateString('es-ES',{dateStyle:'medium'})
}
export function destination55(x:Item){
 if(x.category==='Entrenamientos')return ''
 if(x.id.startsWith('open57-'))return 'Partidos abiertos'
 if(x.id.startsWith('chat-'))return 'Mensajes'
 if(x.id.startsWith('league31-'))return 'Mis ligas'
 if(x.category==='Competiciones')return 'Mis competiciones'
 return x.category==='Reservas'?'Mis reservas':'Desafíos'
}

const css=`
.agenda54{display:grid;gap:14px;min-width:0;container-type:inline-size;color:#16223c}
.agenda54 *{box-sizing:border-box;min-width:0;overflow-wrap:anywhere}
.agenda54 .soon55{display:grid;gap:8px;padding:14px;border:1px solid #e1e5ef;background:white;border-radius:16px}
.agenda54 .soon55 button{display:grid;grid-template-columns:auto 1fr 18px;text-align:left;background:#f6f7fb;padding:12px}
.soon55 b{color:#af1031;margin-right:6px}
.soon55 small{color:#586783}
.agenda54 header,.agenda54 .line54{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.agenda54 header{position:static;background:linear-gradient(115deg,#101d39 20%,#95112b);padding:22px;border-radius:20px;color:white}
.agenda54 h2,.agenda54 h3{margin:4px 0;color:inherit;text-transform:none}
.agenda54 h2:first-letter,.agenda54 h3:first-letter{text-transform:uppercase}
.agenda54 .buttons54{display:flex;gap:7px;flex-wrap:wrap}
.agenda54 button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid #dfe4ee;border-radius:12px;background:white;color:#19243e;font-size:14px;font-family:inherit;font-weight:650;width:auto;padding:10px 12px;min-height:43px}
.agenda54 button[aria-pressed=true]{background:#182642;color:white}
.agenda54 i{display:inline-block;width:8px;height:8px;border-radius:50%;box-shadow:0 0 0 1px #fff9}
.columns54{display:grid;grid-template-columns:1.28fr 1fr;gap:14px;align-items:start}
.month54,.events54{background:white;border:1px solid #e6eaf2;border-radius:18px;padding:16px}
.month54{display:grid;gap:5px;grid-template-columns:repeat(7,minmax(0,1fr));text-align:center}
.month54 b{color:#65738a;padding:6px}
.agenda54 .month54 button{flex-direction:column;border:0;padding:5px 0;gap:5px;background:#f6f8fc;min-height:54px;font-size:15px}
.agenda54 .month54 button[aria-current=date]{box-shadow:inset 0 0 0 2px #c61539}
.agenda54 .month54 button[aria-pressed=true]{background:#16233d}
.month54 span{display:flex;gap:3px;height:8px}
.events54 article{display:grid;gap:6px;margin-top:12px;padding:14px;background:#f6f8fc;border-radius:12px;font-size:14px}
.events54 strong{font-size:20px}
.events54 small{color:#54617a}
@container(max-width:720px){.columns54{grid-template-columns:1fr}.month54{padding:7px;gap:3px}.agenda54 .month54 button{min-height:44px}.month54 i{width:5px;height:5px}.agenda54 header{padding:16px}.agenda54 button{padding:9px;font-size:13px}}
`
