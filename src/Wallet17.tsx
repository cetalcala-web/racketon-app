import {useEffect,useState} from 'react'
import {supabase} from './supabase'
import './Bookings16.css'
type Move={id:string;club:string;name:string;cents:number;created:string;reason:string}
const euros=(n:number)=>(n/100).toLocaleString('es-ES',{currency:'EUR',style:'currency'})
export function Wallet17({club}:{club?:string}){
 const [rows,R]=useState<Move[]>([]),[busy,B]=useState(false),[notice,N]=useState(''),[code,C]=useState('')
 const balances=new Map<string,{name:string;value:number}>()
 for(const m of rows)balances.set(m.club,{name:m.name,value:(balances.get(m.club)?.value||0)+m.cents})
 async function read(){if(!supabase)return;const r=await supabase.rpc('rk_wallet17');if(r.error)N('No se pudo consultar el saldo.');else R(r.data||[])}
 useEffect(()=>{if(!club)void read()},[club])
 async function send(e:React.FormEvent<HTMLFormElement>){
 e.preventDefault();if(!supabase||busy)return
 const form=e.currentTarget,v=String(new FormData(form).get('credit')).trim()
 if(club&&!window.confirm('¿Has recibido '+euros(Math.round(Number(v)*100))+'? Se emitirá un código de saldo válido en este club.'))return
 B(true);N('');C('')
 try{
 const r=await supabase.rpc('rk_code17',{p_club:club||null,p_cents:club?Math.round(Number(v)*100):null,p_code:club?null:v})
 if(r.error){N('Revisa el código o los permisos de cobro.');return}
 if(club)C(r.data);else{N('Saldo añadido.');await read()}form.reset()
 }catch{N('No se pudo verificar la operación. Revisa los movimientos antes de repetir.')}finally{B(false)}
 }
 return <section className="bk16">
 {!club&&<><header><div><small>RACKETON · SALDO POR CLUB</small><h2>Mi monedero</h2>Usa tu saldo en el club donde lo recargaste.</div></header>
 {!balances.size&&<p>No hay movimientos registrados.</p>}
 {[...balances].map(([id,m])=><article key={id}><strong>{m.name}</strong><b style={{fontSize:28}}>{euros(m.value)}</b></article>)}</>}
 <form onSubmit={send}><label>{club?'Recarga cobrada en recepción (€)':'Código de recarga del club'}<input name="credit" type={club?'number':'text'} min=".01" max="500" step=".01" required/></label><button disabled={busy}>{club?'Emitir código':'Canjear código'}</button></form>
 {code&&<article><b>Entrega este código una sola vez. Cualquiera que lo tenga podrá canjearlo.</b><code style={{overflowWrap:'anywhere'}}>{code}</code></article>}
 {notice&&<p role="status">{notice}</p>}
 {rows.map(x=><div className="bt16" key={x.id}><span>{new Date(x.created).toLocaleDateString('es-ES')} · {x.name} · {x.reason}</span><b>{euros(x.cents)}</b></div>)}
 </section>
}
