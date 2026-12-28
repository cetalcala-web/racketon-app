import {Equipos47} from './Equipos47'
import {useCallback,useEffect,useState} from 'react';
import {supabase} from './supabase';
type Sport='Pádel'|'Pickleball';
type Player={user_id:string;name:string;team:number;slot:number;accepted:boolean|null};
type Match={id:string;sport:Sport;kind:string;status:string;location:string;proposed_at:string|null;score:number[][]|null;winning_team:number|null;submitted_by:string|null;review_deadline:string|null;players:Player[]};
type Candidate={user_id:string;display_name:string};
const field:React.CSSProperties={width:'100%',padding:10,border:'1px solid #ddd',borderRadius:9,background:'white',boxSizing:'border-box'};
const card:React.CSSProperties={padding:18,border:'1px solid #e5e5ea',borderRadius:14,background:'white',display:'grid',gap:12};
const labels:Record<string,string>={invited:'Esperando aceptación',accepted:'Partido aceptado',declined:'Rechazado',result_pending:'Resultado en revisión',disputed:'Impugnado',confirmed:'Resultado confirmado',cancelled:'Cancelado'};
export default function RacketonDoubles107({userId,invite}:{userId:string;invite?:{sport:Sport;id:string;name:string;role:'partner'|'rival'}}){
 const [sport,setSport]=useState<Sport>(invite?.sport||'Pádel'),[candidates,setCandidates]=useState<Candidate[]>([]),[matches,setMatches]=useState<Match[]>([]);
 const [partner,setPartner]=useState(''),[rival1,setRival1]=useState(''),[rival2,setRival2]=useState(''),[place,setPlace]=useState(''),[date,setDate]=useState('');
 const [kind,setKind]=useState<'ranking'|'friendly'>('ranking');
 const [busy,setBusy]=useState(false),[notice,setNotice]=useState(''),[scores,setScores]=useState<Record<string,string>>({});
 const load=useCallback(async()=>{if(!supabase)return;const {data,error}=await supabase.rpc('my_doubles_107');if(error)setNotice(error.message);else setMatches((data||[]) as Match[])},[]);
 useEffect(()=>{void load()},[load,userId]);
 useEffect(()=>{let active=true;setCandidates([]);setPartner('');setRival1('');setRival2('');async function get(){if(!supabase)return;
 const {data,error}=await supabase.rpc('racketon_sport_leaderboard_106',{p_sport:sport,p_country:'',p_city:'',p_status:'all',p_limit:50,p_offset:0});
 if(!active)return;if(error){setNotice(error.message);return;}
 const mapped=((data||[]) as Array<{user_id:string;display_name:string}>).filter(x=>x.user_id!==userId).map(x=>({user_id:x.user_id,display_name:x.display_name}));
 if(invite&&invite.sport===sport){
 if(!mapped.some(x=>x.user_id===invite.id))mapped.unshift({user_id:invite.id,display_name:invite.name})
 if(invite.role==='partner')setPartner(invite.id);else setRival1(invite.id)
 }
 setCandidates(mapped);
 }void get();return()=>{active=false}},[sport,userId]);
 async function call(name:string,args:Record<string,unknown>){if(!supabase||busy)return;setBusy(true);setNotice('');try{
 const {error}=await supabase.rpc(name,args);
 if(error)setNotice('Error: '+error.message);else{
 if(name==='create_doubles_107'){setPartner('');setRival1('');setRival2('');setDate('');setPlace('');setNotice('Invitaciones enviadas. Consulta las respuestas en Mis partidos de dobles.')}
 else setNotice('Operación registrada correctamente.')
 await load()
 }
 }catch{setNotice('Error. No se pudo confirmar la operación. Actualiza los partidos antes de repetirla.')}finally{setBusy(false)}
 }
 async function create(e:React.FormEvent){e.preventDefault();if(busy)return;if(date&&new Date(date).getTime()<=Date.now()){setNotice('Selecciona una hora futura.');return}if(!partner||!rival1||!rival2||new Set([userId,partner,rival1,rival2]).size!==4){setNotice('Selecciona cuatro jugadores diferentes.');return;}
 await call('create_doubles_107',{p_sport:sport,p_partner:partner,p_opponent1:rival1,p_opponent2:rival2,p_kind:kind,p_location:place,p_proposed_at:date?new Date(date).toISOString():null});
 }

 async function submit(m:Match){const raw=scores[m.id]||'';if(!/^\s*\d{1,3}\s*-\s*\d{1,3}(\s*,\s*\d{1,3}\s*-\s*\d{1,3}){1,2}\s*$/.test(raw)){setNotice('Introduce dos o tres juegos completos.');return;}const sets=raw.split(',').map(x=>x.trim().split('-').map(Number));
 if(sets.length<2||sets.length>3||sets.some(x=>x.length!==2||x.some(v=>!Number.isInteger(v)))){setNotice('Formato: 6-4, 6-3 (o tres sets)');return;}
 if(m.sport==='Pickleball'&&sets.some(([x,y])=>Math.max(x,y)!==Math.max(11,Math.min(x,y)+2)||Math.abs(x-y)<2)){setNotice('Pickleball: juegos a 11 puntos con diferencia de dos.');return;}
 const a=sets.filter(x=>x[0]>x[1]).length,b=sets.filter(x=>x[1]>x[0]).length;
 if((a!==2&&b!==2)||(sets.length===3&&((sets[0][0]>sets[0][1])===(sets[1][0]>sets[1][1])))){setNotice('El partido debe decidirse al mejor de tres sets.');return;}
 await call('submit_doubles_result_107',{p_match:m.id,p_score:sets,p_winning_team:a===2?1:2});
 }
 return <div style={{maxWidth:980,margin:'20px auto',display:'grid',gap:20}}>
 <form style={card} onSubmit={e=>void create(e)}>
 <div style={{background:'linear-gradient(115deg,#101d36,#781534)',padding:18,color:'white',borderRadius:16}}><small>{sport.toUpperCase()} · DOBLES</small><h2 style={{margin:'6px 0',color:'white'}}>Forma las parejas</h2>Elige a tu compañero y a los dos rivales.</div>
 <p style={{margin:0,fontSize:13,color:'#666'}}>Ambas modalidades cuentan para el nivel al cerrar el acta. La confirmación rival abre 24 horas para impugnar. Los cuatro jugadores deben estar evaluados y visibles en el buscador.</p>
 <label>Deporte<select disabled={!!invite} style={field} value={sport} onChange={e=>setSport(e.target.value as Sport)}><option>Pádel</option><option>Pickleball</option></select></label>
 <label>Modalidad<select style={field} value={kind} onChange={e=>setKind(e.target.value as 'ranking'|'friendly')}><option value="ranking">Competitivo</option><option value="friendly">Amistoso</option></select></label>
 <Equipos47 key={sport} people={candidates} mate={[partner,setPartner]} first={[rival1,setRival1]} second={[rival2,setRival2]}/>
 <label>Lugar<input style={field} maxLength={180} value={place} onChange={e=>setPlace(e.target.value)}/></label>
 <label>Fecha propuesta<input style={field} type="datetime-local" value={date} onChange={e=>setDate(e.target.value)}/></label>
 <small>La invitación no reserva pista. Horario local.</small>
 <button className="primary" disabled={busy||!partner||!rival1||!rival2}>Invitar a los tres jugadores</button>
 </form>
 {notice&&<p role="status" style={{color:notice.startsWith('Error')?'#a33':'#155e39'}}>{notice}</p>}
 <div style={card}><div style={{display:'flex',justifyContent:'space-between',gap:10}}><h2 style={{margin:0}}>Mis partidos de dobles</h2><button className="outline" disabled={busy} onClick={()=>void load()}>Actualizar</button></div>
 {matches.length===0?<p>No hay partidos de dobles todavía.</p>:matches.map(m=>{
 const me=m.players.find(x=>x.user_id===userId);
 const pending=me?.accepted===null&&m.status==='invited';
 const canReview=m.status==='result_pending'&&m.submitted_by!==userId;
 const canFinalize=m.status==='result_pending'&&m.review_deadline&&Date.now()>=new Date(m.review_deadline).getTime();
 return <article key={m.id} style={{border:'1px solid #eee',borderRadius:10,padding:14,display:'grid',gap:10}}>
 <strong>{m.sport} · {m.kind==='ranking'?'Competitivo':'Amistoso'} · {labels[m.status]||m.status}</strong>
 {pending&&<strong style={{color:'#ac1035'}}>Te toca responder</strong>}
 <div style={{fontWeight:650,overflowWrap:'anywhere'}}>{m.proposed_at?new Date(m.proposed_at).toLocaleString('es-ES',{dateStyle:'medium',timeStyle:'short'}):'Hora por acordar'} · {m.location||'Lugar por acordar'}</div>
 <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,220px),1fr))',gap:10}}>
 {[1,2].map(n=><div key={n} style={{background:'#f4f6fb',borderRadius:14,overflow:'hidden'}}><div style={{background:n===me?.team?'#12213c':'#a71032',padding:12,color:'white',fontWeight:700}}>Equipo {n} · {n===me?.team?'Tu pareja':'Rivales'}</div>
 {m.players.filter(p=>p.team===n).map(p=><div key={p.user_id} style={{display:'flex',justifyContent:'space-between',gap:8,flexWrap:'wrap',padding:12,overflowWrap:'anywhere'}}><b>{p.user_id===userId?'Tú':p.name}</b><small style={{color:p.accepted?'#056341':'#764017'}}>{p.accepted===null?'Pendiente':p.accepted?'Confirmado':'Rechazado'}</small></div>)}</div>)}
 </div>
 {m.score&&<div><strong>Marcador: </strong>{m.score.map(s=>s.join('-')).join(', ')} · Gana equipo {m.winning_team}</div>}
 {m.review_deadline&&<p style={{fontSize:13,margin:0}}>Fin del plazo de impugnación: {new Date(m.review_deadline).toLocaleString('es-ES')}</p>}
 {pending&&<div style={{display:'flex',gap:8}}><button className="primary" disabled={busy} onClick={()=>void call('respond_doubles_107',{p_match:m.id,p_accept:true})}>Aceptar</button><button className="outline" disabled={busy} onClick={()=>void call('respond_doubles_107',{p_match:m.id,p_accept:false})}>Rechazar</button></div>}
 {m.status==='accepted'&&<div style={{display:'grid',gap:8}}><label>{m.sport==='Pickleball'?'Resultado a 11 puntos (mejor de 3 juegos)':'Resultado (ej.: 6-4, 6-3)'}<input style={field} placeholder={m.sport==='Pickleball'?'11-7, 11-9':'6-4, 6-3'} value={scores[m.id]||''} onChange={e=>setScores(s=>({...s,[m.id]:e.target.value}))}/></label><button className="primary" disabled={busy} onClick={()=>void submit(m)}>Registrar resultado</button></div>}
 {canReview&&<div style={{display:'flex',gap:8,flexWrap:'wrap'}}><button className="outline" disabled={busy} onClick={()=>void call('review_doubles_107',{p_match:m.id,p_action:'confirm'})}>Confirmar marcador</button><button className="outline" disabled={busy} onClick={()=>void call('review_doubles_107',{p_match:m.id,p_action:'dispute'})}>Impugnar resultado</button></div>}
 {canFinalize&&<button className="primary" disabled={busy} onClick={()=>void call('finalize_doubles_107',{p_match:m.id})}>Cerrar acta tras 24 horas</button>}
 {m.status==='disputed'&&<p style={{color:'#a33',margin:0}}>Acta bloqueada por impugnación. Pendiente de resolución administrativa (próxima versión).</p>}
 </article>})}
 </div>
 </div>;
}
