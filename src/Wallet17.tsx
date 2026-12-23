import {ArrowDownLeft,ArrowUpRight,RotateCcw,Wallet,Ticket,RefreshCw} from 'lucide-react'
const madrid=(date:string,opts:Intl.DateTimeFormatOptions)=>new Date(date).toLocaleString('es-ES',{...opts,timeZone:'Europe/Madrid'})
const groupDay=(date:string)=>madrid(date,{day:'numeric',month:'long',year:'numeric'})
import {useEffect,useState} from 'react'
import {supabase} from './supabase'
import './Bookings16.css'
type Move={id:string;club:string;name:string;cents:number;created:string;reason:string}
const euros=(n:number)=>(n/100).toLocaleString('es-ES',{currency:'EUR',style:'currency'})
export function Wallet17({club}:{club?:string}){
 const [rows,R]=useState<Move[]>([]),[busy,B]=useState(false),[notice,N]=useState(''),[code,C]=useState('')
 const [filter,setFilter]=useState(''),[loading,setLoading]=useState(!club),[failed,fail]=useState(false)
 const balances=new Map<string,{name:string;value:number}>()
 for(const m of rows)balances.set(m.club,{name:m.name,value:(balances.get(m.club)?.value||0)+m.cents})
 async function read(){
 setLoading(true)
 try{
 if(!supabase)throw Error()
 const r=await supabase.rpc('rk_wallet17')
 if(r.error||!Array.isArray(r.data))throw Error()
 R(r.data);fail(false)
 }catch{fail(true)}finally{setLoading(false)}
 }
 useEffect(()=>{if(!club)void read()},[club])
 async function send(e:React.FormEvent<HTMLFormElement>){
 e.preventDefault();if(!supabase||busy)return
 const form=e.currentTarget,v=String(new FormData(form).get('credit')).trim()
 if(club&&!window.confirm('¿Has recibido '+euros(Math.round(Number(v)*100))+'? Se emitirá un código de saldo válido en este club.'))return
 B(true);N('');C('')
 try{
 const r=await supabase.rpc('rk_code17',{p_club:club||null,p_cents:club?Math.round(Number(v)*100):null,p_code:club?null:v})
 if(r.error){N('Revisa el código o los permisos de cobro.');return}
 if(club)C(r.data);else{setFilter('');N('Saldo añadido.');await read()}form.reset()
 }catch{N('No se pudo verificar la operación. Revisa los movimientos antes de repetir.')}finally{B(false)}
 }
 const [kind,setKind]=useState('')
 const visible=rows.filter(m=>(!filter||m.club===filter)&&(!kind||m.reason===kind))
 return <section className="bk16 cash20">
 {!club&&<>
 <div className="bt16"><h2><Wallet size={21}/> Mi monedero</h2><button className="light" disabled={busy||loading} onClick={()=>void read()}><RefreshCw size={15}/> {loading?'Consultando…':'Actualizar'}</button></div>
 {failed&&<p role="alert">No se pudo consultar el saldo. Pulsa Actualizar para reintentar.</p>}
 {!failed&&!loading&&(!balances.size?<p>Solicita un código en recepción para hacer tu primera recarga.</p>:
 <div className="cards20">{[...balances].map(([id,m])=><div key={id} className="card20">
 <div className="court20" aria-hidden="true"/><div className="bt16"><span>Saldo disponible</span><b>RACKET<span>ON</span></b></div>
 <strong>{euros(m.value)}</strong><div>{m.name}</div><small>Para reservas en este club</small></div>)}</div>)}</>}
 <form onSubmit={send}><label><span><Ticket size={17}/> {club?'Recarga cobrada en recepción (€)':'Código de recarga del club'}</span><input name="credit" type={club?'number':'text'} placeholder={club?'0,00':'Pega el código de recepción'} min=".01" max="500" step=".01" required/></label><button disabled={busy}>{busy?'Procesando…':club?'Emitir código':'Canjear código'}</button></form>
 {code&&<article><b>Entrega este código una sola vez. Cualquiera que lo tenga podrá canjearlo.</b><code style={{overflowWrap:'anywhere'}}>{code}</code></article>}
 {notice&&<p role="status">{notice}</p>}
 {!club&&!failed&&!loading&&rows.length>0&&<div className="ledger20">
 <div className="bt16"><h3>Movimientos</h3>{balances.size>1&&<select aria-label="Filtrar por club" value={filter} onChange={e=>setFilter(e.target.value)}><option value="">Todos los clubes</option>{[...balances].map(([id,m])=><option key={id} value={id}>{m.name}</option>)}</select>}</div>
 <div className="tabs20">{[['','Todos'],['Recarga','Recargas'],['Reserva','Reservas'],['Devolución','Devoluciones']].map(([id,title])=><button key={id} aria-pressed={kind===id} onClick={()=>setKind(id)}>{title}</button>)}</div>
 {!visible.length&&<p>No hay movimientos con estos filtros.</p>}
 {visible.map((x,i)=>{
 const Icon=x.reason==='Devolución'?RotateCcw:x.cents>0?ArrowDownLeft:ArrowUpRight
 return <div key={x.id}>{(!i||groupDay(visible[i-1].created)!==groupDay(x.created))&&<div className="day20">{groupDay(x.created)}</div>}
 <div className={'move20 '+(x.cents>0?'plus20':'')}><i><Icon size={19}/></i>
 <div><b>{x.reason}</b><small>{x.name}</small></div>
 <div><strong>{x.cents>0?'+':''}{euros(x.cents)}</strong><small>{madrid(x.created,{hour:'2-digit',minute:'2-digit'})}</small></div></div></div>
 })}<small>Hora de Madrid</small></div>}
 </section>
}
