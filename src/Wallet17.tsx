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
 return <section className="bk16">
 {!club&&<><header><div><small>RACKETON · SALDO POR CLUB</small><h2>Mi monedero</h2>Usa tu saldo en el club donde lo recargaste.</div></header>
 <div className="bt16"><strong>Saldo disponible</strong><button className="light" disabled={busy||loading} onClick={()=>void read()}>{loading?'Consultando…':'Actualizar'}</button></div>
 {failed&&<p role="alert">No se pudo consultar el saldo. Pulsa Actualizar para reintentar.</p>}
 {!failed&&!loading&&(!balances.size?<p>Solicita un código de recarga en recepción y canjéalo aquí para pagar tus reservas.</p>:
 <div style={{display:'grid',gap:12,gridTemplateColumns:'repeat(auto-fit,minmax(min(240px,100%),1fr))'}}>
 {[...balances].map(([id,m])=><div key={id} style={{padding:22,borderRadius:18,background:'radial-gradient(circle at 110% 0%,#b91541,transparent 58%),linear-gradient(125deg,#101d39,#27132c)',color:'white',display:'grid',gap:10}}>
 <span style={{fontWeight:600}}>{m.name}</span><strong style={{fontSize:32,color:'white'}}>{euros(m.value)}</strong><span style={{fontSize:12,color:'#eedce6'}}>Exclusivo de este club</span></div>)}
 </div>)}</>}
 <form onSubmit={send}><label>{club?'Recarga cobrada en recepción (€)':'Código de recarga del club'}<input name="credit" type={club?'number':'text'} min=".01" max="500" step=".01" required/></label><button disabled={busy}>{club?'Emitir código':'Canjear código'}</button></form>
 {code&&<article><b>Entrega este código una sola vez. Cualquiera que lo tenga podrá canjearlo.</b><code style={{overflowWrap:'anywhere'}}>{code}</code></article>}
 {notice&&<p role="status">{notice}</p>}
 {!club&&!failed&&!loading&&rows.length>0&&<><div className="bt16"><strong>Movimientos</strong><select aria-label="Filtrar por club" style={{maxWidth:'100%'}} value={filter} onChange={e=>setFilter(e.target.value)}><option value="">Todos los clubes</option>{[...balances].map(([id,m])=><option key={id} value={id}>{m.name}</option>)}</select></div>
 {rows.filter(x=>!filter||x.club===filter).map(x=><div className="bt16" key={x.id}><span>{new Date(x.created).toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short',timeZone:'Europe/Madrid'})} · {x.name} · {x.reason}</span><b style={{color:x.cents>0?'#087652':'#ac1539',whiteSpace:'nowrap'}}>{x.cents>0?'+':''}{euros(x.cents)}</b></div>)}</>}
 </section>
}
