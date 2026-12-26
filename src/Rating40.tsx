import {useEffect,useState} from 'react'
import {RefreshCw,ChevronDown,Calculator,Info} from 'lucide-react'
import {supabase} from './supabase'
export const lab40=import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/,'')==='https://fktnnyqpwcxddusxdmqq.supabase.co'
type Match39={sport:string;league:string;at:string;home:string;away:string;mine:boolean;won:boolean;score:string;before:number;after:number;k:number;size:number;ownAvg:number;otherAvg:number}
const sports39:Record<string,string>={tennis:'Tenis',padel:'Pádel',pickleball:'Pickleball',squash:'Squash',badminton:'Bádminton',beach_tennis:'Tenis playa',table_tennis:'Tenis de mesa'}
const signed39=(n:number)=>n>0?'+'+n:String(n)
function Score41({m}:{m:Match39}){
 const sets=m.score.split(' ').map(s=>s.split('-').map(Number))
 const ix=m.mine?0:1
 const teams=[m.mine?m.home:m.away,m.mine?m.away:m.home]
 const diff=m.after-m.before
 const tie=sets.length===3&&Math.max(...sets[2])>=10&&['tennis','padel','beach_tennis'].includes(m.sport)
 const winCount=sets.filter(s=>s[ix]>s[1-ix]).length
 return <article className="game41">
 <div className="board41">
 <div className="row41"><span className={'chip41 '+(m.won?'yes41':'no41')}>{m.won?'Victoria':'Derrota'}　{winCount} – {sets.length-winCount}</span><small>{new Date(m.at).toLocaleDateString('es-ES',{dateStyle:'medium',timeZone:'Europe/Madrid'})}</small></div>
 <h3>{m.league}</h3>
 <div className="table41"><table><thead><tr><th>{m.size===2?'Parejas':'Jugadores'}</th>{sets.map((_,i)=><th key={i}>{tie&&i===2?'STB':i+1}</th>)}</tr></thead>
 <tbody>{teams.map((team,i)=><tr key={i}><th scope="row">{team} {i===0&&<em>{m.size===2?'Tu pareja':'Tú'}</em>}</th>
 {sets.map((s,j)=><td key={j}><span className={s[i^ix]>s[1-(i^ix)]?'set41':''}>{s[i^ix]}</span></td>)}</tr>)}</tbody></table></div>
 {tie&&<small>STB · Súper tie-break</small>}
 </div>
 <div className="impact41"><div className="row41"><strong>Cambio de rating</strong><span className={'chip41 '+(diff>=0?'yes41':'no41')}>{signed39(diff)} pts</span></div>
 <div className="flow41"><div><small>Antes</small><b>{m.before}</b></div><span>⟶</span><div><small>Después</small><b>{m.after}</b></div></div>
 <div className="why41">{m.ownAvg===m.otherAvg?'Nivel inicial igualado.':m.ownAvg<m.otherAvg?'Rival con mayor rating.':'Rival con menor rating.'} {m.size===2?'Medias de pareja':'Rating previo'} · {m.ownAvg} frente a {m.otherAvg}.</div>
 <details><summary>Ver cálculo <ChevronDown size={16}/></summary><p>{m.k===24?'Liga por puntos':'Liga por grupos'} · Factor {m.k}. Probabilidad estimada de victoria del {Math.round(100/(1+10**((m.otherAvg-m.ownAvg)/400)))} %. {m.won?'Ganas puntos por la victoria.':'Pierdes puntos por la derrota.'} El margen del marcador no modifica el cálculo.</p></details></div>
 </article>
}
const style41=`
.r41{container-type:inline-size;display:grid;grid-template-columns:minmax(0,1fr);gap:18px;color:#131f37;font:15px/1.45 system-ui;text-align:left;--edge:#e1e6ef}
.r41 *{box-sizing:border-box}
.r41 h2,.r41 h3{margin:0;color:inherit;font:800 21px/1.2 system-ui;letter-spacing:-.6px}
.r41 h2{font-size:30px}
.r41 .row41,.r41 .between39,.r41 summary{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.r41 small,.r41 .why41{color:#58677f;font-size:13px;font-weight:500}
.r41 button,.r41 input,.r41 select{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:42px;width:auto;background:white;color:#243452;border:1px solid var(--edge);border-radius:11px;padding:8px 14px;cursor:pointer;font:650 14px system-ui}
.r41 button[aria-pressed=true]{background:#17243d;color:white}
.r41 button:hover{border-color:#bb1236}
.r41 .duo41,.r41 .game41,.r41 .tools41,.r41 .fields40{display:grid;grid-template-columns:1.55fr 1fr;gap:16px;min-width:0}
.r41 .hero41,.r41 .balance41,.r41 .game41,.r41 .card40{background:white;border-radius:20px;box-shadow:0 5px 16px #13203b08;border:1px solid var(--edge);overflow:hidden;min-width:0;overflow-wrap:anywhere}
.r41 .hero41{isolation:isolate;position:relative;background:linear-gradient(112deg,#10192f 32%,#392038 68%,#c50c35);color:white;padding:25px;border:0;display:grid;align-content:center}
.r41 .hero41 svg.court41{position:absolute;width:60%;right:-6%;top:0;height:100%;z-index:-1}
.r41 .hero41 b{font:850 66px/1.2 system-ui;letter-spacing:-3px;margin-right:15px;vertical-align:middle}
.r41 .hero41 small{color:#f5e1e9}
.r41 .cap41{font:800 12px system-ui;letter-spacing:1.4px;text-transform:uppercase}
.r41 .chip41{font:800 14px system-ui;padding:7px 12px;border-radius:9px;white-space:nowrap;vertical-align:middle}
.r41 .yes41{background:#d9f7eb;color:#09644b}
.r41 .no41{background:#ffe5ed;color:#af1134}
.r41 .balance41{display:grid;grid-template-columns:1fr 1.15fr;align-items:center;gap:18px;padding:20px}
.r41 .circle41{width:min(100%,130px);aspect-ratio:1;border-radius:50%;display:grid;place-items:center;justify-self:center}
.r41 .circle41 div{border-radius:50%;background:white;width:83%;aspect-ratio:1;display:grid;place-content:center;text-align:center}
.r41 .circle41 b{font:800 clamp(18px,3cqi,26px) system-ui}
.r41 .balance41 .row41{padding:9px 0;font-size:14px;border-bottom:1px solid var(--edge)}
.r41 .balance41 .row41:last-child{border:0}
.r41 .balance41 strong{font-size:18px}
.r41 .game41{gap:0}
.r41 .board41,.r41 .impact41{padding:22px;min-width:0}
.r41 .board41 h3{margin:14px 0}
.r41 .impact41{background:#f9faff;border-left:1px solid var(--edge)}
.r41 .table41{overflow:auto}
.r41 table{border-collapse:collapse;width:100%;margin:0 0 6px;table-layout:auto;background:none}
.r41 table th,.r41 table td{border:none;background:none;text-align:center;padding:6px 2px;color:#18253d;font:700 15px system-ui;text-transform:none;white-space:normal}
.r41 table th:first-child{text-align:left;width:100%;overflow-wrap:anywhere}
.r41 table thead th{font:650 12px system-ui;color:#62718a}
.r41 table tbody tr{border-top:1px solid #e8ebf3}
.r41 table td span{display:grid;place-items:center;width:34px;height:36px;border-radius:8px;background:#f2f4f9;font-size:17px}
.r41 table td .set41{background:#162741;color:white}
.r41 em{font:700 11px system-ui;padding:3px 6px;border-radius:6px;color:#bc0f34;background:#ffedf1;white-space:nowrap}
.r41 .flow41{display:flex;align-items:center;justify-content:space-between;gap:9px;margin:17px 0;color:#7a889e}
.r41 .flow41 b{display:block;color:#18253d;font:800 29px system-ui}
.r41 .impact41 summary{margin-top:14px;color:#b61134}
.r41 summary{cursor:pointer;list-style:none;font:700 14px system-ui}
.r41 summary::-webkit-details-marker{display:none}
.r41 .card40{padding:18px}
.r41 .card40 summary{justify-content:flex-start;gap:10px}
.r41 .card40 summary svg:first-child{color:#bf1238;width:21px}
.r41 .card40 summary svg:last-child{margin-left:auto;width:17px}
.r41 .tools41,.r41 .fields40{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}
.r41 .fields40{margin-top:14px}
.r41 .fields40 input,.r41 .fields40 select{display:block;width:100%;min-width:0}
.r41 .chart41{background:#16233d;padding:18px;border-radius:18px;color:white}
.r41 .chart41 small{color:white}
@container(max-width:800px){.r41 .duo41,.r41 .game41{grid-template-columns:minmax(0,1fr)}.r41 .impact41{border:0;border-top:1px solid var(--edge)}.r41 .circle41{width:100px}.r41 .balance41{padding:12px 20px}.r41 .balance41 .row41{padding:4px 0}.r41 .flow41{justify-content:start;gap:24px}}
@container(max-width:520px){.r41 .tools41{grid-template-columns:minmax(0,1fr)}.r41 .board41,.r41 .impact41,.r41 .hero41{padding:15px}.r41 .hero41 b{font-size:50px}.r41 table td span{width:26px;height:31px;font-size:15px}.r41 table th{font-size:13px}.r41 .hero41 svg.court41{opacity:.6;right:-16%}.r41 h2{font-size:24px}.r41 .balance41{gap:10px}.r41 .circle41{width:min(100%,96px)}}
`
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
 const pct=last?Math.round(wins*100/data.length):0
 return <section className="r41"><style>{style41}</style>
 <div className="row41"><h2>Mi rating</h2><button type="button" disabled={busy} onClick={()=>R(refresh+1)}><RefreshCw size={16}/>{busy?'Cargando…':'Actualizar'}</button></div>
 {failed&&<div role="alert">No se pudo actualizar el historial de liga. Pulsa Actualizar para reintentar.</div>}
 {keys.length>1&&<div style={{display:'flex',flexWrap:'wrap',gap:8}}>{keys.map(s=><button type="button" key={s} onClick={()=>{S(s);more(5)}} aria-pressed={selected===s}>{sports39[s]||s}</button>)}</div>}
 {rows&&<><div className="duo41"><div className="hero41">
 <svg className="court41" viewBox="0 0 300 200" aria-hidden="true"><g transform="rotate(-28 150 100)" stroke="#ffffff55" fill="none" strokeWidth="2"><rect x="30" y="24" width="300" height="152"/><path d="M30 41H330M30 159H330M180 24V176M97 41V159M263 41V159M97 100H263"/></g><g transform="translate(165 91) rotate(30)"><circle cy="10" r="26" fill="#10092844"/><circle r="26" fill="#e1f860"/><path d="M-19 -18Q4 0 -19 18M19 -18Q-4 0 19 18" fill="none" stroke="white" strokeWidth="3"/></g></svg>
 <div className="cap41">{sports39[selected]||selected||'Ligas'} · Rating LAB</div>
 <div><b>{value}</b>{last&&<span className={'chip41 '+(last.won?'yes41':'no41')}>{signed39(value-last.before)}</span>}</div>
 <small>{last?'Tras el último partido':'Puntos iniciales'}</small></div>
 <div className="balance41"><div className="circle41" style={{background:'conic-gradient(#0e997a '+pct+'%, #e8edf5 0)'}}><div><b>{last?pct+' %':'—'}</b><small>Victorias</small></div></div>
 <div>{['Partidos','Victorias','Derrotas'].map((name,i)=><div key={name} className="row41"><span>{name}</span><strong>{[data.length,wins,data.length-wins][i]}</strong></div>)}</div></div></div>
 {last?<><h3>Último partido</h3><Score41 m={last}/>
 {data.length>1&&<><details className="chart41"><summary>Evolución · {data.length} partidos <ChevronDown/></summary><Trend39 rows={data}/></details>
 <h3>Partidos anteriores</h3>{data.slice(0,-1).reverse().slice(0,limit).map((m,i)=><details className="card40" key={selected+m.at+i}><summary>{m.mine?m.away:m.home} · {m.won?'Victoria':'Derrota'} · {signed39(m.after-m.before)} pts <ChevronDown/></summary><Score41 m={m}/></details>)}
 {data.length-1>limit&&<button type="button" onClick={()=>more(limit+5)}>Ver más partidos</button>}</>}</>:<div className="card40">El marcador aparecerá al confirmar tu primer resultado de liga.</div>}
 <div className="tools41"><Simulator key={selected+String(value)} base={value}/><details className="card40"><summary><Info/>Cómo se calcula<ChevronDown/></summary><p>Cada deporte empieza en 1.000 puntos Elo. Vencer a un rival más fuerte suma más. En dobles se compara la media de cada pareja.</p><p>El factor es 24 por puntos y 20 por grupos. Solo cuentan resultados confirmados de calendarios vigentes. Se muestran valores redondeados.</p><small>Simulación sin efecto en el rating oficial.</small></details></div></>}
 </section>
}
