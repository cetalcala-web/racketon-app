import {Trophy as Trophy38,ChevronRight as Next38} from 'lucide-react'
import {createPortal} from 'react-dom'
import {X as Close32,Send,Users} from 'lucide-react'
import {useEffect,useRef,useState,createContext,useContext} from 'react'
import {MessageCircle} from 'lucide-react'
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
const chat32=`
dialog.rk32{padding:0;border:0;border-radius:22px;position:fixed;inset:0;margin:auto;width:min(760px,94vw);height:min(790px,92dvh);max-height:100dvh;max-width:100vw;background:#f5f6f7;color:#152239;font:15px/1.45 system-ui,sans-serif;box-shadow:0 24px 80px #06183155;overflow:hidden}
dialog.rk32[open]{display:flex;flex-direction:column}
.rk32::backdrop{background:#071226a6;backdrop-filter:blur(4px)}
.rk32 *{box-sizing:border-box;min-width:0}
.rk32 button{display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font:inherit;font-weight:650;border:0;border-radius:20px;padding:8px 14px;background:#edf1f4;color:#14243a}
.rk32 button:disabled{opacity:.55;cursor:default}
.rk32 button:focus-visible,.rk32 textarea:focus-visible{outline:2px solid #188e81;outline-offset:1px}
.rk32 .top32{display:flex;align-items:center;gap:12px;padding:16px;background:#142039;color:white}
.rk32 .top32 b{display:block;font-size:16px;line-height:1.35;overflow-wrap:anywhere}
.rk32 .top32 small{color:#c3d1df}
.rk32 .top32 button,.rk32 .pic32{background:#ffffff1a;color:white;padding:10px;border-radius:50%;flex:none;display:flex}
.rk32 .pic32{background:#c91038}
.rk32 .agenda32{background:white;max-height:43%;overflow:auto;flex:none;border-bottom:1px solid #dfe6e9}
.rk32 summary{cursor:pointer;padding:12px 18px;font-size:14px;font-weight:650;color:#0c6d63;overflow-wrap:anywhere}
.rk32 .date31{display:grid;gap:9px;padding:0 16px 14px;overflow-wrap:anywhere}
.rk32 .row31{display:flex;gap:6px;flex-wrap:wrap;font-size:13px}
.rk32 .hot31,.rk32 .send32{background:#08796d;color:white}
.rk32 .date31 form{display:grid;gap:10px}
.rk32 label{display:grid;gap:4px;font-size:13px}
.rk32 input{font-size:16px;padding:10px;border:1px solid #d6e0e7;border-radius:10px;width:100%}
.rk32 .wall32{flex:1;min-height:0;display:flex;flex-direction:column;overflow:auto;overscroll-behavior:contain;padding:16px 5%;gap:7px;background-color:#eee9e1;background-image:radial-gradient(#a3998528 1px,transparent 1.3px);background-size:16px 16px}
.rk32 .bubble32{position:relative;align-self:flex-start;border-radius:0 13px 13px 13px;background:white;max-width:78%;padding:7px 12px;box-shadow:0 1px 2px #16243526;white-space:pre-wrap;overflow-wrap:anywhere}
.rk32 .bubble32:before{content:'';position:absolute;top:0;left:-7px;border-top:9px solid white;border-left:8px solid transparent}
.rk32 .mine32{align-self:flex-end;background:#d9fdd3;border-radius:13px 0 13px 13px}
.rk32 .mine32:before{left:auto;right:-7px;border:0;border-top:9px solid #d9fdd3;border-right:8px solid transparent}
.rk32 .bubble32 b{display:block;color:#07695e;font-size:13px}
.rk32 .bubble32 time{float:right;margin:5px 0 0 12px;color:#54685f;font-size:11px}
.rk32 .day32,.rk32 .note32{align-self:center;text-align:center;border-radius:10px;background:#ffffffde;padding:5px 12px;font-size:12px;color:#344a5c;box-shadow:0 1px 2px #12223613;max-width:94%;overflow-wrap:anywhere}
.rk32 .note32{background:#fff5ce;padding:9px 14px}
.rk32 .compose32{display:flex;align-items:flex-end;gap:10px;padding:12px 14px max(12px,env(safe-area-inset-bottom));background:#f1f3f5}
.rk32 .compose32 textarea{display:block;flex:1;resize:none;max-height:115px;min-height:46px;padding:11px 17px;border:none;border-radius:23px;background:white;color:#1b2736;font:16px/24px system-ui}
.rk32 .send32{width:46px;height:46px;flex:none;border-radius:50%;padding:0}
.rk32 [role=alert]{padding:10px;color:#a3102f;overflow-wrap:anywhere}
@media(max-width:640px){dialog.rk32{width:100vw;height:100dvh;border-radius:0}.rk32 .bubble32{max-width:86%}.rk32 .top32{padding:12px}.rk32 .agenda32{max-height:50%}}
`
const day32=(d:string)=>new Date(d).toLocaleDateString('es-ES',{timeZone:'Europe/Madrid',day:'numeric',month:'long',year:'numeric'})
const hour32=(d:string)=>new Date(d).toLocaleTimeString('es-ES',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit'})
function Thread({target,book,close}:{close:()=>void;target:Ref31;book:()=>void}){
 const [r,S]=useState<Room>(),[err,X]=useState(''),[busy,B]=useState(false),[text,T]=useState(''),[place,V]=useState(''),[date,D]=useState(''),[edit,E]=useState(false)
 const seq=useRef(0),lock=useRef(false),log=useRef<HTMLDivElement>(null)

 const modal=useRef<HTMLDialogElement>(null),input=useRef<HTMLTextAreaElement>(null),bottom=useRef(true)
 useEffect(()=>{
 const node=modal.current!,old=document.body.style.overflow
 node.showModal();document.body.style.overflow='hidden'
 const fit=()=>{const v=window.visualViewport;if(v&&window.innerWidth<=640){node.style.height=v.height+'px';node.style.top=v.offsetTop+'px';node.style.bottom='auto'}else{node.style.height='';node.style.top='';node.style.bottom=''}}
 fit();window.visualViewport?.addEventListener('resize',fit)
 return()=>{window.visualViewport?.removeEventListener('resize',fit);document.body.style.overflow=old;node.close()}
 },[])
 const marked37=useRef(0)
 function mark37(){
 const last=r?.messages.filter(m=>!m.mine&&m.kind==='message').pop()?.id
 if(!supabase||!r?.id||!last||last<=marked37.current||document.hidden||!bottom.current||!modal.current?.open)return
 marked37.current=last
 void supabase.rpc('rk_unread37',{room_id:r.id,through_id:last}).then(({error})=>{if(error)marked37.current=0;else window.dispatchEvent(new Event('read37'))})
 }
 useEffect(()=>{mark37();document.addEventListener('visibilitychange',mark37);return()=>document.removeEventListener('visibilitychange',mark37)},[r])
 async function run(op='read'){
 if(lock.current)return
 const write=op!=='read',id=++seq.current
 if(write){lock.current=true;B(true);X('')}
 try{
 const room=await call<Room>(op,{...target,id:r?.id??target.id,rev:r?.rev??0,text,date,place})
 if(id!==seq.current)return

 S(room)
 if(op==='message'){bottom.current=true;T('');if(input.current)input.current.style.height='46px';requestAnimationFrame(()=>input.current?.focus())}
 else if(write){E(false);D('');V('')}
 }catch(e){if(id===seq.current)X((e as Error).message)}
 finally{if(write){lock.current=false;B(false)}}
 }
 useEffect(()=>{void run();const t=setInterval(()=>void run(),6000);return()=>{clearInterval(t);seq.current++}},[r?.id])
 useEffect(()=>{if(log.current&&bottom.current)log.current.scrollTop=log.current.scrollHeight},[r?.messages[r.messages.length-1]?.id])
 const pending=r?.state==='pending',confirmed=r?.state==='confirmed'

 return createPortal(<dialog ref={modal} className="rk32" aria-label="Chat del partido" onCancel={e=>{e.preventDefault();close()}}>
 <style>{chat32}</style>
 <div className="top32"><span className="pic32"><Users size={22}/></span><div style={{flex:1}}><b>{r?.names||'Chat del partido'}</b><small>RACKETON · Chat privado del partido</small></div><button aria-label="Cerrar chat" onClick={close}><Close32 size={21}/></button></div>
 {err&&<div role="alert">{err} <button onClick={()=>{X('');void run()}}>Actualizar</button></div>}
 {!r&&!err&&'Cargando partido…'}

 {r&&<><details className="agenda32" open={pending||edit}>
 <summary>{r.finished?'Partido finalizado':pending?'Responder a la propuesta':confirmed&&r.date?'Partido confirmado · '+time(r.date):'Proponer fecha o buscar pista'}</summary>
 <div className="date31"><strong>{r.finished?'Partido finalizado':label(r.state)}</strong>
 {(pending||confirmed)&&r.date&&<><b>{time(r.date)} · Madrid</b>{r.place}<small>{r.count} de {r.total} han aceptado · Sin reserva automática</small></>}
 {!r.finished&&<div className="row31">
 {pending&&!r.mine&&<><button className="hot31" disabled={busy} onClick={()=>void run('accept')}>Aceptar</button><button disabled={busy} onClick={()=>void run('reject')}>Rechazar</button></>}
 {!confirmed&&<button disabled={busy} onClick={()=>E(!edit)}>{edit?'Cerrar formulario':pending?'Proponer otro horario':'Proponer fecha'}</button>}
 {(confirmed||(pending&&r.mine))&&<button disabled={busy} onClick={()=>{if(confirm('¿Cancelar para todos? Las reservas de pista se gestionan por separado.'))void run('cancel')}}>Cancelar cita</button>}
 <button disabled={busy} onClick={()=>{close();book()}}>Buscar pistas →</button></div>}
 {edit&&!confirmed&&!r.finished&&<form className="form32" onSubmit={e=>{e.preventDefault();void run('propose')}}>
 <label>Fecha y hora de Madrid<input required type="datetime-local" value={date} onChange={e=>D(e.target.value)}/></label>
 <label>Club o lugar<input required maxLength={140} value={place} onChange={e=>V(e.target.value)}/></label>
 <button className="hot31" disabled={busy||!place.trim()}>Enviar propuesta</button></form>}
 </div>

 </details>
 <div className="wall32" ref={log} role="log" onScroll={e=>{const el=e.currentTarget;bottom.current=el.scrollHeight-el.scrollTop-el.clientHeight<70;mark37()}}>
 {!r.messages.length&&<div className="day32">Aún no hay mensajes. Escribe para acordar cuándo jugar.</div>}
 {r.messages.flatMap((m,i)=>[
 (!i||day32(m.at)!==day32(r.messages[i-1].at))&&<div className="day32" key={'day'+m.id}>{day32(m.at)}</div>,
 m.kind==='message'?<div key={m.id} className={'bubble32'+(m.mine?' mine32':'')}>{!m.mine&&<b>{m.author}</b>}{m.body}<time>{hour32(m.at)}</time></div>:
 <div key={m.id} className="note32"><b>{m.author}</b> · {m.body} · {hour32(m.at)}</div>
 ])}
 </div>
 <form className="compose32" onSubmit={e=>{e.preventDefault();if(text.trim()&&!busy)void run('message')}}>
 <textarea ref={input} rows={1} placeholder="Escribe un mensaje" aria-label="Mensaje del partido" value={text} readOnly={busy} maxLength={1000} onChange={e=>{T(e.target.value);e.target.style.height='auto';e.target.style.height=e.target.scrollHeight+'px'}} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing&&window.matchMedia('(pointer:fine)').matches){e.preventDefault();e.currentTarget.form?.requestSubmit()}}}/>
 <button className="send32" disabled={busy||!text.trim()} aria-label="Enviar mensaje"><Send size={21}/></button></form></>}
 </dialog>,document.body)
}
export function Match31({target}:{target:Ref31}){
 const {user,book}=useContext(Context31),[open,O]=useState(false)
 if(!lab||!target.players?.includes(user))return null
 return <><button type="button" className="primary29" aria-expanded={open} onClick={()=>O(!open)}><MessageCircle size={15}/> {open?'Cerrar conversación':'Chat y horario'}</button>{open&&<Thread close={()=>O(false)} target={target} book={book}/>}</>
}
export function Inbox31({user,book,counts,full=false}:{full?:boolean;counts:Record<string,number>;user:string;book:()=>void}){
 const {rows,err}=useMatches31(user),[id,I]=useState(''),[search,Q]=useState('')
 if(!full&&(!lab||(!rows.length&&!err)))return null
 const clean=(s:string)=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
 const list=rows.filter(x=>clean(x.title+' '+x.names).includes(clean(search))).sort((a,b)=>Number(!!counts[b.id])-Number(!!counts[a.id]))
 const room=rows.find(x=>x.id===id)
 return <section id="rooms37" className="rooms38"><style>{css+`
 .rooms38{border:1px solid #dfe4ed;border-radius:19px;background:white;color:#142038;margin-bottom:16px;container-type:inline-size;box-shadow:0 7px 25px #1421350a}
 .rooms38 .tools38{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:20px;flex-wrap:wrap}
 .rooms38 .tools38 strong{font:750 18px system-ui}
 .rooms38 .tools38 input{box-sizing:border-box;font:14px system-ui;background:#f5f7fb;padding:12px 15px;border:1px solid #dfe4ec;border-radius:12px;width:min(100%,300px);color:#13213c}
 .rooms38 button.match38{display:grid!important;grid-template-columns:48px minmax(0,1fr) auto 18px!important;align-items:center;gap:15px;text-align:left!important;justify-items:start!important;width:100%;border:0;border-top:1px solid #e7eaf0;border-radius:0;padding:19px 20px;background:white;color:#142039;box-shadow:none;font:14px system-ui;cursor:pointer;text-decoration:none!important;white-space:normal}
 .rooms38 button.match38:last-child{border-radius:0 0 19px 19px}
 .rooms38 button.match38:hover{background:#f5f7fc}
 .rooms38 button.match38.fresh38{background:#fff6f8;box-shadow:inset 4px 0 #c81036}
 .rooms38 .mark38{display:grid;place-items:center;aspect-ratio:1;width:100%;border-radius:16px;background:#182742;color:white}
 .rooms38 .copy38{display:grid;gap:5px;min-width:0;width:100%}
 .rooms38 .copy38>*{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-decoration:none;text-transform:none}
 .rooms38 .copy38 b{font-size:16px}
 .rooms38 .copy38 small{font:bold 12px system-ui;color:#ab1033}
 .rooms38 .copy38 span,.rooms38 .note38{color:#54647a;font:14px system-ui}
 .rooms38 .note38{padding:24px;text-align:center}
 .rooms38 .date38{background:#eff3f9;border-radius:10px;padding:8px 11px;color:#384c66;font:600 12px system-ui}
 .rooms38 .date38.ok38{background:#dcf7ee;color:#066049}
 @container(max-width:600px){.rooms38 button.match38{grid-template-columns:38px minmax(0,1fr) 18px!important;padding:14px;gap:10px}.rooms38 .date38{grid-column:2;grid-row:2}.rooms38 .tools38 input{width:100%}.rooms38 .tools38{padding:15px}}
 `}</style>
 <div className="tools38"><strong>Chats de liga</strong>{(full||rows.length>3)&&<input aria-label="Buscar liga o jugador" placeholder="Buscar liga o jugador…" value={search} onChange={e=>Q(e.target.value)}/>}</div>
 {err&&<div role="alert" className="note38">No se han podido actualizar los chats de liga.</div>}
 {!list.length&&!err&&<div className="note38">{rows.length?'Prueba con otro nombre.':'Aquí aparecerán las conversaciones de tus partidos de liga.'}</div>}
 {list.map(x=><button type="button" className={'match38'+(counts[x.id]?' fresh38':'')} key={x.id} onClick={()=>I(x.id)}>
 <span className="mark38"><Trophy38 size={21}/></span>
 <span className="copy38"><small>{x.title}<Badge37 n={counts[x.id]||0}/></small><b>{x.names}</b><span>{x.last||'Iniciar conversación'}</span></span>
 <span className={'date38'+(x.state==='confirmed'?' ok38':'')}>{x.state==='open'?'Fecha por acordar':label(x.state)}{x.date&&['confirmed','pending'].includes(x.state)?' · '+time(x.date):''}</span><Next38 size={18}/></button>)}
 {room&&<Thread close={()=>I('')} target={{league:room.league,id:room.id,a:room.a,b:room.b}} book={book}/>}</section>
}
export function Badge37({n}:{n:number}){
 return n>0?<span aria-live="polite" style={{display:'inline-grid',placeItems:'center',marginLeft:5,minWidth:21,height:21,padding:'0 6px',borderRadius:24,background:'#ce1038',color:'white',font:'800 12px system-ui',boxShadow:'0 0 0 2px #fff'}}>{n}</span>:null
}
export function useLeague37(user:string){
 const [rooms,set]=useState<Record<string,number>>({}),[failed,F]=useState(false)
 useEffect(()=>{set({});F(false);if(!lab||!user)return
 let seq=0
 async function sync(){
 if(!supabase||document.hidden)return
 const id=++seq
 try{const r=await supabase.rpc('rk_unread37').abortSignal(AbortSignal.timeout(9000))
 if(id!==seq)return
 if(r.error)throw r.error
 set(r.data||{});F(false)
 }catch{if(id===seq)F(true)}
 }
 void sync();const timer=setInterval(sync,10000)
 window.addEventListener('read37',sync);window.addEventListener('focus',sync)
 return()=>{seq++;clearInterval(timer);window.removeEventListener('read37',sync);window.removeEventListener('focus',sync)}
 },[user])
 return {rooms,failed}
}
type Result37={sport:string;won:boolean;home:string[];away:string[]}
export function simulate37(rows:Result37[],user:string){
 const ratings=new Map<string,number>(),stats=new Map<string,{played:number;wins:number;value:number}>()
 for(const {sport,won,home,away} of rows){
 const get=(id:string)=>ratings.get(sport+':'+id)??1000
 const mean=(team:string[])=>team.reduce((n,id)=>n+get(id),0)/team.length
 const delta=24*(Number(won)-1/(1+10**((mean(away)-mean(home))/400)))
 for(const id of [...home,...away]){
 const win=home.includes(id)
 const value=get(id)+(win?delta:-delta)
 ratings.set(sport+':'+id,value)
 if(id===user){const prev=stats.get(sport);stats.set(sport,{played:(prev?.played||0)+1,wins:(prev?.wins||0)+Number(win===won),value:Math.round(value)})}
 }
 }
 return [...stats]
}
export function Rating37({user}:{user:string}){
 const [data,set]=useState<Result37[]>(),[failed,F]=useState(false)
 useEffect(()=>{if(!lab||!supabase)return;let live=true
 void supabase.rpc('rk_rating37').then(({data,error})=>{if(live){F(!!error);set(data||[])}})
 return()=>{live=false}},[])
 if(!lab)return null
 const stats=simulate37(data||[],user)
 return <section style={{background:'linear-gradient(112deg,#111a31,#312139 68%,#931433)',padding:22,color:'white',borderRadius:18,marginBottom:18}}>
 <b style={{color:'#ffd1dc',letterSpacing:1.6,fontSize:11}}>LIGAS · SIMULACIÓN LAB</b>
 <h2 style={{color:'white',margin:'8px 0'}}>Mi evolución en liga</h2>
 {stats.map(([s,v])=><div key={s} style={{padding:'14px 0',borderTop:'1px solid #ffffff30'}}><b>{s.toUpperCase()}</b>　<strong style={{fontSize:24}}>{v.value}</strong>　{v.wins} victorias · {v.played-v.wins} derrotas</div>)}
 {!stats.length&&<p>{failed?'No se pudieron consultar los resultados.':data?'Aún no tienes resultados confirmados en ligas activas.':'Cargando…'}</p>}
 <small>Elo experimental por deporte · Base 1000 · K 24 · En dobles se usa la media de la pareja. Solo cuentan resultados confirmados de calendarios vigentes. Sin efecto en tu rating oficial.</small></section>
}
