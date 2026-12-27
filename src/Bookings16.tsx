import {Wallet17} from './Wallet17'
import {useEffect,useState,useRef} from 'react'
import {supabase} from './supabase'
import {Clock,CalendarDays,Heart,MapPin} from 'lucide-react'
import './Bookings16.css'
const sports=['Tenis','Pádel','Pickleball','Bádminton','Tenis de mesa','Tenis playa','Squash']
const zone='Europe/Madrid'
const day=(d:Date)=>d.toLocaleDateString('sv-SE',{timeZone:zone})
const time=(s:string)=>new Date(s).toLocaleTimeString('es-ES',{timeZone:zone,hour:'2-digit',minute:'2-digit'})
const price=(v:number)=>(v/100).toLocaleString('es-ES',{style:'currency',currency:'EUR'})
type Slot={test_verified_at?:string;payment:string;id:string;starts:string;ends:string;price:number;sport:string;court:string;club:string;club_id:string;city:string;favorite:boolean;booking:string;player:string}
function receipt68(x:Slot){
 const test=x.payment==='test'
 const lines=['RACKETON · '+(test?'JUSTIFICANTE DE PRUEBA · SIN CARGO REAL':'JUSTIFICANTE DE RESERVA'),
 x.club,x.sport+' · '+x.court,new Date(x.starts).toLocaleDateString('es-ES',{timeZone:zone})+' · '+time(x.starts)+' – '+time(x.ends)+' (Madrid)',
 'Reserva · '+x.booking,
 test?'Importe simulado · '+price(x.price):'Método · '+(x.payment==='wallet'?'Monedero':x.payment==='cash'?'Pago en el club':'Stripe'),
 (x.payment==='wallet'?'Saldo descontado':'Importe cobrado')+' · '+price(test?0:x.price),
 test&&x.test_verified_at?'Verificado · '+new Date(x.test_verified_at).toLocaleString('es-ES',{timeZone:zone})+' (Madrid)':'',
 'Sin validez fiscal.']
 const url=URL.createObjectURL(new Blob(['\uFEFF'+lines.filter(Boolean).join('\r\n')],{type:'text/plain;charset=utf-8'}))
 const a=document.createElement('a')
 a.href=url;a.download='RACKETON-'+(test?'PRUEBA-':'')+x.booking.slice(0,8)+'.txt'
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
const normal=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
const date22=(key:string)=>new Date(key+'T12:00:00Z')
const label22=(key:string)=>date22(key).toLocaleDateString('es-ES',{timeZone:zone,weekday:'long',day:'numeric',month:'long'})
function export22(x:Slot){
 const stamp=(d:Date)=>d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
 const escape=(s:string)=>s.replace(/\\/g,'\\\\').replace(/\r\n?|\n/g,'\\n').replace(/[,;]/g,'\\$&')
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//RACKETON//Reservas//ES','BEGIN:VEVENT','UID:'+x.booking+'@racketon','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(new Date(x.starts)),'DTEND:'+stamp(new Date(x.ends)),'SUMMARY:'+escape(x.sport+' · '+x.court),'LOCATION:'+escape([x.club,x.city].filter(Boolean).join(', ')),'DESCRIPTION:Reserva RACKETON '+x.booking.slice(0,8),'END:VEVENT','END:VCALENDAR']
 const encoder=new TextEncoder()
 const data=lines.map(line=>{let out='',len=0;for(const c of line){const n=encoder.encode(c).length;if(len+n>75){out+='\r\n ';len=1}out+=c;len+=n}return out}).join('\r\n')+'\r\n'
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([data],{type:'text/calendar;charset=utf-8'}))
 a.download='Racketon-'+x.booking.slice(0,8)+'.ics'
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function Month22({items,pick,selected}:{items:Slot[],pick:(k:string)=>void,selected:string}){
 const today=day(new Date()),first=items[0]
 const [page,setPage]=useState('')
 const month=page||(selected||today).slice(0,7)
 const start=date22(month+'-01'),year=start.getUTCFullYear(),m=start.getUTCMonth()
 const count=new Date(Date.UTC(year,m+1,0)).getUTCDate()
 const counts=new Map<string,number>()
 for(const x of items){const k=day(new Date(x.starts));counts.set(k,(counts.get(k)||0)+1)}
 const go=(n:number)=>{setPage(new Date(Date.UTC(year,m+n,1)).toISOString().slice(0,7));pick('')}
 const jump=(k:string)=>{setPage(k.slice(0,7));pick(k)}
 return <div className="calendar22">
 <div className="month22">
 <div className="bt16"><button aria-label="Mes anterior" disabled={month<=today.slice(0,7)} onClick={()=>go(-1)}>‹</button>
 <b aria-live="polite">{start.toLocaleDateString('es-ES',{timeZone:zone,month:'long',year:'numeric'})}</b>
 <button aria-label="Mes siguiente" onClick={()=>go(1)}>›</button></div>
 <div className="grid22">{['L','M','X','J','V','S','D'].map(k=><small key={k}>{k}</small>)}
 {Array.from({length:count},(_,i)=>{
 const k=month+'-'+String(i+1).padStart(2,'0'),n=counts.get(k)||0
 return <button key={k} style={i?undefined:{gridColumnStart:1+(start.getUTCDay()+6)%7}} disabled={!n} aria-label={label22(k)+' · '+n+(n===1?' reserva':' reservas')} aria-current={k===today?'date':undefined} aria-pressed={selected===k} onClick={()=>pick(k===selected?'':k)}>{i+1}{n>0&&<i/>}</button>})}</div>
 <div className="bt16"><small>{[...counts.keys()].some(k=>k.startsWith(month))?'● Días con reserva':'Sin reservas este mes'}</small><button onClick={()=>{setPage('');pick('')}}>Hoy</button></div></div>
 <div className="next22"><small><CalendarDays size={16}/> PRÓXIMA RESERVA</small>
 {first?<><strong>{first.sport}</strong><b>{label22(day(new Date(first.starts)))}</b><span><Clock size={17}/>{time(first.starts)} – {time(first.ends)}</span><div>{first.club}<br/>{first.court} · {first.city}</div><button onClick={()=>jump(day(new Date(first.starts)))}>Ver ese día ↓</button></>:<><strong>Agenda libre</strong><div>En «Buscar pistas» puedes elegir club, deporte y horario.</div></>}</div></div>
}
export default function Bookings16({open63,tab,club,courts=[]}:{open63?:()=>void;tab?:string;club?:string;courts?:{id:string;name:string}[]}){
 const view=club?'staff':tab==='Mis reservas'?'mine':tab==='Mis clubes'?'favorites':'search'
 const [date,D]=useState(day(new Date())),[sport,S]=useState(''),[text,Q]=useState(''),[max,M]=useState(''),[hour,H]=useState(''),[fav,F]=useState(false)
 const [rows,R]=useState<Slot[]>([]),[busy,B]=useState(false),[loading,L]=useState(true),[notice,N]=useState(''),[error,E]=useState(''),[refresh,U]=useState(0),[chosen,C]=useState('')
 const [links63,setLinks]=useState<string[]>([]),[edit63,edit]=useState(''),[cap63,cap]=useState(4),[working63,work]=useState(false),[err63,err]=useState('')
 const seq63=useRef(0)
 async function sync63(x?:Slot,skill?:string){
 if(!supabase||!open63||view!=='mine')return
 const n=++seq63.current
 if(x){work(true);err('')}
 try{
 const {data,error}=await supabase.rpc('rk_booking63',{p:x?{op:'publish',booking:x.booking,capacity:cap63,skill}:{op:'list'}}).abortSignal(AbortSignal.timeout(15000))
 if(error||!Array.isArray(data))throw error
 if(n===seq63.current)setLinks(data)
 if(x){edit('');window.dispatchEvent(new Event('prep60'))}
 }catch(e){if(x)err((e as {code?:string})?.code==='23505'?'Ya organizas un partido a esa hora. Consulta Mis partidos.':'No se pudo confirmar la publicación. Revisa la reserva y actualiza Mis reservas.')}
 finally{if(x)work(false)}
 }
 useEffect(()=>{void sync63()},[refresh,view])
 const lock=useRef(false)
 const paymentNote=useRef<HTMLDivElement>(null)
 useEffect(()=>{if(error)paymentNote.current?.scrollIntoView({block:'center'})},[error])
 const [credit,setCredit]=useState<Record<string,number>|null>(null)
 useEffect(()=>{
 let active=true
 setCredit(null)
 if(chosen&&supabase){
 const db=supabase
 void (async()=>{
 try{
 const r=await db.rpc('rk_wallet17')
 if(r.error||!Array.isArray(r.data))throw Error()
 const sums:Record<string,number>={}
 for(const m of r.data)sums[m.club]=(sums[m.club]||0)+m.cents
 if(active)setCredit(sums)
 }catch{if(active)setCredit({error:1})}
 })()
 }
 return ()=>{active=false}
 },[chosen,refresh])
 const funds=(id:string)=>credit&&!credit.error?(credit[id]??0):-1
 const [method,P]=useState('club'),[gateway,G]=useState<{club:string;live:boolean}|null>(null)
 useEffect(()=>{void fetch('/api/checkout').then(r=>r.json()).then(g=>{if(g.club)G(g)}).catch(()=>{})},[])
 async function pay(id:string){
 const token=(await supabase?.auth.getSession())?.data.session?.access_token
 if(!token){E('Inicia sesión de nuevo para pagar. [SESION]');return}
 N('Comprobando el pago…')
 const r=await fetch('/api/checkout',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({booking:id})})
 const v=await r.json().catch(()=>null)
 N('')
 if(!r.ok||!v){
 const code=typeof v?.code==='string'&&/^[a-zA-Z0-9_]{1,48}$/.test(v.code)?v.code:'HTTP_'+r.status
 E('No se pudo abrir el pago. '+(code==='SESION'?'Vuelve a iniciar sesión.':'Consulta Mis reservas antes de repetir. Revisa el estado del pago.')+' ['+code+']')
 return
 }
 if(v.state==='expired'){N('La sesión de pago ha caducado. Comprueba la reserva antes de iniciar otro pago.');return}
 if(v.state==='test'||v.state==='paid'){N(v.state==='test'?'Pago de prueba completado. Sin cargo real.':'Pago verificado.');return}
 if(v.url&&new URL(v.url).origin!=='https://checkout.stripe.com'){E('Dirección de pago inesperada. [URL]');return}
 if(v.url&&new URL(v.url).origin==='https://checkout.stripe.com'){window.location.assign(v.url);return}
 N('Pago sin confirmar. Revisa Mis reservas antes de volver a pagar.')
 }
 useEffect(()=>{
 let live=true;L(true);E('');C('');R([])
 async function read(){
 if(!supabase)throw Error()
 const r=await supabase.rpc('rk_list16',{p_view:view,p_club:club||null,p_day:date})
 if(r.error)throw r.error
 if(live)R((r.data||[]).map((row:Slot)=>({...row,payment:String(row.payment||'').trim().toLowerCase()})))
 }
 void read().catch(()=>{if(live)E('No se pudo consultar la disponibilidad. Pulsa Actualizar.')}).finally(()=>{if(live)L(false)})
 return()=>{live=false}
 },[date,view,club,refresh])
 async function send(action:string,id:string,params?:Record<string,unknown>){
 if(!supabase||lock.current)return
 lock.current=true;B(true);E('');N('')
 try{
 if(action==='cancel'&&open63){
 const booking=rows.find(x=>x.id===id)
 if(!booking?.booking){E('Actualiza Mis reservas antes de cancelar.');return}
 const result=await supabase.rpc('rk_cancel67',{p_booking:booking.booking})
 if(result.error||!Number.isInteger(result.data)){E('No se pudo confirmar la cancelación. Actualiza Mis reservas y comprueba el movimiento antes de repetir.');return}
 N(result.data>0?'Reserva cancelada. Se han devuelto '+price(result.data)+' al monedero de '+booking.club+'.':'Reserva cancelada. Sin movimiento en el monedero.')
 U(i=>i+1);window.dispatchEvent(new Event('prep60'));window.dispatchEvent(new Event('refresh58'));return
 }
 if(action==='pay'){await pay(id);U(i=>i+1);return}
 const r=action==='book'?await supabase.rpc('rk_book17',{p_slot:id,p_method:method==='online'?'club':method}):action==='cash'?await supabase.rpc('rk_cash17',{p_booking:id}):params?await supabase.rpc('rk_publish16',params):await supabase.rpc('rk_action16',{p_id:id,p_action:action})
 if(r.error){E(r.error.message);return}
 if(action==='book'&&method==='online'){C('');U(i=>i+1);N('Reserva confirmada. Si el pago se interrumpe, revisa Mis reservas.');await pay(r.data);return}
 N(action==='cash'?'Cobro registrado.':action==='book'?'Reserva confirmada. Consulta Mis reservas.':action==='cancel'?'Reserva cancelada.':action==='publish'?'Turno publicado.':action==='close'?'Turno retirado.':'Favoritos actualizados.')
 U(i=>i+1)
 }catch{N('');E('Comprueba el estado con Actualizar antes de repetir.')}finally{lock.current=false;B(false)}
 }
 const pending68=view==='mine'&&rows.some(x=>x.payment==='pending')
 const [retry68,retry]=useState(false)
 useEffect(()=>{
 if(!pending68||busy||loading||!supabase)return
 const client=supabase
 let active=true,tries=0,timer:number
 async function check(){
 if(!active)return
 if(!document.hidden){
 try{
 const r=await client.rpc('rk_list16',{p_view:'mine',p_club:null,p_day:date}).abortSignal(AbortSignal.timeout(9000))
 if(!active)return
 if(r.error||!Array.isArray(r.data))throw Error()
 retry(false)
 R(prev=>prev.map(x=>{
 if(x.payment!=='pending')return x
 const updated=r.data.find((v:Slot)=>v.booking===x.booking)
 return updated?{...x,payment:String(updated.payment||'').trim().toLowerCase(),test_verified_at:updated.test_verified_at}:x
 }))
 }catch{if(active)retry(true)}
 tries++
 }
 if(active)timer=window.setTimeout(check,tries<6?5000:30000)
 }
 timer=window.setTimeout(check,5000)
 return()=>{active=false;window.clearTimeout(timer)}
 },[pending68,busy,loading,date,refresh])
 const [selected22,pick22]=useState('')
 const mine22=view==='mine'?[...rows].sort((a,b)=>Date.parse(a.starts)-Date.parse(b.starts)):[]
 useEffect(()=>{pick22('')},[view])
 const filtered=view==='mine'?mine22.filter(x=>!selected22||day(new Date(x.starts))===selected22):rows.filter(x=>view!=='search'||((!sport||x.sport===sport)&&normal(x.club+' '+(x.city||'')).includes(normal(text))&&(!max||x.price<=Math.round(Number(max)*100))&&(!hour||time(x.starts)>=hour)&&(!fav||x.favorite)))
 const opts=sports.map(x=><option key={x}>{x}</option>)
 return <section className="bk16">
 {club? <header><CalendarDays/><div><small>RACKETON　/　CLUB</small><h2>Publicar turnos</h2><span>Hora de Madrid · Precios en euros</span></div></header>:<div style={{fontWeight:600,fontSize:14,color:'#334155'}}>{view==='mine'?'Reservas y justificantes':'Disponibilidad'} · Hora de Madrid</div>}
 {club&&<details><summary>Monedero · Recargas en recepción</summary><small>ID del club para Stripe · {club}</small><Wallet17 club={club}/></details>}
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
 {view==='mine'&&!loading&&(!error||rows.length>0)&&<><Month22 items={mine22} selected={selected22} pick={pick22}/>
 <div className="bt16"><strong aria-live="polite">{selected22?label22(selected22):'Todas las próximas reservas'}</strong>{selected22&&<button className="light" onClick={()=>pick22('')}>Ver todas</button>}</div></>}
 <div className="bt16"><strong>{loading?'Consultando…':filtered.length+' '+(view==='favorites'?(filtered.length===1?'club':'clubes'):(filtered.length===1?'turno':'turnos'))}</strong><button className="light" disabled={busy||loading} onClick={()=>{N('');U(i=>i+1)}}>Actualizar</button></div>
 {error&&<div ref={paymentNote} role="alert" style={{background:"#fff1f2",color:"#991b1b",padding:16,borderRadius:12,fontWeight:700}}>{error}</div>}{notice&&<strong role="status">{notice}</strong>}
 {!loading&&!filtered.length&&!error&&<p>{club?'No hay turnos publicados para gestionar.':view==='mine'?(selected22?'No quedan reservas para este día.':'No tienes próximas reservas.'):view==='favorites'?'Pulsa el corazón de una pista disponible para guardar el club.':'No hay turnos publicados con estos filtros. Prueba otra fecha.'}</p>}
 {filtered.map(x=><article className="slot20" key={x.id||x.club_id}>
 <div className="bt16"><strong>{x.club}</strong>{!club&&<button className="light" disabled={busy} aria-label={x.favorite?'Quitar de favoritos':'Guardar club'} onClick={()=>void send(x.favorite?'unfav':'fav',x.favorite?x.club_id:x.id)}><Heart size={18} fill={x.favorite?'#bf1233':'none'}/></button>}</div>
 <small className="place20"><MapPin size={14}/> {x.city}</small>
 {x.id&&<><div className="when20">
 <div className="date20">{new Date(x.starts).toLocaleDateString('es-ES',{month:'short',timeZone:zone})}<b>{new Date(x.starts).toLocaleDateString('es-ES',{day:'numeric',timeZone:zone})}</b></div>
 <div><b>{x.sport} · {x.court}</b><span><Clock size={15}/>{new Date(x.starts).toLocaleDateString('es-ES',{timeZone:zone,weekday:'short'})} · {time(x.starts)} – {time(x.ends)}</span></div><strong>{price(x.price)}</strong></div>
 {view==='search'?chosen===x.id?<> {x.price>0&&<label>Forma de pago<select value={method} onChange={e=>P(e.target.value)}><option value="club">En el club</option><option value="wallet" disabled={funds(x.club_id)<x.price}>Monedero de este club</option><option value="online" disabled={gateway?.club!==x.club_id||x.price<50}>Stripe {gateway?.club!==x.club_id?'· sin configurar':x.price<50?'· mínimo 0,50 €':gateway.live?'· tarjeta':'· prueba'}</option></select></label>}
 {x.price>0&&<div role="status" style={{padding:14,borderRadius:12,background:'#f1f4fa',color:'#152343'}}><strong>Monedero del club · </strong>{!credit?'Consultando…':credit.error?'Saldo no disponible. Vuelve a abrir el turno.':<>{price(funds(x.club_id))}{funds(x.club_id)<x.price?' · Faltan '+price(x.price-funds(x.club_id))+' para pagar con saldo.':method==='wallet'?' · Tras reservar quedarán '+price(funds(x.club_id)-x.price):''}</>}</div>}
 <small>{method==='online'?'Confirmas la reserva antes de abrir Stripe. Si no completas el pago, deberás pagar en el club. En pruebas no se cobra.':'Cancela antes del inicio. El saldo del monedero se devuelve al cancelar.'}</small><div className="bt16"><button disabled={busy} className="light" onClick={()=>C('')}>Volver</button><button disabled={busy||(method==='wallet'&&funds(x.club_id)<x.price)} onClick={()=>void send('book',x.id)}>Confirmar · {price(x.price)}</button></div></>:<button disabled={busy} onClick={()=>{P("club");C(x.id)}}>Reservar</button>:club&&x.booking?<><strong>Reservada · {x.player} · {x.booking.slice(0,8)}</strong>{x.payment==='club'&&<button disabled={busy} onClick={()=>{if(window.confirm('¿Has recibido '+price(x.price)+' en el club?'))void send('cash',x.booking)}}>Registrar cobro</button>}</>:<>
 {!club&&<><div className="bt16"><b className="paid20">✓ Reserva confirmada</b><small>Ref. {x.booking.slice(0,8)}</small></div>{gateway?.club===x.club_id&&x.price>=50&&['club','pending'].includes(x.payment)&&<button disabled={busy} onClick={()=>void send('pay',x.booking)}>{busy?'Comprobando…':'Stripe'} {gateway.live?'':'· prueba'} · Pagar o comprobar</button>}</>}{(!x.booking||['club','wallet','free'].includes(x.payment))&&<button disabled={busy} className="light cancel20" onClick={()=>{if(window.confirm(club?'¿Retirar el turno?':'¿Cancelar la reserva '+x.booking.slice(0,8)+' en '+x.club+' a las '+time(x.starts)+'? '+(x.payment==='wallet'?'El cargo se devolverá al monedero de este club. ':'')+'Si hay un partido vinculado, también se cancelará.'))void send(club?'close':'cancel',x.id)}}>{club?'Retirar turno':'Cancelar reserva'}</button>}</>}
 {open63&&view==='mine'&&x.booking&&x.club_id==='de94721c-699f-42a6-a015-3db9c640e16f'&&Date.parse(x.starts)>Date.now()&&<div style={{display:'grid',gap:10,padding:16,borderRadius:16,background:'#eef3fc',color:'#14213b'}}>
 {links63.includes(x.booking)?<><strong>✓ Partido publicado</strong><small>Si cancelas la reserva, se cancelará también el partido. Cancelar solo el partido conserva la pista.</small><button onClick={open63}>Ver mis partidos →</button></>:edit63===x.booking?<form style={{display:'grid',gap:10}} onSubmit={e=>{e.preventDefault();void sync63(x,String(new FormData(e.currentTarget).get('skill')).trim())}}>
 <strong>Buscar jugadores · {x.sport}</strong>
 <label>Modalidad<select style={{width:'100%'}} value={cap63} onChange={e=>cap(+e.target.value)}><option value={4}>Dobles · Busco 3 jugadores</option><option value={2}>Individual · Busco 1 jugador</option></select></label>
 <label>Nivel orientativo<input style={{width:'100%'}} name="skill" required minLength={2} maxLength={44} defaultValue="Libre"/></label>
 <small>Los jugadores de LAB verán tu alias, club, pista y horario. La publicación no reparte el coste ni cambia el pago de tu reserva.</small>
 {err63&&<span role="alert">{err63}</span>}
 <button disabled={busy||working63}>{working63?'Publicando…':'Publicar partido'}</button>
 <button type="button" className="light" disabled={working63} onClick={()=>edit('')}>Volver</button></form>:<button disabled={busy||working63} onClick={()=>{edit(x.booking);cap(x.sport==='Pádel'?4:2);err('')}}>Buscar jugadores para esta reserva</button>}
 </div>}
 {view==='mine'&&x.booking&&<div className="save22"><button className="light" onClick={()=>export22(x)}><CalendarDays size={16}/> Añadir a mi calendario</button><small>Archivo .ics · Si cancelas, elimina también la cita de tu calendario.</small></div>}
 {view==='mine'&&x.payment==='pending'&&<div role="status" style={{padding:14,background:'#fff4db',color:'#733c08',borderRadius:12,display:'grid',gap:6}}><b>Pago pendiente de confirmación</b><span>{retry68?'No se pudo consultar el estado. Volveremos a intentarlo.':'El estado se actualiza automáticamente.'} Si ya has pagado, espera la confirmación antes de repetir.</span></div>}
 {x.booking&&(['test','cash','wallet','online'].includes(x.payment)?<details className="receipt20">
 <summary><span>{x.payment==='test'?'Prueba Stripe · Sin cargo real':x.payment==='wallet'?'Pagada con monedero':x.payment==='cash'?'Pagada en el club':'Pagada por Stripe'}</span><b>Justificante</b></summary>
 <div><b>{x.club}</b><span>{x.sport} · {x.court}</span><span>{new Date(x.starts).toLocaleDateString('es-ES',{timeZone:zone})} · {time(x.starts)} – {time(x.ends)} (Madrid)</span>
 <div className="bt16">Reserva <b>{x.booking.slice(0,8)}</b></div>
 {x.payment==='test'&&<div className="bt16">Importe simulado <b>{price(x.price)}</b></div>}
 <div className="bt16">{x.payment==='wallet'?'Saldo descontado':'Importe cobrado'}<b>{price(x.payment==='test'?0:x.price)}</b></div>
 {x.payment==='test'&&x.test_verified_at&&<small>Verificado el {new Date(x.test_verified_at).toLocaleString('es-ES',{timeZone:zone})} (Madrid)</small>}
 <small>{x.payment==='test'?'Solo para pruebas. ':''}Sin validez fiscal.</small>{view==='mine'&&<button type="button" className="light" onClick={()=>receipt68(x)}>Descargar justificante (.txt)</button>}</div></details>:
 view==='mine'&&x.payment==='pending'?null:<small className="pay20">{({club:'Pendiente de pago en el club',free:'Gratuita',pending:'Stripe pendiente · comprueba el pago antes de pagar en recepción'} as Record<string,string>)[x.payment] || 'Estado del pago sin verificar. Pulsa Actualizar.'}</small>)}
 {x.booking&&['cash','online'].includes(x.payment)&&<small>Para cancelar, contacta con el club.</small>}
 </>}</article>)}
 </section>
}
