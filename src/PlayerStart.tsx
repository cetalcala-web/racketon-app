import {useEffect,useState} from 'react';
import {supabase} from './supabase';
import './PlayerStart.css';
const extra:string[]=['Bádminton','Tenis de mesa','Tenis playa','Squash']
const games=['Tenis','Pádel','Pickleball','Bádminton','Tenis de mesa','Tenis playa','Squash'] as const
type Game=typeof games[number]
type Entry={enabled:boolean;level?:string}
type Result={rating:number;status:string}
export default function PlayerStart({id,children,target,onExit}:{id:string;children?:React.ReactNode;target?:string;onExit?:()=>void}){
 const [original,remember]=useState<Record<string,unknown>|null>(null)
 const [step,set]=useState('loading'),[name,N]=useState(''),[city,C]=useState(''),[year,Y]=useState('')
 const [sports,S]=useState<Record<string,Entry>>({}),[game,G]=useState<Game>('Tenis')
 const [ratings,R]=useState<Partial<Record<Game,Result>>>({}),[saved,D]=useState<string[]>([])
 const [profileSports,storeSports]=useState<Record<string,Entry>>({})
 const [error,E]=useState(''),[busy,B]=useState(false),[reload,L]=useState(0)
 const [answers,A]=useState<number[]>([]),[index,I]=useState(0)
 const [blocked,setBlocked]=useState<Game[]>([])
 const [focusGame,focus]=useState<Game|null>(null)
 
 const selected=games.filter(g=>sports[g]?.enabled)
 const [counts,setCounts]=useState<Partial<Record<Game,number>>>({})
 useEffect(()=>setCounts({}),[id])
 const completed=selected.filter(g=>ratings[g]||saved.includes(g)).length
 const pending=[...selected].sort((a,b)=>Number(b===focusGame)-Number(a===focusGame)).filter(g=>!blocked.includes(g)&&!saved.includes(g)&&!ratings[g])
 const [choice,choose]=useState<number|null>(null)
 const [q,card]=useState<{block:string;question:string;options:string[]}>({block:'',question:'',options:[]})
 function move(s:string){set(s);E('');window.scrollTo(0,0)}
 function check(){E('');set('loading');L(v=>v+1)}
 useEffect(()=>{
 let alive=true
 const db=supabase
 if(!db){set('failed');return}
 async function load(){
 if(!db)return
 const [a,b,c,d,e,f]=await Promise.all([
 db.from('player_details').select('display_name,city,birth_year,sports').eq('user_id',id).maybeSingle(),
 db.from('tennis_ratings').select('rating,status').eq('user_id',id).maybeSingle(),
 db.from('racket_sport_ratings').select('sport,rating,status').eq('user_id',id),
 db.from('player_assessments').select('sport').eq('user_id',id).eq('sport','Tenis'),
 db.from('racket_sport_assessments').select('sport').eq('user_id',id),db.rpc('rk_levels07')])
 if(!alive)return
 if(a.error||((b.error||d.error)&&(c.error||e.error))){set('failed');return}
 const p=a.data,sp=p?.sports||{},res:Partial<Record<Game,Result>>={}
 for(const r of [...(c.data||[]),...(f.data||[]),...(b.data?[{...b.data,sport:'Tenis'}]:[])])if(games.includes(r.sport)&&Number(r.rating)>0)res[r.sport as Game]={rating:Number(r.rating),status:r.status}
 const done=[...(d.data||[]),...(e.data||[])].map(r=>String(r.sport))
 remember(p||null)
 N(p?.display_name||'');C(p?.city||'');Y(String(p?.birth_year||''));S(sp);storeSports(sp);R(res);D(done)
 const unavailable=games.filter(g=>g==='Tenis'?(b.error||d.error):extra.includes(g)?f.error:(c.error||e.error))
 setBlocked(unavailable)
 const enabled=games.filter(g=>sp[g]?.enabled)
 const next=enabled.find(g=>!unavailable.includes(g)&&!res[g]&&!done.includes(g))
 const evaluated=done.length>0||Object.keys(res).length>0
 const requested=games.find(g=>g===target)
 focus(requested||null)
 if(requested&&!reload){
  if(res[requested]||done.includes(requested)){G(requested);move('result')}
  else if(unavailable.includes(requested))move('sports')
  else if(!enabled.includes(requested)||!p?.display_name?.trim()){
   S({...sp,[requested]:{level:'Sin evaluar',...sp[requested],enabled:true}})
   move('profile')
  }else start(requested)
  return
 }
 if(target!==undefined||reload)move('sports')
 else if(!evaluated&&(!p?.display_name?.trim()||(!enabled.length&&!extra.some(g=>sp[g]?.enabled))))move('profile')
 else if(next&&!evaluated)start(next)
 else if(next||enabled.some(g=>unavailable.includes(g)&&!res[g]&&!done.includes(g)))move('sports')
 else set('panel')
 }
 void load().catch(()=>{if(alive)set('failed')})
 return()=>{alive=false}
 },[id,reload,target])
 async function profile(){
 if(!supabase||busy)return
 B(true);E('')
 try{
 const values={display_name:name.trim(),city:city.trim(),birth_year:year?Number(year):null,sports}
 const table=supabase.from('player_details')
 const updates=original?{
  ...(name.trim()!==String(original.display_name||'').trim()?{display_name:values.display_name}:{}),
  ...(city.trim()!==String(original.city||'').trim()?{city:values.city}:{}),
  ...(values.birth_year!==(original.birth_year??null)?{birth_year:values.birth_year}:{}),
  sports
 }:values
 let write=original?table.update(updates).eq('user_id',id):table.insert({user_id:id,...values})
 if(original){
  write=original.sports==null?write.is('sports',null):write.eq('sports',JSON.stringify(original.sports))
 }
 const {error,data}=await write.select('display_name,city,birth_year,sports').single()
 if(error||!data){E('No se pudo confirmar la ficha. Si ha cambiado en otra pestaña, recarga antes de continuar.');return}
 remember(data)
 storeSports(sports);if(pending.length)await fetchCard(pending[0],null,null);else move('sports')
 }catch{E('No se pudo guardar tu ficha. Revisa la conexión y vuelve a intentarlo.')}finally{B(false)}
 }
 function start(g:Game){void fetchCard(g,null,null)}
 async function fetchCard(g:Game,pos:number|null,value:number|null){
  if(!supabase)return
  G(g);B(true);E('')
  if(pos===null)set('loading')
  try{
   const {data,error}=await supabase.rpc(extra.includes(g)?'rk_card07':'rk_card_025',{p_sport:g,p_index:pos,p_choice:value})
   if(error||!data)throw error
   choose(null)
   if(data.locked){if(data.rating)R(old=>({...old,[g]:{rating:Number(data.rating),status:'provisional'}}));D(old=>[...old,g]);move('result');return}
   if(Number.isInteger(data.position)&&data.position>=0&&data.position<=20)setCounts(old=>({...old,[g]:data.position}))
   if(data.position===20&&data.answers?.length===20){A(data.answers);move('review');return}
   if(!data.card?.options||!Number.isInteger(data.position)||data.position<0||data.position>=20)throw Error()
   card(data.card);I(data.position);move('test')
  }catch{move('retry');E('No se pudo comprobar el progreso. Reconecta para recuperar la última tarjeta pendiente.')}
  finally{B(false)}
 }
 async function finish(){
 const db=supabase
 if(!db||busy||answers.length!==20||saved.includes(game)||ratings[game])return
 B(true);E('')
 try{
 if(extra.includes(game)){
 const {data,error}=await db.rpc('rk_card07',{p_sport:game,p_index:20,p_choice:null})
 if(error||!data?.rating)throw Error()
 R(old=>({...old,[game]:{rating:Number(data.rating),status:'provisional'}}));D(old=>[...old,game]);move('result');return
 }
 const out=game==='Tenis'?await db.from('player_assessments').insert({user_id:id,sport:game,assessment_version:'tennis-20-v1',answers,technical_index:Number((answers.slice(2,13).reduce((a,b)=>a+b,0)/33*100).toFixed(2)),status:'pending_calibration',updated_at:new Date().toISOString()}):await db.rpc('racketon_save_sport_assessment_104',{p_sport:game,p_answers:answers})
 if(out.error){if(out.error.code==='23505'){check();return}throw out.error}
 D(old=>[...old,game])

 move('result')
 const row=game==='Tenis'?await db.from('tennis_ratings').select('rating,status').eq('user_id',id).maybeSingle():await db.from('racket_sport_ratings').select('rating,status').eq('user_id',id).eq('sport',game).maybeSingle()
 if(Number(row.data?.rating)>0)R(old=>({...old,[game]:{rating:Number(row.data?.rating),status:row.data?.status}}))
 }catch{E('No hemos podido confirmar el resultado. Consulta el estado antes de reenviar.')}finally{B(false)}
 }
 const ranking=(g:Game)=>ratings[g]?.rating.toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2})
 function openSport(g:Game){
  if(busy)return
  focus(g)
  if(ratings[g]||saved.includes(g)){G(g);move('result');return}
  if(blocked.includes(g)){check();return}
  if(!sports[g]?.enabled||!name.trim()){
   S({...sports,[g]:{level:'Sin evaluar',...sports[g],enabled:true}})
   move('profile');return
  }
  start(g)
 }
 const tests=(others=false)=><div className="tests73">{games.filter(g=>!others||g!==game).map(g=>{
  const done=!!ratings[g]||saved.includes(g)
  const n=counts[g]||0
  const label=ratings[g]?'Nivel '+ranking(g):saved.includes(g)?'Test enviado':blocked.includes(g)?'Reintentar carga':!sports[g]?.enabled?'Activar deporte':n===20?'Finalizar test':n?'Continuar · '+n+'/20':'Abrir test'
  return <button type="button" key={g} data-done={done} disabled={busy} onClick={()=>openSport(g)}><strong>{g}</strong><span>{done?'✓ ':''}{label} →</span></button>
 })}</div>
 if(step==='loading')return <p role="status">Cargando tu ficha deportiva…</p>
 if(step==='panel'&&error==='unavailable')return <><button onClick={check}>Reintentar carga del perfil deportivo</button>{children}</>
 if(step==='panel')return <><div className="rkw-entry"><div><strong>Ranking RACKETON</strong><small>{selected.map(g=>g+' · '+(ranking(g)|| (saved.includes(g)?'Pendiente':'Sin evaluar'))).join('   /   ')||'Activa tus deportes'}</small></div><button onClick={()=>pending.length?start(pending[0]):move(selected.length?'sports':'profile')}>{pending.length?'Continuar test':'Mi perfil deportivo'} →</button></div>{children}</>
 const testing=step==='test'||step==='review'
 const percent=step==='profile'?((name.trim()?50:0)+(selected.length?50:0)):step==='sports'?(selected.length?Math.round(100*completed/selected.length):0):step==='result'||step==='review'?100:5*(step==='retry'?counts[game]||0:index)
 const caption=step==='sports'?'Tests enviados · '+completed+' de '+selected.length:step==='profile'?'Datos básicos':'Test de '+game
 return <section className="rkw">
 <style>{`.rkw .tests73{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:12px;width:100%}
 .rkw .tests73 button{display:grid;gap:8px;background:white;color:#101a31;border:1px solid #dae1ec;border-radius:15px;text-align:left;padding:16px;box-shadow:0 3px 8px #13223a08}
 .rkw .tests73 strong{font-size:17px}.rkw .tests73 span{font-size:14px;color:#b21238}
 .rkw .tests73 button[data-done=true]{background:#102039;color:white}.rkw .tests73 button[data-done=true] span{color:#86efce}
 .rkw .tests73 button:is(:hover,:focus-visible){outline:2px solid #e62b50}`}</style>
 <aside><span>RACKET<span style={{color:'#ff536a'}}>ON</span></span><div><small>{testing||step==='result'?game:'BIENVENIDA'}</small><h2>{step==='profile'?'Tu juego empieza aquí.':testing?'Cada punto cuenta.':step==='result'?'Tu nivel, tu próximo reto.':'Encuentra tu nivel.'}</h2></div><div className="rkw-track">{['Ficha','Deportes','Test','Nivel'].map((v,i)=><b key={v} data-on={i<=(step==='profile'?0:testing?2:step==='result'?3:1)}>{v}</b>)}</div></aside>
 <article aria-live="polite">
 {step!=='failed'&&<div className="rkw-meter"><div><strong>{caption}</strong><b>{percent} %</b></div><div role="progressbar" aria-label={caption} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><i style={{width:percent+'%'}}/></div></div>}
 {step==='failed'?<><h2>No se pudo comprobar tu ficha y tus niveles</h2><p>Puedes volver sin modificar tus datos.</p><button onClick={check}>Reintentar</button></>:step==='profile'?<form onSubmit={e=>{e.preventDefault();if(!name.trim()||(!selected.length)){E('Escribe tu nombre y elige al menos un deporte.');return}void profile()}}>
 <small>01 / TU PERFIL</small><h2>{focusGame?'Activar '+focusGame:'Tu ficha deportiva'}</h2>
 <label>Nombre visible<input autoComplete="nickname" required maxLength={70} value={name} onChange={e=>N(e.target.value)} placeholder="Nombre o alias"/></label>
 <details><summary>Más datos opcionales</summary><div className="rkw-fields"><label>Localidad · Opcional<input value={city} maxLength={80} onChange={e=>C(e.target.value)}/></label><label>Año de nacimiento<input type="number" placeholder="Opcional" min="1900" max={new Date().getFullYear()} value={year} onChange={e=>Y(e.target.value)}/></label></div></details>
 <h3>¿Qué deportes practicas?</h3><div className="rkw-games">{games.map(g=><button type="button" aria-pressed={!!sports[g]?.enabled} key={g} onClick={()=>S({...sports,[g]:{level:'Sin evaluar',...sports[g],enabled:!sports[g]?.enabled}})}>{sports[g]?.enabled?'✓ ':''}{g==='Tenis de mesa'?'Tenis de mesa (ping pong)':g}</button>)}</div>
 <div style={{background:'#f1f5fb',padding:16,borderRadius:14,display:'grid',gap:10,color:'#16243e'}}>
 <strong>{selected.length===0?'Elige al menos un deporte':selected.length===1?'1 deporte seleccionado':selected.length+' deportes seleccionados'}</strong>
 {pending.length>1&&<label>¿Por qué deporte quieres empezar?<select style={{width:'100%',padding:12,border:'1px solid #cad4e2',borderRadius:10,background:'white',color:'#15253a'}} value={pending[0]} onChange={e=>focus(e.target.value as Game)}>{games.filter(g=>pending.includes(g)).map(g=><option key={g} value={g}>{g}</option>)}</select></label>}
 {pending.length>0&&<span>Cada test tiene 20 preguntas. Puedes pausarlo y retomarlo en Mis datos → Perfil deportivo.</span>}
 {selected.some(g=>blocked.includes(g)&&!saved.includes(g)&&!ratings[g])&&<span role="alert">Hay tests temporalmente no disponibles. Podrás volver a intentarlo en Perfil deportivo.</span>}
 </div>
 <p>Otros jugadores pueden encontrar tu nombre o alias. Puedes cambiar la visibilidad en Mis datos → Privacidad.</p>
 <button className="rkw-main" disabled={busy}>{busy?'Guardando…':pending.length?'Empezar test de '+pending[0]+' →':'Guardar y continuar →'}</button></form>
 :step==='sports'?<><small>RANKING RACKETON</small><h2>Mis tests y niveles</h2><p>Elige uno de los siete deportes. Si lo pausaste, continuarás desde la última pregunta pendiente.</p>
  {tests()}
 {blocked.length>0&&<p role="status">No hemos podido comprobar todos los niveles. Vuelve a cargar los deportes afectados.</p>}
 <button onClick={()=>{focus(null);move('profile')}}>Editar ficha y deportes</button></>:step==='retry'?<><button className="rkw-main" onClick={()=>start(game)}>Recuperar progreso</button><button onClick={()=>move('sports')}>Ver otros deportes</button></>:step==='test'?<>
 <div className="rkw-card" key={game+index}>
 <small>{q.block} · {index+1} de 20</small><h2>{q.question}</h2>
 {q.options.map((o,j)=><button type="button" disabled={busy} key={j} className="rkw-row" aria-pressed={choice===j} onClick={()=>choose(j)}><b>{'ABCD'[j]}</b><span>{o}</span></button>)}</div>
 <p>Al confirmar, tu respuesta será definitiva. Si pausas antes de confirmar, esta elección no se guardará.</p>
 <button className="rkw-main" disabled={busy||choice===null} onClick={()=>void fetchCard(game,index,choice)}>{busy?'Guardando…':index===19?'Confirmar última respuesta':'Confirmar y continuar →'}</button>
 <button disabled={busy} onClick={()=>move('sports')}>Pausar y ver otros deportes</button></>:step==='review'?<>
 <small>20 / 20 · {game}</small><h2>Has respondido las 20 preguntas</h2><p>Tu progreso está guardado. Confirma para finalizar el test. Las respuestas quedarán bloqueadas.</p>{!extra.includes(game)&&<p style={{background:'#eef3fc',color:'#173157',padding:14,borderRadius:12}}>Si tu nivel aún no está calculado, podrás consultarlo más adelante sin repetir el test.</p>}
 <button className="rkw-main" disabled={busy} onClick={finish}>{busy?'Guardando…':'Confirmar y finalizar →'}</button>{error&&<button onClick={check}>Consultar estado</button>}</>:<>
 <small>RANKING RACKETON · {game}</small><h2>{ratings[game]?'Tu nivel de '+game:'Evaluación registrada'}</h2>
 {ratings[game]?<><strong className="rkw-score">{ranking(game)}{extra.includes(game)?" / 10":""}</strong><p>{ratings[game]?.status==='provisional'?'Nivel provisional · ':''}Referencia para encontrar rivales de tu nivel. La clasificación de una competición se calcula por separado.</p></>:<><p role="status">Test guardado. Tu nivel está pendiente de cálculo. No necesitas repetir la prueba.</p><button onClick={check} disabled={busy}>Actualizar nivel</button></>}
 <h3>Otros deportes</h3>{tests(true)}</>}
 {error&&<p role="alert">{error}</p>}
 <button type="button" className={step==='result'?'rkw-main':'rkw-exit'} disabled={busy} onClick={()=>{if(onExit){onExit();return}if(step==='profile')S(profileSports);move('panel');if(step==='failed')E('unavailable')}}>{onExit?'Volver a mis datos':step==='result'?'Entrar en mi panel →':'Ir a mi panel'}</button>
 </article></section>
}
