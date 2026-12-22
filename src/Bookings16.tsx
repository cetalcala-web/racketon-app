import {useEffect,useState,useRef} from 'react'
import {supabase} from './supabase'
import {CalendarDays,Heart,MapPin} from 'lucide-react'
import './Bookings16.css'
const sports=['Tenis','Pádel','Pickleball','Bádminton','Tenis de mesa','Tenis playa','Squash']
const zone='Europe/Madrid'
const day=(d:Date)=>d.toLocaleDateString('sv-SE',{timeZone:zone})
const time=(s:string)=>new Date(s).toLocaleTimeString('es-ES',{timeZone:zone,hour:'2-digit',minute:'2-digit'})
const price=(v:number)=>(v/100).toLocaleString('es-ES',{style:'currency',currency:'EUR'})
type Slot={id:string;starts:string;ends:string;price:number;sport:string;court:string;club:string;club_id:string;city:string;favorite:boolean;booking:string;player:string}
const normal=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
export default function Bookings16({tab,club,courts=[]}:{tab?:string;club?:string;courts?:{id:string;name:string}[]}){
 const view=club?'staff':tab==='Mis reservas'?'mine':tab==='Mis clubes'?'favorites':'search'
 const [date,D]=useState(day(new Date())),[sport,S]=useState(''),[text,Q]=useState(''),[max,M]=useState(''),[hour,H]=useState(''),[fav,F]=useState(false)
 const [rows,R]=useState<Slot[]>([]),[busy,B]=useState(false),[loading,L]=useState(true),[notice,N]=useState(''),[error,E]=useState(''),[refresh,U]=useState(0),[chosen,C]=useState('')
 const lock=useRef(false)
 useEffect(()=>{
 let live=true;L(true);E('');C('');R([])
 async function read(){
 if(!supabase)throw Error()
 const r=await supabase.rpc('rk_list16',{p_view:view,p_club:club||null,p_day:date})
 if(r.error)throw r.error
 if(live)R(r.data||[])
 }
 void read().catch(()=>{if(live)E('No se pudo consultar la disponibilidad. Pulsa Actualizar.')}).finally(()=>{if(live)L(false)})
 return()=>{live=false}
 },[date,view,club,refresh])
 async function send(action:string,id:string,params?:Record<string,unknown>){
 if(!supabase||lock.current)return
 lock.current=true;B(true);E('');N('')
 try{
 const r=params?await supabase.rpc('rk_publish16',params):await supabase.rpc('rk_action16',{p_id:id,p_action:action})
 if(r.error){E(r.error.message);return}
 N(action==='book'?'Reserva confirmada. Consulta Mis reservas.':action==='cancel'?'Reserva cancelada.':action==='publish'?'Turno publicado.':action==='close'?'Turno retirado.':'Favoritos actualizados.')
 U(i=>i+1)
 }catch{E('Comprueba el estado con Actualizar antes de repetir.')}finally{lock.current=false;B(false)}
 }
 const filtered=rows.filter(x=>view!=='search'||((!sport||x.sport===sport)&&normal(x.club+' '+(x.city||'')).includes(normal(text))&&(!max||x.price<=Math.round(Number(max)*100))&&(!hour||time(x.starts)>=hour)&&(!fav||x.favorite)))
 const opts=sports.map(x=><option key={x}>{x}</option>)
 return <section className="bk16">
 <header><CalendarDays/><div><small>RACKETON　/　{club?'CLUB':'RESERVAS'}</small><h2>{club?'Publicar turnos':view==='search'?'Encuentra tu pista':tab}</h2><span>Hora de Madrid · Pago en el club</span></div></header>
 {club&&<form onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);void send('publish','',{p_court:f.get('court'),p_sport:f.get('sport'),p_day:f.get('date'),p_time:f.get('time'),p_minutes:Number(f.get('duration')),p_cents:Math.round(Number(f.get('price'))*100)})}}>
 <label>Pista o mesa<select name="court" required>{courts.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
 <label>Deporte<select name="sport">{opts}</select></label>
 <label>Fecha<input type="date" name="date" min={day(new Date())} required/></label>
 <label>Inicio<input name="time" type="time" required/></label>
 <label>Minutos<select name="duration" defaultValue="60">{[30,45,60,75,90,120].map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Precio total (€)<input type="number" step=".01" min="0" max="1000" name="price" required/></label>
 <button disabled={busy||!courts.length}>Publicar turno</button></form>}
 {club&&<small>Solo propietarios y administradores. Comprueba los bloqueos externos antes de publicar. Los jugadores pueden cancelar hasta la hora de inicio.</small>}
 {view==='search'&&<form onSubmit={e=>e.preventDefault()}>
 <label>Deporte<select value={sport} onChange={e=>S(e.target.value)}><option value="">Todos</option>{opts}</select></label>
 <label>Club o localidad<input value={text} placeholder="Ej. Alcalá" onChange={e=>Q(e.target.value)}/></label>
 <label>Fecha<input type="date" min={day(new Date())} value={date} onChange={e=>{if(e.target.value)D(e.target.value)}}/></label>
 <label>Desde<input type="time" value={hour} onChange={e=>H(e.target.value)}/></label>
 <label>Máximo (€)<input type="number" min="0" step=".01" placeholder="Sin límite" value={max} onChange={e=>M(e.target.value)}/></label>
 <button type="button" className={fav?'':'light'} aria-pressed={fav} onClick={()=>F(!fav)}>♥ Mis clubes</button></form>}
 <div className="bt16"><strong>{loading?'Consultando…':filtered.length+' '+(view==='favorites'?'clubes':'turnos')}</strong><button className="light" disabled={busy||loading} onClick={()=>{N('');U(i=>i+1)}}>Actualizar</button></div>
 {error&&<strong role="alert">{error}</strong>}{notice&&<strong role="status">{notice}</strong>}
 {!loading&&!filtered.length&&!error&&<p>{club?'No hay turnos publicados para gestionar.':view==='mine'?'No tienes próximas reservas.':view==='favorites'?'Pulsa el corazón de una pista disponible para guardar el club.':'No hay turnos publicados con estos filtros. Prueba otra fecha.'}</p>}
 {filtered.map(x=><article key={x.id||x.club_id}>
 <div className="bt16"><strong>{x.club}</strong>{!club&&<button className="light" disabled={busy} aria-label={x.favorite?'Quitar de favoritos':'Guardar club'} onClick={()=>void send(x.favorite?'unfav':'fav',x.favorite?x.club_id:x.id)}><Heart size={18} fill={x.favorite?'#bf1233':'none'}/></button>}</div>
 <small><MapPin size={14}/> {x.city}</small>
 {x.id&&<><b>{x.sport} · {x.court}</b>
 <div className="bt16"><span>{new Date(x.starts).toLocaleDateString('es-ES',{timeZone:zone,weekday:'short',day:'numeric',month:'short'})} · {time(x.starts)} – {time(x.ends)}</span><strong>{price(x.price)}</strong></div>
 {view==='search'?chosen===x.id?<><small>Pago en el club. Puedes cancelar antes del inicio. Al confirmar se reserva el turno completo.</small><div className="bt16"><button disabled={busy} className="light" onClick={()=>C('')}>Volver</button><button disabled={busy} onClick={()=>void send('book',x.id)}>Confirmar · {price(x.price)}</button></div></>:<button disabled={busy} onClick={()=>C(x.id)}>Reservar</button>:club&&x.booking?<strong>Reservada · {x.player} · {x.booking.slice(0,8)}</strong>:<>
 {!club&&<b>Confirmada · {x.booking.slice(0,8)}</b>}<button disabled={busy} className="light" onClick={()=>{if(window.confirm(club?'¿Retirar el turno?':'¿Cancelar la reserva y liberar la pista?'))void send(club?'close':'cancel',x.id)}}>{club?'Retirar turno':'Cancelar reserva'}</button></>}
 </>}</article>)}
 </section>
}
