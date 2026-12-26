import {useEffect,useState} from 'react'
import {Trophy,RefreshCw,Target,CalendarDays,ChevronDown,Calculator,Info} from 'lucide-react'
import {supabase} from './supabase'
export const lab40=import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/,'')==='https://fktnnyqpwcxddusxdmqq.supabase.co'
type Match39={sport:string;league:string;at:string;home:string;away:string;mine:boolean;won:boolean;score:string;before:number;after:number;k:number;size:number;ownAvg:number;otherAvg:number}
const sports39:Record<string,string>={tennis:'Tenis',padel:'Pádel',pickleball:'Pickleball',squash:'Squash',badminton:'Bádminton',beach_tennis:'Tenis playa',table_tennis:'Tenis de mesa'}
const signed39=(n:number)=>n>0?'+'+n:String(n)
function Trend39({rows}:{rows:Match39[]}){
 const values=[rows[0].before,...rows.map(m=>m.after)]
 const min=Math.min(...values)-4,max=Math.max(...values)+4
 const line=values.map((v,i)=>[6+i*348/(values.length-1),92-(v-min)*84/(max-min)])
 return <div><svg style={{width:'100%',display:'block',maxHeight:145}} viewBox="0 0 360 100" role="img" aria-label={'Evolución de '+values[0]+' a '+values[values.length-1]+' puntos'}>
 {[20,50,80].map(y=><path key={y} d={'M0 '+y+'h360'} stroke="#ffffff30" strokeDasharray="4 5"/>)}
 <polygon points={'6,100 '+line.join(' ')+' 354,100'} fill="#ff77972b"/>
 <polyline points={line.join(' ')} stroke="#ff98ad" strokeWidth="3" strokeLinejoin="round" fill="none"/>
 {line.map(([x,y],i)=> <circle key={i} cx={x} cy={y} r={i===line.length-1?5:line.length>28?1:3} fill="white"><title>{values[i]} puntos</title></circle>)}</svg>
 <div className="between39"><small>Inicio · {values[0]}</small><small>Actual · {values.at(-1)}</small></div></div>
}
function Simulator({base}:{base:number}){
 const [opp,set]=useState(String(base)),[k,K]=useState(24)
 const valid=Number(opp)>0&&Number(opp)<=5000
 const expected=1/(1+10**((Number(opp)-base)/400))
 return <details className="card40"><summary><Calculator/> Simular un partido <ChevronDown/></summary>
 <div className="fields40"><label>Rating del rival<input type="number" value={opp} min="1" max="5000" onChange={e=>set(e.target.value)}/></label>
 <label>Formato<select value={k} onChange={e=>K(Number(e.target.value))}><option value={24}>Por puntos</option><option value={20}>Por grupos</option></select></label></div>
 <p aria-live="polite">{valid?'Si ganas, '+Math.round(base+k*(1-expected))+' puntos. Si pierdes, '+Math.round(base-k*expected)+' puntos.':'Escribe un rating entre 1 y 5.000.'}</p>
 <small>Estimación individual con valores redondeados. No guarda resultados.</small></details>
}
export function Rating40({user}:{user:string}){
 const [rows,set]=useState<Match39[]>(),[failed,F]=useState(false),[sport,S]=useState(''),[refresh,R]=useState(0),[busy,B]=useState(false)
 useEffect(()=>{if(!lab40||!supabase)return
 let live=true;const db=supabase
 async function load(){B(true)
 try{const res=await db.rpc('rk_rating39').abortSignal(AbortSignal.timeout(15000))
 if(res.error||!Array.isArray(res.data))throw Error()
 if(live){set(res.data);F(false)}
 }catch{if(live)F(true)}finally{if(live)B(false)}}
 void load();return()=>{live=false}
 },[user,refresh])
 const [limit,more]=useState(5)
 if(!lab40)return null
 const keys=[...new Set((rows||[]).map(r=>r.sport))]
 const selected=keys.includes(sport)?sport:keys[0]
 const data=(rows||[]).filter(r=>r.sport===selected),last=data.at(-1),wins=data.filter(r=>r.won).length
 const value=last?.after??1000
 return <section className="rating40"><style>{`
.rating40{container-type:inline-size;display:grid;grid-template-columns:minmax(0,1fr);gap:18px;color:#152139;text-align:left;min-width:0;font:15px/1.45 system-ui}
.rating40 *{box-sizing:border-box}
.rating40 .line40,.rating40 .between39,.rating40 summary{display:flex;align-items:center;justify-content:space-between;gap:12px}
.rating40 .line40{flex-wrap:wrap}
.rating40 h2,.rating40 h3{margin:0;color:inherit;letter-spacing:-.04em;font:800 28px/1.2 system-ui}
.rating40 h3{font-size:19px}
.rating40 button,.rating40 input,.rating40 select{background:white;border:1px solid #dfe4ed;border-radius:12px;color:#17233c;font:650 14px system-ui;min-height:44px;width:auto;padding:9px 14px;cursor:pointer;display:inline-flex;align-items:center;gap:8px;justify-content:center}
.rating40 button[aria-pressed=true]{background:#17243d;color:white}
.rating40 button:hover{border-color:#bb1236}
.rating40 .card40,.rating40 .stat40{padding:20px;border-radius:18px;background:white;border:1px solid #e1e6ef;box-shadow:0 4px 14px #18284606;min-width:0}
.rating40 .hero40{border-radius:22px;padding:26px 30px;background:radial-gradient(ellipse at 98% 140%,#d5123c,transparent 65%),#121d35;color:white;display:grid;grid-template-columns:1fr 1.3fr;gap:24px;align-items:center}
.rating40 .cap40{color:#ffb6c5;font:800 11px system-ui;letter-spacing:1.55px;text-transform:uppercase}
.rating40 .big40{font:800 60px/1.3 system-ui;letter-spacing:-3px}
.rating40 .stats40{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}
.rating40 .stat40{display:flex;align-items:center;gap:14px}
.rating40 .stat40 svg{background:#f1f4fb;color:#233c6c;padding:11px;width:46px;height:46px;border-radius:14px}
.rating40 .stat40:nth-child(2) svg{background:#dbf7eb;color:#08734e}
.rating40 .stat40:nth-child(3) svg{background:#ffe9f0;color:#ba1037}
.rating40 .stat40 strong{display:block;font:800 25px system-ui}
.rating40 small{color:#596982;font-size:13px}
.rating40 .hero40 small{color:#eef2ff}
.rating40 .delta40{display:inline-block;font:800 15px system-ui;border-radius:10px;padding:6px 11px;color:#006449;background:#dcf7ed}
.rating40 .down40{color:#aa1434;background:#ffe5ec}
.rating40 summary{cursor:pointer;list-style:none;font-weight:750;justify-content:flex-start;min-height:36px}
.rating40 summary::-webkit-details-marker{display:none}
.rating40 summary>svg:last-child{margin-left:auto;width:18px;color:#667791}
.rating40 details[open]>summary>svg:last-child{transform:rotate(180deg)}
.rating40 .match40{padding:14px 18px}
.rating40 .match40 summary>div{flex:1;min-width:0;overflow-wrap:anywhere}
.rating40 .match40 small{display:block;font-weight:500;margin-top:3px}
.rating40 .match40 summary b{font:750 15px system-ui}
.rating40 .match40 p,.rating40 .fields40{background:#f5f7fb;padding:15px;border-radius:12px;line-height:1.8;overflow-wrap:anywhere;margin-bottom:0}
.rating40 .fields40{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:12px}
.rating40 label,.rating40 input,.rating40 select{display:block;width:100%;min-width:0}
.rating40 .history40{display:grid;gap:10px;grid-template-columns:minmax(0,1fr)}
@container(max-width:720px){.rating40 .stat40{display:grid;gap:5px;padding:13px}.rating40 .stat40 svg{width:32px;height:32px;padding:6px}.rating40 .stats40{gap:7px}.rating40 .hero40{padding:20px}}
@container(max-width:540px){.rating40 .hero40,.rating40 .fields40{grid-template-columns:minmax(0,1fr);gap:14px}.rating40 .big40{font-size:46px}.rating40 .stat40{padding:10px}.rating40 .stat40 strong{font-size:21px}.rating40 .stat40 small{font-size:11px}.rating40 .match40{padding:12px}.rating40 .match40 summary{gap:7px;display:grid;grid-template-columns:1fr auto 16px}.rating40 .match40 summary b{grid-column:1;grid-row:2}.rating40 .match40 summary>div{grid-column:1/-1}.rating40 h2{font-size:24px}}
 `}</style>
 <div className="line40"><h2>Mi rating</h2><button type="button" disabled={busy} onClick={()=>R(refresh+1)}><RefreshCw size={15}/>{busy?'Cargando…':'Actualizar'}</button></div>
 {failed&&<div className="card40" role="alert">No se han podido actualizar los resultados de liga. Pulsa Actualizar para reintentar.</div>}
 {keys.length>1&&<div style={{display:'flex',flexWrap:'wrap',gap:8}}>{keys.map(s=><button type="button" key={s} onClick={()=>{S(s);more(5)}} aria-pressed={selected===s}>{sports39[s]||s}</button>)}</div>}
 {rows&&<><div className="hero40"><div><div className="cap40">{sports39[selected]||selected||'Ligas'} · Rating de prueba</div>
 <div style={{display:'flex',alignItems:'center',gap:14}}><span className="big40">{value}</span>{last&&<span className={'delta40 '+(!last.won?'down40':'')}>{signed39(value-last.before)}</span>}</div>
 <small>{last?'Cambio en el último partido':'Puntos iniciales por deporte'}</small></div>
 {last?<Trend39 rows={data}/>:<div>Cuando se confirme tu primer resultado de liga, aquí verás la evolución de tu rating.</div>}</div>
 <div className="stats40">
 <div className="stat40"><CalendarDays/><div><small>Partidos</small><strong>{data.length}</strong></div></div>
 <div className="stat40"><Trophy/><div><small>Victorias</small><strong>{wins}</strong></div></div>
 <div className="stat40"><Target/><div><small>Efectividad</small><strong>{last?Math.round(wins*100/data.length)+' %':'—'}</strong></div></div></div>
 {last&&<div className="history40"><div className="line40"><h3>Últimos partidos</h3><small>{data.length-wins} {data.length-wins===1?'derrota':'derrotas'}</small></div>
 {data.slice().reverse().slice(0,limit).map((m,i)=><details key={selected+m.at+i} className="card40 match40"><summary>
 <div>{m.mine?m.away:m.home}<small>{new Date(m.at).toLocaleDateString('es-ES',{dateStyle:'medium',timeZone:'Europe/Madrid'})} · {m.league}</small></div>
 <b>{m.won?'Victoria':'Derrota'} · {m.score}</b><span className={'delta40 '+(m.won?'':'down40')}>{signed39(m.after-m.before)}</span><ChevronDown/></summary>
 <p>{m.home} vs. {m.away} · {m.score}<br/>Tu rating pasó de <strong>{m.before} a {m.after}</strong>.<br/>{m.size===2?'Medias de las parejas':'Nivel previo'} · {m.ownAvg} frente a {m.otherAvg}.<br/>{m.k===24?'Liga por puntos':'Liga por grupos'} · Factor {m.k}.</p></details>)}
 {data.length>limit&&<button type="button" onClick={()=>more(limit+5)}>Ver más partidos</button>}</div>}
 <Simulator key={selected+String(value)} base={value}/>
 <details className="card40"><summary><Info/>Cómo se calcula<ChevronDown/></summary><p>Cada deporte empieza en 1.000 puntos Elo. Vencer a un rival más fuerte suma más. En dobles se compara la media de cada pareja.</p><p>El factor es 24 por puntos y 20 por grupos. Solo cuentan resultados confirmados de calendarios vigentes. El cálculo conserva decimales y se muestra redondeado.</p><small>Esta simulación no modifica tu rating oficial.</small></details></>}
 </section>
}
