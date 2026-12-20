import {useEffect,useState} from 'react';
import {supabase} from './supabase';
import './PlayerStart.css';
const tennis = [{"block": "Experiencia", "question": "¿Cuánto tiempo has practicado tenis regularmente?", "options": ["Menos de un año", "Entre 1 y 3 años", "Entre 3 y 7 años", "Más de 7 años"]}, {"block": "Experiencia", "question": "¿Qué formación técnica has recibido?", "options": ["Ninguna formación estructurada", "Clases ocasionales", "Escuela o clases regulares durante varias temporadas", "Entrenamiento estructurado de competición"]}, {"block": "Técnica", "question": "En partidos exigentes, ¿cómo funciona tu segundo saque?", "options": ["Cometo dobles faltas frecuentes", "Lo introduzco, pero resulta fácilmente atacable", "Lo ejecuto con seguridad y cierto efecto o dirección", "Mantengo seguridad y variación bajo presión"]}, {"block": "Técnica", "question": "¿Qué puedes hacer con tu derecha ante una pelota profunda?", "options": ["Me cuesta devolverla con control", "La devuelvo corta o sin dirección", "Mantengo profundidad y dirección", "Neutralizo la presión y recupero iniciativa"]}, {"block": "Técnica", "question": "¿Qué puedes hacer con tu revés cuando te desplazan?", "options": ["Fallo o devuelvo de emergencia", "Devuelvo, pero pierdo profundidad", "Mantengo el intercambio y recupero posición", "Controlo dirección, altura y profundidad bajo presión"]}, {"block": "Técnica", "question": "¿Cómo restas un primer saque exigente?", "options": ["Tengo dificultades para ponerlo en juego", "Devuelvo saques moderados", "Bloqueo o resto con profundidad razonable", "Adapto posición y respuesta al servicio"]}, {"block": "Técnica", "question": "¿Qué eficacia tienes al subir a la red?", "options": ["Evito subir o fallo muchas voleas", "Resuelvo voleas sencillas", "Cierro puntos en situaciones favorables", "Selecciono subidas y resuelvo voleas exigentes"]}, {"block": "Técnica", "question": "¿Cómo utilizas efectos y cambios de trayectoria?", "options": ["No controlo voluntariamente los efectos", "Uso algún efecto irregularmente", "Varío altura y efecto con intención", "Adapto efecto, trayectoria y velocidad al rival"]}, {"block": "Táctica", "question": "En intercambios exigentes contra rivales similares, ¿qué ocurre?", "options": ["Fallo en los primeros golpes", "Mantengo intercambios cortos", "Sostengo intercambios y cambio dirección", "Mantengo ritmo alto y tomo la iniciativa"]}, {"block": "Táctica", "question": "Cuando te desplazan fuera de pista, ¿cómo respondes?", "options": ["Llego tarde o no recupero posición", "Devuelvo pero cedo la iniciativa", "Defiendo y recupero posición", "Neutralizo presión y contraataco"]}, {"block": "Táctica", "question": "¿Cómo construyes los puntos?", "options": ["Golpeo sin intención definida", "Busco principalmente no fallar", "Uso direcciones para generar ventajas", "Construyo patrones y adapto decisiones"]}, {"block": "Táctica", "question": "¿Qué haces cuando un rival cambia su patrón de juego?", "options": ["Mantengo mi juego aunque no funcione", "Detecto dificultades pero no me adapto", "Modifico direcciones o ritmo", "Realizo ajustes eficaces durante el partido"]}, {"block": "Táctica", "question": "En momentos de presión, ¿qué ocurre con tu nivel?", "options": ["Aumentan mucho mis errores", "Pierdo recursos y juego conservador", "Mantengo mi nivel habitual", "Selecciono riesgos y ejecuto con eficacia"]}, {"block": "Competición", "question": "¿Qué competiciones has disputado en los últimos 24 meses?", "options": ["Ninguna", "Torneos sociales o amistosos", "Ligas y torneos de club", "Competiciones oficiales o federadas"]}, {"block": "Competición", "question": "¿Qué referencias de nivel puedes aportar?", "options": ["Ninguna", "Solo estimación personal", "Resultados identificables", "Resultados verificables ante rivales identificados"]}, {"block": "Competición", "question": "¿Contra qué rivales consigues habitualmente tus victorias?", "options": ["No dispongo de resultados", "Jugadores recreativos", "Jugadores de ligas de club", "Jugadores con resultados oficiales o rating fiable"]}, {"block": "Competición", "question": "¿Qué información puedes aportar de tus últimos partidos?", "options": ["No recuerdo resultados", "Resultados aproximados", "Marcadores de varios partidos", "Marcadores, fechas y rivales verificables"]}, {"block": "Competición", "question": "¿Cuántos partidos completos has disputado en los últimos 12 meses?", "options": ["Ninguno", "Entre 1 y 5", "Entre 6 y 20", "Más de 20"]}, {"block": "Estado actual", "question": "¿Con qué frecuencia juegas actualmente?", "options": ["Menos de una vez al mes", "Entre 1 y 3 veces al mes", "Una o dos veces por semana", "Tres o más veces por semana"]}, {"block": "Estado actual", "question": "¿Cómo está tu nivel actual respecto a tu mejor etapa?", "options": ["Muy por debajo", "Algo por debajo", "Similar", "En mi mejor momento o progresando"]}] as {block:string;question:string;options:string[]}[];
type Sport='Pádel'|'Pickleball';
const QUESTIONS:Record<Sport,string[]>={
 'Pádel':["¿Cuántos años llevas jugando al pádel con regularidad?", "¿Con qué frecuencia entrenas o juegas?", "¿Qué formación técnica de pádel has recibido?", "¿Controlas la dirección y profundidad de derecha y revés?", "¿Cómo utilizas el globo defensivo para recuperar la red?", "¿Cómo defiendes una pelota tras rebotar en el cristal de fondo?", "¿Cómo interpretas y juegas las dobles paredes?", "¿Qué dominio tienes de la volea de derecha y revés?", "¿Cómo ejecutas la bandeja para conservar la posición en red?", "¿Qué control tienes de la víbora y sus direcciones?", "¿Cómo seleccionas cuándo rematar y cuándo mantener el punto?", "¿Cómo te desplazas y coordinas con tu pareja?", "¿Cómo realizas las transiciones entre fondo y red?", "¿Cómo gestionas los cambios de ritmo y la elección de golpes?", "¿Cómo juegas bajo presión en puntos importantes?", "¿En qué nivel de ligas o torneos has competido?", "¿Qué resultados tienes ante parejas de nivel conocido?", "¿Cuántos partidos competitivos has disputado el último año?", "¿Puedes aportar resultados verificables de tus partidos?", "¿Qué nivel de oposición sueles superar en partidos equilibrados?"],
 'Pickleball':["¿Cuánto tiempo llevas jugando al pickleball regularmente?", "¿Con qué frecuencia entrenas o juegas?", "¿Qué formación técnica específica has recibido?", "¿Qué consistencia tienes en saque y devolución profundos?", "¿Cómo ejecutas el tercer golpe drop?", "¿Cómo ejecutas el tercer golpe drive cuando conviene?", "¿Qué control tienes de los dinks cruzados y paralelos?", "¿Cómo resuelves intercambios rápidos de voleas en la cocina?", "¿Cómo utilizas el reset cuando te presionan?", "¿Cómo realizas la transición hacia la zona de no volea?", "¿Qué control tienes de los bloqueos frente a ataques rápidos?", "¿Cómo seleccionas golpes y posiciones jugando dobles?", "¿Cómo cubres el centro y coordinas cambios con tu pareja?", "¿Cómo gestionas ataques, contraataques y paciencia táctica?", "¿Cómo mantienes el rendimiento en puntos decisivos?", "¿En qué nivel de ligas o torneos has competido?", "¿Qué resultados tienes frente a jugadores de nivel conocido?", "¿Cuántos partidos competitivos has disputado el último año?", "¿Puedes aportar resultados verificables de tus partidos?", "¿Qué nivel de oposición sueles superar en partidos equilibrados?"]
};
const OPTIONS=[
 ['Sin experiencia o menos de 6 meses','Entre 6 meses y 2 años','Entre 2 y 5 años','Más de 5 años'],
 ['Ocasionalmente','Una vez por semana','Dos o tres veces por semana','Cuatro o más veces por semana'],
 ['Sin formación','Clases ocasionales','Entrenamiento regular','Entrenamiento competitivo estructurado']
];
const SKILL=['No lo domino o fallo habitualmente','Lo consigo en situaciones sencillas','Lo realizo con consistencia en partido','Lo domino ante rivales exigentes y bajo presión'];
const COMP=['Sin experiencia competitiva','Partidos amistosos','Ligas y torneos de club','Competición avanzada con resultados contrastables'];
const RESULTS=['Sin referencias de nivel','Referencias solo estimadas','Resultados contra rivales identificables','Resultados verificables ante rivales de nivel contrastado'];
const MATCHES=['Ninguno','Entre 1 y 5','Entre 6 y 20','Más de 20'];
const EVIDENCE=['No dispongo de resultados','Solo recuerdo resultados aproximados','Conservo marcadores de varios partidos','Conservo marcadores, fechas y rivales verificables'];
function options(i:number){return i<3?OPTIONS[i]:i<15?SKILL:i===15?COMP:i===16||i===19?RESULTS:i===17?MATCHES:EVIDENCE}
const games=['Tenis','Pádel','Pickleball'] as const
type Game=typeof games[number]
type Entry={enabled:boolean;level?:string}
type Result={rating:number;status:string}
const testFor=(s:Game)=>s==='Tenis'?tennis:QUESTIONS[s].map((question,i)=>({question,options:options(i),block:i<3?'Experiencia':i<15?'Juego en pista':'Competición'}))
const keyFor=(id:string,g:Game)=>'rk-test-v1-'+id+'-'+g
function readDraft(id:string,g:Game):number[]{
 try{const x=JSON.parse(sessionStorage.getItem(keyFor(id,g))||'[]');if(Array.isArray(x)&&x.length<=20&&x.every(v=>Number.isInteger(v)&&v>=0&&v<4))return x}catch{}
 return []
}
export default function PlayerStart({id,children,target,onExit}:{id:string;children?:React.ReactNode;target?:string;onExit?:()=>void}){
 const [step,set]=useState('loading'),[name,N]=useState(''),[city,C]=useState(''),[year,Y]=useState('')
 const [sports,S]=useState<Record<string,Entry>>({}),[game,G]=useState<Game>('Tenis')
 const [ratings,R]=useState<Partial<Record<Game,Result>>>({}),[saved,D]=useState<string[]>([])
 const [editing,edit]=useState(false),[profileSports,storeSports]=useState<Record<string,Entry>>({})
 const [error,E]=useState(''),[busy,B]=useState(false),[reload,L]=useState(0)
 const [answers,A]=useState<number[]>([]),[index,I]=useState(0)
 const [blocked,setBlocked]=useState<Game[]>([])
 const selected=games.filter(g=>sports[g]?.enabled)
 const pending=[...selected].sort((a,b)=>Number(b===target)-Number(a===target)).filter(g=>!blocked.includes(g)&&!saved.includes(g)&&!ratings[g])
 const qs=testFor(game),q=qs[index]
 function move(s:string){set(s);E('');window.scrollTo(0,0)}
 function check(){E('');set('loading');L(v=>v+1)}
 useEffect(()=>{
 let alive=true
 const db=supabase
 if(!db){set('failed');return}
 async function load(){
 if(!db)return
 const [a,b,c,d,e]=await Promise.all([
 db.from('player_details').select('display_name,city,birth_year,sports').eq('user_id',id).maybeSingle(),
 db.from('tennis_ratings').select('rating,status').eq('user_id',id).maybeSingle(),
 db.from('racket_sport_ratings').select('sport,rating,status').eq('user_id',id),
 db.from('player_assessments').select('sport').eq('user_id',id).eq('sport','Tenis'),
 db.from('racket_sport_assessments').select('sport').eq('user_id',id)])
 if(!alive)return
 if(a.error){set('failed');return}
 const p=a.data,sp=p?.sports||{},res:Partial<Record<Game,Result>>={}
 for(const r of [...(c.data||[]),...(b.data?[{...b.data,sport:'Tenis'}]:[])])if(games.includes(r.sport)&&Number(r.rating)>0)res[r.sport as Game]={rating:Number(r.rating),status:r.status}
 const done=[...(d.data||[]),...(e.data||[])].map(r=>String(r.sport))
 N(p?.display_name||'');C(p?.city||'');Y(String(p?.birth_year||''));S(sp);storeSports(sp);R(res);D(done)
 const unavailable=games.filter(g=>g==='Tenis'?(b.error||d.error):(c.error||e.error))
 setBlocked(unavailable)
 const enabled=games.filter(g=>sp[g]?.enabled)
 const next=enabled.find(g=>!unavailable.includes(g)&&!res[g]&&!done.includes(g))
 const evaluated=done.length>0||Object.keys(res).length>0
 const requested=games.find(g=>g===target)
 if(requested&&!reload){
  if(!enabled.includes(requested)){
   S({...sp,[requested]:{level:'Sin evaluar',...sp[requested],enabled:true}})
   move('profile')
  }else if(res[requested]||done.includes(requested)){G(requested);move('result')}
  else if(unavailable.includes(requested))move('sports')
  else if(!p?.display_name?.trim())move('profile')
  else start(requested)
  return
 }
 if(target!==undefined&&!enabled.length)move('profile')
 else if(!evaluated&&(!p?.display_name?.trim()||!enabled.length))move('profile')
 else if(next)start(next)
 else if(target!==undefined||reload||enabled.some(g=>unavailable.includes(g)&&!res[g]&&!done.includes(g)))move('sports')
 else set('panel')
 }
 void load().catch(()=>{if(alive)set('failed')})
 return()=>{alive=false}
 },[id,reload,target])
 async function profile(){
 if(!supabase||busy)return
 B(true);E('')
 try{
 const {error}=await supabase.from('player_details').upsert({user_id:id,display_name:name.trim(),city:city.trim(),birth_year:year?Number(year):null,sports},{onConflict:'user_id'})
 if(error)throw error
 storeSports(sports);pending.length?start(pending[0]):move('sports')
 }catch{E('No se pudo guardar tu ficha. Revisa la conexión y vuelve a intentarlo.')}finally{B(false)}
 }
 function start(g:Game){
 const a=readDraft(id,g);G(g);edit(false);A(a);I(Math.min(19,a.length));move(a.length===20?'review':'test')
 }
 function answer(v:number){
 const a=answers.slice();a[index]=v;A(a)
 try{sessionStorage.setItem(keyFor(id,game),JSON.stringify(a))}catch{}
 if(editing||index===19){edit(false);move('review')}else {I(index+1);document.querySelector('.rkw-meter')?.scrollIntoView({block:'nearest'})}
 }
 async function finish(){
 const db=supabase
 if(!db||busy||answers.length!==20||saved.includes(game)||ratings[game])return
 B(true);E('')
 try{
 const out=game==='Tenis'?await db.from('player_assessments').insert({user_id:id,sport:game,assessment_version:'tennis-20-v1',answers,technical_index:Number((answers.slice(2,13).reduce((a,b)=>a+b,0)/33*100).toFixed(2)),status:'pending_calibration',updated_at:new Date().toISOString()}):await db.rpc('racketon_save_sport_assessment_104',{p_sport:game,p_answers:answers})
 if(out.error){if(out.error.code==='23505'){check();return}throw out.error}
 D(old=>[...old,game])
 try{sessionStorage.removeItem(keyFor(id,game))}catch{}
 move('result')
 const row=game==='Tenis'?await db.from('tennis_ratings').select('rating,status').eq('user_id',id).maybeSingle():await db.from('racket_sport_ratings').select('rating,status').eq('user_id',id).eq('sport',game).maybeSingle()
 if(Number(row.data?.rating)>0)R(old=>({...old,[game]:{rating:Number(row.data?.rating),status:row.data?.status}}))
 }catch{E('No hemos podido confirmar el resultado. Consulta el estado antes de reenviar.')}finally{B(false)}
 }
 const ranking=(g:Game)=>ratings[g]?.rating.toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2})
 if(step==='loading')return <p role="status">Cargando tu ficha deportiva…</p>
 if(step==='panel'&&error==='unavailable')return <><button onClick={check}>Reintentar carga del perfil deportivo</button>{children}</>
 if(step==='panel')return <><div className="rkw-entry"><div><strong>Ranking RACKETON</strong><small>{selected.map(g=>g+' · '+(ranking(g)|| (saved.includes(g)?'Pendiente':'Sin evaluar'))).join('   /   ')||'Activa tus deportes'}</small></div><button onClick={()=>pending.length?start(pending[0]):move(selected.length?'sports':'profile')}>{pending.length?'Continuar test':'Mi perfil deportivo'} →</button></div>{children}</>
 const testing=step==='test'||step==='review'
 const percent=step==='profile'?((name.trim()?10:0)+(selected.length?10:0)):step==='sports'?20:step==='result'?100:20+Math.floor(75*answers.length/20)
 return <section className="rkw">
 <aside><span>RACKET<span style={{color:'#ff536a'}}>ON</span></span><div><small>{testing||step==='result'?game:'BIENVENIDA'}</small><h2>{step==='profile'?'Tu juego empieza aquí.':testing?'Cada punto cuenta.':step==='result'?'Tu nivel, tu próximo reto.':'Encuentra tu nivel.'}</h2></div><div className="rkw-track">{['Ficha','Deportes','Test','Nivel'].map((v,i)=><b key={v} data-on={i<=(step==='profile'?0:testing?2:step==='result'?3:1)}>{v}</b>)}</div></aside>
 <article aria-live="polite">
 {step!=='failed'&&<div className="rkw-meter"><div><strong>{testing||step==='result'?'Perfil de '+game:'Tu perfil deportivo'}</strong><b>{percent} %</b></div><div role="progressbar" aria-label="Progreso del perfil" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><i style={{width:percent+'%'}}/></div></div>}
 {step==='failed'?<><h2>No se pudo leer tu ficha</h2><p>Puedes volver sin modificar tus datos.</p><button onClick={check}>Reintentar</button></>:step==='profile'?<form onSubmit={e=>{e.preventDefault();if(!name.trim()||!selected.length){E('Escribe tu nombre y elige al menos un deporte.');return}void profile()}}>
 <small>01 / TU PERFIL</small><h2>¿Cómo te llamas?</h2>
 <label>Nombre visible<input autoComplete="nickname" required maxLength={70} value={name} onChange={e=>N(e.target.value)} placeholder="Nombre o alias"/></label>
 <details><summary>Más datos opcionales</summary><div className="rkw-fields"><label>Localidad · Opcional<input value={city} maxLength={80} onChange={e=>C(e.target.value)}/></label><label>Año de nacimiento<input type="number" placeholder="Opcional" min="1900" max={new Date().getFullYear()} value={year} onChange={e=>Y(e.target.value)}/></label></div></details>
 <h3>¿Qué deportes practicas?</h3><div className="rkw-games">{games.map(g=><button type="button" aria-pressed={!!sports[g]?.enabled} key={g} onClick={()=>S({...sports,[g]:{level:'Sin evaluar',...sports[g],enabled:!sports[g]?.enabled}})}>{sports[g]?.enabled?'✓ ':''}{g}</button>)}</div>
 <p>Tu nombre puede aparecer en búsquedas. En Mis datos puedes ajustar la privacidad y añadir una foto si tu perfil lo permite.</p>
 <button className="rkw-main" disabled={busy}>{busy?'Guardando…':pending.length?'Empezar test de '+pending[0]+' →':'Guardar y continuar →'}</button></form>
 :step==='sports'?<><small>02 / TUS DEPORTES</small><h2>Tus deportes y niveles</h2><p>Selecciona un deporte para consultar tu nivel o hacer su test de 20 preguntas.</p>
  {selected.some(g=>blocked.includes(g))&&<p>No hemos podido comprobar todos tus niveles. <button onClick={check}>Reintentar</button></p>}
 {selected.map(g=><button disabled={blocked.includes(g)&&!ratings[g]&&!saved.includes(g)} key={g} className="rkw-row"  onClick={()=>ratings[g]||saved.includes(g)?(G(g),move('result')):start(g)}><strong>{g}</strong><span>{ranking(g)|| (saved.includes(g)?'Pendiente':blocked.includes(g)?'Sin conexión':readDraft(id,g).length?'Continuar →':'Empezar →')}</span></button>)}
 <button onClick={()=>move('profile')}>Editar ficha y deportes</button></>:step==='test'?<>
 <div className="rkw-card" key={game+index+String(editing)}>
 <small>{editing?'Revisión · ':''}{q.block} · {index+1} de 20</small><h2>{q.question}</h2>
 {q.options.map((o,j)=><button type="button" key={j} className="rkw-row" aria-pressed={answers[index]===j} onClick={()=>answer(j)}><b>{'ABCD'[j]}</b><span>{o}</span></button>)}</div>
 {editing?<><button disabled={index===0} onClick={()=>I(index-1)}>← Anterior</button><button disabled={index===19} onClick={()=>I(index+1)}>Siguiente →</button><button onClick={()=>{edit(false);move('review')}}>Terminar revisión</button></>:<><button onClick={()=>index?I(index-1):move('sports')}>← Anterior</button><button onClick={()=>move('sports')}>Pausar</button><p>Elige una respuesta para avanzar. Puedes continuar en esta pestaña.</p></>}</>:step==='review'?<>
 <small>20 / 20 · {game}</small><h2>Revisa tus respuestas</h2><p>Una vez enviada, la evaluación inicial queda registrada. Tu nivel podrá evolucionar con los resultados de tus partidos.</p>
 <button onClick={()=>{edit(true);I(0);move('test')}}>Revisar tarjeta a tarjeta →</button>
 <button className="rkw-main" disabled={busy} onClick={finish}>{busy?'Guardando…':'Confirmar y obtener mi nivel →'}</button>{error&&<button onClick={check}>Consultar estado</button>}</>:<>
 <small>RANKING RACKETON · {game}</small><h2>{ratings[game]?'Tu nivel de '+game:'Evaluación registrada'}</h2>
 {ratings[game]?<><strong className="rkw-score">{ranking(game)}</strong><p>{ratings[game]?.status==='provisional'?'Nivel provisional · ':''}Referencia para encontrar rivales de tu nivel. La clasificación de una competición se calcula por separado.</p></>:<><p>Tu nivel está pendiente de confirmación. No necesitas repetir la prueba.</p><button onClick={check} disabled={busy}>Actualizar nivel</button></>}
 {pending.length>0&&<button onClick={()=>start(pending[0])}>Evaluar {pending[0]} →</button>}</>}
 {error&&<p role="alert">{error}</p>}
 <button type="button" className={step==='result'?'rkw-main':'rkw-exit'} disabled={busy} onClick={()=>{if(onExit){onExit();return}if(step==='profile')S(profileSports);move('panel');if(step==='failed')E('unavailable')}}>{onExit?'Volver a mis datos':step==='result'?'Entrar en mi panel →':'Ir a mi panel'}</button>
 </article></section>
}
