import {Equipos47} from './Equipos47'
import {useCallback,useEffect,useState} from 'react';
import {supabase} from './supabase';
type Sport='Pádel'|'Pickleball';
type Player={stamp:string|null;user_id:string;name:string;team:number;slot:number;accepted:boolean|null};
type Match={id:string;sport:Sport;kind:string;status:string;location:string;proposed_at:string|null;score:number[][]|null;winning_team:number|null;submitted_by:string|null;review_deadline:string|null;players:Player[]};
type Candidate={user_id:string;display_name:string};
const field:React.CSSProperties={width:'100%',padding:10,border:'1px solid #ddd',borderRadius:9,background:'white',boxSizing:'border-box'};
const card:React.CSSProperties={padding:18,border:'1px solid #e5e5ea',borderRadius:14,background:'white',display:'grid',gap:12};
const labels:Record<string,string>={invited:'Esperando aceptación',accepted:'Partido aceptado',declined:'Rechazado',result_pending:'Resultado en revisión',disputed:'Impugnado',confirmed:'Resultado confirmado',cancelled:'Cancelado'};
type Alert88={id:string;action:string;detail:string}
export function collect88(rows:Match[],uid:string,now=Date.now()){
 const alerts=new Map<string,Alert88>()
 for(const m of rows){
 const me=m.players.find(x=>x.user_id===uid),author=m.players.find(x=>x.user_id===m.submitted_by)
 if(!me||!author||!m.score)continue
 let action=''
 if(m.status==='disputed'&&m.submitted_by===uid)action='Corregir marcador'
 if(m.status==='result_pending'){
 if(m.review_deadline){if(Date.parse(m.review_deadline)<=now)action='Cerrar acta'}
 else if(me.team!==author.team)action='Revisar resultado'
 }
 if(action)alerts.set(m.id,{id:m.id,action,detail:[m.sport,m.players.filter(x=>x.team!==me.team).map(x=>x.name).join(' y '),m.score.map(pair=>pair.join('–')).join('  '),m.proposed_at?new Date(m.proposed_at).toLocaleDateString('es-ES'):m.location].filter(Boolean).join(' · ')})
 }
 return [...alerts.values()]
}
export function useResults88(uid:string,enabled:boolean){
 const [state,set]=useState({uid:'',rows:[] as Alert88[],failed:false})
 const [retry,R]=useState(0)
 useEffect(()=>{
 const db=supabase
 if(!db||!enabled)return
 let seq=0
 async function sync(){
 if(document.hidden||!db)return
 const token=++seq
 try{
 const {data,error}=await db.rpc('my_doubles_107').abortSignal(AbortSignal.timeout(12000))
 if(error)throw error
 if(token===seq)set({uid,rows:collect88(data||[],uid),failed:false})
 }catch{if(token===seq)set(old=>({uid,rows:old.uid===uid?old.rows:[],failed:true}))}
 }
 void sync()
 const timer=setInterval(sync,30000)
 document.addEventListener('visibilitychange',sync)
 window.addEventListener('rk35change',sync)
 window.addEventListener('focus',sync)
 return()=>{seq++;clearInterval(timer);document.removeEventListener('visibilitychange',sync);window.removeEventListener('focus',sync);window.removeEventListener('rk35change',sync)}
 },[uid,enabled,retry])
 return {rows:enabled&&state.uid===uid?state.rows:[],failed:enabled&&state.uid===uid&&state.failed,retry:()=>R(n=>n+1)}
}
export default function RacketonDoubles107({userId,invite,target88}:{target88?:string;userId:string;invite?:{sport:Sport;id:string;name:string;role:'partner'|'rival'}}){
 const [sport,setSport]=useState<Sport>(invite?.sport||'Pádel'),[candidates,setCandidates]=useState<Candidate[]>([]),[matches,setMatches]=useState<Match[]>([]);
 const [partner,setPartner]=useState(''),[rival1,setRival1]=useState(''),[rival2,setRival2]=useState(''),[place,setPlace]=useState(''),[date,setDate]=useState('');
 const kind='friendly'; const [joined,J]=useState(false),[visible,V]=useState(false),[refresh,R]=useState(0);
 const [busy,setBusy]=useState(false),[notice,setNotice]=useState(''),[scores,setScores]=useState<Record<string,string[]>>({});
 const [active,A]=useState('')
 const tasks=collect88(matches,userId)
 const [focused,F]=useState('')
 useEffect(()=>{
 if(!target88||focused===target88||!matches.length)return
 const el=document.getElementById('act'+target88)
 F(target88)
 if(!el){setNotice('Este partido ya no está en la lista. Actualiza los avisos.');return}
 el.focus({preventScroll:true});el.scrollIntoView({block:'center',behavior:'instant'})
 },[target88,focused,matches])
 const load=useCallback(async()=>{if(!supabase)return;const {data,error}=await supabase.rpc('my_doubles_107');if(error)setNotice(error.message);else setMatches((data||[]) as Match[])},[]);
 useEffect(()=>{void load()},[load,userId]);
 useEffect(()=>{let active=true;setCandidates([]);setPartner('');setRival1('');setRival2('');async function get(){if(!supabase)return;
 const {data,error}=await supabase.rpc('rk_pool862',{p_sport:sport});
 if(!active)return;if(error){setNotice('Error: No se pudo cargar la lista de dobles.');return;}
 J(data.joined);V(data.visible);
 const mapped:Candidate[]=data.people;
 if(invite&&invite.sport===sport&&mapped.some(x=>x.user_id===invite.id)){
 if(invite.role==='partner')setPartner(invite.id);else setRival1(invite.id)
 }
 setCandidates(mapped);
 }void get();return()=>{active=false }},[sport,userId,refresh]);
 async function toggle(){if(!supabase||busy)return;setBusy(true);try{
 const {error}=await supabase.rpc('rk_pool862',{p_sport:sport,p_join:!joined});
 if(error)setNotice('Error: '+error.message);else{setNotice(joined?'Has dejado de recibir invitaciones de '+sport:'Ya puedes recibir invitaciones de '+sport);R(x=>x+1)}
 }catch{setNotice('Error: Comprueba tu conexión.')}finally{setBusy(false)}}
 async function call(name:string,args:Record<string,unknown>){if(!supabase||busy)return;A(String(args.p_match||''));setBusy(true);setNotice('');try{
 const {error}=await supabase.rpc(name,args);
 if(error)setNotice('Error: '+error.message);else{
 if(name==='create_doubles_107'){setPartner('');setRival1('');setRival2('');setDate('');setPlace('');setNotice('Invitaciones enviadas. Consulta las respuestas en Mis partidos de dobles.')}
 else if(name==='rk_change86'){setNotice(args.p_mode==='cancel'?'Partido cancelado.':'Nueva convocatoria enviada. Esperando confirmaciones.');window.dispatchEvent(new Event('rk35change'))}
 else setNotice('Operación registrada correctamente.')
 window.dispatchEvent(new Event('rk35change'));await load()
 }
 }catch{setNotice('Error. No se pudo confirmar la operación. Actualiza los partidos antes de repetirla.')}finally{setBusy(false)}
 }
 async function create(e:React.FormEvent){e.preventDefault();if(busy)return;if(date&&new Date(date).getTime()<=Date.now()){setNotice('Selecciona una hora futura.');return}if(!partner||!rival1||!rival2||new Set([userId,partner,rival1,rival2]).size!==4){setNotice('Selecciona cuatro jugadores diferentes.');return;}
 await call('create_doubles_107',{p_sport:sport,p_partner:partner,p_opponent1:rival1,p_opponent2:rival2,p_kind:kind,p_location:place,p_proposed_at:date?new Date(date).toISOString():null});
 }

 function draft(m:Match){return scores[m.id]??[...(m.status==='disputed'?m.score?.flat().map(String)??[]:[]),'','','','','',''].slice(0,6)}
 async function submit(m:Match){A(m.id);
 const v=draft(m),sets:number[][]=[]
 for(let i=0;i<6;i+=2){
 if(i===4&&!v[i]&&!v[i+1])break
 if(!v[i]||!v[i+1]){setNotice('Completa los dos valores de la columna '+(1+i/2));return}
 sets.push([Number(v[i]),Number(v[i+1])])
 }
 const raw=sets.map(pair=>pair.join('-')).join(', ')
 if(sets.some(([x,y])=>m.sport==='Pádel'?!(Math.max(x,y)===6&&Math.min(x,y)<=4||Math.max(x,y)===7&&[5,6].includes(Math.min(x,y))):Math.max(x,y)!==Math.max(11,Math.min(x,y)+2))){setNotice(m.sport==='Pádel'?'Revisa los sets. Ejemplos válidos 6-4, 7-5 y 7-6.':'Cada juego termina a 11 o más con dos puntos de diferencia.');return}
 const a=sets.filter(x=>x[0]>x[1]).length,b=sets.filter(x=>x[1]>x[0]).length;
 if((a!==2&&b!==2)||(sets.length===3&&((sets[0][0]>sets[0][1])===(sets[1][0]>sets[1][1])))){setNotice('El partido debe decidirse al mejor de tres sets.');return;}
 if(!window.confirm('Equipo 1 primero · '+raw+' · Gana el equipo '+(a===2?1:2)+'. ¿Enviar el marcador?'))return
 if(m.status==='disputed'){await call('rk_act87',{p_match:m.id,p_stamp:m.players[0].stamp,p_action:'correct',p_score:sets,p_winner:a===2?1:2});return}
 await call('submit_doubles_result_107',{p_match:m.id,p_score:sets,p_winning_team:a===2?1:2});
 }
 return <div style={{maxWidth:980,margin:'20px auto',display:'grid',gap:20}}>
 {tasks.length>0&&<button className="primary" style={{minHeight:46}} onClick={()=>document.getElementById('act'+tasks[0].id)?.focus()}>Resultados pendientes · {tasks.length} → Ver partido</button>}
 <form style={card} onSubmit={e=>void create(e)}>
 <div style={{background:'linear-gradient(115deg,#101d36,#781534)',padding:18,color:'white',borderRadius:16}}><small>{sport.toUpperCase()} · DOBLES</small><h2 style={{margin:'6px 0',color:'white'}}>Forma las parejas</h2>Elige a tu compañero y a los dos rivales.</div>
 <small>Amistoso · Sin cambios en el rating. La confirmación rival abre 24 horas para impugnar.</small>
 <label>Deporte<select disabled={busy||!!invite} style={field} value={sport} onChange={e=>setSport(e.target.value as Sport)}><option>Pádel</option><option>Pickleball</option></select></label>
 <section style={{background:'#f3f5fa',borderRadius:14,padding:16,display:'grid',gap:10}}>
 <strong>Invitaciones de {sport} · {joined&&visible?'Activas':'Inactivas'}</strong>
 <span>{visible?'Si activas las invitaciones, otros jugadores verán tu nombre en la lista de dobles de este deporte.':'Para aparecer en la lista, activa tu visibilidad en Inicio → Mis datos → Privacidad y guarda. Después vuelve y actualiza.'}</span>
 <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
 {(visible||joined)&&<button type="button" className="outline" disabled={busy} onClick={()=>void toggle()}>{joined?'Dejar de recibir invitaciones':'Recibir invitaciones'}</button>}
 <button type="button" className="outline" disabled={busy} onClick={()=>R(x=>x+1)}>Actualizar lista</button></div>
 <small role="status">{candidates.length} disponibles · Necesitas un compañero y dos rivales.</small></section>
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
 const rival=me?.team!==m.players.find(p=>p.user_id===m.submitted_by)?.team;
 const canReview=m.status==='result_pending'&&m.submitted_by!==userId&&(!m.review_deadline||Date.now()<Date.parse(m.review_deadline))
 const changes86=me?.team===1&&me.slot===1&&['invited','accepted','declined'].includes(m.status)&&!m.score&&(!m.proposed_at||Date.parse(m.proposed_at)>Date.now())
 const options86=(m.sport===sport?candidates:[]).filter(c=>!m.players.some(p=>p.user_id===c.user_id))
 const canFinalize=m.status==='result_pending'&&m.review_deadline&&Date.now()>=new Date(m.review_deadline).getTime();
 return <article id={'act'+m.id} tabIndex={-1} key={m.id} style={{border:m.id===target88?'2px solid #b41036':'1px solid #eee',scrollMarginTop:90,borderRadius:10,padding:14,display:'grid',gap:10}}>
 <strong>{m.sport} · {m.kind==='ranking'?'Competitivo':'Amistoso'} · {labels[m.status]||m.status}</strong>
 {pending&&<strong style={{color:'#ac1035'}}>Te toca responder</strong>}
 <div style={{fontWeight:650,overflowWrap:'anywhere'}}>{m.proposed_at?new Date(m.proposed_at).toLocaleString('es-ES',{dateStyle:'medium',timeStyle:'short'}):'Hora por acordar'} · {m.location||'Lugar por acordar'}</div>
 <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,220px),1fr))',gap:10}}>
 {[1,2].map(n=><div key={n} style={{background:'#f4f6fb',borderRadius:14,overflow:'hidden'}}><div style={{background:n===me?.team?'#12213c':'#a71032',padding:12,color:'white',fontWeight:700}}>Equipo {n} · {n===me?.team?'Tu pareja':'Rivales'}</div>
 {m.players.filter(p=>p.team===n).map(p=><div key={p.user_id} style={{display:'flex',justifyContent:'space-between',gap:8,flexWrap:'wrap',padding:12,overflowWrap:'anywhere'}}><b>{p.user_id===userId?'Tú':p.name}</b><small style={{color:p.accepted?'#056341':'#764017'}}>{p.accepted===null?'Pendiente':p.accepted?'Confirmado':'Rechazado'}</small></div>)}</div>)}
 </div>
 {changes86&&<details style={{background:'#f5f7fb',padding:14,borderRadius:14,minWidth:0}}>
 <summary style={{cursor:'pointer',fontWeight:700,paddingBlock:10}}>Gestionar convocatoria</summary>
 {sport!==m.sport?<p>Selecciona {m.sport} en el formulario superior para cargar los posibles sustitutos.</p>:<form style={{display:'grid',gap:12,minWidth:0}} onSubmit={e=>{
 e.preventDefault();const f=new FormData(e.currentTarget)
 if(!busy&&window.confirm('Se cancelará esta convocatoria y se enviará otra con el sustituto. Los tres invitados deberán confirmar. ¿Continuar?'))void call('rk_change86',{p_mode:'replace',p_match:m.id,p_out:f.get('out'),p_in:f.get('in')})
 }}>
 <label>Jugador que sale<select required name="out" style={field}><option value="">Elige jugador</option>{m.players.filter(p=>p.user_id!==userId&&(m.status!=='declined'||p.accepted===false)).map(p=><option key={p.user_id} value={p.user_id}>{p.name} · Equipo {p.team}</option>)}</select></label>
 <label>Sustituto<select required name="in" style={field}><option value="">{options86.length?'Elige sustituto':'Sin candidatos en la lista'}</option>{options86.map(p=><option key={p.user_id} value={p.user_id}>{p.display_name}</option>)}</select></label>
 <small>Se mantienen hora, lugar y equipos. Todos los invitados deberán confirmar de nuevo.</small>
 <button className="primary" disabled={busy||!options86.length}>Sustituir y volver a invitar</button></form>}
 <button type="button" className="outline" style={{minHeight:44,marginTop:16,color:'#ac1035'}} disabled={busy} onClick={()=>{if(window.confirm('¿Cancelar el partido para los cuatro jugadores? La reserva de pista se mantiene.'))void call('rk_change86',{p_mode:'cancel',p_match:m.id,p_out:null,p_in:null})}}>Cancelar partido</button></details>}
 {m.score&&<div style={{background:'#13213a',color:'white',padding:16,borderRadius:14}}>{[1,2].map(n=><div key={n} style={{display:'flex',gap:12,padding:6}}><b style={{flex:1}}>Equipo {n}{n===m.winning_team?' ✓':''}</b>{m.score?.map((pair,i)=><b key={i} style={{width:28,textAlign:'center',color:pair[n-1]>pair[2-n]?'#8aefca':'white'}}>{pair[n-1]}</b>)}</div>)}<small>Ganador del marcador · Equipo {m.winning_team}</small></div>}
 {m.review_deadline&&<p style={{fontSize:13,margin:0}}>Fin del plazo de impugnación: {new Date(m.review_deadline).toLocaleString('es-ES')}</p>}
 {pending&&<div style={{display:'flex',gap:8}}><button className="primary" disabled={busy} onClick={()=>void call('respond_doubles_107',{p_match:m.id,p_accept:true})}>Aceptar</button><button className="outline" disabled={busy} onClick={()=>void call('respond_doubles_107',{p_match:m.id,p_accept:false})}>Rechazar</button></div>}
 {(m.status==='accepted'||(m.status==='disputed'&&m.submitted_by===userId))&&<section style={{background:'#101e36',color:'white',padding:14,borderRadius:16,display:'grid',gap:12,minWidth:0}}>
 <strong>{m.status==='disputed'?'Corrige y reenvía el marcador':'Anota el resultado'}</strong>
 <small>{m.sport==='Pádel'?'Sets a 6 o 7 juegos':'Juegos a 11 con diferencia de dos'} · Deja la tercera columna vacía si se decidió en dos.</small>
 <div style={{display:'grid',gridTemplateColumns:'minmax(0,1fr) repeat(3,minmax(0,48px))',gap:5,alignItems:'center',textAlign:'center'}}>
 <small>Pareja</small>{[1,2,3].map(n=><small key={n}>{m.sport==='Pádel'?'Set':'J.'} {n}</small>)}
 {[0,1].flatMap(k=>[<b key={'t'+k} style={{fontSize:13,overflowWrap:'anywhere'}}>{me?.team===k+1?'Tú':'Rival'} · {k+1}</b>,...[0,1,2].map(j=>{
 const idx=j*2+k;return <input key={idx} aria-label={'Equipo '+(k+1)+', parcial '+(j+1)} inputMode="numeric" maxLength={2} style={{...field,padding:2,height:44,textAlign:'center',fontWeight:800,fontSize:18,color:'#12213c'}} value={draft(m)[idx]} onChange={e=>{const v=draft(m).slice();v[idx]=e.target.value.replace(/[^0-9]/g,'');setScores(old=>({...old,[m.id]:v}))}}/>
 })])}</div>
 <button className="primary" disabled={busy} onClick={()=>void submit(m)}>{m.status==='disputed'?'Enviar de nuevo a revisión':'Enviar resultado'}</button></section>}
 {m.status==='result_pending'&&!m.review_deadline&&<strong>{rival?'Tu pareja puede confirmar el resultado':'Esperando confirmación rival'}</strong>}
 {canReview&&<div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{rival&&!m.review_deadline&&<button className="primary" disabled={busy} onClick={()=>void call('rk_act87',{p_stamp:me?.stamp,p_match:m.id,p_action:'confirm'})}>Confirmar marcador</button>}<button className="outline" disabled={busy} onClick={()=>{if(window.confirm('¿Devolver el marcador a su autor para que lo revise?'))void call('rk_act87',{p_stamp:me?.stamp,p_match:m.id,p_action:'dispute'})}}>Solicitar corrección</button></div>}
 {notice&&active===m.id&&<strong role="status">{notice}</strong>}
 {canFinalize&&<button className="primary" disabled={busy} onClick={()=>void call('finalize_doubles_107',{p_match:m.id})}>Cerrar acta tras 24 horas</button>}
 {m.status==='disputed'&&<p style={{color:'#a33',margin:0}}>El autor debe revisar y reenviar el resultado. Se necesitará una nueva confirmación rival.</p>}
 </article>})}
 </div>
 </div>;
}