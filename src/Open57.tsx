import Results59 from './Results59'
import {Room58} from './Room58'
import {useEffect,useRef,useState} from 'react'
import {supabase} from './supabase'
import {CalendarDays,Search,Trophy,MapPin,Plus,Users,RefreshCw} from 'lucide-react'
const sports=['Pádel','Tenis','Pickleball','Bádminton','Squash','Tenis de mesa','Tenis playa']
type Game={court64:string;end64?:string;id:string;sport:string;capacity:number;starts:string;venue:string;skill:string;host:string;owner:boolean;mine:boolean;free:number;cancelled:boolean;players:string[]|null}
type Prep=Record<string,{guest:number;free:number}>
export function usePrep60(uid:string,enabled:boolean){
 const [prep,set]=useState<Prep>({})
 useEffect(()=>{
 set({})
 if(!enabled)return
 let seq=0
 async function sync(){
 if(!supabase||document.hidden)return
 const n=++seq
 const {data,error}=await supabase.rpc('rk_prep60').abortSignal(AbortSignal.timeout(12000))
 if(n===seq&&!error&&data)set(data)
 }
 void sync()
 const timer=setInterval(sync,45000)
 window.addEventListener('focus',sync);window.addEventListener('prep60',sync)
 return()=>{seq++;clearInterval(timer);window.removeEventListener('focus',sync);window.removeEventListener('prep60',sync)}
 },[uid,enabled])
 return prep
}
export default function Open57({reservas,prep={},review=false,mine=false,counts={}}:{reservas?:()=>void;prep?:Prep;review?:boolean;mine?:boolean;counts?:Record<string,number>}){
 const [rows,L]=useState<Game[]>([]),[busy,B]=useState(false),[msg,N]=useState(''),[error,E]=useState(''),[tab,T]=useState(review?2:mine?1:0),[filter,F]=useState(''),[form,D]=useState(false)
 const [sport,S]=useState('Pádel'),[capacity,C]=useState(4),[spots,P]=useState(3)
 const [room,H]=useState<Game|null>(null)
 const lock=useRef(false)
 async function run(op='list',p:Record<string,unknown>={},silent=false){
 if(lock.current||!supabase)return
 lock.current=true;B(true);if(!silent)N('')
 try{
 const r=await supabase.rpc('rk_open64',{op,p}).abortSignal(AbortSignal.timeout(15000))
 if(r.error||!Array.isArray(r.data))throw r.error
 L(r.data);E('')
 if(op!=='list'){window.dispatchEvent(new Event('prep60'));D(false);T(op==='leave'?0:1);clear();N(({release:'Plaza abierta. Ya puede apuntarse otro jugador.',create:'Partido publicado.',join:'Ya tienes plaza.',leave:'Has liberado tu plaza.',cancel:'Partido cancelado.'} as Record<string,string>)[op])}
 }catch(e){if(op==='release')window.dispatchEvent(new Event('prep60'));E((e as {code?:string})?.code==='23505'?'Ya has publicado un partido a esa hora.':op==='list'?'No se pudo actualizar la lista. Comprueba el acceso a LAB.':'No se pudo confirmar el cambio. Actualiza la lista para comprobar las plazas y el horario.')}
 finally{lock.current=false;B(false)}
 }
 useEffect(()=>{void run();const refresh=()=>{if(!document.hidden)void run('list',{},true)}
 const timer=setInterval(refresh,45000);window.addEventListener('focus',refresh)
 return()=>{clearInterval(timer);window.removeEventListener('focus',refresh)}},[])
 function mode(n:number){C(n);P(n-1)}
 function submit(e:React.FormEvent<HTMLFormElement>){
 e.preventDefault();const f=new FormData(e.currentTarget),d=new Date(String(f.get('starts'))),venue=String(f.get('venue')).trim(),skill=String(f.get('skill')).trim()
 if(!(d.getTime()>Date.now())||venue.length<2||!skill)return E('Indica una fecha futura, la pista y el nivel.')
 void run('create',{sport,capacity,spots,starts:d.toISOString(),venue,skill})
 }
 const [query,Q]=useState(''),[mode62,M]=useState(0)
 const clear=()=>{Q('');M(0);F('')}
 const norm=(x:string)=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
 const visible=rows.filter(g=>(tab?g.mine:!g.mine&&!g.cancelled&&g.free>0)&&(!filter||g.sport===filter)&&(!mode62||g.capacity===mode62)&&norm(g.venue+' '+g.host).includes(norm(query))).sort((a,b)=>Number(a.cancelled)-Number(b.cancelled)||Date.parse(a.starts)-Date.parse(b.starts))
 if(room)return <><style>{css}</style><Room58 key={room.id} id={room.id} title={room.sport+' · '+room.venue} capacity={room.capacity} close={()=>{H(null);window.dispatchEvent(new Event('prep60'));void run()}}/></>
 return <section className="open57"><style>{css}</style>
 <div className="head57"><div><small>COMPETIR　/　LAB</small><h2>{form?'Publicar partido':'Partidos abiertos'}</h2></div><button type="button" disabled={busy} onClick={()=>{D(!form);N('');E('')}}>{form?'Volver':<><Plus size={18}/> Crear partido</>}</button></div>
 {error&&<p role="alert">{error}</p>}{msg&&<strong role="status">{msg}</strong>}
 {form?<form onSubmit={submit}>
 <div className="grid57">
 <label>Deporte<select value={sport} onChange={e=>{S(e.target.value);mode(e.target.value==='Pádel'?4:2)}}>{sports.map(s=><option key={s}>{s}</option>)}</select></label>
 <label>Modalidad<select value={capacity} onChange={e=>mode(+e.target.value)}><option value={4}>Dobles · 4 jugadores</option><option value={2}>Individual · 2 jugadores</option></select></label>
 <label>Fecha y hora local<input name="starts" required type="datetime-local"/></label>
 <label>Club, localidad y pista<input name="venue" required maxLength={120} placeholder="Alcalá · Club LAB · Pista 2"/></label>
 <label>Nivel orientativo<input name="skill" required maxLength={44} placeholder="Ej. 3,00 a 3,50 o libre"/></label>
 <label>¿Cuántos jugadores faltan?<select value={spots} onChange={e=>P(+e.target.value)}>{Array.from({length:capacity-1},(_,i)=><option key={i} value={i+1}>{i+1}</option>)}</select></label></div>
 <p>Plazas cubiertas contigo incluido · {capacity-spots} de {capacity}. El resto se ofrece en LAB.</p>
 {capacity-spots>1&&<div className="prep60"><strong>Hay plazas sin cuenta</strong>Podréis jugar, pero el resultado no contará para el rating. Para registrarlo, ofrece las tres plazas y pide a cada jugador que se apunte.</div>}
 <small>Al publicar compartes tu alias y los datos del partido. La pista se reserva aparte.</small>
 <button className="red57" disabled={busy}>Publicar partido</button></form>:<>
 <div className="tabs62">{['Buscar partido','Mis partidos','Resultados'].map((x,i)=><button type="button" key={x} aria-pressed={i===tab} onClick={()=>{T(i);clear();N('')}}>{i===0?<Search size={18}/>:i===1?<CalendarDays size={18}/>:<Trophy size={18}/>}{x}</button>)}</div>
 {tab!==2&&<div className="filters62"><input type="search" aria-label="Buscar por club, pista u organizador" placeholder="Club, pista u organizador" value={query} onChange={e=>Q(e.target.value)}/><select aria-label="Filtrar por deporte" value={filter} onChange={e=>F(e.target.value)}><option value="">Todos los deportes</option>{sports.map(x=><option key={x}>{x}</option>)}</select>
 <select aria-label="Modalidad" value={mode62} onChange={e=>M(+e.target.value)}><option value={0}>Modalidad</option><option value={4}>Dobles</option><option value={2}>Individual</option></select>
 <button type="button" disabled={busy} aria-label="Actualizar" onClick={()=>run()}><RefreshCw size={17}/></button></div>}
 {tab===2?<Results59/>:<>
 <small>El nivel es orientativo. Apuntarte comparte tu alias con el grupo. Comprueba el estado de la pista antes de apuntarte.</small>
 <div className="bar57"><strong>{visible.length} {visible.length===1?'partido':'partidos'}</strong>{(query||mode62||filter)?<button onClick={clear}>Limpiar filtros</button>:null}</div>
 {!visible.length&&<p>{busy?'Actualizando…':error?'Lista no disponible.':(query||mode62||filter)?'No hay coincidencias. Prueba a limpiar los filtros.':tab?'No tienes partidos próximos con este filtro.':'No hay plazas disponibles. Puedes publicar tu partido.'}</p>}
 <div className="grid57 games62">{visible.map(g=>{
 const linked=g.court64==='reserved'
 const manual=g.court64==='manual'
 const task=g.owner&&!g.cancelled?prep[g.id]:undefined
 const d=new Date(g.starts),action=g.owner?'cancel':g.mine?'leave':'join'
 return <article className="game62" key={g.id}><div className="bar57"><strong>{g.sport} · {g.capacity===4?'Dobles':'Individual'}</strong><b className="pill62" style={{color:g.cancelled?'#b51231':'#087255'}}>{g.cancelled?'Cancelado':g.free===0?'Completo':g.free===1?'Última plaza':g.free+' plazas libres'}</b></div>
 <div className="date62"><div><b>{d.getDate()}</b>{d.toLocaleDateString('es-ES',{month:'short'})}</div><div><h3>{d.toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})}</h3>{d.toLocaleDateString('es-ES',{weekday:'long'})}</div></div>
 <strong><MapPin size={16}/> {g.venue}</strong><span>Nivel · {g.skill}</span>
  {(!g.cancelled||g.owner||g.court64==='cancelled')&&<div className={'court64 '+(linked?'ok64':'')}>
 <strong>{linked?'✓ Pista reservada':manual?'Sin reserva vinculada':g.court64==='cancelled'?'Reserva cancelada':'Pista pendiente de verificar'}</strong>
 {linked&&g.end64&&<span>{[g.starts,g.end64].map(t=>new Date(t).toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Madrid'})).join(' – ')} · Madrid</span>}
 <span>{linked?(g.owner?(g.cancelled?'El partido se canceló. Conservas la pista.':'Cancelar el partido mantiene tu reserva. Para liberar la pista, cancela en Mis reservas.'):'El organizador ha reservado la pista. Apuntarte no implica un cobro automático.'):manual?(g.owner?'La pista se gestiona por separado.':'Confirma la pista con el organizador.'):g.court64==='cancelled'?'La reserva de esta pista ya no está activa.':'Consulta la disponibilidad antes de jugar.'}</span>
 {g.owner&&!manual&&reservas&&<button type="button" onClick={reservas}>Ir a Mis reservas →</button>}
 </div>}
 <div className="bar57"><Users size={17}/> {g.capacity-g.free} de {g.capacity} · {g.owner?'Organizas tú':'Organiza '+g.host}</div>
 <div style={{display:'flex',gap:5}}>{Array.from({length:g.capacity},(_,i)=><span key={i} style={{flex:1,borderRadius:6,height:6,background:i<g.capacity-g.free?'#172542':'#dee5ef'}}/>)}</div>
 {g.players&&<small>En RACKETON · {g.players.join(' · ')}</small>}
 {task&&<div className="prep60"><strong>{task.guest?'Partido sin rating':task.free?'Faltan jugadores':'Define las parejas'}</strong>
 {task.guest?<>Hay {task.guest===1?'una plaza reservada sin cuenta':'dos plazas reservadas sin cuenta'}. Para registrar el resultado, cada jugador debe apuntarse con su cuenta.
 <button type="button" disabled={busy} onClick={()=>{if(window.confirm('¿Abrir una plaza de invitado en '+g.venue+'? Cualquier jugador de LAB podrá ocuparla. No podrás volver a reservarla como invitado. Se reiniciarán las parejas.'))void run('release',{id:g.id,expected:task.guest})}}>Abrir una plaza de invitado</button></>:task.free?<>{task.free===1?'Queda una plaza libre.':'Quedan '+task.free+' plazas libres.'} Para registrar el marcador, cada jugador debe apuntarse antes del inicio.</>:<>Elige a tu compañero antes de empezar para poder registrar el marcador.<button onClick={()=>{H(g);window.scrollTo(0,0)}}>Organizar parejas →</button></>}</div>}
 {g.mine&&<button type="button" className="red57" onClick={()=>{H(g);window.scrollTo(0,0)}}>Chat del partido{counts[g.id]?' · '+counts[g.id]+' sin leer':''}</button>}
 {!g.cancelled&&<button type="button" disabled={busy} className={g.mine?'':'red57'} onClick={()=>{if(!g.mine||window.confirm(g.owner?(linked?'¿Cancelar solo el partido para todos? Tu reserva de pista seguirá activa y se mantienen sus condiciones de pago.':'¿Cancelar el partido para todos? Cualquier reserva se mantiene por separado.'):'¿Dejar el partido? Se liberará tu plaza y el resto del grupo seguirá inscrito.'))void run(action,{id:g.id})}}>{g.owner?(linked?'Cancelar solo el partido':'Cancelar partido'):g.mine?'Dejar partido':'Apuntarme'}</button>}</article>
 })}</div></>}</>}
 </section>
}
const css=`
.open57 .court64{display:grid;gap:6px;padding:13px;border-radius:12px;background:#f2f4f8;color:#354158;font-size:14px;line-height:1.45}.open57 .ok64{background:#e8f8f2;color:#096247}
.open57 .prep60{display:grid;gap:8px;padding:15px;background:#fff6e6;color:#783c08;border-left:4px solid #e39729;border-radius:12px;line-height:1.45;font-size:14px}
.open57,.open57 article,.open57 form{display:grid;min-width:0;gap:15px;color:#152239}
.open57 *{min-width:0;box-sizing:border-box;overflow-wrap:anywhere}
.open57 .head57,.open57 .bar57{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.open57 .head57{background:linear-gradient(112deg,#111e35 35%,#a30d32);color:white;justify-content:space-between;border-radius:20px;padding:22px}
.open57 h2,.open57 h3,.open57 p{margin:0;color:inherit}
.open57 h3{font-size:23px}
.open57 button,.open57 input,.open57 select{background:white;color:#14223a;border:1px solid #dfe4ee;border-radius:12px;padding:11px 14px;min-height:44px;width:auto;font-size:15px;max-width:100%}
.open57 button{display:inline-flex;align-items:center;justify-content:center;cursor:pointer;gap:6px;font-weight:700}
.open57 button[aria-pressed=true]{background:#132139;color:white}
.open57 button.red57{background:#be1032;color:white}
.open57 .grid57{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px}
.open57 label{display:grid;gap:6px;font-weight:600;font-size:14px}
.open57 article,.open57 form{background:white;padding:19px;border:1px solid #e3e7ed;border-radius:18px}
.open57 article{align-content:start}
.open57 article .bar57:first-child{justify-content:space-between}
.open57 [role=alert]{color:#a41432}

.open57 .tabs62,.open57 .filters62{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.open57 .tabs62 button{padding:10px 3px;min-height:52px}
.open57 .tabs62 button[aria-pressed=true]{background:#b91135;box-shadow:0 4px 12px #a20e3022}
.open57 .filters62{grid-template-columns:2fr 1fr 1.4fr auto}
.open57 .filters62>*{width:100%}
.open57 .games62{grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));align-items:start}
.open57 .game62{gap:12px;box-shadow:0 5px 16px #13213909}
.open57 .pill62{background:#f1f5f8;border-radius:20px;padding:6px 10px;font-size:13px}
.open57 .date62{display:flex;align-items:center;gap:15px;background:linear-gradient(112deg,#101d34,#302443);border-radius:14px;padding:14px;color:white}
.open57 .date62>div:first-child{background:white;color:#ae1135;text-transform:uppercase;text-align:center;padding:6px 14px;border-radius:10px;font-size:12px;font-weight:700}
.open57 .date62 b{display:block;font-size:22px;color:#162037}
.open57 .date62 h3{color:white;font-size:26px}
.open57 button:disabled{opacity:.6;cursor:wait}
@media(max-width:850px){.open57 .filters62{grid-template-columns:minmax(0,1fr) minmax(0,1fr) 44px}.open57 .filters62 input{grid-column:1/-1}.open57 .filters62 select{font-size:13px;padding:6px}.open57 .tabs62 button{flex-direction:column;font-size:13px}.open57 .game62{padding:14px}}
`
