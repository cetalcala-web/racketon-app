import PlayerChat185 from './PlayerChat185';
import {MessageCircle} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { supabase } from './supabase';

type Challenge = { id:string; challenger_id:string; challenged_id:string; kind:'friendly'|'ranking'; ranking_id:string|null; ranking_name:string|null; proposed_at:string|null; location:string; message:string; status:string; created_at:string; challenger_name:string; challenged_name:string };
type Ranking = {id:string;name:string};
const field:React.CSSProperties={width:'100%',boxSizing:'border-box',padding:11,border:'1px solid #ddd',borderRadius:9,background:'#fff',color:'#222'};
const card:React.CSSProperties={padding:18,border:'1px solid #e5e5ea',borderRadius:14,background:'#fff',display:'grid',gap:12};
const statusNames:Record<string,string>={pending:'Pendiente',accepted:'Aceptado',declined:'Rechazado',cancelled:'Cancelado'};
function localTime(d:Date){return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}
export default function TennisChallenges({userId,opponent,onClose}:{userId:string;opponent?:{id:string;name:string}|null;onClose?:()=>void}){
 const [chat,setChat]=useState<{peer:string;scroll:number}|null>(null)
 const [items,setItems]=useState<Challenge[]>([]),[rankings,setRankings]=useState<Ranking[]>([]);
 const [kind,setKind]=useState<'friendly'|'ranking'>('friendly'),[ranking,setRanking]=useState('');
 const [date,setDate]=useState(''),[location,setLocation]=useState(''),[message,setMessage]=useState('');
 const [busy,setBusy]=useState(false),[notice,setNotice]=useState(''),[loading,setLoading]=useState(true);
 const [failed84,fail84]=useState(false)
 const load=useCallback(async()=>{
 setLoading(true)
 try{
 if(!supabase)throw Error()
 const {data,error}=await supabase.rpc('my_tennis_challenges')
 if(error||!Array.isArray(data))throw Error()
 setItems(data);fail84(false)
 }catch{fail84(true)}finally{setLoading(false)}
 },[])
 useEffect(()=>{void load()},[load,userId]);
 useEffect(()=>{let active=true;setDate('');setLocation('');setMessage('');if(opponent)setNotice('');setKind('friendly');setRanking('');setRankings([]);if(!opponent||!supabase)return;void supabase.rpc('shared_tennis_rankings',{p_opponent:opponent.id}).then(({data,error})=>{if(active){if(error)setNotice(error.message);else setRankings((data??[]) as Ranking[])}});return()=>{active=false}},[opponent?.id]);
 async function send(e:React.FormEvent){e.preventDefault();if(!supabase||!opponent||busy)return;
 if(date&&(!Number.isFinite(Date.parse(date))||Date.parse(date)<=Date.now()||localTime(new Date(date))!==date)){setNotice('Elige una hora futura válida.');return;}
 if(kind==='ranking'&&!ranking){setNotice('Selecciona un ranking compartido.');return;}
 setBusy(true);setNotice('');try{const {error}=await supabase.rpc('create_tennis_challenge',{p_opponent:opponent.id,p_kind:kind,p_ranking_id:kind==='ranking'?ranking:null,p_proposed_at:date?new Date(date).toISOString():null,p_location:location.trim(),p_message:message.trim()});
 if(error){setNotice('No se pudo enviar: '+error.message);return;}
 setNotice('¡Desafío enviado a '+opponent.name+'!');onClose?.();void load();
 }catch{setNotice('No se pudo confirmar el envío. Actualiza Mis desafíos antes de volver a intentarlo.')}finally{setBusy(false)}
 }
 async function respond(id:string,action:'accepted'|'declined'|'cancelled'){
 if(!supabase||busy)return
 if(action!=='accepted'&&!window.confirm(action==='cancelled'?'¿Cancelar el desafío enviado?':'¿Rechazar este desafío?'))return
 setBusy(true);setNotice('')
 try{
 const {error}=await supabase.rpc('respond_tennis_challenge',{p_challenge_id:id,p_action:action})
 if(error)throw error
 setNotice(action==='accepted'?'¡Desafío aceptado!':action==='declined'?'¡Desafío rechazado!':'¡Desafío cancelado!')
 window.dispatchEvent(new Event('rk35change'))
 await load()
 }catch{setNotice('No se pudo confirmar la respuesta. Actualiza la lista antes de volver a intentarlo.')}
 finally{setBusy(false)}
 }
 const priority=(c:Challenge)=>c.status==='pending'?(c.challenged_id===userId?0:1):c.status==='accepted'?2:3
 if(chat)return <PlayerChat185 key={chat.peer} initialPeer={chat.peer} onReturn={()=>{setChat(null);void load();requestAnimationFrame(()=>window.scrollTo(0,chat.scroll))}}/>
 return <div className='ten84' style={{display:'grid',gap:18,maxWidth:950,margin:'20px auto 50px'}}>
  <style>{`.ten84,.ten84 *{min-width:0;overflow-wrap:anywhere}.ten84 button{min-height:44px}.ten84 button:focus-visible,.ten84 input:focus-visible{outline:3px solid #b7103b;outline-offset:3px}.ten84 .head84{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}.ten84 form .head84{background:linear-gradient(115deg,#101d35,#581534);color:white;padding:18px;border-radius:14px}.ten84 form .head84 h2{color:white;font-size:21px}.ten84 .head84 button{background:white;color:#162338}.ten84 article{background:#f7f9fc}.ten84 article[data-reply=true]{box-shadow:inset 4px 0 #bd1136;background:#fff7f9}.ten84 .state84{border-radius:16px;background:#e4eaf3;color:#162338;padding:6px 12px;font-weight:700;font-size:13px}.ten84 [data-reply=true] .state84{background:#a90e32;color:white}.ten84 form>small{padding:14px;background:#eff4fa;color:#192945;border-radius:12px;font-size:14px}`}</style>
  {notice&&<p role="status" style={{color:notice.startsWith('¡')?'#137442':'#a33',fontWeight:600}}>{notice}</p>}
  {opponent&&<form onSubmit={e=>void send(e)} style={{...card,borderTop:"4px solid #c8102e"}}>
   <div className='head84'><h2 style={{margin:0}}>Tenis individual · {opponent.name}</h2>{onClose&&<button type="button" className="outline" disabled={busy} onClick={onClose}>Cerrar</button>}</div>
   <label style={{display:'grid',gap:6}}>Tipo de partido<select style={field} value={kind} onChange={e=>{setKind(e.target.value as 'friendly'|'ranking');setRanking('')}}><option value="friendly">Partido amistoso</option>{rankings.length>0&&<option value="ranking">Partido de ranking</option>}</select></label>
   {kind==='ranking'&&<label style={{display:'grid',gap:6}}>Ranking compartido<select required style={field} value={ranking} onChange={e=>setRanking(e.target.value)}><option value="">Selecciona ranking</option>{rankings.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}</select></label>}
   <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{[0,1,2].map(n=>{
    const d=new Date();d.setDate(d.getDate()+n);d.setHours(19,0,0,0);
    if(d.getTime()<=Date.now())return null;
    const value=localTime(d)
    return <button type="button" key={n} aria-pressed={date===value} className={date===value?'primary':'outline'} onClick={()=>setDate(value)}>{n===0?'Hoy':n===1?'Mañana':d.toLocaleDateString('es-ES',{weekday:'short',day:'numeric'})} · 19:00</button>
   })}</div>
   <label style={{display:'grid',gap:6}}>Fecha y hora propuestas (opcional)<input style={field} type="datetime-local" min={localTime(new Date())} value={date} onChange={e=>setDate(e.target.value)}/></label>
   <label style={{display:'grid',gap:6}}>Lugar o club (opcional)<input style={field} maxLength={180} value={location} onChange={e=>setLocation(e.target.value)} placeholder="Ej. Pistas municipales, Alcalá"/></label>
   <label style={{display:'grid',gap:6}}>Mensaje (opcional)<textarea style={field} rows={3} maxLength={500} value={message} onChange={e=>setMessage(e.target.value)} placeholder="¿Te apetece jugar el sábado?"/></label>
   <small>{date?new Date(date).toLocaleString('es-ES',{dateStyle:'medium',timeStyle:'short'}):'Horario por acordar'} · {location.trim()||'Lugar por acordar'}. La invitación no reserva pista.</small>
   <button type="submit" className="primary" disabled={busy}>{busy?'Enviando…':'Enviar desafío'}</button>
  </form>}
  <div style={card}><div className='head84'><h2 style={{margin:0}}>Mis desafíos de tenis</h2><button type="button" className="outline" onClick={()=>void load()} disabled={loading||busy}>Actualizar</button></div>
   {loading?<p>Cargando desafíos…</p>:failed84?<p role="alert">No se han podido consultar los desafíos. Pulsa Actualizar.</p>:items.length===0?<p style={{color:'#666'}}>Todavía no tienes desafíos.</p>:[...items].sort((a,b)=>priority(a)-priority(b)).map(c=>{const incoming=c.challenged_id===userId;const peer=incoming?c.challenger_id:c.challenger_id===userId?c.challenged_id:null;const other=incoming?c.challenger_name:c.challenged_name;return <article data-reply={priority(c)===0} key={c.id} style={{border:'1px solid #eee',borderRadius:10,padding:14,display:'grid',gap:8}}>
    <div style={{display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:8}}><strong>{incoming?'De: ':'Para: '}{other}</strong><span className="state84">{priority(c)===0?'Te toca responder':priority(c)===1?'Esperando respuesta':statusNames[c.status]??c.status}</span></div>
    <div style={{fontSize:14,color:'#555'}}>{c.kind==='ranking'?`Ranking: ${c.ranking_name??'Ranking'}`:'Amistoso'}{c.proposed_at?` · ${new Date(c.proposed_at).toLocaleString('es-ES',{dateStyle:'medium',timeStyle:'short'})}`:' · Hora por acordar'}{c.location?` · ${c.location}`:''}</div>
    {c.message&&<p style={{margin:0,fontSize:14}}>{c.message}</p>}
    {peer&&peer!==userId&&(c.status==='pending'||c.status==='accepted')&&<button type="button" className="outline" disabled={busy} style={{display:'flex',gap:8,alignItems:'center',justifyContent:'center',minHeight:46,color:'#b30a2e',background:'#fff5f7',border:'1px solid #f5cad2',borderRadius:12}} onClick={()=>{setChat({peer,scroll:window.scrollY});window.scrollTo(0,0)}}><MessageCircle size={18}/>Chatear con {other||'mi rival'}</button>}
    {c.status==='pending'&&<div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{incoming?<><button className="primary" type="button" disabled={busy} onClick={()=>void respond(c.id,'accepted')}>Aceptar</button><button className="outline" type="button" disabled={busy} onClick={()=>void respond(c.id,'declined')}>Rechazar</button></>:<button className="outline" type="button" disabled={busy} onClick={()=>void respond(c.id,'cancelled')}>Cancelar desafío</button>}</div>}
   </article>})}
  </div>

  <p style={{fontSize:13,color:'#666'}}>Aceptar un desafío todavía no registra un resultado ni modifica el rating. Después de jugar, registra el marcador en Resultados y confirmaciones.</p>
 </div>;
}
