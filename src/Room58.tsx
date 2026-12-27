import {useEffect,useRef,useState} from 'react'
import {supabase} from './supabase'
import {Send} from 'lucide-react'
type Msg={seq:number;sent:string;mine:boolean;notice:boolean;body:string;name:string;unread:boolean}
type Data={names:string[];reserved:number;roster:string[]|null;mate:number|null;cancelled:boolean;messages:Msg[]}
async function rpc(op:string,p:object){
 if(!supabase)throw Error()
 const r=await supabase.rpc('rk_room58',{op,p}).abortSignal(AbortSignal.timeout(12000))
 if(r.error)throw Error()
 return r.data
}
export function useCounts58(uid:string,enabled:boolean){
 const [counts,C]=useState<Record<string,number>>({})
 useEffect(()=>{C({});if(!enabled)return
 let alive=true,seq=0
 async function sync(){if(document.hidden)return;const n=++seq;try{const d=await rpc('counts',{});if(alive&&n===seq)C(d||{})}catch{/* Mantener último recuento */}}
 void sync();const timer=setInterval(sync,20000)
 window.addEventListener('focus',sync);window.addEventListener('refresh58',sync)
 return()=>{alive=false;clearInterval(timer);window.removeEventListener('focus',sync);window.removeEventListener('refresh58',sync)}
 },[uid,enabled])
 return counts
}
export function Room58({id,title,capacity,close}:{id:string;title:string;capacity:number;close:()=>void}){
 const [data,D]=useState<Data>(),[text,T]=useState(''),[error,E]=useState(''),[busy,B]=useState(false),[before,P]=useState<number>()
 const lock=useRef(false),area=useRef<HTMLDivElement>(null)
 async function run(op='read',extra:object={}){
 if(lock.current||document.hidden)return
 lock.current=true;if(op!=='read')B(true)
 try{
 const d:Data=await rpc(op,{id,before,...extra})
 D(d);E('');if(op==='teams')window.dispatchEvent(new Event('prep60'));if(op==='send')T('')
 const a=area.current,near=!a||a.scrollHeight-a.scrollTop-a.clientHeight<70
 requestAnimationFrame(()=>{if(area.current&&(near||op==='send'))area.current.scrollTop=area.current.scrollHeight})
 }catch{E('No se pudo actualizar el grupo. Comprueba que sigues inscrito y el partido aún no ha empezado.');if(op==='read')D(undefined)}
 finally{lock.current=false;B(false)}
 }
 useEffect(()=>{void run();const timer=setInterval(()=>void run(),6000);return()=>clearInterval(timer)},[before])
 useEffect(()=>{
 if(!data?.messages.some(m=>m.unread))return
 const a=area.current;if(!a)return
 let sent=false
 const mark=()=>{if(sent||document.hidden||!document.body.contains(a)||a.getBoundingClientRect().top>=innerHeight||a.getBoundingClientRect().bottom<=0||a.scrollHeight-a.scrollTop-a.clientHeight>45)return
 sent=true;void rpc('seen',{id,lo:data.messages[0].seq,hi:data.messages.at(-1)?.seq}).then(()=>window.dispatchEvent(new Event('refresh58'))).catch(()=>{})}
 const t=setTimeout(mark,450);a.addEventListener('scroll',mark);window.addEventListener('scroll',mark)
 return()=>{clearTimeout(t);a.removeEventListener('scroll',mark);window.removeEventListener('scroll',mark)}
 },[data,id])
 const players=data?[...data.names,...Array.from({length:data.reserved},(_,i)=>'Invitado '+(i+1))]:[]
 return <div className="open57 room58"><style>{'.room58 .log58{background:#edf1f6;display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:16px;overflow:auto;height:clamp(245px,44vh,480px)}.log58 .bubble58{align-self:flex-start;border-radius:4px 16px 16px;padding:11px 15px;max-width:85%;background:white;white-space:pre-wrap;overflow-wrap:anywhere}.log58 .own58{align-self:flex-end;background:#17233c;color:white;border-radius:16px 4px 16px 16px}.log58 small{display:block;font-size:12px}.log58 .note58{align-self:center;color:#45556b;text-align:center}.open57.room58 form{display:flex;padding:7px;gap:6px}.room58 form input{flex:1}.room58 button[aria-pressed=true]{background:#18233b;color:white}'}</style>
 <div className="head57"><div><small>CHAT DEL PARTIDO</small><h3>{title}</h3></div><button onClick={close}>← Volver</button></div>
 {error&&<p role="alert">{error}</p>}
 {!data&&!error&&<p>Abriendo grupo…</p>}
 {data&&<>
 {data.cancelled?<b>Partido cancelado · Solo lectura</b>:<article>
 <b>{players.length} de {capacity} plazas cubiertas</b>
 {data.mate?<div className="grid57">{[true,false].map((first,i)=><div key={i} style={{padding:14,background:first?'#edf1fa':'#fff0f2',borderRadius:12}}><small>PAREJA {i+1}</small><div><b>{players.filter((_,j)=>(j===0||j+1===data.mate)===first).join(' + ')}</b></div></div>)}</div>:<span>{players.join(' · ')}</span>}
 {capacity===4&&players.length===4&&data.roster&&!before&&<details open={!data.mate}><summary style={{cursor:'pointer'}}>Organizar parejas</summary><p>Elige con quién juegas. Los otros dos forman la pareja rival.</p><div className="bar57">{players.slice(1).map((name,i)=><button key={i} disabled={busy} aria-pressed={data.mate===i+2} onClick={()=>run('teams',{mate:i+2,roster:data.roster})}>{name}</button>)}</div></details>}
 </article>}
 <small>Chat disponible hasta el inicio del partido. Los invitados sin cuenta no reciben mensajes.</small>
 <div className="bar57">{data.messages.length===60&&<button onClick={()=>P(data.messages[0].seq)}>Anteriores</button>}{before&&<button onClick={()=>P(undefined)}>Últimos mensajes</button>}</div>
 <div ref={area} className="log58" role="log">{!data.messages.length&&<p>{before?'No hay más mensajes.':'Aprovechad el grupo para acordar los detalles del partido.'}</p>}
 {data.messages.map(m=>m.notice?<small key={m.seq} className="note58">{m.name} {m.body}</small>:<div key={m.seq} className={'bubble58 '+(m.mine?'own58':'')}><small><b>{m.mine?'Tú':m.name}</b></small>{m.body}<small style={{textAlign:'right'}}>{new Date(m.sent).toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'})}</small></div>)}</div>
 {!before&&!data.cancelled&&<form onSubmit={e=>{e.preventDefault();if(text.trim())void run('send',{body:text.trim()})}}><input aria-label="Mensaje" placeholder="Escribe un mensaje…" disabled={busy} value={text} maxLength={700} onChange={e=>T(e.target.value)}/><button className="red57" aria-label="Enviar" disabled={busy||!text.trim()}><Send size={18}/></button></form>}
 </>}
 </div>
}
