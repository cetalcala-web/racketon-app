import {Clock as Clock361,Check as Check361,Search as Search361,UserPlus as Plus361} from 'lucide-react'
import {useRef,useContext} from 'react'
import {Match31,Context31} from './Liga31';
import {PlayerEnrollments084} from './RankingEnrollments084';
import KingCourt275 from './KingCourt275';
import {useCallback,useEffect,useState} from 'react';
import {CalendarDays,BookOpen,Trophy,Crown,Users,Target,Heart,TrendingUp,Zap,ArrowRight} from 'lucide-react';
import {createPortal} from 'react-dom';
import {supabase} from './supabase';

const card:React.CSSProperties={padding:22,border:'1px solid #e5e7eb',borderRadius:16,background:'#fff',display:'grid',gap:12};
const field:React.CSSProperties={width:'100%',padding:12,border:'1px solid #d4d4d8',borderRadius:9,boxSizing:'border-box'};
const action:React.CSSProperties={background:'#c8102e',color:'#fff',border:0,borderRadius:9,padding:'12px 18px',cursor:'pointer',fontWeight:700};

type Club={id:string;name:string;city:string};

type Request={id:string;club_name:string;status:string};
export function ClubPortal({userId}:{userId:string}){
 const [clubs,setClubs]=useState<Club[]>([]);const [requests,setRequests]=useState<Request[]>([]);
 const [name,setName]=useState('');const [city,setCity]=useState('');const [email,setEmail]=useState('');const [message,setMessage]=useState('');
 const [error,setError]=useState('');const [success,setSuccess]=useState('');const [busy,setBusy]=useState(false);
 const load=useCallback(async()=>{
  if(!supabase)return;
  const [c,r]=await Promise.all([supabase.from('racketon_clubs').select('id,name,city').order('name'),supabase.from('racketon_club_access_requests').select('id,club_name,status').order('created_at',{ascending:false})]);
  if(c.error)setError(c.error.message);else setClubs((c.data??[]) as Club[]);
  if(r.error)setError(r.error.message);else setRequests((r.data??[]) as Request[]);
 },[]);
 useEffect(()=>{void load()},[userId,load]);
 async function request(e:React.FormEvent){e.preventDefault();if(!supabase)return;setBusy(true);setError('');setSuccess('');
  const {error:err}=await supabase.rpc('racketon_request_club_access_081',{p_name:name,p_city:city,p_email:email,p_message:message});
  if(err)setError(err.message);else{setSuccess('Solicitud registrada. El acceso de dirección requiere verificación y aprobación.');setName('');setCity('');setMessage('');await load()}
  setBusy(false);
 }
 return <div style={{display:'grid',gap:18,maxWidth:1050,margin:'20px auto'}}>
  <div style={card}><span style={{fontSize:12,color:'#c8102e',fontWeight:800}}>RACKETON · ACCESO PROFESIONAL</span><h2 style={{margin:0}}>Panel de clubes</h2><p style={{margin:0,color:'#52525b'}}>Solo los responsables autorizados pueden gestionar rankings oficiales, usuarios, torneos e instalaciones. Una cuenta de jugador no concede permisos de dirección.</p></div>
  {error&&<div role="alert" style={{...card,color:'#b91c1c'}}>{error}. Comprueba que has ejecutado el SQL 0014.</div>}
  {success&&<div role="status" style={{...card,color:'#15803d'}}>{success}</div>}
  {clubs.length>0?<><div style={card}><h3 style={{margin:0}}>Clubes que puedes administrar</h3>{clubs.map(c=><div key={c.id}><strong>{c.name}</strong> <span style={{color:'#71717a'}}>{c.city}</span></div>)}</div></>:<div style={card}><h3 style={{margin:0}}>No tienes acceso administrativo a ningún club</h3><p style={{margin:0,color:'#52525b'}}>Puedes solicitar acceso al club que diriges. La solicitud no crea un club ni te asigna permisos automáticamente.</p></div>}
  {clubs.length===0&&<form style={card} onSubmit={request}><h3 style={{margin:0}}>Solicitar alta o acceso profesional</h3><label>Nombre del club<input style={field} required minLength={3} maxLength={120} value={name} onChange={e=>setName(e.target.value)}/></label><label>Localidad<input style={field} maxLength={100} value={city} onChange={e=>setCity(e.target.value)}/></label><label>Correo de contacto<input style={field} required type="email" value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Tu relación con el club<textarea style={field} maxLength={1000} rows={3} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Ej. Director del club"/></label><button style={action} disabled={busy}>{busy?'Enviando...':'Solicitar verificación'}</button></form>}
  {requests.length>0&&<div style={card}><h3 style={{margin:0}}>Mis solicitudes</h3>{requests.map(r=><div key={r.id}>{r.club_name} · <strong>{r.status==='pending'?'Pendiente de verificación':r.status==='approved'?'Aprobada':'Rechazada'}</strong></div>)}</div>}
 </div>;
}
const classics=[{id:'box',title:'Por grupos',desc:'Compite en grupos de jugadores.'},{id:'ladder',title:'Escalera de desafíos',desc:'Desafía y escala posiciones.'},{id:'points',title:'Liga por puntos',desc:'Acumula puntos durante la liga.'},{id:'manual',title:'Personalizada',desc:'Organiza tu propio formato.'}];
const originals=[{id:'fantasy',title:'Fantasy League',desc:'Ficha jugadores reales y dirige tu equipo virtual.',icon:Users,rule:'Presupuesto virtual, mercado semanal y puntos por resultados confirmados.'},{id:'king',title:'King of the Court',desc:'Conquista y defiende el trono.',icon:Crown,rule:'Desafía al campeón y acumula puntos defendiendo el título.'},{id:'road_to_elite',title:'Road to Elite',desc:'Asciende de división.',icon:TrendingUp,rule:'Ciclos competitivos con ascensos y descensos.'},{id:'team_battle',title:'Team Battle',desc:'Cada partido cuenta para tu equipo.',icon:Users,rule:'Resultados individuales y de dobles suman al equipo.'},{id:'survivor',title:'Survivor',desc:'Protege tus tres vidas.',icon:Heart,rule:'Las derrotas consumen vidas; ciertas victorias permiten recuperarlas.'},{id:'missions',title:'Missions',desc:'Completa objetivos semanales.',icon:Target,rule:'Retos deportivos con puntuación por objetivos.'},{id:'race',title:'Race',desc:'Corre hacia la cima de la clasificación.',icon:Zap,rule:'Acumula puntos en partidos válidos hasta el cierre.'}];
const regulations:Record<string,string[]>={
 fantasy:['Presupuesto inicial: 100 millones de créditos virtuales, sin valor monetario.','Plantilla de cinco jugadores: cuatro titulares y un suplente. Capitán con doble puntuación.','Jornadas semanales y dos cambios gratuitos por jornada. Valor de mercado según rendimiento.','Partidos confirmados: +5 por jugar, +15 por ganar, +10 ante rival superior, +5 sin perder set.','Gana la mayor puntuación acumulada. Límites de partidos y desempates pendientes de definir.'],
 king:['Torneo inaugural para elegir al primer campeón.','Los aspirantes desafían al campeón por turno. Una victoria del aspirante transfiere el trono.','Defensa cada siete días si hay aspirantes disponibles. Inactividad injustificada: pérdida del título.','Un punto por día de reinado, diez por defensa exitosa y quince por conquista.','Gana quien acumule más puntos al cierre.'],
 road_to_elite:['Divisiones Bronce, Plata, Oro, Platino y Élite; grupos de cuatro a seis.','Ciclos mensuales todos contra todos.','Primero asciende y último desciende, cuando exista división adyacente.','Segundo disputa promoción contra el penúltimo de la división superior.','Campeón final: ganador de Élite.'],
 team_battle:['Equipos de cuatro a ocho jugadores con capitán y alineación por jornada.','En tenis: cuatro individuales y un dobles por enfrentamiento. Otros deportes requieren adaptación.','Un punto por partido ganado; tres puntos de clasificación por eliminatoria ganada.','Liga o eliminatorias; gana el mejor equipo según el formato.'],
 survivor:['Tres vidas iniciales; cada derrota consume una.','Tres victorias consecutivas recuperan una vida, hasta un máximo de tres.','Un enfrentamiento obligatorio por jornada. Eliminación al perder todas las vidas.','Gana el último superviviente; duración máxima y desempates pendientes.'],
 missions:['Tres partidos semanales: 30 puntos; victoria ante rival superior: 40.','Remontada tras perder primer set: 25; victoria sin perder set: 20.','Tres rivales diferentes: 30; partido de dobles: 15; mejora de rating: 30.','Completar todas las misiones: 50 extra. Solo objetivos verificables.'],
 race:['Duración propuesta: 30, 60 o 90 días.','Cinco puntos por partido, quince adicionales por victoria y diez adicionales ante rival superior.','Máximo cinco partidos puntuables por semana y dos contra el mismo rival.','Gana la mayor puntuación acumulada.'],
 box:['Grupos todos contra todos.','Clasificación por resultados; ascensos y descensos opcionales.','Tamaño de grupos, calendario y desempates por definir antes de competir.'],
 ladder:['Desafíos a jugadores situados en posiciones superiores.','La victoria permite progresar según las reglas de la escalera.','Alcance de desafíos, plazos y desempates por definir.'],
 points:['Clasificación acumulativa según resultados.','El organizador debe definir puntuación, límites y desempates antes de competir.'],
 manual:['El organizador define el formato y las reglas antes de abrir la competición.','Se aplican los principios generales de juego limpio y confirmación de resultados.']
};
const generalRules=['Participación de usuarios registrados y admisión según privacidad, capacidad y rating.','Partidos por acuerdo o calendario; resultados confirmados por ambos participantes.','Discrepancias resueltas por administración; respeto y juego limpio obligatorios.','Manipulación e incomparecencias sujetas a sanciones según reglamento.','Solo computan para rating los partidos elegibles. Reglas publicadas antes de inscribirse, sin cambios unilaterales durante la competición.'];
const palette=['#181c32','#92132a','#244b40','#23436a','#58324d','#795024','#353942'];
type Receipt100={at:string;rows:{pool:number;pos:number;team_index:number;drawn:boolean}[]}
type League={draw100?:Receipt100;calendar29?:Plan29|null;custom_rules?:string|null;id:string;name:string;format:string;sport:string;description:string;visibility?:string;status?:string;role?:string;member_status?:string;invite_code?:string;participants:number;max_participants?:number;starts_at?:string|null;ends_at?:string|null};
type Member={player_id:string;display_name:string;role:string;status:string;rating:number|null};
type Invitation={custom_rules?:string|null;format:string;invitation_id:string;league_name:string;sport:string};
type Sent={display_name?:string;id:string;player_id:string;status:string};
type Player={player_id:string;display_name:string;municipality:string;rating:number|null};
const lab26=import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/,'')==='https://fktnnyqpwcxddusxdmqq.supabase.co'
const sports=[['tennis','Tenis'],['padel','Pádel'],['pickleball','Pickleball'],['squash','Squash'],['badminton','Bádminton'],['table_tennis','Tenis de mesa'],['beach_tennis','Tenis playa']];
const formatName=(f:string)=>[...classics,...originals].find(x=>x.id===f)?.title||f;
const sportName=(f:string)=>sports.find(x=>x[0]===f)?.[1]||f;
const statusName=(s?:string)=>(({draft:'Borrador',registration:'Inscripciones abiertas',active:'Activa',finished:'Finalizada',cancelled:'Cancelada',pending:'Pendiente',accepted:'Aceptada',rejected:'Rechazada',expired:'Caducada'} as Record<string,string>)[s||'']||s||'');
async function leagueRpc<T>(name:string,args:Record<string,unknown>={}):Promise<T>{if(!supabase)throw new Error('Sin conexión');const {data,error}=await (lab26&&name.startsWith('racketon_league_')?supabase.rpc('rk_leagues26',{op:name.slice('racketon_league_'.length,-4),args}):supabase.rpc(name,args));if(error)throw new Error(error.message);return data as T;}
function standard27(f:string){
 const formats:Record<string,string>={
 box:'Cada grupo juega una vuelta. Cada victoria suma 3 puntos y cada derrota, 0. En caso de empate decide el número de victorias entre los empatados y después un sorteo público.',
 ladder:'El orden inicial sigue el orden de inscripción. Se puede retar hasta tres puestos por encima. Si gana quien reta, ambos intercambian posiciones. Solo se admite un reto pendiente por participante.',
 points:'Todos juegan contra todos a una vuelta. Victoria, 3 puntos. Derrota, 0 puntos. En caso de empate cuentan las victorias entre los empatados y después se celebra un sorteo público.',
 manual:'La organización publica los emparejamientos antes de cada ronda. Cada victoria suma un punto. En caso de empate por el primer puesto se disputa una ronda de desempate entre los líderes.'}
 return [formats[f]||formats.manual,'Los rivales acuerdan hora y pista dentro de la jornada. Se aplica el tanteo habitual del deporte. El formato y la duración se acuerdan antes de empezar.','Ambas partes confirman el marcador en las 24 horas siguientes. Si hay discrepancias, resuelve la organización.','Tras 15 minutos de espera sin aviso, la organización puede dar el partido por perdido. Los aplazamientos requieren su autorización.'].join('\n')
}
const options110=[
 ['Modalidad','Individual','Parejas fijas'],
 ['Cruces','Por decisión del organizador','Todos contra todos','Sorteo por jornada'],
 ['Jornadas',...Array.from({length:52},(_,i)=>String(i+1))],
 ['Puntos por victoria','1','2','3','4','5','6','7','8','9','10'],
 ['Puntos por derrota','0','1','2','3','4','5','6','7','8','9'],
 ['Desempate','Ronda de desempate','Victorias entre los empatados y después sorteo público','Posición compartida'],
 ['Confirmación','En 24 horas','En 48 horas','Al terminar el partido']
]
function read110(value:string){
 const lines=value.split('\n')
 const fields=options110.map(([label,...opts],i)=>opts.find(x=>lines[i]===label+' · '+x))
 if(fields.some(x=>!x)||Number(fields[3])<=Number(fields[4])||lines[7]!=='Normas adicionales')return null
 return {fields:fields as string[],extra:lines.slice(8).join('\n')}
}
function text110(fields:string[],extra:string){
 return fields.map((x,i)=>options110[i][0]+' · '+x).join('\n')+'\nNormas adicionales\n'+extra
}
function Preview110({value}:{value:string}){
 const parsed=read110(value)
 if(!parsed)return <div style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{value}</div>
 return <div style={{display:'grid',gap:12,minWidth:0}}>
 <div style={{background:'linear-gradient(115deg,#101d36,#49203c)',padding:18,color:'white',borderRadius:15}}>
 <small style={{color:'#ffd4df'}}>LIGA PERSONALIZADA</small><div style={{fontWeight:800,fontSize:21,marginBlock:6}}>{parsed.fields[0]} · {parsed.fields[2]} {parsed.fields[2]==='1'?'jornada':'jornadas'}</div>
 {parsed.fields[1]}</div>
 <dl style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,165px),1fr))',gap:10,margin:0}}>
 {parsed.fields.slice(3).map((v,i)=><div key={i} style={{padding:14,background:'#f1f4fa',color:'#14233a',borderRadius:12}}><dt>{options110[i+3][0]}</dt><dd style={{margin:0,fontWeight:750,fontSize:i<2?24:15}}>{v}</dd></div>)}</dl>
 {parsed.extra.trim()&&<div style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{parsed.extra}</div>}</div>
}
function Manual110({sport,value,change}:{sport?:string;value:string|null;change:(v:string|null)=>void}){
 const base=standard27('manual'),parsed=value===null?null:read110(value)
 const [free,F]=useState(false),[notice,N]=useState('')
 const mode=value===null?0:parsed&&!free?1:2
 function apply(fields:string[],extra:string){
 const next=text110(fields,extra)
 if(next.length>6000){N('No cabe el texto completo. Acorta las normas antes de continuar.');return}
 N('');change(next);F(false)
 }
 function choose(i:number){
 if(i===mode)return
 N('')
 if(i===0){if(value!==null&&value!==base&&!window.confirm('¿Descartar los cambios y recuperar el reglamento estándar?'))return
 change(null);F(false);return}
 if(i===2){change(value??base);F(true);return}
 if(parsed){F(false);return}
 apply([sport==='padel'?'Parejas fijas':'Individual',options110[1][1],'3','1','0',options110[5][1],options110[6][1]],value===null||value===base?base.split('\n').slice(1).join('\n').replace('Ambas partes confirman el marcador en las 24 horas siguientes. ',''):value)
 }
 return <section className="rules27 manual110" style={{minWidth:0,display:'grid',gap:14}}>
 <style>{`.manual110 :is(button,select,textarea):focus-visible{outline:3px solid #1663b4;outline-offset:3px}.manual110 :is(textarea,select){width:100%;min-width:0;box-sizing:border-box;font:inherit;padding:10px;border:1px solid #bac5d7;background:white;color:#142340;border-radius:10px;min-height:44px}.manual110 label{display:grid;gap:6px;min-width:0;font-size:15px}`}</style>
 <strong style={{fontSize:20}}>Reglamento de tu liga</strong>
 <div role="group" aria-label="Tipo de reglamento" style={{display:'flex',gap:8,flexWrap:'wrap'}}>{['Estándar','Configuración guiada','Texto libre'].map((t,i)=><button type="button" key={t} aria-pressed={i===mode} onClick={()=>choose(i)} style={{minHeight:46,flex:'1 1 145px',whiteSpace:'normal',borderRadius:12,background:i===mode?'#a41032':'#eef2f8',color:i===mode?'white':'#152340'}}>{t}</button>)}</div>
 {mode===0&&<Preview110 value={base}/>}
 {mode===1&&parsed&&<>
 <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,200px),1fr))',gap:14}}>
 {options110.map(([label,...opts],i)=><label key={label}>{label}<select value={parsed.fields[i]} onChange={e=>{
 const fields=[...parsed.fields];fields[i]=e.target.value;apply(fields,parsed.extra)
 }}>{opts.map(x=><option key={x} disabled={(i===3&&+x<=+parsed.fields[4])||(i===4&&+x>=+parsed.fields[3])}>{x}</option>)}</select></label>)}</div>
 <label>Normas adicionales<textarea rows={5} value={parsed.extra} onChange={e=>apply(parsed.fields,e.target.value)}/></label>
 <details><summary style={{cursor:'pointer',paddingBlock:14}}>Vista previa para jugadores</summary><Preview110 value={value||''}/></details></>}
 {mode===2&&<label>Reglamento personalizado<textarea required rows={10} maxLength={6000} value={value||''} onChange={e=>{N('');change(e.target.value)}}/></label>}
 <div role="status">{notice|| (value!==null?value.length+' / 6000 caracteres':'')}</div>
 <small>Los jugadores podrán leer estas normas antes de unirse. Los puntos se calculan con las normas estándar o guiadas. Con texto libre solo se muestra el balance de partidos. El primer marcador bloquea el reglamento.</small>
 </section>
}
function Rules27({format,value,change,sport}:{sport?:string;format:string;value:string|null;change:(v:string|null)=>void}){
 if(format==='manual')return <Manual110 sport={sport} value={value} change={change}/>
 const base=standard27(format)
 return <section className="rules27"><h3>Reglamento de la liga</h3><div className="choice27">{['Estándar RACKETON','Personalizado'].map((t,i)=><button type="button" key={t} aria-pressed={i===Number(value!==null)} onClick={()=>{if(i)change(value??base);else if(value===null||value===base||confirm('¿Descartar tu texto y recuperar el estándar?'))change(null)}}>{t}</button>)}</div>{value===null?<ol>{base.split('\n').map(t=><li key={t}>{t}</li>)}</ol>:<><textarea aria-label="Reglamento personalizado" required maxLength={6000} rows={10} value={value} onChange={e=>change(e.target.value)}/><small>{value.trim()?value.length+' / 6000':'Escribe las normas para guardar.'}</small></>}<small>Los jugadores podrán leer estas normas antes de unirse. La puntuación se gestiona de forma manual.</small></section>
}
function Read27({data,save,expanded}:{expanded?:boolean;data:{format:string;sport?:string;custom_rules?:string|null};save?:(v:string|null)=>Promise<void>}){
 const [edit,E]=useState(false),[v,V]=useState<string|null>(null),[busy,B]=useState(false),[error,X]=useState('')
 return <details className="rules27" open={expanded}><summary style={expanded?{pointerEvents:"none",display:"block"}:undefined} onClick={expanded?e=>e.preventDefault():undefined}>Reglamento · {data.custom_rules?'Personalizado':'Estándar RACKETON'}</summary>{edit?<><Rules27 sport={data.sport} format={data.format} value={v} change={V}/>{error&&<p role="alert">{error}</p>}<button type="button" disabled={busy||!v?.trim()&&v!==null} style={action} onClick={async()=>{B(true);try{await save?.(v);E(false)}catch(e){X((e as Error).message)}finally{B(false)}}}>Guardar reglamento</button> <button type="button" disabled={busy} style={field} onClick={()=>E(false)}>Cancelar edición</button></>:<><div className="clauses28">{data.custom_rules?<Preview110 value={data.custom_rules}/>:standard27(data.format).split('\n').map((t,j)=><div key={j}><b>0{j+1}　{['Formato y clasificación','Horario y pista','Confirmación del resultado','Retrasos y aplazamientos'][j]}</b>{t}</div>)}</div>{save&&<button style={{...action,width:'auto'}} type="button" onClick={()=>{X('');V(data.custom_rules??null);E(true)}}>Editar reglamento</button>}</>}</details>
}
const css27=`
.rk27{--ink:#131b32;--red:#bd1234;overflow-wrap:anywhere}
.rk27 .wizardMain{max-width:980px;margin:auto}
.rk27 .wizardGrid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:16px}
.rk27 .wizardTile{border-radius:20px!important;background:linear-gradient(120deg,#121a30,#263454)!important;box-shadow:0 6px 16px #13213e14}
.rk27 .wizardTile.selected,.rk27 .hero27{background:repeating-linear-gradient(130deg,transparent 0 64px,#ffffff0d 65px 66px),linear-gradient(115deg,#10182c 32%,#621534 77%,#ba1236)!important}
.rk27 .wizardPick{padding:22px;gap:9px}.rk27 .wizardPick svg{color:#ffb5c3}
.rk27 .wizardForm{grid-template-columns:1fr 1fr;gap:16px;box-shadow:0 14px 40px #1f253010}
.rk27 .wizardForm>*{grid-column:1/-1;min-width:0;margin:0}
.rk27 .wizardForm>label:nth-of-type(-n+2){grid-column:auto}
.rk27 .wizardForm>.tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.rk27 label{display:grid;gap:6px;min-width:0;font-size:14px}
.rk27 input,.rk27 select,.rk27 textarea{width:100%;min-width:0;padding:12px!important;font:inherit;border:1px solid #d5dce7!important;border-radius:10px;background:#fafbfd!important;color:#18233a}
.rk27 .hero27{display:flex;align-items:center;justify-content:space-between;gap:18px;border-radius:20px;padding:clamp(20px,4vw,36px);color:white}
.rk27 .hero27 h2{color:white;margin:10px 0;font-size:clamp(25px,3vw,38px)}.rk27 .hero27 b{color:#ffb7c4;font-size:12px;text-transform:uppercase;letter-spacing:1.5px}
.rk27 .hero27>div:last-child{text-align:center;border-radius:16px;background:#ffffff16;padding:16px;font-size:13px}.rk27 .hero27 strong{font-size:30px}
.rk27 .leagueDetail:empty{display:none!important}.rk27 .leagueDetail{display:flex!important;flex-wrap:wrap;gap:12px}
.rk27 .rules27{padding:18px;background:white;border:1px solid #dce2ed;border-radius:16px;color:var(--ink);font-size:15px;min-width:0}
.rk27 .rules27 summary{cursor:pointer;font-weight:700;color:var(--red)}
.rk27 .rules27 h3{margin:0 0 14px}.rk27 .rules27 small{display:block;color:#54647a;margin:8px 0}
.rk27 .rules27 li{margin:9px 0;line-height:1.55}.rk27 .rules27 li::marker{font-weight:bold;color:var(--red)}
.rk27 .choice27{display:flex;gap:6px;background:#eef1f7;padding:5px;border-radius:14px;margin-bottom:12px}
.rk27 .choice27 button{flex:1;background:transparent;color:var(--ink);padding:12px 4px;cursor:pointer;border:none;border-radius:10px;font-weight:bold}
.rk27 .choice27 button[aria-pressed=true]{background:var(--ink);color:white}
.rk27 .team27 .line{border-top:1px solid #edf0f6;padding-top:12px;flex-wrap:wrap}
.rk27 .avatar27{display:grid;place-items:center;width:40px;height:40px;background:#ffe8ed;color:var(--red);border-radius:50%}
.rk27 .search27{display:grid;grid-template-columns:1fr minmax(100px,24%);gap:10px}
@media(max-width:640px){.rk27 .wizardGrid,.rk27 .wizardForm,.rk27 .wizardForm>.tiles{grid-template-columns:1fr!important}.rk27 .hero27{flex-wrap:wrap}.rk27 .rules27{padding:12px}.rk27 .wizardPick{min-height:0;padding:16px}.rk27 .wizardMain h1{font-size:26px}}`
const guides28:Record<string,string[]> = {
 box:['Para niveles distintos','Divide la liga en grupos. Dentro de cada grupo, todos se enfrentan una vez. Gana quien suma más puntos en su grupo.','12 jugadores en 3 grupos de 4. Cada uno juega 3 partidos.'],
 ladder:['Para horarios flexibles','Reta a alguien hasta tres puestos por encima. Si ganas, intercambiáis posiciones. El objetivo es acabar en el primer puesto.','Si vas 5.º y vences al 2.º, subes al 2.º puesto.'],
 points:['Para una temporada regular','Todos se enfrentan una vez. Cada victoria suma 3 puntos y cada derrota, 0. Al final gana quien más puntos tenga.','Con 8 participantes, cada uno juega 7 partidos. Ganar 5 suma 15 puntos.'],
 manual:['Para un formato propio','Tú decides los cruces de cada ronda y cómo se gana. Puedes partir de un punto por victoria o escribir otras reglas.','Organiza tres jornadas por sorteo y una final entre los dos mejores.']
}
function Diagram28({id}:{id:string}){
 return <svg viewBox="0 0 116 76" width="116" height="76" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5">
 {id==='box'?[0,1,2].map(n=><g key={n} transform={'translate('+(4+n*38)+' 12)'}><rect width="32" height="52" rx="8" opacity=".35"/>{[0,1,2,3].map(j=><circle key={j} cx={10+j%2*12} cy={17+Math.floor(j/2)*18} r="4" fill="currentColor"/>)}</g>):id==='ladder'?<><path d="M6 67H36V52H60V37H84V22H111" opacity=".55"/><path d="M9 49L72 8M51 7L73 7L68 28" strokeWidth="5" strokeLinecap="round"/></>:id==='points'?<>{[88,62,44].map((w,j)=><g key={w}><rect x="4" y={10+23*j} width={w} height="11" rx="5" fill="currentColor" opacity={1-j*.28}/><text x="114" y={20+23*j} textAnchor="end" fontSize="13" stroke="none" fontWeight="bold" fill="currentColor">{15-j*3}</text></g>)}</>:<>{[30,81,51].map((x,j)=><g key={x}><path d={'M8 '+(15+j*23)+'h100'}/><circle cx={x} cy={15+j*23} r="7" fill="white" strokeWidth="4"/></g>)}</>}
 </svg>
}
function Cover28({l}:{l:League}){
 const cap=l.max_participants,n=l.participants
 const date=(v?:string|null)=>v?new Date(v).toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric',timeZone:'Europe/Madrid'}):''
 return <div className="cover28">
 <svg viewBox="0 0 360 200" aria-hidden="true"><g transform="rotate(-27 180 100)" fill="none" stroke="white" strokeWidth="2"><rect x="33" y="23" width="294" height="154"/><path d="M33 42H327M33 158H327M180 23V177M97 42V158M263 42V158M97 100H263"/></g></svg>
 <div><em>{sportName(l.sport)}　 /　 {formatName(l.format)}</em><h2>{l.name}</h2><div className="facts28"><span>{statusName(l.status)}</span>{l.visibility==='public'?'Pública':l.visibility==='invite'?'Con código':'Privada'} · {l.role==='owner'?'Organizador':l.role==='admin'?'Administrador':l.member_status==='pending'?'Solicitud pendiente':'Participante'}</div>{(l.starts_at||l.ends_at)&&<div style={{marginTop:12}}>{l.starts_at?'Desde el '+date(l.starts_at):''}{l.ends_at?' hasta el '+date(l.ends_at):''}</div>}</div>
 <div className="meter28"><em>Participantes</em><div><b>{n}</b>{cap?' / '+cap:''}</div>{cap&&<><progress max={cap} value={n}/><div>{cap<=n?'Liga completa':cap-n===1?'1 plaza libre':(cap-n)+' plazas libres'}</div></>}</div></div>
}
const style28=`
.rk27.wizardScreen .wizardMain{max-width:1070px;gap:15px;padding-top:18px}
.rk27.wizardScreen .wizardTop{padding:12px max(16px,calc((100vw - 1030px)/2))}
.rk27 .pick28{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.rk27 .pick28 article{position:relative;background:white;border:1px solid #dfe3ec;border-radius:20px;box-shadow:0 6px 20px #121e3709;display:grid;grid-template-rows:1fr auto;overflow:hidden}
.rk27 .pick28 article.on28{border-color:#d31843;box-shadow:0 0 0 1px #d31843,0 6px 22px #bc093315}
.rk27 .pick28 button,.rk27 .tabs28 button,.rk27 .back28 button{font:inherit;text-align:left;background:none;border:none;cursor:pointer;color:#14213a;padding:0}
.rk27 .pick28 button:focus-visible{outline:3px solid #395fdb;outline-offset:-4px}
.rk27 .pick28 button:first-child{padding:19px 21px 12px;display:grid;align-content:start;gap:10px;width:100%}
.rk27 .pick28 svg{position:absolute;right:16px;top:10px;width:80px;height:53px;color:var(--tone)}
.rk27 .pick28 em,.rk27 .cover28 em{font:800 11px/1.3 inherit;font-family:inherit;font-weight:800;font-size:11px;font-style:normal;text-transform:uppercase;letter-spacing:1.2px;color:var(--tone,#ffb4c8)}
.rk27 .pick28 strong{font-size:21px;letter-spacing:-.6px}
.rk27 .pick28 strong,.rk27 .pick28 em{padding-right:80px}
.rk27 .explain28,.rk27 .example28{font-size:14px;line-height:1.45;color:#455065}
.rk27 .example28{background:#f3f6fa;padding:9px 11px;border-radius:9px;color:#243651;font-size:13px}
.rk27 .pick28 footer{padding:0 20px 15px;display:flex;align-items:center;justify-content:space-between;font-size:13px;font-weight:700;color:#78849a}
.rk27 .pick28 footer button,.rk27 .on28 footer{color:#bc1239}
.rk27 .pick28 article:hover{border-color:#cc294c}
.rk27 .cover28{position:relative;overflow:hidden;isolation:isolate;display:flex;align-items:center;justify-content:space-between;gap:20px;padding:28px 32px;border-radius:22px;background:linear-gradient(112deg,#0d1730 30%,#48132e 62%,#ca1036);color:white}
.rk27 .cover28 svg{position:absolute;right:5%;top:-20%;height:150%;opacity:.22;z-index:-1}
.rk27 .cover28 h2{color:white;font-size:clamp(28px,4vw,42px);letter-spacing:-1px;margin:9px 0 15px;line-height:1.12}
.rk27 .meter28{flex:none;padding:16px 21px;background:#120d24aa;border:1px solid #fff4;border-radius:16px;min-width:172px;font-size:14px}
.rk27 .meter28 b{font-size:31px;color:white}
.rk27 .meter28 progress{width:100%;height:6px;appearance:none;background:#fff3;border:none;border-radius:5px;overflow:hidden;margin:6px 0 9px}
.meter28 progress::-webkit-progress-bar{background:transparent}.meter28 progress::-webkit-progress-value{background:#ffb1b9}
.rk27 .facts28,.rk27 .tabs28{display:flex;gap:14px;align-items:center;flex-wrap:wrap;font-size:14px}
.rk27 .facts28 span{color:white;background:#ffffff20;border-radius:30px;padding:6px 12px}
.rk27 .tabs28{border-bottom:1px solid #d0d5df;gap:24px}
.rk27 .tabs28 button{font-weight:700;padding:10px 0 13px;border-bottom:3px solid transparent;color:#566077}
.rk27 .tabs28 button[aria-pressed=true]{color:#be123b;border-color:#be123b}
.rk27 .back28 button{color:#4b546b!important;padding:0!important;background:none!important;border:0!important;font-size:14px}
.rk27 .people28{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(345px,100%),1fr));gap:16px;align-items:start}
.rk27 .people28>div{box-shadow:0 5px 16px #13213e08;min-width:0}
.rk27 .people28 h3{display:flex;gap:10px;align-items:center;margin:0;font-size:18px;color:#152139}
.rk27 .people28 svg{color:#c01438}
.rk27 .people28 .line{justify-content:flex-start;align-items:center;gap:10px;flex-wrap:wrap}
.rk27 .people28 small{display:block;color:#54647a;font-size:13px;margin-top:4px}
.rk27 .people28 .avatar27{background:#15213a;color:white;width:44px;height:44px}
.rk27 .people28 .search27{grid-template-columns:minmax(0,1fr) auto}
.rk27 .people28 .search27 button{padding:10px 18px!important}
.rk27 .clauses28{display:grid;gap:12px;margin:16px 0}
.rk27 .clauses28>div{padding:14px 18px;background:#f6f7fb;line-height:1.6;border-radius:12px;white-space:pre-wrap}
.rk27 .clauses28 b{display:block;color:#ae1236;margin-bottom:4px}
@media(max-width:740px){.rk27 .pick28{grid-template-columns:1fr}.rk27 .cover28{padding:20px;flex-direction:column;align-items:stretch}.rk27 .meter28{padding:12px}.rk27 .meter28 b{font-size:22px}.rk27 .pick28 svg{width:58px}.rk27 .pick28 strong,.rk27 .pick28 em{padding-right:54px}.rk27 .wizardFooter{padding:10px;gap:6px;font-size:13px}.rk27 .tabs28{gap:16px}}
`

type Plan29={wins?:Wins30;ids:string[],team:number,pools:number,gap:number,date:string|null}
function rounds29(p:Plan29){
 const groups:string[][][]=Array.from({length:p.pools},()=>[])
 for(let i=0;i<p.ids.length;i+=p.team)groups[(i/p.team)%p.pools].push(p.ids.slice(i,i+p.team))
 const out:{a:string[],b:string[],group:number}[][]=[]
 groups.forEach((g,group)=>{
 if(g.length%2)g.push([])
 for(let j=0;j<g.length-1;j++){
 const row=out[j]??(out[j]=[])
 for(let i=0;i<g.length/2;i++){
 const a=g[i],b=g[g.length-i-1]
 row.push({a:a.length?a:b,b:a.length?b:a,group})
 }
 g.splice(1,0,g.pop()!)
 }
 })
 return out
}
type Wins30=Record<string,number>
const key30=(a:number,b:number)=>Math.min(a,b)+'-'+Math.max(a,b)
function table30(n:number,pools:number,w:Wins30){
 return Array.from({length:pools},(_,g)=>{
 const rows=Array.from({length:n},(_,i)=>({i,won:0,lost:0,h2h:0,pos:0})).filter(x=>x.i%pools===g)
 for(const x of rows)for(const y of rows){
 const win=w[key30(x.i,y.i)]
 if(x.i!==y.i&&win!==undefined){if(win===x.i)x.won++;else if(win===y.i)x.lost++}
 }
 for(const x of rows)for(const y of rows)if(x.won===y.won&&w[key30(x.i,y.i)]===x.i)x.h2h++
 rows.sort((a,b)=>b.won-a.won||b.h2h-a.h2h)
 rows.forEach((x,i)=>{const prev=rows[i-1];x.pos=prev&&prev.won===x.won&&prev.h2h===x.h2h?prev.pos:i+1})
 return rows
 })
}
const css30=`
.rk27 .nav30{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.rk27 .nav30 button{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;cursor:pointer;background:white;color:#1b2944;border:1px solid #dce1ec;box-shadow:0 3px 7px #12203a09;border-radius:14px;padding:17px 4px;font-size:14px;font-weight:750}
.rk27 .nav30 button svg{color:#bc1239}
.rk27 .nav30 button:hover{border-color:#be163a}
.rk27 .nav30 button[aria-pressed=true]{background:#c91038;color:white;border-color:#c91038}
.rk27 .nav30 button[aria-pressed=true] svg{color:white}
.rk27 .nav30 sup{font-size:12px;background:#8195b526;padding:3px 7px;border-radius:9px}
.rk27 .nav30 button[aria-pressed=true] sup{background:#ffffff33}
.rk27 .cal29{container-type:inline-size}
.cal29 .stats30{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.cal29 .stats30 span{display:grid;gap:4px;padding:14px;background:#f2f5fa;color:#51627a;border-radius:14px;font-size:13px}
.cal29 .stats30 b{font-size:24px;color:#152341}
.cal29 .stats30 span:last-child{background:#fff1f4;color:#a71034}
.cal29 .stats30 span:last-child b{color:inherit}
.cal29 .strip30{display:flex;gap:7px;overflow:auto;min-width:0;padding:4px 0}
.cal29 .strip30 button{flex:none;padding:10px 15px}
.cal29 .strip30 button[aria-pressed=true]{background:#162441;color:white;border-color:#162441}
.cal29 .day30{background:linear-gradient(115deg,#11213e 40%,#551b39 82%,#a9163c);color:white;display:flex;align-items:center;gap:12px;padding:18px;border-radius:16px}
.cal29 .day30 b{display:block;font-size:19px;margin-bottom:4px}
.cal29 .day30 small{color:#ffe0e8}
.cal29 .grid30{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(345px,100%),1fr));gap:12px}
.cal29 .fixture30{border:1px solid #dde4ee;border-radius:16px;padding:16px;box-shadow:0 4px 14px #18325c09;display:grid;gap:14px;align-content:start}
.cal29 .fixture30 header{display:flex;justify-content:space-between;align-items:center;gap:8px;color:#52637c;font-size:12px;font-weight:700}
.cal29 .fixture30 header span{background:#eef2f8;padding:5px 9px;border-radius:15px}
.cal29 .fixture30 header span.done30{background:#dff6ec;color:#10624d}
.cal29 .duel30{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;text-align:center}
.cal29 .duel30 strong{display:grid;justify-items:center;gap:8px;font-size:15px;color:#13213c}
.cal29 .duel30 i{font-style:normal;font-size:13px;border-radius:50%;display:grid;place-items:center;width:42px;height:42px;background:#162443;color:white}
.cal29 .duel30 strong:last-child i{background:#bf1439}
.cal29 .duel30 small{color:#8a96aa;font-weight:800}
.cal29 .result30{display:flex;gap:6px;flex-wrap:wrap}
.cal29 .result30 button{flex:1;font-size:13px;padding:10px 6px}
.cal29 .result30 button:hover{background:#fff2f5;color:#bb143a}
.cal29 .row30{display:grid;grid-template-columns:35px minmax(0,1fr) repeat(4,minmax(30px,8%));align-items:center;text-align:center;border-bottom:1px solid #e6ebf2;padding:13px 6px;color:#42526a;font-size:14px}
.cal29 .row30 strong{text-align:left;color:#142340}.cal29 .row30 b{color:#b30e35}
.cal29 .head30{background:#162443;color:white;border-radius:10px;font-weight:bold;font-size:12px}
.cal29 .head30 strong{color:white}.cal29 .lead30{background:#fff3f6}
.cal29 .fields29{background:#f4f6fb;padding:14px;border-radius:14px}
@media(max-width:850px){.rk27 .nav30{grid-template-columns:1fr 1fr;gap:7px}.rk27 .nav30 button{font-size:13px;padding:13px 2px;gap:5px}.rk27 .cal29{padding:12px!important}}
@container(max-width:450px){.cal29 .stats30 span{padding:9px;font-size:11px}.cal29 .row30{font-size:12px;grid-template-columns:24px minmax(0,1fr) repeat(4,26px)}}
`
type Event33={id:string;pair:string;actor:string;name:string;stage:string;score:string|null;action:string;at:string;reason:string|null;archived:boolean;winner:number|null}
type Data33={events:Event33[];plan:Plan29|null}
const verbs33:Record<string,string>={submit:'Enviado',accept:'Confirmado',challenge:'Reclamado',resolve:'Resuelto',void:'Anulado',withdraw:'Retirado'}
function useScores33(id?:string){
 const [data,set]=useState<Data33>(),[err,X]=useState(''),[busy,B]=useState(false)
 const seq=useRef(0),lock=useRef(false)
 async function run(q?:object){
 if(!id||!supabase||lock.current)return false
 const i=++seq.current
 if(q){lock.current=true;B(true)}
 try{
 const r=await supabase.rpc('rk_score33',{p_id:id,q:q||{}})
 if(r.error)throw Error(r.error.message)
 if(i===seq.current){set(r.data as Data33);if(q)X('')}
 return true
 }catch(e){if(i===seq.current)X((e as Error).message);return false}
 finally{if(q){lock.current=false;B(false)}}
 }
 useEffect(()=>{if(!id)return;void run();const sync=()=>void run();window.addEventListener('rk35change',sync);const t=setInterval(sync,10000);return()=>{seq.current++;clearInterval(t);window.removeEventListener('rk35change',sync)}},[id])
 return {data,err,busy,run,clear:()=>X('')}
}
type Scores33=ReturnType<typeof useScores33>
const styles35=`
.board35,.board35 *,.alerts35,.alerts35 *{box-sizing:border-box;min-width:0}
.board35{border-radius:16px;background:linear-gradient(120deg,#101932,#212c47);color:white;padding:15px;box-shadow:0 6px 16px #13213a17;container-type:inline-size}
.board35 .top35{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;letter-spacing:1px;color:#cad2e7;text-transform:uppercase;font-weight:800;margin-bottom:12px}
.board35 .top35 span{color:white;border-left:4px solid #fe315e;padding-left:7px}
.board35 .line35{display:grid;align-items:center;gap:6px;grid-template-columns:minmax(0,1fr) repeat(var(--cols35),minmax(29px,42px)) 34px;padding:7px 0}
.board35 .line35+.line35{border-top:1px solid #ffffff20}
.board35 .line35 span{font-size:14px;font-weight:700;overflow-wrap:anywhere;line-height:1.35}
.board35 .line35 em{font:700 11px system-ui;color:#c7cfe3;text-align:center}
.board35 .cell35,.board35 .sum35,.rk27 .board35 .line35 input{background:#ffffff12;border:1px solid transparent;border-radius:8px;font:bold 18px/38px system-ui;text-align:center;color:#e1e6f4;font-variant-numeric:tabular-nums}
.board35 .cell35.won35{background:#fff;color:#152341}
.board35 .sum35{background:#c91038;color:white}
.rk27 .board35 .line35 input{min-width:0!important;width:100%!important;padding:0!important;height:40px!important;background:#fff!important;color:#17233a!important}
.rk27 .board35 .line35 input:focus{outline:3px solid #f33260}
.board35 .scoreEnd35{font-size:12px;padding-top:10px;color:#d0d9eb}
@container(max-width:360px){.board35 .line35{grid-template-columns:repeat(var(--cols35),minmax(0,1fr)) 34px;gap:5px}.board35 .line35 span{grid-column:1/-1}.board35 .line35 span:empty{display:none}}
.alerts35{margin:0 0 16px}
.alerts35 button{cursor:pointer;border:none;font-weight:750;border-radius:12px;padding:12px 16px;font-size:14px;min-height:44px}
.alerts35 .pill35{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;width:100%;text-align:left;background:#fff1f4;color:#9e0d30;border:1px solid #ffced9}
.alerts35 .pill35 span{display:flex;align-items:center;gap:9px}
.alerts35 .pill35 b{background:#c91038;color:white;border-radius:25px;padding:4px 10px}
.alerts35 .body35{padding:16px;background:#fff;border-radius:16px;box-shadow:0 8px 26px #18274512;display:grid;gap:12px;margin-top:8px}
.alerts35 .body35 h3{margin:0;font-size:18px;color:#131c32}
.alerts35 .choices35{display:flex;flex-wrap:wrap;gap:8px}
.alerts35 .choices35 button{flex:auto;color:#9b1032;background:#fff1f4}
.alerts35 .choices35 .ok35{background:#08775e;color:white}
.alerts35 .body35 textarea{border:1px solid #ced5e1;padding:12px;border-radius:10px;width:100%;font:inherit}
.alerts35 [role=alert],.alerts35 [role=status]{padding:12px;background:white;color:#94203b}
.alerts35 [role=status]{color:#05614b}
`
function Board35({names,rows,change,caption}:{names:string[];rows:string[][];change?:(i:number,j:number,v:string)=>void;caption:string}){
 const total=[0,0]
 for(const [a,b] of rows)if(a&&b&&+a!==+b)total[+a>+b?0:1]++
 return <div className="board35" style={{'--cols35':rows.length} as React.CSSProperties}><style>{styles35}</style>
 <div className="top35"><span>RACKETON</span>{caption}</div>
 <div className="line35"><span/>{rows.map((_,i)=><em key={i}>P{i+1}</em>)}<em>Total</em></div>
 {names.map((n,j)=><div className="line35" key={j}><span>{n}</span>{rows.map((r,i)=>change?<input key={i} inputMode="numeric" placeholder="–" maxLength={2} aria-label={n+' parcial '+(i+1)} value={r[j]} onFocus={e=>e.target.select()} onChange={e=>change(i,j,e.target.value.replace(/\D/g,''))}/>:<div key={i} className={'cell35 '+(+r[j]>+r[1-j]?'won35':'')}>{r[j]}</div>)}<div className="sum35">{total[j]}</div></div>)}
 <div className="scoreEnd35">Total de parciales ganados{change?' · Vista previa':''}</div></div>
}
type Pending35={id:string;league:string;plan:Plan29;name:string;sport:string;home:string;away:string;score:string;a:number;b:number;at:string}
function Review35({row,done,refresh}:{row:Pending35;done:(id:string,n:string)=>void;refresh:()=>void}){
 const [reject,R]=useState(false),[note,N]=useState(''),[busy,B]=useState(false),[err,X]=useState('')
 async function submit(){
 if(!supabase||busy||reject&&!note.trim())return
 if(!reject&&!window.confirm('¿Confirmas el marcador '+row.score+' de '+row.name+'?'))return
 B(true);X('')
 try{
 const {error}=await supabase.rpc('rk_score33',{p_id:row.league,q:{op:reject?'challenge':'accept',a:row.a,b:row.b,plan:row.plan,previous:row.id,reason:reject?note.trim():''}})
 if(error)throw Error(error.message)
 done(row.id,reject?'Reclamación enviada al organizador. El resultado queda sin puntuar.':'Resultado confirmado. Clasificación actualizada.')
 window.dispatchEvent(new Event('rk35change'))
 }catch(e){X((e as Error).message);refresh()}finally{B(false)}
 }
 return <div className="body35"><h3>{row.name} · {sportName(row.sport)}</h3>
 <Board35 names={[row.home,row.away]} rows={row.score.split(' ').map(v=>v.split('-'))} caption="Por confirmar"/>
 {reject&&<textarea value={note} rows={2} autoFocus placeholder="¿Qué dato hay que corregir?" aria-label="Motivo de la reclamación" maxLength={400} onChange={e=>N(e.target.value)}/>}
 {err&&<div role="alert">{err}</div>}
 <div className="choices35"><button type="button" className="ok35" disabled={busy||reject&&!note.trim()} onClick={submit}>{reject?'Enviar reclamación':'✓ Confirmar resultado'}</button>
 <button type="button" disabled={busy} onClick={()=>R(!reject)}>{reject?'Volver':'Rechazar y reclamar'}</button></div></div>
}
const inviteStyle361=`
.iv361{container-type:inline-size;min-width:0;background:white;color:#131d33;border:1px solid #dfe4ed;border-radius:19px;overflow:hidden;box-shadow:0 6px 21px #101f3810;margin:12px 0;text-align:left;overflow-wrap:anywhere}
.iv361 *{box-sizing:border-box}
.iv361 .hero361{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(112deg,#10192e 38%,#34203b 73%,#ab1236);color:white;padding:22px}
.hero361:after{content:'';position:absolute;z-index:-1;right:-34px;top:3%;width:174px;height:90px;transform:rotate(-29deg);opacity:.19;border:2px solid white;background:linear-gradient(90deg,transparent 49%,white 49% 50%,transparent 50%),linear-gradient(transparent 11%,white 11% 13%,transparent 13% 87%,white 87% 89%,transparent 89%)}
.iv361 .ey361,.iv361 .row361,.iv361 .btn361,.iv361 .line361{display:flex;align-items:center;gap:9px}
.iv361 .ey361{font:bold 11px/1.5 system-ui;letter-spacing:1.55px;text-transform:uppercase;color:#ffbecd}
.iv361 .name361{font:800 clamp(21px,5cqi,28px)/1.15 system-ui;letter-spacing:-.6px;margin:9px 0 6px;color:white}
.iv361 .meta361{font-size:14px;line-height:1.5;color:#e5e9f4}
.iv361 .pad361{padding:18px;display:grid;gap:14px;grid-template-columns:minmax(0,1fr)}
.iv361 .line361{padding:13px 0;border-top:1px solid #edf0f5;flex-wrap:wrap;font-size:14px}
.iv361 .who361{flex:1;min-width:90px;display:grid;gap:4px}
.iv361 .mut361{font-size:13px;color:#59677c}
.iv361 .avatar361{border-radius:50%;background:#eef1fa;color:#293d73;display:grid;place-items:center;width:42px;height:42px;font-weight:800}
.iv361 button.btn361{justify-content:center;min-height:44px;width:auto;border-radius:12px;padding:10px 16px;cursor:pointer;background:white;border:1px solid #d8deea;color:#35425b;font:bold 14px system-ui}
.iv361 button.hot361{background:#c61033;color:white;border-color:#c61033}
.iv361 button.btn361:hover{filter:brightness(.94)}
.iv361 button.btn361:disabled{opacity:.55;cursor:wait}
.iv361 .find361{display:flex;align-items:center;gap:9px;flex:1;min-width:0;padding:0 12px;border:1px solid #dce1ea;border-radius:12px;background:#f7f9fc;color:#62718b}
.iv361 .find361:focus-within{outline:2px solid #c61033}
.iv361 .find361 input{background:none;border:none;box-shadow:none;padding:0;outline:none;height:46px;font-size:16px;min-width:0;width:100%;color:#182139}
.iv361 .pill361{display:inline-flex;align-items:center;gap:6px;border-radius:20px;padding:6px 10px;background:#edf2fa;color:#38496a;font:bold 12px system-ui}
.iv361 .waiting361{background:#fff4db;color:#805000}
.iv361 .yes361{background:#ddf7eb;color:#08634b}
.iv361 .reply361{border-top:1px dashed #cdd6e4;padding-top:16px;flex-wrap:wrap}
.iv361 .reply361 .hot361{flex:1}
@container(max-width:390px){.iv361 .pad361,.iv361 .hero361{padding:14px}.iv361 button.btn361{padding:9px 11px;font-size:13px}.iv361 .sent361 .who361{min-width:calc(100% - 56px)}.iv361 .sent361 button{margin-left:auto}}
`
function Avatar361({name}:{name:string}){
 return <span aria-hidden className="avatar361">{name.trim().split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase()}</span>
}
function Invite361({title,sport,format,custom_rules,detail,busy,respond,error}:{title:string;sport?:string;format?:string;custom_rules?:string|null;detail?:string;busy:boolean;respond:(v:boolean)=>void;error?:string}){
 return <article className="iv361"><style>{inviteStyle361}</style>
 <div className="hero361"><div className="ey361"><Trophy size={17}/>Invitación a liga</div>
 <div role="heading" aria-level={3} className="name361">{title}</div>
 <div className="meta361">{[sport&&sportName(sport),format&&formatName(format),detail].filter(Boolean).join(' · ')}</div></div>
 <div className="pad361"><div><span className="pill361 waiting361"><Clock361 size={14}/>Pendiente de tu respuesta</span></div>
 {format&&<Read27 data={{format,custom_rules}}/>}
 {error&&<div role="alert">{error}</div>}
 <div className="row361 reply361"><button type="button" className="btn361 hot361" disabled={busy} onClick={()=>respond(true)}><Check361 size={17}/>Aceptar invitación</button><button type="button" className="btn361" disabled={busy} onClick={()=>respond(false)}>Rechazar</button></div></div></article>
}

type Task36={type:'time'|'league'|'partner'|'join'|'tennis'|'double'|'game';id:string;league?:string;title:string;detail:string;sport?:string;date?:string;place?:string;format?:string;custom_rules?:string;rev?:number;a?:number;b?:number}
type Extra36={my_tennis_challenges?:{id:string;status:string;challenged_id:string;challenger_name:string;proposed_at?:string;location:string}[];my_doubles_107?:{id:string;sport:string;status:string;players:{user_id:string;accepted:boolean|null;name:string}[];location:string;proposed_at?:string}[];rk_list08?:{id:string;sport:string;state:string;yes_ids:string[];players:string[];names:string[];venue:string;starts:string}[]}
function tasks36(items:Task36[],extra:Extra36,user:string){
 const list=items.slice()
 for(const t of extra.my_tennis_challenges||[])if(t.status==='pending'&&t.challenged_id===user)list.push({type:'tennis',id:t.id,title:'Tenis',detail:t.challenger_name,place:t.location,date:t.proposed_at})
 for(const d of extra.my_doubles_107||[])if(d.status==='invited'&&d.players.some(p=>p.user_id===user&&p.accepted===null))list.push({type:'double',id:d.id,title:d.sport,detail:d.players.map(p=>p.name).join(' · '),place:d.location,date:d.proposed_at})
 for(const g of extra.rk_list08||[])if(g.state==='pending'&&g.players.includes(user)&&!g.yes_ids.includes(user))list.push({type:'game',id:g.id,title:g.sport,detail:g.names.join(' · '),date:g.starts,place:g.venue})
 return list
}
const labels36={time:'Propuesta de horario',league:'Invitación a liga',partner:'Solicitud de pareja',join:'Solicitud de acceso',tennis:'Desafío',double:'Desafío de dobles',game:'Desafío'}
function request36(t:Task36,yes:boolean):[string,Record<string,unknown>]{
 switch(t.type){
 case 'time':return ['rk_match31',{op:yes?'accept':'reject',q:{league:t.league,id:t.id,a:t.a,b:t.b,rev:t.rev}}]
 case 'league':return ['rk_leagues26',{op:'respond',args:{p_invitation_id:t.id,p_accept:yes}}]
 case 'join':return ['rk_leagues26',{op:'manage',args:{p_league_id:t.league,p_player_id:t.id,p_action:yes?'approve':'reject'}}]
 case 'partner':return ['racketon_confirm_partner_135',{p_entry_id:t.id,p_accept:yes}]
 case 'tennis':return ['respond_tennis_challenge',{p_challenge_id:t.id,p_action:yes?'accepted':'declined'}]
 case 'double':return ['respond_doubles_107',{p_match:t.id,p_accept:yes}]
 case 'game':return ['rk_reply08',{p_id:t.id,p_action:yes?'accept':'decline'}]
 }
}
const id36=(t:Task36)=>[t.type,t.league,t.id,t.rev].join(':')
function TaskCard36({t,finish,refresh}:{t:Task36;finish:(s:string)=>void;refresh:()=>void}){
 const [busy,B]=useState(false),[err,X]=useState('')
 async function respond(yes:boolean){
 if(!supabase||busy)return
 if(!yes&&!confirm('¿Rechazar esta solicitud de '+t.title+'?'))return
 if(yes&&t.type==='join'&&!confirm('¿Admitir a '+t.detail+'? Si hay un calendario publicado, habrá que generarlo de nuevo.'))return
 B(true);X('')
 try{
 const [name,args]=request36(t,yes)
 const {data,error}=await supabase.rpc(name,args)
 if(error)throw Error(error.message)
 finish(!yes?'Solicitud rechazada.':t.type==='time'?data?.state==='confirmed'?'Partido confirmado en Mi agenda. La pista se reserva aparte.':'Has aceptado. Faltan respuestas del resto de jugadores.':'Has aceptado · '+t.title)
 }catch(e){X((e as Error).message);refresh()}finally{B(false)}
 }
 if(t.type==='league')return <Invite361 {...t} busy={busy} respond={respond} error={err}/>
 return <article className="body35"><div className="tag36">{labels36[t.type]}{t.sport?' · '+sportName(t.sport):''}</div>
 <h3>{t.title}</h3>{t.detail&&<span>{t.detail}</span>}
 {t.date&&<b>{new Date(t.date).toLocaleString('es-ES',{dateStyle:'medium',timeStyle:'short',timeZone:'Europe/Madrid'})} · Madrid</b>}
 {t.place&&<span>{t.place}</span>}

 {t.type==='time'&&<small>La hora se confirma cuando todos aceptan. La reserva de pista se gestiona aparte.</small>}
 {err&&<div role="alert">{err}</div>}
 <div className="choices35"><button type="button" className="ok35" disabled={busy} onClick={()=>respond(true)}>✓ Aceptar</button><button type="button" disabled={busy} onClick={()=>respond(false)}>Rechazar</button></div></article>
}
export function Pending35Alert({onCount,reviewing}:{onCount:(n:number)=>void;reviewing:boolean}){
 const [rows,S]=useState<Pending35[]>([]),[tasks,T]=useState<Task36[]>([]),[open,O]=useState(false),[msg,M]=useState(''),[error,X]=useState(''),seq=useRef(0)
 const load=useCallback(async()=>{
 if(!lab26||!supabase||document.hidden)return
 const id=++seq.current
 try{const r=await supabase.rpc('rk_pending36');if(r.error)throw Error(r.error.message)
 if(id===seq.current){const d=r.data;S(d.scores||[]);T(tasks36(d.items||[],d.extras||{},d.user));X(Object.values(d.extras||{}).includes(null)?'Algunos desafíos no se han podido consultar.':'')}}
 catch{if(id===seq.current)X('No se pudieron consultar todos los avisos.')}
 },[])
 useEffect(()=>{if(!lab26)return;void load();const t=setInterval(load,20000);window.addEventListener('focus',load);window.addEventListener('rk35change',load);return()=>{seq.current++;clearInterval(t);window.removeEventListener('focus',load);window.removeEventListener('rk35change',load)}},[load])
 useEffect(()=>{if(msg){const t=setTimeout(()=>M(''),5500);return()=>clearTimeout(t)}},[msg])
 const count=rows.length+tasks.length
 useEffect(()=>{onCount(count);O(reviewing&&count>0)},[count,reviewing,onCount])
 if(!count&&!msg&&!error)return null
 const summary=Array.from(new Set([...(rows.length?['Resultados']:[]),...tasks.map(t=>labels36[t.type])])).join(' · ')
 return <section className="alerts35" aria-label="Acciones pendientes"><style>{styles35+`
 .alerts35 .pill35{background:linear-gradient(115deg,#121c35,#30203b);color:white;border:0;border-radius:17px;padding:16px 20px;box-shadow:0 6px 16px #17213916}
 .alerts35 .pill35 b{font-size:18px;min-width:36px;text-align:center;padding:6px 10px}
 .alerts35 .pill35 small{display:block;color:#dde2f2;font-weight:450;margin-top:3px}
 .alerts35 .pill35 i{font-style:normal;background:#ffffff18;padding:9px 14px;border-radius:20px}
 .alerts35 .cards36{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(345px,100%),1fr));gap:10px;align-items:start}
 .alerts35 .tag36{font-size:12px;font-weight:800;letter-spacing:1px;color:#b31038;text-transform:uppercase}
 .alerts35 .body35{border:1px solid #e4e6ed;overflow-wrap:anywhere}
 .alerts35 .body35 details summary{cursor:pointer;color:#a71035;font-weight:bold}
 .alerts35 .body35 details p{white-space:pre-wrap}
 `}</style>
 {error&&<div role="alert">{error} <button type="button" onClick={()=>void load()}>Reintentar</button></div>}
 {msg&&<div role="status">{msg}</div>}
 {!!count&&<><button type="button" className="pill35" aria-expanded={open} onClick={()=>{O(!open);if(!open)void load()}}><span><b>{count}</b><span style={{display:'block'}}>{count===1?'Una acción pendiente':'Acciones pendientes'}<small>{summary}</small></span></span><i>{open?'Ocultar ↑':'Revisar ahora →'}</i></button>
 {open&&<div className="cards36">{rows.map(row=><Review35 key={row.id} row={row} refresh={load} done={(id,n)=>{seq.current++;S(old=>old.filter(x=>x.id!==id));M(n)}}/>)}
 {tasks.map(t=><TaskCard36 key={id36(t)} t={t} refresh={load} finish={s=>{seq.current++;T(old=>old.filter(x=>id36(x)!==id36(t)));M(s);window.dispatchEvent(new Event('rk35change'));window.dispatchEvent(new Event('rk36updated'))}}/>)}</div>}</>}
 </section>
}
function Score33({p,x,y,side,sport,owner,results}:{p:Plan29;x:number;y:number;side:(a:string[])=>string;sport:string;owner:boolean;results:Scores33}){
 const {user}=useContext(Context31)
 const a=Math.min(x,y),b=Math.max(x,y),key=key30(a,b)
 const v=results.data?.events.find(z=>!z.archived&&z.pair===key)
 const me=Math.floor(p.ids.indexOf(user)/p.team),other=v&&Math.floor(p.ids.indexOf(v.actor)/p.team)!==me
 const player=me===a||me===b
 const team=(i:number)=>side(p.ids.slice(i*p.team,(i+1)*p.team))
 const sets=['tennis','beach_tennis','padel'].includes(sport)
 const [best,F]=useState(['table_tennis','squash'].includes(sport)?5:3),[scores,S]=useState<string[][]>(Array.from({length:5},()=>['',''])),[note,N]=useState(''),[edit,E]=useState(false)
 const legacy=p.wins?.[key]!==undefined&&!v
 const blocked=results.busy||!results.data
 async function send(op:string){
 if(blocked)return
 const score=scores.slice(0,best).map(row=>row[0]||row[1]?row.join('-'):'').join(' ').trim()
 if(['accept','resolve','void','withdraw'].includes(op)&&!confirm(({accept:'¿Confirmas este marcador?',resolve:'¿Aplicar este marcador a la clasificación?',void:'¿Anular este resultado?',withdraw:'¿Retirar el marcador enviado?'} as Record<string,string>)[op]))return
 if(await results.run({op,score,reason:note.trim(),previous:v?.id??null,plan:p,a,b,best})){window.dispatchEvent(new Event('rk35change'));E(false);N('')}
 }
 const dispute=v?.stage==='disputed',pending=v?.stage==='pending',free=!legacy&&(!v||v.stage==='void')
 const explain=<textarea value={note} rows={2} maxLength={400} aria-label="Motivo" placeholder="Motivo de la reclamación o decisión" onChange={e=>N(e.target.value)}/>
 return <section className="sc33">
 {v&&v.stage!=='void'&&<><b>{verbs33[v.action]} · {v.name}</b> {v.score&&<Board35 names={[team(a),team(b)]} rows={v.score.split(' ').map(z=>z.split('-'))} caption={pending?'Por confirmar':dispute?'En revisión':'Confirmado'}/>}{v.reason&&<small>{v.reason}</small>}</>}
 {legacy&&<small>Victoria anterior sin marcador detallado</small>}
 {pending&&player&&other&&<><button className="primary29" disabled={blocked} onClick={()=>send('accept')}>Confirmar marcador</button>{explain}<button disabled={blocked||!note.trim()} onClick={()=>send('challenge')}>Reclamar resultado</button></>}
 {pending&&v?.actor===user&&<button disabled={blocked} onClick={()=>send('withdraw')}>Retirar envío</button>}
 {((free&&player)||(owner&&dispute))&&<button className="primary29" disabled={blocked} onClick={()=>E(!edit)}>{edit?'Cerrar editor':dispute?'Resolver reclamación':'Introducir resultado'}</button>}
 {edit&&<><label>Formato<select value={best} onChange={e=>F(+e.target.value)}>{[1,3,5].map(i=><option key={i} value={i}>{i===1?'Un parcial':'Al mejor de '+i}</option>)}</select></label>
 <small>{sets?'Sets a 6 juegos. Al mejor de 3 se admite desempate final a 10.':sport==='badminton'?'Juegos a 21, máximo 30.':'Juegos a 11 con dos de ventaja.'} Deja vacías las columnas que no se jugaron.</small>
 <Board35 names={[team(a),team(b)]} rows={scores.slice(0,best)} caption="Nuevo marcador" change={(i,j,val)=>S(scores.map((r,h)=>h===i?r.map((z,k)=>k===j?val:z):r))}/>
 {!dispute&&<button disabled={blocked} onClick={()=>send('submit')}>Enviar al rival</button>}</>}
 {owner&&!free&&!(pending&&player&&other)&&<details open={dispute&&edit}><summary>Gestión del organizador</summary>{explain}
 {dispute&&edit&&<button className="primary29" disabled={blocked||!note.trim()} onClick={()=>send('resolve')}>Confirmar resolución</button>}
 <button disabled={blocked||!note.trim()} onClick={()=>send('void')}>Anular resultado</button></details>}
 </section>
}
function summary97(p:Plan29,events:Event33[]){
 const latest=new Map<string,Event33>()
 for(const e of events)if(!e.archived&&!latest.has(e.pair))latest.set(e.pair,e)
 const indices=new Map(p.ids.map((id,i)=>[id,Math.floor(i/p.team)]))
 const games=rounds29(p).flatMap((day,j)=>day.filter(f=>f.b.length).map(f=>{
 const a=indices.get(f.a[0])!,b=indices.get(f.b[0])!,key=key30(a,b),e=latest.get(key),win=p.wins?.[key]
 const state=e?.stage==='disputed'?'Reclamados':e?.stage==='pending'?'Por confirmar':win===a||win===b?'Confirmados':'Sin resultado'
 return {...f,j,key,state}
 }))
 const ties=table30(p.ids.length/p.team,p.pools,p.wins||{}).flatMap((rows,i)=>rows.filter(r=>r.pos===1&&r.won>0).length>1?[i+1]:[])
 return {games,ties}
}
function Season97({p,events,side,owner,custom,jump}:{p:Plan29;events:Event33[];side:(a:string[])=>string;owner:boolean;custom:boolean;jump?:(j:number,key:string)=>void}){
 const {games,ties}=summary97(p,events)
 const [choice,select]=useState('')
 const groups=['Reclamados','Por confirmar','Sin resultado','Confirmados']
 const count=(s:string)=>games.filter(g=>g.state===s).length
 const current=choice||groups.find(count)||groups[0]
 const complete=games.length>0&&count('Confirmados')===games.length
 return <section aria-label="Estado de la temporada" className="season97">
 <style>{`.cal29 .season97{display:grid;gap:14px;background:#111e35;color:white;border-radius:18px;padding:clamp(12px,3vw,24px);margin:14px 0;min-width:0}
 .cal29 .season97 .tiles97{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,125px),1fr));gap:8px}
 .cal29 .season97 button{font:inherit;text-align:left;overflow-wrap:anywhere;min-height:44px;padding:11px;color:#15223c}
 .cal29 .tiles97 button{background:#243651;color:white;border:1px solid #536781;font-size:13px}
 .cal29 .tiles97 button[aria-pressed=true]{background:white;color:#981235;box-shadow:inset 0 -4px #ed315b}
 .cal29 .tiles97 b{display:block;font-size:24px;color:inherit}
 .cal29 .season97 button:focus-visible,.cal29 article.fixture30:focus{outline:3px solid #fdaf38;outline-offset:3px}
 .cal29 .season97 .list97{display:grid;gap:7px;max-height:270px;overflow:auto;padding:6px;overflow-wrap:anywhere}
 .cal29 .season97 .list97 button{display:grid;gap:4px;width:100%}
 .cal29 .season97 small{color:#dbe5f6;line-height:1.55}`}</style>
 <div><small>LIGA · TEMPORADA</small><div style={{fontWeight:800,fontSize:21}}>{complete?'Todos los partidos confirmados':'Seguimiento de partidos'}</div></div>
 <div className="tiles97">{groups.map(s=><button type="button" key={s} aria-pressed={current===s} onClick={()=>select(s)}><b>{count(s)}</b>{s}</button>)}</div>
 {complete&&<small>{ties.length?'Primer puesto compartido en '+(p.pools>1?'los grupos '+ties.join(', '):'la liga')+'. Consulta el reglamento. ':''}{custom?'Revisa las reglas personalizadas. ':''}La temporada sigue sin cerrarse automáticamente.</small>}
 <small role="status">{!count(current)?'No hay partidos en este apartado.':current==='Reclamados'?(owner?'Abre el partido para revisar el motivo y resolver la reclamación.':'La organización debe revisar el marcador.'):current==='Por confirmar'?'La parte rival debe confirmar el marcador o reclamarlo.':current==='Sin resultado'?'Falta registrar un marcador válido.':'Partidos que cuentan para la clasificación.'}</small>
 {!!count(current)&&<div className="list97">{games.filter(g=>g.state===current).map(g=>{
 const text='Jornada '+(g.j+1)+(p.pools>1?' · Grupo '+(g.group+1):'')+' · '+side(g.a)+' vs. '+side(g.b)
 return jump?<button type="button" key={g.key} onClick={()=>jump(g.j,g.key)}>{text}<b style={{color:'#a11031'}}>Ver partido →</b></button>:<div key={g.key}>{text}</div>
 })}</div>}
 {!jump&&!!count(current)&&<small>Abre Calendario para gestionar estos partidos.</small>}
 </section>
}

function Report101({act,groups,side,teams,events,fixtures,error}:{act?:Receipt100;groups:ReturnType<typeof table30>;side:(ids:string[])=>string;teams:string[][];events?:Event33[];fixtures:number;error:string}){
 const latest=new Map<string,Event33>()
 for(const e of events||[])if(!e.archived&&!latest.has(e.pair))latest.set(e.pair,e)
 const scores=[...latest.values()].filter(e=>e.stage==='confirmed').reverse()
 const date=(v:string)=>new Date(v).toLocaleString('es-ES',{dateStyle:'medium',timeStyle:'short',timeZone:'Europe/Madrid'})
 const label=(i:number)=>teams[i]?side(teams[i]):'Participante pendiente de identificar'
 return <section aria-label="Acta de temporada" className="act101">
 <style>{`.cal29 .act101{border:1px solid #d5dfeb;border-radius:18px;background:white;color:#18263f;margin:16px 0;overflow:hidden;overflow-wrap:anywhere;min-width:0;text-align:left}
 .cal29 .act101 .head101{background:linear-gradient(115deg,#101d36,#24294a);color:white;padding:20px;display:grid;gap:7px}
 .cal29 .act101 .head101 strong{color:white;font-size:21px}
 .cal29 .act101 .head101 span{color:#8df1c9;font-weight:800;font-size:12px;letter-spacing:1px}
 .cal29 .act101 .w101{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:12px;padding:16px}
 .cal29 .act101 .w101 div{border-left:4px solid #cc1641;padding:4px 12px;display:grid;gap:6px;min-width:0}
 .cal29 .act101 summary{padding:16px;cursor:pointer;background:#eef3fa;font-weight:700;color:#152541;min-height:44px;box-sizing:border-box}
 .cal29 .act101 summary:focus-visible{outline:3px solid #b41037;outline-offset:-4px}
 .cal29 .act101 article{padding:16px;display:grid;gap:7px;border-top:1px solid #dde4ee}
 .cal29 .act101 article b{font-size:19px;color:#a30e34;font-variant-numeric:tabular-nums}
 .cal29 .act101 small{color:#465875;font-size:13px}`}</style>
 <div className="head101"><span>✓ TEMPORADA FINALIZADA</span><strong>Acta de la liga</strong>
 <div>{act?date(act.at)+' · Madrid':'Cierre anterior sin fecha de acta'} · {fixtures} {fixtures===1?'partido':'partidos'}</div></div>
 <div className="w101">{groups.map((rows,g)=>{
 const top=act?.rows.find(r=>r.pool===g+1&&r.pos===1)
 const first=rows.find(x=>x.i===(top?.team_index??rows[0]?.i))
 return first&&<div key={g}><small>{groups.length>1?'Grupo '+(g+1)+' · ':''}Primer puesto{top?.drawn?' por sorteo':''}</small><strong>{label(first.i)}</strong><small>{first.won*3} puntos · {first.won} {first.won===1?'victoria':'victorias'}</small></div>
 })}</div>
 <details><summary>Consultar marcadores confirmados</summary>
 {error?<p role="alert">No se han podido actualizar los marcadores.</p>:!events?<p role="status">Cargando marcadores…</p>:<>
 {scores.length!==fixtures&&<p>Hay marcadores pendientes de recuperar.</p>}
 {scores.map(e=>{const [a,b]=e.pair.split('-').map(Number)
 return <article key={e.id}><small>{groups.length>1?'Grupo '+(a%groups.length+1)+' · ':''}{date(e.at)} · Madrid</small><strong>{label(a)} frente a {label(b)}</strong><b>{e.score||'Sin marcador'}</b>{e.winner!==null&&<div>Victoria de {label(e.winner)}</div>}</article>})}</>}
 </details></section>
}
function Board30({season,reload,league,p,side,date,ranking,owner,sport,demo,custom,busy}:{season:League;reload:()=>Promise<void>;owner:boolean;sport:string;league?:string;p:Plan29;side:(a:string[])=>string;date:(j:number)=>string;ranking:boolean;demo:boolean;custom:boolean;busy:boolean}){
 const [round,R]=useState(0),[sample,S]=useState<Wins30>({}),[show,H]=useState(false)
 const rounds=rounds29(p),j=Math.min(round,rounds.length-1)
 const teams=Array.from({length:p.ids.length/p.team},(_,i)=>p.ids.slice(i*p.team,(i+1)*p.team))
 const idx=(a:string[])=>p.ids.indexOf(a[0])/p.team
 const results=useScores33(league)
 const [sealed,seal]=useState(false),[saving,save]=useState(false),[problem,report]=useState('')
 const closed=!demo&&(sealed||season.status==='finished')
 const live=results.data?.plan
 const [receipt,setReceipt]=useState<Receipt100>()
 const act=closed?(receipt||season.draw100):undefined
 const tables=table30(teams.length,p.pools,(live||p).wins||{})
 const draws=tables.flatMap((rows,g)=>rows.flatMap((r,i)=>{
 if(i&&rows[i-1].pos===r.pos)return []
 const tied=rows.filter(x=>x.pos===r.pos)
 return tied.length<2?[]:[(p.pools>1?'Grupo '+(g+1)+' · ':'')+'Puestos '+r.pos+'–'+(r.pos+tied.length-1)+' · '+tied.map(x=>side(teams[x.i])).join(' / ')]
 }))
 async function finish99(){
 if(!league||!live||!supabase||saving||closed||!window.confirm((draws.length?'Se sortearán estas posiciones una sola vez y se publicará el resultado en la liga.\n'+draws.join('\n')+'\n\n':'')+'¿Finalizar «'+season.name+'»? La clasificación será definitiva. Ya no podrás modificar participantes, calendario, reglamento ni resultados.'))return
 save(true);report('')
 try{
 const {data,error}=await supabase.rpc('rk_close100',{p_id:league,p_plan:live,p_draw:draws.length>0})
 if(error)throw Error(error.message)
 setReceipt(data as Receipt100);seal(true);await reload()
 }catch(e){report((e as Error).message)}finally{save(false)}
 }
 const ready99=live&&results.data?summary97(live,results.data.events):null
 const wins=demo?sample:(live||p).wins||{}
 const total=rounds.flat().filter(x=>x.b.length).length,done=Object.keys(wins).length
 const avatar=(a:string[])=><strong><i>{a.map(x=>side([x]).split(' ').map(t=>t[0]).join('').slice(0,a.length===1?2:1)).join('').toUpperCase()}</i>{side(a)}</strong>
 if(league&&results.data&&(!live||JSON.stringify(live.ids)!==JSON.stringify(p.ids)||p.team!==live.team||p.pools!==live.pools))return <p>Ha cambiado el calendario. Actualiza la página.</p>
 const info=league&&<>
 {closed&&<Report101 act={act} groups={tables} teams={teams} side={side} events={results.data?.events} fixtures={total} error={results.err}/>}
 {!closed&&live&&results.data&&!results.err&&<Season97 p={live} events={results.data.events} side={side} owner={owner} custom={custom} jump={ranking?undefined:(day,key)=>{
 R(day)
 requestAnimationFrame(()=>{const el=document.getElementById('fixture97-'+league+'-'+key);el?.focus({preventScroll:true});el?.scrollIntoView({block:'center'})})
 }}/>}
 {lab26&&ranking&&owner&&!closed&&!custom&&season.status==='registration'&&['points','box'].includes(season.format)&&ready99&&ready99.games.length>0&&ready99.games.every(x=>x.state==='Confirmados')&&!results.err&&<section style={{padding:16,border:'1px solid #c5d0dd',borderRadius:14,marginBlock:12}}>
 {draws.length?<div style={{overflowWrap:'anywhere'}}><strong>Sorteo público de desempate</strong><p>Igualdad en puntos y victorias directas. Al cerrar, se sorteará una sola vez el orden de cada empate. Todos los participantes podrán consultar el resultado.</p><ul>{draws.map(d=><li key={d}>{d}</li>)}</ul></div>:<strong>Clasificación lista para revisar</strong>}<p>El cierre es definitivo. Revisa los resultados antes de continuar.</p>
 <button type="button" className="primary29" style={{minHeight:46,whiteSpace:'normal'}} disabled={saving||busy} onClick={finish99}>{saving?'Guardando…':draws.length?'Sortear y finalizar temporada':'Finalizar temporada'}</button>
 {problem&&<p role="alert">{problem}</p>}</section>}
 <style>{`.sc33{display:grid;gap:9px;min-width:0}.sc33 table{width:100%;font-size:13px}.sc33 th:first-child{text-align:left;min-width:75px}.rk27 .sc33 td input{padding:9px 2px!important;text-align:center;min-width:36px}.sc33 strong{text-align:center;background:#eff4fa;padding:12px;border-radius:10px}.sc33 summary{cursor:pointer}.sc33 details button{width:100%}.cal29 .history33{padding:12px;line-height:1.55;border-bottom:1px solid #dfe4ef}`}</style>
 {results.err&&<div role="alert" style={{color:'#a51032'}}>{results.err} <button onClick={()=>{results.clear();void results.run()}}>Actualizar</button></div>}
 <details><summary>Historial de resultados · {results.data?.events.length||0}</summary>
 {!results.data?.events.length&&<p>No hay marcadores registrados en esta versión.</p>}
 {results.data?.events.map(e=>{const [a,b]=e.pair.split('-').map(Number);return <div key={e.id} className="history33"><b>{e.archived?'Calendario anterior':side(teams[a])+' / '+side(teams[b])} · {e.score||'Sin marcador'}</b><br/>{verbs33[e.action]} · {e.name} · {new Date(e.at).toLocaleString('es-ES')}{e.reason&&<p>{e.reason}</p>}</div>})}</details></>
 if(ranking||show)return <>{info}
 <div className="bar29"><h3>{demo?'Clasificación de ejemplo' :closed?'Clasificación final':'Clasificación provisional'}</h3>{demo&&<button onClick={()=>H(false)}>Volver a jornadas</button>}</div>
 <style>{`
 .cal29 .rk96{background:white;border:1px solid #dfe4ef;border-radius:18px;overflow:hidden;min-width:0;margin:14px 0;color:#142340}
 .cal29 .rk96 header{display:grid;gap:9px;padding:18px;background:linear-gradient(112deg,#111f39,#25233a 70%,#711634);color:white;position:static;height:auto}
 .cal29 .rk96 header b{color:white;font-size:19px;overflow-wrap:anywhere}
 .cal29 .rk96 progress{width:100%;height:9px;accent-color:#f04a67}
 .cal29 .rk96 table{border-collapse:collapse;table-layout:fixed;width:100%;font-size:clamp(12px,1.6vw,15px)}
 .cal29 .rk96 :is(th,td){padding:14px 2px;text-align:center;border-bottom:1px solid #e8edf4;color:#243750}
 .cal29 .rk96 th{background:#f3f6fb;font-weight:700}
 .cal29 .rk96 :is(td,th):not(:nth-child(2)){width:clamp(23px,8%,54px)}
 .cal29 .rk96 :is(td,th):nth-child(2){text-align:left;overflow-wrap:anywhere}
 .cal29 .rk96 td:last-child{font-weight:900;color:#ae1233;font-size:1.15em}
 .cal29 .rk96 tr.top96 td{background:#fff2f4;color:#86122f;font-weight:750}
 .cal29 .rk96 p{font-size:13px;margin:0;padding:13px;line-height:1.55}
 `}</style>
 {custom&&<p role="note">Tabla de referencia. El reglamento personalizado no se aplica automáticamente.</p>}
 {table30(teams.length,p.pools,wins).map((rows,g)=>{
 const official=act?.rows.filter(x=>x.pool===g+1)
 if(official?.length===rows.length&&official.length){
 for(const r of rows)r.pos=official.find(o=>o.team_index===r.i)?.pos??r.pos
 rows.sort((a,b)=>a.pos-b.pos)
 }
 const played=rows.reduce((v,r)=>v+r.won,0),count=rows.length*(rows.length-1)/2
 const name=p.pools>1?'Grupo '+(g+1):'Liga'
 const first=rows.filter(x=>x.pos===1)
 const tied=played>0&&first.length>1
 return <section className="rk96" key={g} aria-label={'Clasificación · '+name}>
 <header><span>{name} · {played} de {count} partidos con resultado</span>
 <b>{!played?'Aún sin resultados':tied?'Primer puesto compartido':(played===count?'Primer puesto · ':'Lidera · ')+side(teams[first[0].i])}</b>
 {count>0&&<progress value={played} max={count} aria-label={'Partidos con resultado · '+name}/>}</header>
 <table aria-label={'Posiciones · '+name}><thead><tr>{['Pos.',p.team===2?'Pareja':'Jugador','PJ','G','P','Pts'].map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead>
 <tbody>{rows.map(x=><tr key={x.i} className={played&&x.pos===1?'top96':''}><td>{played?x.pos:'–'}</td><td>{side(teams[x.i])}</td><td>{x.won+x.lost}</td><td>{x.won}</td><td>{x.lost}</td><td>{3*x.won}</td></tr>)}</tbody></table>
 {act&&official?.some(o=>o.drawn)&&<div style={{padding:14,background:'#eef6ff',color:'#122743',overflowWrap:'anywhere'}}><strong>Sorteo de desempate · {new Date(act.at).toLocaleString('es-ES',{timeZone:'Europe/Madrid'})} (Madrid)</strong>{official.filter(o=>o.drawn).map(o=><div key={o.pos}>{o.pos}. {side(teams[o.team_index])}</div>)}</div>}
 {tied&&<p>{first.length} en cabeza con los mismos puntos y victorias entre sí. {played===count?'Consulta el reglamento para resolver el empate.':'Quedan partidos por resolver.'}</p>}
 </section>})}
 <small>PJ · Jugados　 G · Ganados　 P · Perdidos　 Pts · Puntos</small>
 <details><summary style={{cursor:'pointer',paddingBlock:14,fontWeight:700}}>Puntuación y desempates</summary>
 <p>Victoria, 3 puntos. Derrota, 0 puntos. A igualdad de puntos se cuentan las victorias entre quienes empatan. En las ligas estándar, si persiste el empate, se comparte posición hasta el sorteo público del cierre.</p></details></>
 return <>
 {info}<div className="stats30"><span><b>{rounds.length}</b>Jornadas</span><span><b>{total}</b>Partidos</span><span><b>{done} / {total}</b>Confirmados</span></div>
 {demo&&<button onClick={()=>H(true)}>Ver clasificación del ejemplo →</button>}
 <div className="strip30">{rounds.map((_,i)=><button key={i} aria-pressed={i===j} onClick={()=>R(i)}>Jornada {i+1}</button>)}</div>
 <div className="day30"><CalendarDays size={30}/><div><b>Jornada {j+1}</b><small>{date(j)} · {p.team===2?'Dobles':'Individual'}</small></div></div>
 <div className="grid30">{rounds[j].map(({a,b,group},i)=>{
 const x=idx(a),y=idx(b),key=key30(x,y),winner=wins[key]
 function choose(v:number|null){
 if(demo){const copy={...sample};if(v===null)delete copy[key];else copy[key]=v;S(copy)}

 }
 return <article id={league&&b.length?'fixture97-'+league+'-'+key:undefined} tabIndex={-1} className="fixture30" key={key}><header>{p.pools>1?'Grupo '+(group+1)+' · ':''}{b.length?'Partido '+(i+1):'Descanso'}<span className={winner!==undefined?'done30':''}>{!b.length?'Sin rival':winner!==undefined?'Confirmado':'Pendiente'}</span></header>
 {b.length?<><div className="duel30">{avatar(a)}<small>VS</small>{avatar(b)}</div>
 {winner!==undefined&&<b>✓ Victoria de {side(teams[winner])}</b>}
 {league&&!closed&&<Match31 target={{league,a:Math.min(x,y),b:Math.max(x,y),players:x<y?[...a,...b]:[...b,...a]}}/>}
 {league&&!closed&&<Score33 key={key+(results.data?.events.find(z=>!z.archived&&z.pair===key)?.id||'')} results={results} p={live||p} x={x} y={y} side={side} owner={owner} sport={sport}/>}
 {demo&&<div className="result30">{winner===undefined?[x,y].map(v=><button key={v} disabled={busy} onClick={()=>choose(v)}>Gana {side(teams[v])}</button>):<button disabled={busy} onClick={()=>choose(null)}>Anular resultado</button>}</div>}</>:<strong>{side(a)} descansa</strong>}</article>
 })}</div></>
}
function defaults46(sport:string,format:string,n:number){
 const team=sport==='padel'?2:1
 return {team,pools:format==='box'&&n>=4*team?2:1}
}
type Issue107={id:string;revision:string;first:string;second:string;score:string;winner:string}
function Review107({item,busy,decide}:{item:Issue107;busy:boolean;decide:(op:string,note:string)=>void}){
 const [note,N]=useState('')
 function choose(op:string){
 if(window.confirm((op==='void'?'¿Anular el reto sin cambiar puestos?':'¿Confirmar la victoria de '+item.winner+' y aplicar el resultado?')+' Ambos jugadores verán el motivo.'))decide(op,note.trim())
 }
 return <article style={{padding:16,background:'#fff7ed',borderRadius:16,display:'grid',gap:12,marginBlock:12,minWidth:0}}>
 <strong>Resultado en disputa</strong>
 <div style={{padding:14,background:'#14233c',borderRadius:12,color:'white'}}>
 {[item.first,item.second].map((name,i)=><div key={i} style={{display:'flex',gap:8,alignItems:'center',marginBlock:8}}><span style={{flex:1,minWidth:0}}>{name}</span>{item.score.split(' ').map((v,j)=><b key={j} style={{color:'white',textAlign:'center',width:22}}>{v.split('-')[i]}</b>)}</div>)}</div>
 <span>El marcador da la victoria a {item.winner}.</span>
 <label>Motivo para ambos jugadores (5–400 caracteres)
 <textarea value={note} maxLength={400} rows={3} onChange={e=>N(e.target.value)} style={{width:'100%',padding:10,boxSizing:'border-box',fontSize:16,borderRadius:10}}/></label>
 <div style={{display:'flex',flexWrap:'wrap',gap:10}}>
 {['uphold','void'].map(op=><button type="button" key={op} disabled={busy||note.trim().length<5} onClick={()=>choose(op)} style={{minHeight:46,whiteSpace:'normal',opacity:note.trim().length<5?.65:1,background:op==='void'?'white':'#153351',color:op==='void'?'#94223a':'white'}}>{op==='void'?'Anular sin cambiar puestos':'Validar marcador'}</button>)}
 </div></article>
}
type Duel105={vote?:string;name:string;id:string;incoming:boolean;state:string;score?:string;revision?:string;mine?:boolean;disputed?:boolean}
function Score105({d,busy,run,labels}:{labels?:string[];d:Duel105;busy:boolean;run:(op:string,key:string,score?:string,best?:number)=>Promise<void>}){
 const [best,setBest]=useState(3),[cells,set]=useState<string[]>(Array(10).fill('')),[error,X]=useState('')
 const names=labels??(d.incoming?[d.name,'Tú']:['Tú',d.name])
 const edit=!d.score||d.disputed
 function send(){
 const scores=[]
 for(let i=0;i<best;i++){
 const a=cells[2*i],b=cells[2*i+1]
 if(!a&&!b)continue
 if(!a||!b||scores.length!==i){X('Completa ambos valores de cada parcial, en orden.');return}
 scores.push(a+'-'+b)
 }
 if(!scores.length){X('Introduce el marcador.');return}
 X('');void run('submit',d.id,scores.join(' '),best)
 }
 return <div style={{display:'grid',gap:12,minWidth:0}}>
 <style>{`.rk27 .score105 input{min-width:0;width:100%;height:44px;text-align:center;padding:3px;font-size:17px;font-weight:700;border-radius:10px;border:1px solid #939db0;background:white;color:#142340;box-sizing:border-box}
 .rk27 .score105 :focus-visible{outline:3px solid #215bc0;outline-offset:2px}`}</style>
 {d.score&&<div style={{background:'#13213a',color:'white',padding:14,borderRadius:14}}>
 <small style={{color:'#dbe5f6'}}>{d.disputed?'Resultado rechazado · Hay que corregirlo':d.mine?'Pendiente de confirmación del rival':'Revisa el resultado'}</small>
 {names.map((name,i)=><div key={i} style={{display:'flex',gap:10,alignItems:'center',marginTop:10}}><span style={{flex:1,minWidth:0}}>{name}</span>{d.score?.split(' ').map((v,j)=><b key={j} style={{color:'white',width:23,textAlign:'center'}}>{v.split('-')[i]}</b>)}</div>)}</div>}
 {edit?<div className="score105" style={{display:'grid',gap:10}}>
 <label>Formato <select style={{minHeight:44}} value={best} onChange={e=>{setBest(Number(e.target.value));set(Array(10).fill(''));X('')}}>{[1,3,5].map(n=><option key={n} value={n}>{n===1?'Un parcial':'Al mejor de '+n}</option>)}</select></label>
 <small>Deja en blanco los parciales que no se jugaron.</small>
 <div style={{display:'grid',gridTemplateColumns:'auto repeat(2,minmax(0,1fr))',gap:8,alignItems:'center'}}><span>N.º</span><strong>{names[0]}</strong><strong>{names[1]}</strong>
 {Array.from({length:best},(_,i)=><div key={i} style={{display:'contents'}}><span>{i+1}</span>{names.map((name,j)=><input key={j} aria-label={name+' · parcial '+(i+1)} inputMode="numeric" maxLength={2} value={cells[2*i+j]} onChange={e=>{const v=e.target.value;if(/^\d*$/.test(v)){const copy=[...cells];copy[2*i+j]=v;set(copy);X('')}}}/>)}</div>)}</div>
 {error&&<span role="alert">{error}</span>}
 <button type="button" disabled={busy} style={{minHeight:46,background:'#ae1035',color:'white'}} onClick={send}>Enviar resultado</button></div>:!d.mine&&<div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
 <button type="button" disabled={busy} style={{minHeight:46,background:'#146246',color:'white'}} onClick={()=>{if(window.confirm('¿Confirmar el resultado y actualizar la clasificación?'))void run('confirm',d.id)}}>Confirmar</button>
 <button type="button" disabled={busy} style={{minHeight:46}} onClick={()=>void run('dispute',d.id)}>Rechazar resultado</button></div>}
 </div>
}
type Ladder103Row={name:string;position:number;mine:boolean;eligible:boolean;key:string;occupied:boolean}
function Ladder103({id,ranking,reload}:{id:string;ranking:boolean;reload:()=>Promise<void>}){
 const [rows,set]=useState<Ladder103Row[]>([]),[state,S]=useState('loading'),[attempt,A]=useState(0)
 const [final,F]=useState<{at:string;games:number}|null>(null)
 const [closing,C]=useState<{blocked:string|null;expected:{games:number;rows:Ladder103Row[]}}|null>(null)
 const refreshed=useRef(false)
 const [issues,I]=useState<Issue107[]>([])
 const [ruling,Ruling]=useState<{cancelled:boolean;at:string;opponent:string;reason:string}|null>(null)
 const [duel,D]=useState<Duel105|null>(null)
 const [last,L]=useState<{won:boolean;incoming:boolean;score:string;name:string}|null>(null)
 const [enabled,E]=useState(false),[busy,B]=useState(false),[msg,M]=useState('')
 const seq=useRef(0),lock=useRef(false)
 async function run(op='read',key:string|null=null,score?:string,best=3,revision?:string,reason?:string){
 if(!supabase||lock.current)return
 const token=++seq.current
 if(op!=='read'){lock.current=true;B(true);M('')}
 try{
 const {data,error}=await supabase.rpc('rk_ladder108',{p_expected:op==='close'?closing?.expected:null,p_id:id,p_op:op,p_key:key,p_reason:reason??null,p_revision:revision??duel?.revision??null,p_score:score??null,p_best:best})
 if(token!==seq.current)return
 if(error)throw Error(error.message)
 if(data.pending){S('pending');return}
 if(!Array.isArray(data.rows)||!data.rows.some((r:Ladder103Row)=>r.mine))throw Error()
 F(data.final);C(data.closing)
 if(data.final&&!refreshed.current){refreshed.current=true;void reload().catch(()=>M('Acta guardada. Actualiza la página para ver el estado de la liga.'))}
 set(data.rows);D(data.duel);I(data.issues||[]);Ruling(data.ruling);L(data.last);E(data.enabled);S('ready')
 if(op!=='read')M(op==='close'?'Escalera finalizada.':op==='agree'?(data.duel?'Anulación propuesta.':'Reto anulado por acuerdo.'):op==='void'?'Reto anulado.':op==='uphold'?'Marcador validado.':op==='confirm'?'Resultado confirmado. Clasificación actualizada.':op==='dispute'?'Resultado rechazado. Podéis corregirlo.':op==='submit'?'Resultado enviado al rival.':op==='withdraw'?'Reto retirado.':op==='decline'?'Reto rechazado.':op==='accept'?'Reto aceptado.':'Reto enviado.')
 }catch(e){
 if(op==='submit'&&e instanceof Error&&/^(Formato|Sobran|Parcial|El partido)/.test(e.message)){M(e.message);return}
 if(token===seq.current){S('error');M(op==='read'?'':'Comprueba el estado antes de volver a intentarlo.')}
 }finally{if(op!=='read'){lock.current=false;B(false)}}
 }
 useEffect(()=>{
 void run()
 const sync=()=>{if(!document.hidden&&!lock.current){void run()}}
 const interval=setInterval(sync,20000)
 window.addEventListener('focus',sync)
 return ()=>{seq.current++;clearInterval(interval);window.removeEventListener('focus',sync)}
 },[id,attempt])
 const action=(op:string,key:string,title:string,name:string)=><button type="button" aria-label={title+' · '+name} style={{minHeight:44,background:['accept','send'].includes(op)?'#ae1035':'white',color:['accept','send'].includes(op)?'white':'#152542',padding:'10px 16px',border:'1px solid #bcc8dd',borderRadius:12}} disabled={busy} onClick={()=>{if(op!=='send'||window.confirm('¿Enviar un reto a '+name+'? Solo puedes tener un reto abierto en esta liga.'))void run(op,key)}}>{title}</button>
 const me=rows.find(r=>r.mine),list=ranking||final?rows:rows.filter(r=>r.eligible)
 return <section aria-label="Escalera de desafíos" style={{...card,minWidth:0,overflowWrap:'anywhere'}}>
 <div style={{background:'linear-gradient(120deg,#101d36,#392341)',color:'white',padding:18,borderRadius:16,display:'grid',gap:8}}>
 <span style={{color:'#ffc0cc',fontWeight:800,fontSize:13}}>ESCALERA · {final?'FINALIZADA':ranking?'CLASIFICACIÓN':'RIVALES'}</span>
 <strong style={{fontSize:23,color:'white'}}>{state==='ready'&&me?'Tu puesto · '+me.position+' de '+rows.length:'Escalera de desafíos'}</strong>
  {final?<span>Acta final · {new Date(final.at).toLocaleString('es-ES',{timeZone:'Europe/Madrid'})} (Madrid) · {final.games} {final.games===1?'partido':'partidos'}</span>:<span>El orden inicial sigue la inscripción. Puedes retar hasta tres puestos por encima. Si ganas, intercambiáis posiciones.</span>}</div>
 <div role="status">{state==='loading'?'Cargando posiciones…':state==='pending'?'Falta confirmar el orden de inscripción de esta liga anterior.':state==='error'?'Actualiza las posiciones para consultar el estado del reto.':''}</div>
 <div role="status">{busy?'Guardando…':msg}</div>
 {state==='ready'&&<>
 {issues.map(item=><Review107 key={item.id+item.revision} item={item} busy={busy} decide={(op,note)=>void run(op,item.id,undefined,3,item.revision,note)}/>)}
 {ruling&&<details style={{padding:12,background:'#f1f5fb',marginBlock:12,borderRadius:10}}><summary style={{cursor:'pointer',paddingBlock:12}}>Última resolución · {ruling.opponent} · {ruling.cancelled?'Reto anulado':'Marcador validado'}</summary><small>{new Date(ruling.at).toLocaleString('es-ES',{timeZone:'Europe/Madrid'})} (Madrid)</small><p>{ruling.reason}</p></details>}
 {duel&&<div style={{marginBlock:14,background:'#fff2f5',borderLeft:'4px solid #ad1234',padding:16,borderRadius:12,display:'grid',gap:10}}>
 <b>{duel.state==='accepted'?'Partido acordado':duel.incoming?'Te han retado':'Esperando respuesta'}</b>
 <strong style={{fontSize:20}}>{duel.name}</strong>
 {duel.disputed&&<div><p>Podéis corregir el marcador o anular el reto de común acuerdo. Solo un organizador ajeno al partido puede decidir por su cuenta.</p>
 {duel.vote==='mine'?<strong>Falta la aceptación de tu rival.</strong>:<button type="button" style={{minHeight:46,whiteSpace:'normal'}} disabled={busy} onClick={()=>{if(window.confirm('Con la aprobación de ambos se anula este reto sin mover los puestos. ¿Continuar?'))void run('agree',duel.id)}}>{duel.vote==='other'?'Aceptar la anulación':'Proponer anulación'}</button>}</div>}
 {duel.state==='accepted'?<Score105 key={duel.id+duel.revision} d={duel} busy={busy} run={run}/>:<div style={{display:'flex',gap:10,flexWrap:'wrap'}}>{duel.incoming?<>{enabled&&action('accept',duel.id,'Aceptar',duel.name)}{action('decline',duel.id,'Rechazar',duel.name)}</>:action('withdraw',duel.id,'Retirar reto',duel.name)}</div>}
 </div>}
 {last&&<div style={{background:'#eef3fa',padding:16,borderRadius:14,display:'grid',gap:6}}><small>ÚLTIMO RESULTADO CONFIRMADO</small><strong>{last.won?'Victoria':'Derrota'} frente a {last.name}</strong><span>Tu marcador · {last.incoming?last.score.split(' ').map(v=>v.split('-').reverse().join('-')).join(' '):last.score}</span></div>}
 {final?<div style={{background:'#e7f7f1',color:'#114535',padding:18,borderRadius:14,marginTop:14}}><Trophy size={20} aria-hidden="true"/> Primer puesto · <strong>{rows[0]?.name}</strong></div>:!enabled&&<p>La liga no admite retos nuevos.</p>}
 <p>{final?'Clasificación definitiva':ranking?'Clasificación actual':'Rivales a tu alcance · Un reto abierto por jugador.'}</p>
 {!list.length&&<p>{rows.length===1?'Aún no hay otros jugadores inscritos.':'Vas en cabeza. No hay rivales por encima.'}</p>}
 <ol style={{listStyle:'none',padding:0,display:'grid',gap:8}}>{list.map(r=><li key={r.position} style={{padding:14,background:r.mine?'#fff0f3':'#f3f6fa',borderRadius:12,display:'flex',alignItems:'center',gap:12,flexWrap:'wrap',color:'#152542'}}>
 <b>{r.position}.</b><strong style={{flex:'1 1 125px',minWidth:0}}>{r.name}</strong>{r.mine?<b style={{color:'#ad1234'}}>Tú</b>:r.eligible&&<small style={{color:'#12574a'}}> {r.occupied?'Con reto abierto':'A tu alcance'}</small>}{enabled&&!duel&&r.eligible&&!r.occupied&&action('send',r.key,'Retar',r.name)}</li>)}</ol>
 {ranking&&closing&&!final&&<section aria-label="Cierre de la escalera" style={{padding:16,borderRadius:14,background:'#f4f6fb',marginBlock:12}}>
 <strong>Cierre de temporada</strong>
 {closing.blocked?<p role="status">{closing.blocked}</p>:<><p>Revisa los puestos antes de cerrar. La clasificación quedará guardada y ya no se admitirán cambios ni nuevos retos.</p>
 <button type="button" disabled={busy} style={{minHeight:46,whiteSpace:'normal',background:'#a70e32',color:'white'}} onClick={()=>{if(window.confirm('¿Finalizar la escalera con '+rows[0].name+' en primer puesto? El cierre es definitivo.'))void run('close')}}>Finalizar escalera</button></>}
 </section>}</>}
 <button type="button" disabled={busy||state==='loading'} style={{minHeight:44}} onClick={()=>A(x=>x+1)}>Actualizar posiciones</button></section>
}
type Day111={extra?:boolean;date:string;games:string[][]}
type Plan111={team:number;days:Day111[];rev?:string}
type Result112={stage:string;score:string;winner:number;mine:boolean;revision:string}
type View112=Plan111&{closing?:{leaders?:number;block:string|null;draw:boolean;mode:string};final?:{at:string;draw:boolean;mode:string;rows:{key:string;pos:number|null;drawn:boolean}[]};scores:Record<string,Result112>;me:string;rules:string|null}
function standings112(p:View112,win:number,loss:number,direct:boolean){
 const map=new Map<string,{key:string;ids:string[];w:number;l:number;pts:number;head:number;pos:number}>()
 const matches:string[][]=[]
 p.days.forEach((day,i)=>day.games.forEach((game,j)=>{
 const sides=[0,1].map(n=>{
 const ids=game.slice(n*p.team,(n+1)*p.team).sort(),key=ids.join('|')
 if(!map.has(key))map.set(key,{key,ids,w:0,l:0,pts:0,head:0,pos:0})
 return map.get(key)!
 })
 const score=p.scores[i+':'+j]
 if(score?.stage!=='confirmed')return
 const a=sides[score.winner],b=sides[1-score.winner]
 a.w++;a.pts+=win;b.l++;b.pts+=loss;matches.push([a.key,b.key])
 }))
 if(direct)for(const [a,b] of matches)if(map.get(a)!.pts===map.get(b)!.pts)map.get(a)!.head++
 const rows=[...map.values()].sort((a,b)=>b.pts-a.pts||b.head-a.head)
 rows.forEach((r,i)=>{const prev=rows[i-1];r.pos=prev&&prev.pts===r.pts&&prev.head===r.head?prev.pos:i+1})
 return rows
}
function Table112({p,names}:{p:View112;names:Map<string,string>}){
 const fields=read110(p.rules||'')?.fields,free=!!p.rules&&!fields
 const win=Number(fields?.[3]||1),loss=Number(fields?.[4]||0),direct=!!fields?.[5].startsWith('Victorias entre')
 const rows=standings112(p,win,loss,direct)
 const act=p.final
 if(act&&!free){
 for(const r of rows)r.pos=act.rows.find(x=>x.key===r.key)?.pos??r.pos
 rows.sort((a,b)=>a.pos-b.pos)
 }
 const leaders=rows.filter(r=>r.pos===1)
 const label=(ids:string[])=>ids.map(x=>names.get(x)||'Sin ficha').join(' / ')
 const n=Object.values(p.scores).filter(r=>r.stage==='confirmed').length
 const total=p.days.reduce((a,d)=>a+d.games.length,0)
 if(!total)return <p>La tabla aparecerá cuando se publiquen los cruces.</p>
 return <section style={{minWidth:0,overflowWrap:'anywhere'}}>
 <div style={{background:'linear-gradient(115deg,#11213c,#572139)',color:'white',padding:18,borderRadius:16}}>
 <strong style={{fontSize:21}}>{free?'Balance de partidos':act?'Clasificación definitiva':'Clasificación provisional'}</strong>
 {act&&<div style={{marginTop:12}}><small style={{color:'#f5dce7'}}>ACTA FINAL · {new Date(act.at).toLocaleString('es-ES',{timeZone:'Europe/Madrid'})} (Madrid)</small>
 {!free&&<div style={{marginTop:8,fontSize:18,fontWeight:700}}>{leaders.length>1?'Primer puesto compartido':'Primer puesto'} · {leaders.map(r=>label(r.ids)).join(' · ')}</div>}</div>}
 <p>{n} de {total} partidos confirmados</p>
 <progress aria-label="Partidos confirmados" style={{width:'100%',accentColor:'#ff4866'}} value={n} max={total}/>
 </div>
 <p>{free?'Reglamento libre. Se muestran victorias y derrotas sin asignar puntos.':('Victoria · '+win+' / Derrota · '+loss+' · '+(direct?'Desempate por victorias directas. ':'')+(act?.draw?'Sorteo realizado entre los equipos que seguían empatados.':fields?.[5]||'Ronda de desempate por el primer puesto.'))}</p>
 <table aria-label="Resultados de la liga" style={{width:'100%',tableLayout:'fixed',borderCollapse:'collapse',textAlign:'center',fontSize:14}}>
 <thead><tr>{!free&&<th scope="col" style={{width:32}}>Pos.</th>}<th scope="col" style={{textAlign:'left'}}>{p.team===2?'Pareja':'Jugador'}</th>{['PJ','G','P',...(free?[]:['Pts'])].map(h=><th key={h} scope="col" style={{width:30}}>{h}</th>)}</tr></thead>
 <tbody>{(free?rows.sort((a,b)=>a.key.localeCompare(b.key)):rows).map(r=><tr key={r.key} style={{background:r.ids.includes(p.me)?'#fff0f3':'white',borderBottom:'1px solid #dfe6ef',color:'#11243b'}}>
 {!free&&<td>{n?r.pos:'–'}</td>}<th scope="row" style={{paddingBlock:14,textAlign:'left'}}>{r.ids.map(x=><div key={x}>{names.get(x)||'Sin ficha'}</div>)}{act?.rows.some(x=>x.key===r.key&&x.drawn)&&<small style={{display:'block'}}>Puesto por sorteo</small>}{r.ids.includes(p.me)&&<small style={{color:'#a21037'}}>Tú</small>}</th><td>{r.w+r.l}</td><td>{r.w}</td><td>{r.l}</td>{!free&&<td><strong>{r.pts}</strong></td>}</tr>)}</tbody></table>
 <small>PJ · Jugados　G · Ganados　P · Perdidos</small></section>
}
function Game112({p,i,j,names,busy,send,open}:{p:View112;i:number;j:number;names:Map<string,string>;busy:boolean;send:(op:string,score?:string,best?:number)=>Promise<void>;open:boolean}){
 const game=p.days[i].games[j],r=p.scores[i+':'+j],can=open&&game.includes(p.me)
 const labels=[0,1].map(n=>game.slice(n*p.team,(n+1)*p.team).map(x=>names.get(x)||'Sin ficha').join(' / '))
 if(r?.stage==='confirmed'||!can)return <div style={{padding:14,background:r?.stage==='confirmed'?'#dff6eb':'#e5eaf2',color:'#12364a',borderRadius:12}}>
 <strong>{r?.stage==='confirmed'?'Victoria de '+labels[r.winner]:r?.stage==='pending'?'Pendiente de confirmación':r?.stage==='disputed'?'En revisión':'Sin resultado'}</strong>
 {r&&<div style={{fontSize:20,fontWeight:750}}>A – B · {r.score}</div>}</div>
 return <Score105 key={i+':'+j+':'+(r?.revision||'new')} labels={labels} d={{id:'manual',state:'accepted',name:'',incoming:false,mine:r?.mine,disputed:r?.stage==='disputed',score:r?.score}} busy={busy} run={(op,_key,score,best)=>send(op,score,best)}/>
}
function Manual111({l,list,ranking,reload}:{reload:()=>Promise<void>;l:League;list:Member[];ranking:boolean}){
 const rules=read110(l.custom_rules||'')?.fields
 const max=Number(rules?.[2]||52)
 const size=rules?(rules[0]==='Individual'?1:2):l.sport==='padel'?2:1
 const owner=l.role==='owner'&&l.status==='registration'
 const [saved,S]=useState<View112>(),[draft,D]=useState<Plan111>(),[idx,J]=useState(0),[busy,B]=useState(false),[msg,M]=useState('')
 const names=new Map(list.map(m=>[m.player_id,m.display_name]))
 const ids=Array.from(names.keys()),plan=draft||saved,t=plan?.team||size,days=plan?.days||[],day=days[idx]
 const used=day?.games.flat()||[],free=ids.filter(x=>!used.includes(x))
 async function request(edit?:Plan111,q?:Record<string,unknown>){
 if(!supabase||busy)return
 B(true);M('')
 try{
 const {data,error}=await supabase.rpc('rk_manual114',{q:q||{},p_id:l.id,p_plan:edit?{team:edit.team,days:edit.days}:null,p_rev:saved?.rev??null})
 if(error)throw Error(error.message)
 S(data);D(undefined);if(data.final&&l.status!=='finished')void reload().catch(()=>M('Acta guardada. Actualiza la página.'));if(q)M(q.op==='extra'?'Desempate publicado. Abre Calendario para ver los cruces.':q.op==='close'?'Liga finalizada.':q.op==='confirm'?'Resultado confirmado. Clasificación actualizada.':q.op==='dispute'?'Resultado rechazado. Podéis corregirlo.':'Resultado enviado. Debe confirmarlo el rival.');if(edit)M('Calendario publicado. Los participantes ya pueden consultarlo.')
 }catch(e){M(e instanceof Error&&/^(Revisa|El calendario|Faltan|Jugador|Las parejas|Solo |Formato|Sobran|Parcial|El partido|Actualiza|El marcador|Acción|Conserva)/.test(e.message)?e.message:'No se pudo completar la operación. Comprueba la conexión y la instalación 114.')}finally{B(false)}
 }
 useEffect(()=>{void request()},[l.id])
 function update(patch:Partial<Day111>){if(draft)D({...draft,days:days.map((d,i)=>i===idx?{...d,...patch}:d)})}
 function start(){
 if(!saved)return
 D({...saved,team:rules?size:t,days:days.length?days:[{date:'',games:[]}]});J(0);M('')
 }
 function teams(){
 if(t===1)return ids.map(x=>[x])
 const groups:string[][]=[],taken=new Set<string>()
 for(const d of days)for(const g of d.games)for(const a of [g.slice(0,2),g.slice(2)]){
 if(a.length===2&&a.every(x=>x&&names.has(x)&&!taken.has(x))){groups.push(a);a.forEach(x=>taken.add(x))}
 }
 const rest=ids.filter(x=>!taken.has(x))
 for(let i=0;i+1<rest.length;i+=2)groups.push(rest.slice(i,i+2))
 return groups
 }
 function suggest(all:boolean){
 const sides=teams()
 if(sides.length<2)return
 if(all){
 const rounds=rounds29({ids:sides.flat(),team:t,pools:1,date:null,gap:7})
 if(rounds.length>max){M('Una vuelta necesita '+rounds.length+' jornadas. Amplía el límite en Reglamento.');return}
 if(days.some(d=>d.games.length||d.date)&&!confirm('¿Sustituir el borrador por una vuelta completa? Se conservarán las fechas de las jornadas coincidentes.'))return
 D({team:t,days:rounds.map((r,i)=>({date:days[i]?.date||'',games:r.filter(x=>x.b.length).map(x=>[...x.a,...x.b])}))});J(0)
 }else{
 if(day.games.length&&!confirm('¿Sustituir los partidos de esta jornada por un sorteo?'))return
 for(let i=sides.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[sides[i],sides[j]]=[sides[j],sides[i]]}
 update({games:Array.from({length:Math.floor(sides.length/2)},(_,i)=>[...sides[2*i],...sides[2*i+1]])})
 }
 M('Propuesta editable. Revisa las parejas, los cruces y los descansos antes de publicar.')
 }
 function publish(){
 if(!draft)return
 const pairs=new Map<string,string>()
 for(const [i,d] of days.entries()){
 const players=d.games.flat()
 if(!players.length||d.games.some(g=>g.length!==2*t)||players.some(x=>!names.has(x))||new Set(players).size!==players.length){J(i);M('Completa los partidos con jugadores distintos en la jornada '+(i+1)+'.');return}
 if(t===2)for(const g of d.games)for(const [j,x] of g.entries()){
 if(pairs.has(x)&&pairs.get(x)!==g[j^1]){J(i);M('Revisa la pareja de '+names.get(x)+' en la jornada '+(i+1)+'.');return}
 pairs.set(x,g[j^1])
 }
 }
 if(confirm('¿Publicar el calendario completo para los participantes?'))void request(draft)
 }
 if(ranking)return <div style={{...card,minWidth:0}}><button type="button" disabled={busy} style={{minHeight:44}} onClick={()=>void request()}>Actualizar clasificación</button><div role="status">{busy?'Cargando…':msg}</div> {saved&&<Table112 p={saved} names={names}/>}
 {owner&&saved?.closing&&<section style={{padding:16,borderRadius:14,background:'#eef3fc',overflowWrap:'anywhere'}}>
 <strong>Cierre de la liga</strong>
 {saved.closing.block?<><p role="status">{saved.closing.block}</p>{!!saved.closing.leaders&&<div style={{borderLeft:'4px solid #ac1232',paddingLeft:14}}>
 <strong>{saved.closing.leaders} {t===2?'parejas empatadas':'jugadores empatados'}</strong>
 <p>Todos contra todos entre los líderes. Se suman los puntos del reglamento. Los cruces aparecerán al final del calendario, con fecha por acordar.</p>
 <button type="button" disabled={busy} style={{padding:14,minHeight:46,background:'#ac1232',color:'white',borderRadius:12,whiteSpace:'normal'}} onClick={()=>{if(window.confirm('¿Publicar el desempate? Se conservarán todos los resultados anteriores.'))void request(undefined,{op:'extra',scores:saved.scores})}}>Publicar desempate</button></div>}</>:<>
 <p>{saved.closing.mode==='free'?'Se archivará el balance sin asignar puntos ni campeón.':saved.closing.draw?'El cierre sorteará una sola vez los puestos que siguen empatados tras las victorias directas.':'Revisa los puestos antes de cerrar.'} El cierre es definitivo.</p>
 <button type="button" disabled={busy} style={{padding:14,minHeight:46,background:'#ac1232',color:'white',whiteSpace:'normal',maxWidth:'100%'}} onClick={()=>{
 const c=saved.closing
 if(c&&window.confirm((c.draw?'Se sortearán los empates pendientes. ':c.mode==='free'?'El acta no asignará campeón. ':'')+'¿Finalizar «'+l.name+'»? No podrás modificar el calendario ni los resultados.'))void request(undefined,{op:'close',mode:c.mode,draw:c.draw,scores:saved.scores})
 }}>{saved.closing.draw?'Sortear y finalizar liga':'Finalizar liga'}</button></>}</section>}</div>
 return <section className="manual111" style={{...card,minWidth:0,overflowWrap:'anywhere',display:'grid',gap:14}}>
 <style>{`.rk27 .manual111 :is(button,input,select){min-height:44px;max-width:100%;min-width:0;white-space:normal;box-sizing:border-box;font-size:15px;border-radius:11px;padding:10px;border:1px solid #bec9d8;background:white;color:#142744}
 .rk27 .manual111 button.main111{background:#ac1133;color:white;border:0}
 .rk27 .manual111 :focus-visible{outline:3px solid #1372bc;outline-offset:2px}
 .manual111 .bar111{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
 .manual111 .vs111{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr));gap:14px}
 .manual111 button:disabled{opacity:.55}`}</style>
 <div style={{background:'linear-gradient(115deg,#11213c,#542338)',color:'white',padding:18,borderRadius:16}}>
 <small style={{color:'#ffd5dd'}}>{draft?'BORRADOR LOCAL':'CALENDARIO'} · {t===2?'PAREJAS FIJAS':'INDIVIDUAL'}</small>
 <div style={{fontWeight:800,fontSize:22,marginTop:8}}>{days.length} {days.length===1?'jornada':'jornadas'} · {days.reduce((a,d)=>a+d.games.length,0)} partidos</div></div>
 <div role="status">{busy?'Guardando o consultando el calendario…':msg}</div>
 {!draft&&<div className="bar111">{owner&&saved&&!saved.final&&!days.some(d=>d.extra)&&<button type="button" className="main111" onClick={start} disabled={busy}>{days.length?'Editar calendario':'Crear jornadas'}</button>}<button type="button" disabled={busy} onClick={()=>{J(0);void request()}}>Actualizar</button></div>}
 {saved&&!days.length&&!draft&&<p>No hay jornadas publicadas.</p>}
 <fieldset disabled={busy} style={{display:'grid',gap:12,minWidth:0,padding:0,border:0,margin:0}}>
 {draft&&<>
 {!rules&&<label>Modalidad <select value={t} disabled={days.some(d=>d.games.length>0)} onChange={e=>D({...draft,team:Number(e.target.value)})}><option value={1}>Individual</option><option value={2}>Parejas fijas</option></select></label>}
 <small>Los cambios se pierden al salir sin publicar. Conserva los partidos con marcador en la misma jornada y posición. {t===2?'Elige las parejas en la primera jornada. Si quedan jugadores sin pareja, la propuesta los agrupa por orden de lista.':''}</small>
 {ids.length<2*t?<p>Necesitas al menos {2*t} jugadores activos.</p>:<div className="bar111"><button type="button" onClick={()=>suggest(true)}>Generar todos contra todos</button><button type="button" onClick={()=>suggest(false)}>Sortear esta jornada</button></div>}
 </>}
 {day&&<>
 <div className="bar111"><select aria-label="Jornada" value={idx} onChange={e=>J(Number(e.target.value))}>{days.map((d,i)=><option key={i} value={i}>{d.extra?'Desempate':'Jornada'} {i+1} · {d.games.length} {d.games.length===1?'partido':'partidos'}</option>)}</select>
 {draft?<><label>Fecha <input type="date" value={day.date} onChange={e=>update({date:e.target.value})}/></label>
 {days.length<max&&<button type="button" onClick={()=>{J(days.length);D({...draft,days:[...days,{date:'',games:[]}]})}}>+ Jornada</button>}
 {days.length>1&&<button type="button" onClick={()=>{if(confirm('¿Quitar esta jornada del borrador?')){D({...draft,days:days.filter((_,i)=>i!==idx)});J(Math.max(0,idx-1))}}}>Quitar jornada</button>}</>:<strong>{day.date?day.date.split('-').reverse().join('/'):'Fecha por acordar'}</strong>}</div>
 {day.games.map((game,i)=><article key={i} style={{padding:14,background:'#f1f5fb',borderRadius:14,display:'grid',gap:10,minWidth:0}}>
 <strong>Partido {i+1}</strong><div className="vs111">{[0,1].map(side=><div key={side} style={{display:'grid',gap:6,minWidth:0}}>
 <b style={{color:side?'#a41032':'#183455'}}>{t===2?'Pareja':'Jugador'} {side?'B':'A'}</b>
 {game.slice(side*t,side*t+t).map((x,j)=>draft?<select key={j} aria-label={'Partido '+(i+1)+' · lado '+(side?'B':'A')+' · jugador '+(j+1)} value={x} onChange={e=>update({games:day.games.map((g,n)=>i===n?g.map((v,k)=>k===side*t+j?e.target.value:v):g)})}><option value="">Elegir jugador</option>{ids.map(id=><option key={id} disabled={id!==x&&used.includes(id)} value={id}>{names.get(id)}</option>)}</select>:<span key={j}>{names.get(x)||'Jugador sin ficha'}</span>)}</div>)}</div>
 {!draft&&saved&&<Game112 p={saved} open={!saved.final&&l.status==='registration'} i={idx} j={i} names={names} busy={busy} send={(op,score,best)=>request(undefined,{day:idx,game:i,op,score,best,revision:saved.scores[idx+':'+i]?.revision})}/>}
 {draft&&<button type="button" onClick={()=>update({games:day.games.filter((_,n)=>n!==i)})}>Quitar partido</button>}</article>)}
 {draft&&day.games.length*2*t+2*t<=ids.length&&<button type="button" onClick={()=>update({games:[...day.games,Array(2*t).fill('')]})}>+ Partido manual</button>}
 {free.length>0&&<small>{draft?'Sin asignar':'Sin partido'} · {free.map(x=>names.get(x)).join(', ')}</small>}
 </>}
 {draft&&<div className="bar111"><button type="button" className="main111" onClick={publish}>Publicar calendario</button><button type="button" onClick={()=>{if(confirm('¿Descartar los cambios locales?')){D(undefined);J(0);M('')}}}>Cancelar edición</button></div>}
 </fieldset></section>
}
function Calendar29({l,members,reload,ranking}:{ranking:boolean;l:League;members:Member[];reload:()=>Promise<void>}){
 const list=members.filter(m=>m.status==='active')
 const owner=l.role==='owner',saved=l.calendar29
 const [editing,E]=useState(false),[demo,D]=useState(false),[busy,B]=useState(false),[msg,M]=useState(''),[notice,N]=useState('')
 const init=():Plan29=>saved??{ids:list.map(m=>m.player_id),...defaults46(l.sport,l.format,list.length),gap:7,date:l.starts_at?new Date(l.starts_at).toLocaleDateString('sv-SE',{timeZone:'Europe/Madrid'}):null}
 const [draft,P]=useState(init)
 if(lab26&&l.format==='manual')return <Manual111 reload={reload} key={l.id} l={l} list={list} ranking={ranking}/>
 if(lab26&&l.format==='ladder')return l.custom_rules?<div style={card}>Escalera personalizada. Consulta el reglamento para conocer los cruces y el orden de juego.</div>:<Ladder103 reload={reload} key={l.id} id={l.id} ranking={ranking}/>
 if(!['box','points'].includes(l.format))return <div style={card}>{l.format==='ladder'?'En la escalera, los cruces dependen de los retos y de la posición de cada jugador.':'La organización decide los cruces. La programación manual está pendiente.'}</div>
 const start=(sample:boolean)=>{M('');N('');D(sample);P(sample?{ids:Array.from({length:8},(_,i)=>'J'+(i+1)),...defaults46(l.sport,l.format,8),gap:7,date:null}:init());E(true)}
 const p=editing?draft:saved
 const name=(id:string)=>demo?'Jugador '+id.slice(1):list.find(m=>m.player_id===id)?.display_name||'Jugador'
 const side=(a:string[])=>a.map(name).join(' / ')
 const count=p?p.ids.length/p.team:0
 const valid=p&&count>=2*p.pools&&Number.isInteger(count)
 function date(j:number){if(!p?.date)return 'Fecha por acordar';const d=new Date(p.date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+j*p.gap);return d.toLocaleDateString('es-ES',{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})}
 async function publish(){
 if(!supabase||busy||demo||!valid||!owner)return
 if(saved&&!confirm('¿Sustituir el calendario? Cambiar las parejas o los grupos reinicia la clasificación.'))return
 B(true);M('')
 try{const {error}=await supabase.rpc('rk_calendar29',{p_id:l.id,p_plan:draft,p_previous:saved??null});if(error)throw Error(error.message);await reload();E(false);N('Calendario publicado. Ya pueden consultarlo los participantes.')}
 catch(e){M((e as Error).message)}finally{B(false)}
 }
 return <section className="cal29" style={card}>
 <style>{`.cal29{min-width:0}.cal29 .bar29{display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:space-between}.cal29 button{cursor:pointer;border:1px solid #d6dbe4;background:white;padding:11px 15px;border-radius:10px;font-weight:bold;color:#18233a}.cal29 button:disabled{opacity:.55}.cal29 .fields29{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(175px,100%),1fr));gap:12px}.cal29 details{border:1px solid #dee4ee;border-radius:12px;overflow:hidden}.cal29 summary{padding:15px;cursor:pointer;background:#f3f5fa;font-weight:bold}.cal29 details[open] summary{color:white;background:#16213b}.cal29 .match29{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;text-align:center;padding:16px 8px;gap:12px;border-top:1px solid #edf0f5;font-weight:bold}.match29 small{color:#bc1539}.cal29 p{color:#475569;line-height:1.55}.cal29 button.primary29{background:#bd1035;color:white;border:0}`}</style>
 {ranking?<div className="bar29"><strong>{saved?'Resultados de liga':'Clasificación'}</strong><button disabled={busy} onClick={()=>void reload().catch(e=>M(e.message))}>Actualizar</button></div>:<div className="bar29"><h3>{editing?demo?'Ejemplo · 8 jugadores ficticios':'Vista previa':saved?'Calendario publicado':'Calendario de liga'}</h3>
 {editing?<button disabled={busy} onClick={()=>{D(false);E(false);M('')}}>{demo?'Cerrar ejemplo':'Descartar cambios'}</button>:<>
 {!saved&&<button onClick={()=>start(true)}>Ver ejemplo</button>}
 {owner&&l.status==='registration'&&list.length>=2&&<button className="primary29" onClick={()=>start(false)}>{saved?'Modificar calendario':'Generar calendario'}</button>}</>}</div>}
 {ranking&&!p&&<p>Al publicar el calendario aparecerán aquí los jugadores o parejas de cada grupo. Puedes probar la clasificación en Calendario → Ver ejemplo.</p>}
 {!ranking&&!p&&<p>{owner?l.status==='draft'?'Abre las inscripciones desde Participantes.':list.length<2?'Necesitas dos participantes activos para individuales o cuatro para dobles.':'Genera los cruces, revisa las jornadas y publica cuando estén listas.':'La organización todavía no ha publicado las jornadas.'}</p>}
 {notice&&<b role="status">{notice}</b>}
 {editing&&<><div className="fields29">
 <div style={{gridColumn:'1/-1',display:'flex',gap:10}} role="group" aria-label="Modalidad">
 {(l.sport==='padel'?[2,1]:[1,2]).map(t=><button type="button" key={t} aria-pressed={draft.team===t} onClick={()=>{if(t!==draft.team)P({...draft,team:t,pools:1})}} style={{flex:1,borderRadius:14,textAlign:'left',padding:14,border:'1px solid #d5deea',background:t===draft.team?'#111c36':'white',color:t===draft.team?'white':'#172139'}}><b>{t===2?'Dobles':'Individual'} {draft.team===t?'✓':''}</b><span style={{display:'block',fontSize:12,marginTop:5}}>{t===2?'2 contra 2 · Parejas fijas':'1 contra 1'}</span></button>)}</div>
 {l.format==='box'&&<label>Grupos<select value={draft.pools} onChange={e=>P({...draft,pools:+e.target.value})}>{Array.from({length:Math.max(1,Math.floor(count/2))},(_,j)=><option key={j}>{j+1}</option>)}</select></label>}
 <label>Primera jornada (opcional)<input type="date" value={draft.date||''} onChange={e=>P({...draft,date:e.target.value||null})}/></label>
 {draft.date&&<label>Frecuencia<select value={draft.gap} onChange={e=>P({...draft,gap:+e.target.value})}>{[1,7,14].map(n=><option key={n} value={n}>{n===1?'Diaria':n===7?'Semanal':'Cada 2 semanas'}</option>)}</select></label>}</div>
 {draft.team===2&&<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,210px),1fr))',gap:10,margin:'16px 0'}}>{Array.from({length:Math.ceil(draft.ids.length/2)},(_,i)=><div key={i} style={{padding:14,borderRadius:12,background:'#f3f6fb',borderLeft:'4px solid #cc163b',overflowWrap:'anywhere'}}><strong style={{color:'#a40d32',fontSize:12}}>PAREJA {i+1}{draft.pools>1?' · GRUPO '+(1+i%draft.pools):''}</strong><div>{name(draft.ids[i*2])}</div><div>{draft.ids[i*2+1]?name(draft.ids[i*2+1]):'Falta compañero'}</div></div>)}</div>}
 {!valid?<p role="status">{draft.team===2?'Para jugar dobles necesitas al menos cuatro participantes, un número par y dos parejas por grupo.':'Necesitas al menos dos jugadores por grupo.'}</p>:<>
 {(draft.team===2||draft.pools>1)&&<details><summary>Organizar parejas y grupos</summary>{draft.ids.map((id,i)=><div className="bar29" key={id} style={{padding:8}}><span>Grupo {1+Math.floor(i/draft.team)%draft.pools} · {draft.team===2?'Pareja '+(1+Math.floor(i/2))+' · ':''}{name(id)}</span><button disabled={i===0} onClick={()=>{const ids=[...draft.ids];ids.splice(i-1,0,...ids.splice(i,1));P({...draft,ids})}}>Subir ↑</button></div>)}</details>}
 <p>Una vuelta por grupo. Las fechas son orientativas. {demo?'Esta simulación no se guarda.':'Si entra o sale un participante activo, deberás volver a generar el calendario.'}</p>
 {!demo&&<button className="primary29" disabled={busy} onClick={publish}>{busy?'Guardando…':'Publicar calendario'}</button>}</>}</>}
 {msg&&<b role="alert">{msg}</b>}
 {p&&valid&&<Board30 season={l} reload={reload} league={editing?undefined:l.id} key={JSON.stringify([l.id,p.ids,p.pools,p.team,demo,editing])} p={editing?{...p,wins:undefined}:p} custom={!!l.custom_rules} side={side} date={date} demo={demo} ranking={ranking} busy={busy} owner={owner} sport={l.sport}/>}
 </section>
}

export function PlayerLeagues({userId}:{userId:string}){
 const [mine,setMine]=useState<League[]>([]),[publics,setPublics]=useState<League[]>([]),[inbox,setInbox]=useState<Invitation[]>([]),[tab,setTab]=useState('mine'),[step,setStep]=useState(0),[format,setFormat]=useState('box'),[sport,setSport]=useState('tennis'),[name,setName]=useState(''),[description,setDescription]=useState(''),[visibility,setVisibility]=useState('private'),[startDate,setStartDate]=useState(''),[endDate,setEndDate]=useState(''),[capacity,setCapacity]=useState(''),[min,setMin]=useState(''),[max,setMax]=useState(''),[error,setError]=useState(''),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false),[selected,setSelected]=useState(''),[members,setMembers]=useState<Member[]>([]),[sent,setSent]=useState<Sent[]>([]),[players,setPlayers]=useState<Player[]>([]),[query,setQuery]=useState(''),[code,setCode]=useState(''),[found,setFound]=useState<League|null>(null);
 const [created,setCreated]=useState<{id:string;name:string;format:string;sport:string}|null>(null);
 const [rules,setRules]=useState<string|null>(null);
 const [ruleId,setRuleId]=useState<string|null>(null);
 useEffect(()=>{if(!step&&!created)return;const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=old}},[step,created]);
 const [pane29,setPane29]=useState(0);const reading=pane29!==0;useEffect(()=>{setPane29(0);setQuery("")},[selected]);
 const current=mine.find(l=>l.id===selected);const manager=current?.role==='owner'||current?.role==='admin';
 const load=useCallback(async()=>{const [a,b,c]=await Promise.all([leagueRpc<League[]>('racketon_league_mine_250'),leagueRpc<League[]>('racketon_league_explore_250'),leagueRpc<Invitation[]>('racketon_league_inbox_252')]);setMine(a);setPublics(b);setInbox(c)},[]);
 useEffect(()=>{const refresh=()=>void load().catch(e=>setError(e.message));refresh();window.addEventListener('rk36updated',refresh);return()=>window.removeEventListener('rk36updated',refresh)},[userId,load]);
 const details=useCallback(async(id:string,admin:boolean)=>{setMembers(await leagueRpc<Member[]>('racketon_league_members_255',{p_league_id:id}));setSent(admin?await leagueRpc<Sent[]>('racketon_league_sent_252',{p_league_id:id}):[])},[]);
 useEffect(()=>{setMembers([]);setSent([]);setPlayers([]);if(current?.member_status==='active')void details(current.id,!!manager).catch(e=>setError(e.message))},[current?.id,current?.member_status,manager,details]);
 async function run(fn:()=>Promise<void>){if(busy)return;setBusy(true);setError('');setNotice('');try{await fn()}catch(e){setError((e as Error).message)}finally{setBusy(false)}}
 async function mutate(rpc:string,args:Record<string,unknown>,message:string){await run(async()=>{await leagueRpc(rpc,args);await load();if(current?.member_status==='active'&&rpc!=='racketon_league_leave_251')await details(current.id,!!manager);setNotice(message)})}
 function navigate(t:string){setTab(t);setSelected('');setStep(0);setError('');setNotice('')}
 useEffect(()=>{if(step)document.querySelector('.wizardScreen')?.scrollTo(0,0)},[step])
 function begin(f='box'){navigate('mine');setRules(null);setFormat(lab26&&!classics.some(c=>c.id===f)?'box':f);setStep(1)}
 function create(e:React.FormEvent){e.preventDefault();void run(async()=>{if(format==='king'&&(!startDate||!endDate||sport==='padel'||(capacity&&Number(capacity)<4)))throw new Error('King of the Court requiere fechas, deporte individual y capacidad mínima de cuatro');if(startDate&&endDate&&endDate<=startDate)throw new Error('La fecha final debe ser posterior a la inicial');if(min&&max&&Number(min)>Number(max))throw new Error('Intervalo de rating no válido');const id=await leagueRpc<string>('racketon_league_create_250',{p_name:name.trim(),p_sport:sport,p_format:format,...(lab26?{p_rules:rules}:{}),p_description:description,p_visibility:visibility,p_starts_at:startDate?new Date(startDate+'T00:00:00').toISOString():null,p_ends_at:endDate?new Date(endDate+'T23:59:59').toISOString():null,p_max_participants:capacity?Number(capacity):null,p_min_rating:min?Number(min):null,p_max_rating:max?Number(max):null});setRules(null);setCreated({id,name:name.trim(),format,sport});setStep(0);setSelected('');setName('');setDescription('');await load()})}
 const btn=(label:string,fn:()=>void,primary=false)=><button type="button" disabled={busy} style={primary?action:{...field,width:'auto',background:'white',color:'#27272a',cursor:'pointer'}} onClick={fn}>{label}</button>;
 const tile=(l:League,own:boolean)=><div key={l.id} className="leagueTile" style={{...card,borderTop:`4px solid ${l.format==='king'?'#b58b32':'#c8102e'}`}}>{l.format==='king'?<Crown size={28} color="#a77b21"/>:<Trophy size={28} color="#c8102e"/>}<strong style={{fontSize:20}}>{l.name}</strong><small>{sportName(l.sport)} · {formatName(l.format)} · {statusName(l.status)}</small><p>{l.description}</p><small>{l.participants}{l.max_participants?` / ${l.max_participants}`:''} participantes {own?` · ${l.role==='owner'?'Propietario':l.role==='admin'?'Administrador':'Participante'}`:''}</small>{lab26&&!own&&<Read27 data={l}/>}{own?btn('Abrir liga',()=>setSelected(l.id),true):btn('Solicitar incorporación',()=>void mutate('racketon_league_join_251',{p_league_id:l.id,p_invite_code:null},'Solicitud enviada'),true)}</div>;
 return <section className={lab26?"sl257 sl276 rk27":"sl257 sl276"} style={{width:'100%',margin:0,display:'grid',gap:16,color:'#27272a'}}>{lab26&&<style>{css27+style28}</style>}<style>{`.sl257 *{box-sizing:border-box}.sl276 button:not(.wizardPick):not(.wizardRules){background-image:none!important;box-shadow:none!important}.sl276 .line button{flex-shrink:0}.sl276 .leagueDetail{justify-items:start}.sl276 .leagueDetail label{width:100%}.sl276 .leagueTile{transition:transform .15s,box-shadow .15s}.sl276 .leagueTile:hover{transform:translateY(-2px);box-shadow:0 8px 24px #17203312}.sl276 .leagueNav button{min-width:0;flex:1 1 130px!important}.sl276 .leagueNav{padding:5px;background:#fff;border:1px solid #e5e7eb;border-radius:14px}.sl257 h2,.sl257 h3,.sl257 p{margin:0}.sl257 .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:12px}.sl257 .line{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.sl257 button:disabled{opacity:.5;cursor:wait}.sl257 label{display:grid;gap:5px}.sl257 input,.sl257 select,.sl257 textarea{font-size:16px}.sl257 button{white-space:normal;overflow-wrap:anywhere}.sl257 .originalTile{min-height:175px;align-content:space-between}.sl257 .ruleDialog{width:min(680px,94vw);max-height:85dvh;overflow:auto;background:white;border-radius:18px;padding:24px;color:#27272a;display:grid;gap:14px}.sl257 .ruleOverlay{position:fixed;inset:0;background:#0009;z-index:9999;display:grid;place-items:center;padding:12px}.sl257 nav button{min-width:130px}@media(max-width:600px){.sl257 nav button{min-width:42%;font-size:13px}.sl257 .originalTile{min-height:145px}}`}</style>
 {!current&&<><div className="line" style={{justifyContent:'space-between',background:'#18181b',color:'white',padding:18,borderRadius:16}}><div><small>RACKETON · LIGAS</small><h2>Tu liga. Tus reglas.</h2><p>Una nueva forma de vivir la competición.</p></div><div className="line">{btn('Reglamento general',()=>setRuleId('general'))}{btn('Introducir código',()=>navigate('explore'))}{btn('Crear liga',()=>begin(),true)}</div></div>
 <nav className="line leagueNav">{[['mine','Mis ligas'],['explore','Explorar ligas'],['formats','Modalidades'],...(lab26?[]:[['clubs','Rankings de club']]),['invites',`Invitaciones (${inbox.length})`]].map(([id,title])=><button key={id} style={{...action,flex:1,background:tab===id?'#c8102e':'#eeeeef',color:tab===id?'white':'#27272a'}} onClick={()=>navigate(id)}>{title}</button>)}</nav></>}
 {step===0&&ruleId&&<div className="ruleOverlay" onClick={()=>setRuleId(null)}><div className="ruleDialog" role="dialog" aria-modal="true" aria-label="Reglamento" onClick={e=>e.stopPropagation()} onKeyDown={e=>{if(e.key==='Escape')setRuleId(null)}}><button autoFocus type="button" style={{...field,width:'auto',justifySelf:'end'}} onClick={()=>setRuleId(null)}>Cerrar ×</button><small>RACKETON · NORMATIVA PROPUESTA</small><h2>{ruleId==='general'?'Reglamento general':formatName(ruleId)}</h2><ol style={{paddingLeft:22,display:'grid',gap:10}}>{(ruleId==='general'?generalRules:lab26?standard27(ruleId).split('\n'):regulations[ruleId]||[]).map(r=><li key={r}>{r}</li>)}</ol><small>Reglas orientativas. El motor competitivo y su aplicación automática están pendientes.</small>{ruleId!=='general'&&(!lab26||classics.some(c=>c.id===ruleId))&&btn('Crear borrador de esta modalidad',()=>{begin(ruleId);setRuleId(null)},true)}</div></div>}
 {error&&<div role="alert" style={{...card,color:'#b91c1c'}}>{error}</div>}{notice&&<div role="status" style={{...card,color:'#15803d'}}>{notice}</div>}
 {created&&createPortal(<div role="dialog" aria-modal="true" aria-label="Liga creada con éxito" style={{position:'fixed',inset:0,zIndex:2147483000,background:'#f5f6f8',overflow:'auto',display:'grid',placeItems:'center',padding:20}}><div style={{...card,width:'min(100%,520px)',textAlign:'center',padding:32,boxShadow:'0 16px 60px #17203315'}}><div style={{margin:'auto',width:76,height:76,borderRadius:'50%',background:'#e5f5eb',color:'#16834b',display:'grid',placeItems:'center',fontSize:42}}>✓</div><h1 style={{margin:0,fontSize:30,color:'#172033'}}>¡Liga creada con éxito!</h1><p style={{color:'#64748b'}}>Tu borrador está guardado. Puedes continuar configurándolo cuando quieras.</p><div style={{background:'#17191f',color:'white',borderRadius:16,padding:24,textAlign:'left',display:'grid',gap:10}}>{created.format==='king'?<Crown color="#d8b66d" size={32}/>:<Trophy color="#fff" size={32}/>}<small style={{color:'#d8b66d'}}>{formatName(created.format)}</small><strong style={{fontSize:24}}>{created.name}</strong><span>{sportName(created.sport)} · Borrador</span></div>{error&&<p role="alert" style={{color:'#b91c1c'}}>{error}</p>}<button autoFocus type="button" disabled={busy} style={{...action,background:'#c8102e',backgroundImage:'none'}} onClick={()=>void run(async()=>{await load();setSelected(created.id);setCreated(null)})}>Ir a mi competición →</button><button type="button" style={{...field,background:'white',backgroundImage:'none'}} onClick={()=>{setCreated(null);navigate('mine');void load().catch(e=>setError(e.message))}}>Volver a mis ligas</button></div></div>,document.body)}
 {step>0&&createPortal(<div className={lab26?"sl257 wizardScreen rk27":"sl257 wizardScreen"} role="dialog" aria-modal="true" aria-label="Crear liga"><style>{` .wizardScreen{position:fixed;inset:0;z-index:2147482000;background:#f4f5f8;color:#171923;overflow:auto;overscroll-behavior:contain;font-family:inherit}.wizardTop{position:sticky;top:0;z-index:2;background:#171923;color:white;padding:18px max(20px,calc((100vw - 1160px)/2));display:flex;align-items:center;justify-content:space-between;gap:12px}.wizardMain{max-width:1200px;margin:auto;padding:28px 20px 100px;display:grid;gap:20px}.wizardMain h1{font-size:clamp(25px,4vw,40px);margin:0}.wizardGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.wizardTile{border:2px solid transparent;border-radius:18px;overflow:hidden;display:grid;gap:0;box-shadow:0 4px 14px #1112}.wizardTile.selected{border-color:#e21b45;outline:2px solid #e21b45;outline-offset:2px}.wizardPick{display:grid;gap:10px;text-align:left;border:0;background:none;color:inherit;padding:20px;cursor:pointer;min-height:150px}.wizardRules{border:0;border-top:1px solid #ffffff40;background:#0002;color:inherit;padding:12px;text-align:left;cursor:pointer;font-weight:700}.wizardFooter{position:sticky;bottom:0;background:#fff;padding:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-radius:12px;box-shadow:0 -4px 18px #1112}.wizardForm{display:grid;gap:16px;background:white;padding:24px;border-radius:18px}.wizardForm label{font-weight:600}.wizardScreen .ruleOverlay{z-index:2147483000}@media(max-width:760px){.wizardGrid{grid-template-columns:repeat(2,minmax(0,1fr))}.wizardMain{padding:20px 14px 80px}.wizardPick{padding:14px;min-height:155px}.wizardTop{padding:14px}.wizardForm{padding:16px}}@media(max-width:370px){.wizardGrid{grid-template-columns:1fr}}`}</style><header className="wizardTop"><div><strong>RACKETON / MIS LIGAS</strong><div style={{fontSize:12,marginTop:5}}>PASO {step} DE 2 · {step===1?'Modalidad':'Configuración'}</div></div>{btn('Cerrar ×',()=>setStep(0))}</header><main className="wizardMain"><div style={{height:5,background:'#ddd',borderRadius:8}}><div style={{height:5,width:step===1?'50%':'100%',background:'#c8102e',borderRadius:8}}/></div>{error&&<div role="alert" style={{...card,color:'#b91c1c'}}>{error}</div>}
 {step===1&&<>{lab26?<><h1>¿Cómo queréis competir?</h1><div>Elige un formato. En el siguiente paso podrás adaptar el reglamento.</div>
<div className="pick28">{classics.map((x,j)=>{
 const [who,how,example]=guides28[x.id]
 return <article key={x.id} style={{'--tone':['#186858','#3452ac','#bf1539','#804290'][j]} as React.CSSProperties} className={format===x.id?'on28':''}>
 <button type="button" aria-pressed={format===x.id} onClick={()=>{if(x.id!==format&&rules!==null){if(!confirm('¿Descartar las reglas en edición al cambiar de modalidad?'))return;setRules(null)}setFormat(x.id)}}>
 <Diagram28 id={x.id}/><em>{who}</em><strong>{x.title}</strong><span className="explain28">{how}</span><span className="example28"><b>Ejemplo · </b>{example}</span></button>
 <footer><span>{format===x.id?'✓ Seleccionada':''}</span><button type="button" onClick={()=>setRuleId(x.id)}>Ver reglamento →</button></footer></article>
 })}</div></>:<><h1>Elige tu forma de competir.</h1><p>Descubre las reglas antes de elegir tu modalidad.</p>{[{title:'RACKETON ORIGINALS',items:originals},{title:'RACKETON CLASSIC',items:classics}].filter(g=>!lab26||g.items===classics).map(group=><div key={group.title}><h3 style={{marginBottom:12}}>{group.title}</h3><div className="wizardGrid">{group.items.map(x=>{const idx=originals.findIndex(o=>o.id===x.id);const Icon=idx>=0?originals[idx].icon:lab26?({box:Users,ladder:TrendingUp,points:Trophy,manual:Target} as Record<string,typeof Trophy>)[x.id]||Trophy:Trophy;return <article key={x.id} className={'wizardTile '+(format===x.id?'selected':'')} style={{background:idx>=0?palette[idx]:'#353942',color:'white'}}><button type="button" className="wizardPick" aria-pressed={format===x.id} onClick={()=>{if(x.id!==format&&rules!==null){if(!confirm("¿Cambiar de modalidad y descartar el reglamento en edición?"))return;setRules(null)}setFormat(x.id)}}><Icon size={32}/><strong style={{fontSize:19}}>{x.title}</strong><span>{x.desc}</span><small>{format===x.id?'✓ Seleccionada':idx>=0?'Borrador · motor en desarrollo':'Formato clásico'}</small></button><button type="button" className="wizardRules" onClick={()=>setRuleId(x.id)}>Funcionamiento y normativa →</button></article>})}</div></div>)}</>}<div className="wizardFooter"><strong>{formatName(format)}</strong>{btn('Continuar →',()=>setStep(2),true)}</div></>}
 {step===2&&<form className="wizardForm" onSubmit={create}><h2>Configura tu competición</h2><p>{formatName(format)} · Define las condiciones de participación.</p><label>Nombre<input style={field} required minLength={3} maxLength={120} value={name} onChange={e=>setName(e.target.value)}/></label><label>Deporte<select style={field} value={sport} onChange={e=>setSport(e.target.value)}>{sports.filter(([id])=>format!=='king'||id!=='padel').map(([id,t])=><option key={id} value={id}>{t}</option>)}</select></label><label>Descripción<textarea style={field} maxLength={2000} value={description} onChange={e=>setDescription(e.target.value)}/></label><label>Acceso<select style={field} value={visibility} onChange={e=>setVisibility(e.target.value)}><option value="private">Privada · invitación directa</option><option value="public">Pública · solicitud</option><option value="invite">Por código · solicitud</option></select></label><div className="tiles"><label>Inicio<input style={field} type="date" required={format==='king'} value={startDate} onChange={e=>setStartDate(e.target.value)}/></label><label>Fin<input style={field} type="date" required={format==='king'} value={endDate} onChange={e=>setEndDate(e.target.value)}/></label><label>Capacidad (incluye propietario)<input style={field} type="number" min={format==='king'?4:2} value={capacity} onChange={e=>setCapacity(e.target.value)}/></label>{!lab26&&<><label>Rating mínimo<input style={field} type="number" min={0} step="any" value={min} onChange={e=>setMin(e.target.value)}/></label><label>Rating máximo<input style={field} type="number" min={0} step="any" value={max} onChange={e=>setMax(e.target.value)}/></label></>}</div>{lab26?<Rules27 sport={sport} format={format} value={rules} change={setRules}/>:<div style={card}><strong>Normativa de referencia</strong><ul>{(regulations[format]||[]).map(r=><li key={r}>{r}</li>)}</ul><small>Propuesta informativa; no configura automáticamente el motor competitivo.</small>{btn('Reglamento general',()=>setRuleId('general'))}</div>}<div className="wizardFooter">{btn('Atrás',()=>setStep(1))}<button style={action} disabled={busy||!!(lab26&&rules!==null&&!rules.trim())}>Guardar borrador</button></div></form>}
</main>{ruleId&&<div className="ruleOverlay" onClick={()=>setRuleId(null)}><div className="ruleDialog" role="dialog" aria-label="Normativa" onClick={e=>e.stopPropagation()}>{btn('Cerrar ×',()=>setRuleId(null))}<h2>{ruleId==='general'?'Reglamento general':formatName(ruleId)}</h2><ol style={{display:'grid',gap:12,paddingLeft:22}}>{(ruleId==='general'?generalRules:lab26?standard27(ruleId).split('\n'):regulations[ruleId]||[]).map(r=><li key={r}>{r}</li>)}</ol><small>Normativa propuesta. Aplicación automática pendiente.</small></div></div>}</div>,document.body)}
 {step===0&&tab==='mine'&&!current&&<><h3>Tus ligas</h3><div className="tiles">{mine.map(l=>tile(l,true))}</div>{!mine.length&&<div style={{...card,textAlign:'center',justifyItems:'center',padding:32}}><Trophy size={36} color="#c8102e"/><h3>Tu próxima competición empieza aquí</h3><p>Crea una liga o descubre nuevos formatos de competición.</p><div className="line">{btn('Crear liga',()=>begin(),true)}{btn('Descubrir modalidades',()=>navigate('formats'))}</div></div>}</>}
 {step===0&&tab==='clubs'&&<PlayerEnrollments084 userId={userId}/>}
 {step===0&&tab==='formats'&&<><h3>RACKETON Originals</h3><p>Nuevas formas de competir · motores en desarrollo</p><div className="tiles">{originals.map((o,i)=>{const Icon=o.icon;return <button className="originalTile" key={o.id} style={{...card,textAlign:'left',background:palette[i],color:'white',cursor:'pointer'}} onClick={()=>setRuleId(o.id)}><Icon size={30}/><strong style={{fontSize:18}}>{o.title}</strong><small>{o.desc}</small><small>Ver funcionamiento y normativa <ArrowRight size={14}/></small></button>})}</div><h3>RACKETON Classic</h3><div className="tiles">{classics.map(o=><button key={o.id} style={{...card,textAlign:'left',cursor:'pointer'}} onClick={()=>setRuleId(o.id)}><Trophy size={24} color="#c8102e"/><strong>{o.title}</strong><small>{o.desc}</small><small>Ver normativa <ArrowRight size={14}/></small></button>)}</div></>}
 {step===0&&tab==='mine'&&current&&<>{lab26&&<><div className="back28">{btn('← Mis ligas',()=>setSelected(''))}</div><Cover28 l={current}/>{current.description&&<div>{current.description}</div>}
<style>{css30}</style><nav className="nav30" aria-label="Secciones de liga">
<button aria-pressed={!reading} onClick={()=>setPane29(0)}><Users size={19}/>Participantes <sup>{current.participants}</sup></button>
{current.member_status==='active'&&<><button aria-pressed={pane29===1} onClick={()=>setPane29(1)}><CalendarDays size={19}/>{lab26&&current.format==='ladder'?current.status==='finished'?'Acta':'Rivales':'Calendario'}</button><button aria-pressed={pane29===3} onClick={()=>setPane29(3)}><Trophy size={19}/>Clasificación</button></>}
<button aria-pressed={pane29===2} onClick={()=>setPane29(2)}><BookOpen size={19}/>Reglamento</button></nav>
{(pane29===1||pane29===3)&&current.member_status==='active'&&<Calendar29 ranking={pane29===3} key={current.id+pane29} l={current} members={members} reload={load}/>}<div hidden={pane29!==2}><Read27 key={current.id} data={current} save={current.status!=='finished'&&current.role==='owner'?async v=>{await leagueRpc('racketon_league_rules_270',{p_league_id:current.id,p_rules:v});await load()}:undefined} expanded/></div></>}<div className={lab26&&reading?"hide28":"leagueDetail"} style={{...card,padding:16,...(lab26&&reading?{display:"none"}:{})}}>{!lab26&&<>{btn('← Volver a mis ligas',()=>setSelected(''))}{current.format!=='king'&&<><h2>{current.name}</h2><p>{formatName(current.format)} · {sportName(current.sport)} · {statusName(current.status)}</p><p>{current.description}</p></>}<small>{current.participants} participantes · {current.member_status==='pending'?'Solicitud pendiente':'Miembro activo'}</small></>}{current.role==='owner'&&current.status==='draft'&&classics.some(c=>c.id===current.format)&&btn('Abrir inscripciones',()=>void mutate('racketon_league_publish_250',{p_league_id:current.id},'Inscripciones abiertas'),true)}{current.visibility==='invite'&&current.invite_code&&<label>Código de acceso<input readOnly style={field} value={current.invite_code} onFocus={e=>e.target.select()}/></label>}{current.role!=='owner'&&btn('Abandonar liga',()=>{if(window.confirm('¿Abandonar esta liga?'))void mutate('racketon_league_leave_251',{p_league_id:current.id},'Has abandonado la liga')})}{!lab26&&btn('Consultar normativa',()=>setRuleId(current.format))}{!lab26&&current.format!=='king'&&<small>Calendario y motor competitivo pendientes.</small>}</div>
 {current.format==='king'&&current.member_status==='active'&&<KingCourt275 key={current.id} leagueId={current.id} leagueName={current.name} sportLabel={sportName(current.sport)} participants={current.participants} manager={!!manager} status={current.status||''} members={members} startsAt={current.starts_at} endsAt={current.ends_at} onChanged={async()=>{await load();await details(current.id,!!manager)}} />}
 <div className={lab26?'people28':''} style={lab26&&reading?{display:'none'}:undefined}>{current.member_status==='active'&&<div className="team27" style={card}><h3><Users size={20}/>Participantes</h3>{members.map(m=><div className="line" key={m.player_id}>{lab26&&<b className="avatar27">{m.display_name.slice(0,1)}</b>}<div style={{flex:1}}><strong>{m.display_name}</strong><small>{m.role==='owner'?'Organizador':m.role==='admin'?'Administrador':'Jugador'} · {m.status==='active'?'Activo':'Pendiente'}{m.rating!=null?' · Rating '+m.rating:''}</small></div>{manager&&m.player_id!==userId&&m.role!=='owner'&&<>{(m.status==='pending'?['approve','reject']:m.role==='admin'?(current.role==='owner'?['demote','expel']:[]):current.role==='owner'?['promote','expel']:['expel']).map(a=><span key={a}>{btn(({approve:'Aceptar',reject:'Rechazar',promote:'Nombrar admin',demote:'Quitar admin',expel:'Expulsar'} as Record<string,string>)[a]||a,()=>{if(window.confirm('¿Confirmar operación?'))void mutate('racketon_league_manage_251',{p_league_id:current.id,p_player_id:m.player_id,p_action:a},'Participante actualizado')})}</span>)}</>}</div>)}</div>}
 {manager&&current.status==='registration'&&<section className="iv361"><style>{inviteStyle361}</style>
 <div className="hero361"><div className="ey361"><Users size={17}/>{current.name}</div>
 <div className="name361" role="heading" aria-level={3}>Invitar jugadores</div>
 <div className="meta361">Busca por nombre o localidad para invitar a tu liga.</div></div>
 <div className="pad361">
 <div className="row361"><label className="find361"><Search361 size={19}/><input aria-label="Nombre o localidad" placeholder="Nombre o localidad" onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();e.currentTarget.closest('div')?.querySelector('button')?.click()}}} value={query} onChange={e=>setQuery(e.target.value)}/></label>
 <button type="button" className="btn361 hot361" disabled={busy} onClick={()=>void run(async()=>setPlayers(await leagueRpc<Player[]>('racketon_league_search_players_255',{p_sport:current.sport,p_query:query})))}>Buscar</button></div>
 {!!players.length&&<div><h3>Resultados · {players.length}</h3>{players.map(p=><div className="line361" key={p.player_id}><Avatar361 name={p.display_name||'Jugador'}/><div className="who361"><strong>{p.display_name}</strong><span className="mut361">{p.municipality&&p.municipality+' · '}{p.rating==null?'Sin rating':'Rating '+p.rating}</span></div>
 <button type="button" className="btn361 hot361" disabled={busy} onClick={()=>void mutate('racketon_league_invite_251',{p_league_id:current.id,p_player_id:p.player_id},'Invitación enviada')}><Plus361 size={16}/>Invitar</button></div>)}</div>}
 <div><h3>Invitaciones enviadas · {sent.length}</h3>
 {!sent.length&&<span className="mut361">Aquí verás quién ha respondido a tu invitación.</span>}
 {sent.map(i=>{const name=i.display_name||players.find(p=>p.player_id===i.player_id)?.display_name||members.find(m=>m.player_id===i.player_id)?.display_name||'Jugador invitado'
 return <div className="line361 sent361" key={i.id}><Avatar361 name={name}/><strong className="who361">{name}</strong><span className={'pill361 '+(i.status==='pending'?'waiting361':String(i.status)==='accepted'?'yes361':'')}>{i.status==='pending'&&<Clock361 size={14}/>}{statusName(i.status)}</span>
 {i.status==='pending'&&<button type="button" className="btn361" disabled={busy} onClick={()=>void mutate('racketon_league_cancel_invite_252',{p_invitation_id:i.id},'Invitación cancelada')}>Cancelar</button>}</div>})}</div></div></section>}</div></>}

 {tab==='explore'&&<><div style={card}><h3>Acceder por código</h3><input style={field} value={code} onChange={e=>{setCode(e.target.value);setFound(null)}} placeholder="Código de invitación"/>{btn('Localizar liga',()=>void run(async()=>setFound(await leagueRpc<League>('racketon_league_find_code_252',{p_code:code.trim().toLowerCase()}))))}{found&&<><strong>{found.name}</strong>{lab26&&<Read27 data={found}/>}{btn('Solicitar incorporación',()=>void mutate('racketon_league_join_251',{p_league_id:found.id,p_invite_code:code.trim().toLowerCase()},'Solicitud enviada'),true)}</>}</div><h3>Ligas públicas</h3><div className="tiles">{publics.filter(l=>!mine.some(m=>m.id===l.id)).map(l=>tile(l,false))}</div></>}
 {tab==='invites'&&<div style={card}><h3>Invitaciones recibidas</h3>{!inbox.length&&<p>No hay invitaciones pendientes.</p>}{inbox.map(i=><Invite361 key={i.invitation_id} title={i.league_name} sport={i.sport} format={lab26?i.format:undefined} custom_rules={i.custom_rules} busy={busy} respond={yes=>void mutate('racketon_league_respond_251',{p_invitation_id:i.invitation_id,p_accept:yes},'Respuesta registrada')}/>)}</div>}
 </section>;
}
