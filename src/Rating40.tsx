import {useEffect,useState} from 'react'
import {RefreshCw,ChevronDown,Calculator,Info} from 'lucide-react'
import {supabase} from './supabase'
export const lab40=import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/,'')==='https://fktnnyqpwcxddusxdmqq.supabase.co'
const kinds44={friendly:'Amistoso',challenge:'Desafío',league:'Liga',tournament:'Torneo',official:'Torneo oficial'}
type Kind44=keyof typeof kinds44
const weights44:Record<Kind44,number>={friendly:.6,challenge:.85,league:1,tournament:1.15,official:1.5}
const factor44=(v:number)=>'× '+v.toFixed(2).replace('.',',')
type Match39={factor139?:number|null;factor134?:number|null;rival134?:number|null;origin:Kind44;weight:number;sport:string;league:string;at:string;home:string;away:string;mine:boolean;won:boolean;score:string;before:number;after:number;ready:boolean;share:number;size:number;ownAvg:number;otherAvg:number}
const sports39:Record<string,string>={tennis:'Tenis',padel:'Pádel',pickleball:'Pickleball',squash:'Squash',badminton:'Bádminton',beach_tennis:'Tenis playa',table_tennis:'Tenis de mesa'}
const signed39=(n:number)=>(n>0?'+':'')+String(Math.round(n*1000)/1000).replace('.',',')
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
 <div className="row41"><h3>{m.league}</h3><span className={'origin44 '+m.origin}>{m.origin==='league'?'Liga · ':''}{factor44(m.weight)}</span></div>
 <div className="table41"><table><thead><tr><th>{m.size===2?'Parejas':'Jugadores'}</th>{sets.map((_,i)=><th key={i}>{tie&&i===2?'STB':i+1}</th>)}</tr></thead>
 <tbody>{teams.map((team,i)=><tr key={i}><th scope="row">{m.size===2?<><small style={{display:'block',color:i?'#58667a':'#ab1035'}}>{i?'Rivales':'Tu pareja'}{m.ready?' · '+show(i?m.otherAvg:m.ownAvg,m.sport):''}</small>{team.split(' / ').map((name,j)=><div key={j}>{name}</div>)}</>:team} {i===0&&m.size!==2&&<em>Tú</em>}</th>
 {sets.map((s,j)=><td key={j}><span className={s[i^ix]>s[1-(i^ix)]?'set41':''}>{s[i^ix]}</span></td>)}</tr>)}</tbody></table></div>
 {tie&&<small>STB · Súper tie-break</small>}
 </div>
 <div className="impact41">{!m.ready?<strong>Rating pendiente</strong>:<><div className="row41"><strong>Cambio de rating</strong><span className={'chip41 '+(diff>=0?'yes41':'no41')}>{signed39(diff)}</span></div>
 <div className="flow41"><div><small>Antes</small><b>{show(m.before,m.sport)}</b></div><span>⟶</span><div><small>Después</small><b>{show(m.after,m.sport)}</b></div></div>
 <div className="why41">{m.ownAvg===m.otherAvg?'Nivel inicial igualado.':m.ownAvg<m.otherAvg?'Rival con mayor rating.':'Rival con menor rating.'} {m.size===2?'Medias de pareja':'Rating previo'} · {show(m.ownAvg,m.sport)} frente a {show(m.otherAvg,m.sport)}.</div>
 {m.sport==='tennis'&&m.size===1&&diff!==0&&m.won!==(diff>0)&&<div style={{background:'#edf5f5',color:'#113b39',padding:14,borderRadius:12,overflowWrap:'anywhere'}}><strong>{m.won?'¿Por qué baja tu rating si ganaste?':'¿Por qué sube tu rating si perdiste?'}</strong><p style={{margin:'6px 0 0'}}>Ganaste el {m.share} % de los juegos. Con los niveles previos, el modelo esperaba que consiguieras {m.won?'más':'menos'} juegos. En estos casos el ajuste se limita a 0,12 puntos.</p></div>}
 {m.factor139!=null&&<div style={{background:'#edf5f5',color:'#113b39',borderRadius:12,padding:14,overflowWrap:'anywhere'}}><strong>Tu ajuste en dobles</strong><p>El marcador es compartido. Tu experiencia determina cuánto se mueve tu nivel.</p><b>Factor del grupo · × {m.factor139.toFixed(2).replace('.',',')}</b><p style={{marginBottom:0}}>Cuenta la experiencia de los otros tres en partidos sin ti. Repetir compañero o rivales reduce el peso del encuentro.</p></div>}
 {m.factor134!=null&&<div className="why41"><strong>Factor del rival · × {m.factor134.toFixed(2).replace('.',',')}</strong><br/>Cuenta su experiencia contra otros jugadores y cuántas veces os habéis enfrentado.</div>}
 <details><summary>Ver cálculo <ChevronDown size={16}/></summary><p>{kinds44[m.origin]} · {factor44(m.weight)} sobre el ajuste base.</p><p>Tu parte del marcador · {m.share} % de los {['tennis','padel','beach_tennis'].includes(m.sport)?'juegos':'puntos'}. Comparamos el resultado y ese porcentaje con lo esperado según el nivel rival.</p></details></>}</div>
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
.r41 .origin44{font:750 13px system-ui;color:#264272;background:#e8effb;padding:6px 11px;border-radius:20px}
.r41 .origin44.official{background:#fff0c7;color:#714200}
.r41 .origin44.friendly{background:#dbf7eb;color:#08634b}
.r41 .factor44{display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1px solid #e8ebf3}
.r41 .banner44{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.r41 .banner44 button{font:650 13px system-ui;min-height:40px;padding:8px 12px}
.r41 .wizard43{border-top:4px solid #c81036}
.r41 .steps43,.r41 .options43{display:flex;gap:8px;margin:18px 0}
.r41 .steps43 span{height:5px;border-radius:4px;flex:1}
.r41 .options43{flex-wrap:wrap}
.r41 .options43 button{flex:1 1 105px;background:#f4f6fb;min-height:50px}
.r41 .options43 button:hover{background:#17243d;color:white}
.r41 .review43{display:grid;grid-template-columns:1fr 170px;gap:12px;padding:12px 0;align-items:center;border-bottom:1px solid #edf0f7}
.r41 .avg45{grid-column:1/-1;display:flex;justify-content:space-around;background:#eef3fa;padding:12px;border-radius:12px;font-size:13px}.avg45 b{display:block;font-size:19px}.r41 .mode43{background:#e5eaf2;border-radius:15px;padding:4px;display:flex}
.r41 .mode43 button{background:transparent;border:none}
.r41 .mode43 button[aria-pressed=true]{background:#15233f;color:#fff}
.r41 .status43{border-radius:14px;padding:15px;background:#fff3d8;color:#784400;font-size:14px}
@container(max-width:520px){.r41 .review43{grid-template-columns:1fr}.r41 .mode43{width:100%}.r41 .mode43 button{flex:1}.r41 .options43 button{flex-basis:42%}.r41 select{width:100%}.r41 .hero41 b{font-size:38px}}
`
function Trend39({rows}:{rows:Match39[]}){
 const values=[rows[0].before,...rows.map(m=>m.after)]
 const min=Math.min(...values)-.03,max=Math.max(...values)+.03
 const line=values.map((v,i)=>[6+i*348/(values.length-1),92-(v-min)*84/(max-min)])
 return <div><svg style={{width:'100%',display:'block',maxHeight:145}} viewBox="0 0 360 100" role="img" aria-label={'Evolución de '+values[0]+' a '+values[values.length-1]+' puntos'}>
 {[20,50,80].map(y=><path key={y} d={'M0 '+y+'h360'} stroke="#ffffff30" strokeDasharray="4 5"/>)}
 <polygon points={'6,100 '+line.join(' ')+' 354,100'} fill="#ff77972b"/>
 <polyline points={line.join(' ')} stroke="#ff98ad" strokeWidth="3" strokeLinejoin="round" fill="none"/>
 {line.map(([x,y],i)=> <circle key={i} cx={x} cy={y} r={i===line.length-1?5:line.length>28?1:3} fill="white"><title>{values[i]} puntos</title></circle>)}</svg>
 <div className="between39"><small>Inicio · {values[0]}</small><small>Actual · {values.at(-1)}</small></div></div>
}
const bounds=(s:string)=>s==='tennis'?[1,16.5,3,.65,.8]:s==='padel'?[0,7,1.8,.21,.25]:s==='pickleball'?[2,8,1.3,.18,.45]:[1,10,2.4,.32,({badminton:.35,squash:.55,table_tennis:.15,beach_tennis:.4} as Record<string,number>)[s]??.4]
const show=(n:number,s:string)=>n.toFixed(s==='pickleball'?3:2).replace('.',',')
type Ref129={utrMode:string;utr?:number;date?:string;circuit:string;ranking?:number;year?:number;activity:string}
function References130({existing,sport,size,history}:{history:Match39[];existing:boolean;sport:string;size:number}){
 const singles=sport==='tennis'&&size===1
 const label=({tennis:'UTR',padel:'Playtomic',pickleball:'DUPR'} as Record<string,string>)[sport]
 const circuits:Record<string,string[]>={tennis:['ATP','WTA','ITF Junior','ITF World Tennis Tour','ITF Masters'],padel:['FIP'],pickleball:['PPA','APP'],badminton:['BWF'],squash:['PSA','WSF'],table_tennis:['ITTF'],beach_tennis:['ITF Beach Tennis']}
 const modality=size===1?'individual':'de dobles'
 const first=label?0:1
 const max=sport==='tennis'?16.5:10
 const [saved,S]=useState<Ref129|null>(null),[busy,B]=useState(true),[error,E]=useState(''),[page,P]=useState(existing?-1:first)
 const [mode,M]=useState(label?'':'none'),[utr,U]=useState(''),[date,D]=useState(''),[circuit,C]=useState(''),[rank,R]=useState(''),[year,Y]=useState(''),[activity,A]=useState('')
 const today=new Date().toISOString().slice(0,10)
 const known=mode==='known',ranked=!!circuit&&!['none','unknown'].includes(circuit)
 const val=utr.trim().replace(',','.')
 const good=[!!mode&&(!known||(/^\d{1,2}([.]\d{1,2})?$/.test(val)&&+val>=(sport==="tennis"?1:0)&&+val<=max&&!!date&&date<=today)),!!circuit&&(!ranked||(/^[1-9]\d{0,6}$/.test(rank)&&/^\d{4}$/.test(year)&&+year>=1900&&+year<=+today.slice(0,4))),!!activity]
 async function load(write=false){
 B(true);E('')
 try{
 if(!supabase)throw Error()
 const {data,error}=await supabase.rpc(singles?'rk_tennis129':'rk_refs130',{...(singles?{}:{sport,sz:size}),p:write?{utrMode:mode,...(known?{utr:+val,date}:{}),circuit,...(ranked?{ranking:+rank,year:+year}:{}),activity}:null})
 if(error)throw error
 S(data)
 }catch{E('No se pudieron consultar o guardar las referencias. Inténtalo de nuevo.')}finally{B(false)}
 }
 useEffect(()=>{void load()},[])
 function summary(v:Ref129){return <div className="info129">
 {label&&<div>{label}<b>{v.utrMode==='known'?Number(v.utr).toFixed(2).replace('.',',')+' · '+v.date?.split('-').reverse().join('/') :v.utrMode==='none'?'Sin referencia':'Desconocido'}</b></div>}
 <div>Mejor ranking<b>{v.circuit==='none'?'Sin ranking':v.circuit==='unknown'?'Desconocido':v.circuit+' · Nº '+v.ranking+' · '+v.year}</b></div>
 <div>Partidos al responder<b>{v.activity} en 90 días</b></div></div>}
 return <><section className="card40 ref129" aria-label={"Referencias de "+sports39[sport]}>
 <style>{`.r41 .ref129{display:grid;gap:14px;min-width:0;overflow-wrap:anywhere}
 .ref129 .head129{background:linear-gradient(115deg,#11213d,#55182e);color:white;padding:16px;border-radius:14px;display:grid;gap:6px}
 .ref129 .head129 b{font-size:20px;color:white}
 .ref129 progress{width:100%;accent-color:#e42c50}
 .ref129 .info129{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:10px}
 .ref129 .info129 div{background:#f1f5fa;padding:14px;border-radius:12px;color:#425675}
 .ref129 .info129 b{display:block;color:#10203a;margin-top:6px}
 .r41 .ref129 :is(button,input,select){min-height:46px;max-width:100%;min-width:0;font-size:16px;padding:10px;border-radius:12px;white-space:normal;height:auto}
 .ref129 label{display:grid;gap:6px;font-weight:600;min-width:0}
 .ref129 :is(input,select){box-sizing:border-box;width:100%;border:1px solid #9aa8be;background:white;color:#14243c}
 .r41 .ref129 button.next129{background:#ab1134;color:white}
 .r41 .ref129 :focus-visible{outline:3px solid #1078bd;outline-offset:3px}`}</style>
 <div className="head129"><span>{sports39[sport]} · {size===1?"Individual":"Dobles"}</span><b>Referencias deportivas</b>
 {page>=0&&!saved&&<progress aria-label="Progreso" max={4-first} value={page+1-first}/>}</div>
 {busy?<span role="status">Consultando referencias…</span>:error?<><span role="alert">{error}</span><button type="button" onClick={()=>void load()}>Actualizar referencias</button></>:saved?<><small>Datos declarados · Sin verificación externa</small>{summary(saved)}</>:page<0?<button type="button" onClick={()=>P(first)}>Añadir referencias deportivas</button>:<>
 <strong aria-live="polite">{page<3?'Paso '+(page+1-first)+' de '+(3-first):'Revisa tus respuestas'}</strong>
 {page===0&&<><label>¿Conoces tu último nivel {label} {modality}?<select value={mode} onChange={e=>M(e.target.value)}><option value="">Elige una opción</option><option value="known">Sí, lo he consultado</option><option value="unknown">No lo recuerdo</option><option value="none">No tengo ese dato</option></select></label>
 {known&&<><label>Nivel {label}<input inputMode="decimal" placeholder="Usa coma o punto" value={utr} onChange={e=>U(e.target.value)}/></label>
 <label>Fecha de consulta<input type="date" max={today} value={date} onChange={e=>D(e.target.value)}/></label>
 <small>Usa el valor consultado, con hasta dos decimales. Si solo tienes una estimación, selecciona «No lo recuerdo».</small></>}</>}
 {page===1&&<><label>¿Has tenido ranking internacional {modality}?<select value={circuit} onChange={e=>C(e.target.value)}><option value="">Elige una opción</option><option value="none">Nunca</option><option value="unknown">No recuerdo los datos</option>{[...(circuits[sport]||[]),'Otro'].map(x=><option key={x}>{x}</option>)}</select></label>
 {ranked&&<><label>Mejor puesto<input inputMode="numeric" value={rank} onChange={e=>R(e.target.value)}/></label><label>Año en que lo alcanzaste<input inputMode="numeric" placeholder="AAAA" value={year} onChange={e=>Y(e.target.value)}/></label><small>Si jugaste en varios circuitos, elige el más representativo. Indica un año pasado o el actual.</small></>}</>}
 {page===2&&<label>¿Cuántos partidos {modality} has jugado en los últimos 90 días?<select value={activity} onChange={e=>A(e.target.value)}><option value="">Elige una opción</option>{['0','1-3','4-9','10+'].map(x=><option key={x}>{x}</option>)}</select></label>}
 {page===3&&<>{summary({utrMode:mode,utr:+val,date,circuit,ranking:+rank,year:+year,activity})}<strong>Al guardar, tus respuestas quedarán bloqueadas.</strong></>}
 <div className="row41"><button type="button" onClick={()=>P(page===first?-1:page-1)}>{page>first?'Volver':'Ahora no'}</button>
 <button type="button" className="next129" disabled={page===3?!good.every(Boolean):!good[page]} onClick={()=>page===3?void load(true):P(page+1)}>{page===3?'Guardar referencias':'Continuar'}</button></div></>}
 <small>Estos datos son opcionales. Se guardan por separado y no modifican tu rating ni los datos de otras modalidades.</small></section>{singles&&!busy&&!error&&<Trial131 history={history} profile={saved}/>}</>
}
function Initial42({sport,done}:{sport:string;done:()=>void}){
 const [a,A]=useState<number[]>([]),[busy,B]=useState(false),[error,E]=useState('')
 const choices=['Nunca','A veces','A menudo','Casi siempre','Siempre']
 const skill:Record<string,string>={padel:'¿Defiendes tras el rebote en pared con control?',tennis:'¿Colocas el segundo servicio bajo presión?',pickleball:'¿Controlas los dinks en la cocina?',badminton:'¿Alternas dejadas y golpes de fondo con precisión?',squash:'¿Recuperas la T después de golpear?',table_tennis:'¿Lees el efecto del saque rival?',beach_tennis:'¿Controlas la volea ante golpes rápidos?'}
 const questions=['¿Mantienes un intercambio de diez golpes a ritmo medio?',skill[sport],'¿Cambias de dirección bajo presión sin perder el control?','¿Ganas partidos contra jugadores de competición regional?']
 async function save(){if(!supabase||busy)return;B(true);try{const r=await supabase.rpc('rk_seed42',{s:sport,answers:a});if(r.error)throw r.error;done()}catch{E('No se pudo guardar. Actualiza para comprobar tu nivel.')}finally{B(false)}}
 const current=questions[a.length]
 return <div className="card40 wizard43">
 <div className="row41"><strong>Nivel inicial · {sports39[sport]}</strong><small>{current?'Pregunta '+(a.length+1)+' de 4':'Revisa tus respuestas'}</small></div>
 <div className="steps43">{questions.map((_,i)=><span key={i} style={{background:i<a.length?'#13765b':i===a.length?'#ce1036':'#e5e9f1'}}/>)}</div>
 {current?<><h3 aria-live="polite">{current}</h3>
 <div className="options43">{choices.map((c,i)=><button type="button" key={i} onClick={()=>A([...a,i])}>{c}</button>)}</div></>:<>
 {questions.map((question,i)=><div key={i} className="review43"><span>{question}</span><select disabled={busy} aria-label={question} value={a[i]} onChange={e=>A(a.map((x,j)=>i===j?Number(e.target.value):x))}>{choices.map((c,j)=><option key={j} value={j}>{c}</option>)}</select></div>)}
 <p>Al confirmar, la autoevaluación de {sports39[sport]} quedará bloqueada para las dos modalidades. Sirve de punto de partida. Para mostrar una estimación deportiva hacen falta resultados.</p></>}
 <div className="row41">{a.length>0?<button type="button" disabled={busy} onClick={()=>A(a.slice(0,-1))}>Volver</button>:<small>Al final podrás revisar las cuatro respuestas.</small>}
 {!current&&<button type="button" aria-pressed="true" disabled={busy} onClick={save}>{busy?'Guardando…':'Confirmar nivel inicial'}</button>}</div>
 {error&&<p role="alert">{error}</p>}</div>
}
function Simulator({base,sport,n,pair,total,distinct}:{distinct:number;total:number;pair:boolean;base:number;sport:string;n:number}){
 const [lo,hi,d,k,w]=bounds(sport)
 const [kind,K]=useState<Kind44>('league')
 const [opp,set]=useState(String(base)),[share,H]=useState(55)
 const [mate,A]=useState(String(base)),[second,C]=useState(String(base))
 const own=pair?(base+Number(mate))/2:base,other=pair?(Number(opp)+Number(second))/2:Number(opp)
 const valid=(pair?[mate,opp,second]:[opp]).every(v=>v.trim()!==''&&Number(v)>=lo&&Number(v)<=hi)
 const expected=1/(1+10**((other-own)/d))
 const calc=(won:number,factor=1)=>{
 const single=sport==='tennis'&&!pair
 const shift=k*weights44[kind]*(won*(1-w)+share/100*w-expected)
 const extra=total>=2&&total<30&&distinct>=2?12*Math.min(1,Math.max(0,Math.abs(own-other)-.35))*Math.exp(-total/22)*Math.min(1,(30-total)/10):0
 const boost=1+extra+6*Math.min(1,Math.max(0,Math.abs(own-other)-.5))*Math.exp(-total/15)
 const x=shift*boost, magnitude=Math.abs(x)
 const adjusted=(won===1)!==(x>0)?x/(1+magnitude/.12):magnitude>.35?Math.sign(x)*(.35+.30*(magnitude-.35)/(magnitude-.05)):x
 const movement=single?adjusted:shift*factor
 return show(Math.min(hi,Math.max(lo,base+movement/Math.sqrt(1+(single?n:sport==='tennis'?n/(1+n/50):sport==='padel'&&pair?n/(1+n/40):Math.min(n,30))/10))),sport)
 }
 return <details className="card40"><summary><Calculator/> Simular {pair?'dobles':'individual'} <ChevronDown/></summary><select style={{width:'100%',marginTop:14}} aria-label="Tipo de partido" value={kind} onChange={e=>K(e.target.value as Kind44)}>{(Object.keys(kinds44) as Kind44[]).map(o=><option key={o} value={o}>{kinds44[o]} · {factor44(weights44[o])}</option>)}</select><div className="fields40">{pair&&<><label>Tu nivel<input type="number" readOnly value={base}/></label><label>Tu compañero/a<input type="number" min={lo} max={hi} step="0.001" value={mate} onChange={e=>A(e.target.value)}/></label></>}
 <label>{pair?'Rival 1':'Nivel rival'}<input type="number" step="0.001" min={lo} max={hi} value={opp} onChange={e=>set(e.target.value)}/></label>
 {pair&&<label>Rival 2<input type="number" min={lo} max={hi} step="0.001" value={second} onChange={e=>C(e.target.value)}/></label>}
 {pair&&valid&&<div className="avg45"><span>Tu pareja <b>{show(own,sport)}</b></span><span>Rivales <b>{show(other,sport)}</b></span></div>}
 <label style={{gridColumn:'1/-1'}}>{['tennis','padel','beach_tennis'].includes(sport)?'Juegos':'Puntos'} ganados · {share}%<input type="range" min="0" max="100" value={share} onChange={e=>H(Number(e.target.value))}/></label></div>
 {sport==='padel'&&pair&&valid?<Compare142 calc={calc}/>:<> <p>{valid?'Victoria · '+calc(1)+' / Derrota · '+calc(0):'Introduce niveles entre '+lo+' y '+hi+'.'}</p><small>{sport==='tennis'&&!pair?'Escenario de impacto máximo frente a un rival nuevo con amplia experiencia.':sport==='tennis'?'Cambio máximo estimado con tres jugadores experimentados con los que no has coincidido.':sport==='padel'&&pair?'Estimación máxima con tres jugadores experimentados, sin cruces anteriores contigo.':'Estimación con datos redondeados.'} No guarda resultados.</small></>}</details>
}
function ratingEvidence125(rows:Match39[]){
 const valid=rows.filter(m=>m.ready&&Number.isFinite(m.after))
 
 return {count:valid.length,stage:!valid.length?'Sin rating':valid.length===1?'Primera estimación':'Estimación provisional'}
}
export function Rating40({user}:{user:string}){return <Rating131 key={user} user={user}/> }
function Rating131({user}:{user:string}){
 const [levels,L]=useState<Record<string,number|null>>({}),[mode,M]=useState(0)
 const [rows,set]=useState<Match39[]>(),[failed,F]=useState(false),[sport,S]=useState(''),[refresh,R]=useState(0),[busy,B]=useState(false)
 useEffect(()=>{if(!lab40||!supabase)return
 let live=true;const db=supabase
 async function load(){B(true)
 try{const res=await db.rpc('rk_rating44').abortSignal(AbortSignal.timeout(15000))
 if(res.error||!Array.isArray(res.data?.history))throw Error()
 if(live){L(res.data.levels);set(res.data.history);F(false)}
 }catch{if(live)F(true)}finally{if(live)B(false)}}
 void load();return()=>{live=false}
 },[user,refresh])
 const [filter44,filter]=useState<string>('all')
 const [limit,more]=useState(5)
 if(!lab40)return null
 const keys=Object.keys(sports39)
 const selected=sport||rows?.at(-1)?.sport||keys.find(s=>levels[s]!=null)||'padel'
 const matches=(rows||[]).filter(r=>r.sport===selected)
 const size=mode||(selected==='padel'?2:matches.at(-1)?.size||1)
 const data=matches.filter(r=>r.size===size),last=data.at(-1),wins=data.filter(r=>r.won).length
 const rated=data.filter(r=>r.ready)
 const raw=levels[selected]
 const value=rated.filter(m=>Number.isFinite(m.after)).at(-1)?.after??null
 const evidence=ratingEvidence125(data)
 const pending=data.length-rated.length
 const recent135=rated.reduce((sum,m)=>sum+(Number.isFinite(Date.parse(m.at))?2**(-Math.max(0,Date.now()-Date.parse(m.at))/15552000000):0),0)
 const [lo,hi]=bounds(selected)
 const prior=data.slice(0,-1).reverse()
 const sources=[...new Set(prior.map(m=>m.origin))]
 const active=sources.length>1&&sources.some(o=>o===filter44)?filter44:'all'
 const visible44=prior.filter(m=>active==='all'||m.origin===active)
 const pct=last?Math.round(wins*100/data.length):0
 return <section className="r41"><style>{style41}</style>
 <div className="row41"><h2>Mi rating</h2><button type="button" disabled={busy} onClick={()=>R(refresh+1)}><RefreshCw size={16}/>{busy?'Cargando…':'Actualizar'}</button></div>
 {failed&&<div role="alert">No se pudo actualizar el historial. Pulsa Actualizar para reintentar.</div>}
 <div className="row41"><select style={{maxWidth:'100%'}} aria-label="Deporte" value={selected} onChange={e=>{S(e.target.value);M(0);more(5);filter("all")}}>{keys.map(s=><option key={s} value={s}>{sports39[s]}</option>)}</select>
 <div className="mode43">{(selected==='padel'?[2,1]:[1,2]).map(n=><button type="button" key={n} aria-pressed={size===n} onClick={()=>{M(n);more(5);filter("all")}}>{n===1?'Individual':'Dobles'} · {matches.filter(x=>x.size===n).length}</button>)}</div></div>
 {rows&&sports39[selected]&&<References130 history={data} key={JSON.stringify([user,selected,size])} sport={selected} size={size} existing={raw!=null}/>}
 {rows&&levels[selected]==null&&<Initial42 key={selected} sport={selected} done={()=>{S(selected);R(refresh+1)}}/>}
 {rows&&pending>0&&<div className="status43" role="status"><strong>{pending===1?'1 partido pendiente de cálculo':pending+' partidos pendientes de cálculo'}</strong><br/>{raw==null?'Completa el cuestionario de este deporte.':'Falta el nivel de otro participante. Cuando lo complete, pulsa Actualizar.'} El marcador ya está guardado.</div>}
 {rows&&<><div className="duo41"><div className="hero41">
 <svg className="court41" viewBox="0 0 300 200" aria-hidden="true"><g transform="rotate(-28 150 100)" stroke="#ffffff55" fill="none" strokeWidth="2"><rect x="30" y="24" width="300" height="152"/><path d="M30 41H330M30 159H330M180 24V176M97 41V159M263 41V159M97 100H263"/></g><g transform="translate(165 91) rotate(30)"><circle cy="10" r="26" fill="#10092844"/><circle r="26" fill="#e1f860"/><path d="M-19 -18Q4 0 -19 18M19 -18Q-4 0 19 18" fill="none" stroke="white" strokeWidth="3"/></g></svg>
 <div className="cap41">{sports39[selected]||selected||'Ligas'} · {size===2?'Dobles':'Individual'} · LAB</div>
 <div><b style={value==null?{fontSize:'clamp(23px,5vw,34px)',lineHeight:1.2}:undefined}>{value==null?evidence.stage:show(value,selected)}</b>{last?.ready&&value!=null&&<span className={'chip41 '+(value>=last.before?'yes41':'no41')}>{signed39(value-last.before)}</span>}</div>
 <small>{value==null?'Esperando resultados':evidence.stage+' · RACKETON · '+lo+' – '+hi}</small></div>
 <div className="balance41"><div className="circle41" style={{background:'conic-gradient(#0e997a '+pct+'%, #e8edf5 0)'}}><div><b>{last?pct+' %':'—'}</b><small>Victorias</small></div></div>
 <div>{['Partidos','Victorias','Derrotas'].map((name,i)=><div key={name} className="row41"><span>{name}</span><strong>{[data.length,wins,data.length-wins][i]}</strong></div>)}</div></div></div>
 <section className="card40" aria-label="Calibración del nivel" style={{borderLeft:'4px solid #b91036',overflowWrap:'anywhere'}}>
 <div className="row41"><strong>Calibración · {size===2?'Dobles':'Individual'}</strong><span>{evidence.count} {evidence.count===1?'resultado calculado':'resultados calculados'}</span></div>
 <p>{!evidence.count?(raw==null?'Completa el cuestionario para empezar.':pending?'Falta calcular los partidos pendientes.':'Tu nivel inicial está guardado. Juega y confirma un partido para obtener la primera estimación.'):'El cálculo todavía parte del nivel inicial. Contrasta tu evolución jugando contra rivales de distintos niveles.'}</p>
 {selected==='tennis'&&size===1&&<div style={{background:'#edf5f5',color:'#123a3a',borderRadius:12,padding:14,marginBottom:12}}><strong>Cómo evoluciona tu nivel</strong><p style={{margin:'6px 0 0'}}>Tras jugar contra dos rivales distintos, el ajuste puede acelerarse hasta el partido 30 si los niveles difieren y tu rival tiene experiencia. Una pausa no te resta puntos. Los resultados nuevos pesan más si llevas tiempo sin jugar. Repetir rival influye menos que enfrentarte a jugadores distintos con experiencia similar.</p></div>}
 <small>{selected==='tennis'?'La autoevaluación no acredita un nivel UTR ni una categoría profesional.':selected==='padel'?'Estimación de RACKETON independiente de Playtomic.':selected==='pickleball'?'Estimación de RACKETON independiente de DUPR.':'Estimación propia de RACKETON.'}</small>
 </section>
 {last?<><h3>Último partido</h3><Score41 m={last}/>
 {data.length>1&&<>{rated.length>1&&<details className="chart41"><summary>Evolución · {rated.length} partidos <ChevronDown/></summary><Trend39 rows={rated}/></details>}
 <h3>Partidos anteriores</h3>{sources.length>1&&<div className="banner44">{['all',...sources].map(o=><button type="button" key={o} aria-pressed={active===o} onClick={()=>{filter(o);more(5)}}>{o==='all'?'Todos':kinds44[o as Kind44]}</button>)}</div>}{visible44.slice(0,limit).map((m,i)=><details className="card40" key={selected+m.at+i}><summary><span className={'origin44 '+m.origin}>{kinds44[m.origin]}</span>{m.mine?m.away:m.home} · {m.won?'Victoria':'Derrota'} · {m.ready?signed39(m.after-m.before):'Pendiente'} <ChevronDown/></summary><Score41 m={m}/></details>)}
 {visible44.length>limit&&<button type="button" onClick={()=>more(limit+5)}>Ver más partidos</button>}</>}</>:<div className="card40">Aún no tienes partidos de {size===2?'dobles':'individual'} en {sports39[selected]}.</div>}
 {(selected==='tennis'||selected==='padel')&&size===2&&<Rotation140 sport={selected} key={selected+String(value)} base={value}/>}<div className="tools41">{value!=null&&<Simulator distinct={new Set(rated.map(m=>m.rival134).filter(Boolean)).size} total={rated.length} pair={size===2} key={selected+size+String(value)} sport={selected} base={value} n={selected==='tennis'&&size===1?recent135/(1+recent135/50):rated.length}/>}<details className="card40"><summary><Info/>Cómo se calcula<ChevronDown/></summary><p>Modelo experimental de RACKETON. Resultados confirmados y actas válidas. La estimación inicial es común y la evolución se separa por modalidad. En dobles se usa la media de la pareja.</p><div>{(Object.keys(kinds44) as Kind44[]).map(o=><div key={o} className="factor44"><span>{kinds44[o]}</span><b>{factor44(weights44[o])}</b></div>)}</div><p>Estos pesos son de prueba. Solo los torneos verificados reciben el factor oficial.</p><p>El marcador pesa un {Math.round(bounds(selected)[4]*100)} % y el resto depende de la victoria. Con más partidos se reduce el ajuste. Un súper tie-break cuenta como un juego.</p><small>Sin conexión con ratings oficiales.</small></details></div></>}
 </section>
}
function trial131(history:Match39[],ref:Ref129|null,now=Date.now()){
 const seen=new Set<string>()
 const rows=history.filter(m=>m.sport==='tennis'&&m.size===1&&m.ready&&m.otherAvg>=1&&m.otherAvg<=16.5&&Number.isFinite(m.otherAvg)&&Number.isFinite(m.share)&&m.share>=0&&m.share<=100&&Date.parse(m.at)<=now&&now-Date.parse(m.at)<=365*86400000)
 .sort((a,b)=>Date.parse(b.at)-Date.parse(a.at)).filter(m=>{
 const key=JSON.stringify([m.at,m.rival134,m.home,m.away,m.score,m.league])
 if(seen.has(key))return false
 seen.add(key);return true}).slice(0,30)
 if(!rows.length)return null
 const age=(now-Date.parse(ref?.date||''))/86400000
 const u=ref?.utrMode==='known'&&typeof ref.utr==='number'&&ref.utr>=1&&ref.utr<=16.5&&age>=0&&age<=365?ref.utr:null
 let total=0,sum=0
 for(const m of rows){
 const w=(m.factor134??1)*(weights44[m.origin]||1)*2**(-(now-Date.parse(m.at))/15552000000)
 const p=Math.max(.1,Math.min(.9,m.share/100))
 sum+=w*Math.max(1,Math.min(16.5,m.otherAvg+3*Math.log10(p/(1-p))))
 total+=w
 }
 const influence=u===null?0:Math.min(.35,2**(-age/180)*({'0':.15,'1-3':.3,'4-9':.45,'10+':.6}[ref?.activity||'']||.15)/total)
 const opponents=new Set(rows.map(m=>m.rival134??(m.mine?m.away:m.home)?.trim().toLowerCase()).filter(x=>x&&x!=='jugador')).size
 return {opponents,level:sum/total*(1-influence)+(u??0)*influence,n:rows.length,influence}
}
function Trial131({history,profile}:{history:Match39[];profile:Ref129|null}){
 if(history.some(m=>m.ready&&m.rival134==null))return <div className="card40" role="status">Comparación pendiente de actualizar el motor de tenis en LAB.</div>
 const result=trial131(history,profile)
 const n=result?.n??0, rivals=result?.opponents??0
 if(!result||n<3||rivals<2)return <section className="card40" aria-label="Comparación experimental" style={{borderLeft:'4px solid #16655b',display:'grid',gap:12}}>
 <strong>Comparar con mi rendimiento · LAB</strong>
 <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,165px),1fr))',gap:12}}>
 {([['Partidos calculados',n,3],['Rivales distintos',rivals,2]] as const).map(([name,value,target])=><div key={name} style={{padding:14,background:'#edf5f5',borderRadius:12,color:'#103747'}}>
 {name}<strong style={{display:'block',fontSize:22}}>{value} / {target}</strong><progress style={{width:'100%',accentColor:'#16655b'}} aria-label={name} max={target} value={Math.min(target,value)}/></div>)}</div>
 <small>Para comparar necesitas al menos tres partidos de tenis individual contra dos rivales distintos en los últimos 12 meses. La comparación se actualiza con cada nuevo resultado calculado.</small></section>
 return <details className="card40" style={{borderLeft:'4px solid #16655b'}}>
 <summary>Comparar con mi rendimiento · LAB <ChevronDown size={16}/></summary>
 <div style={{display:'grid',gap:12,paddingTop:14,overflowWrap:'anywhere'}}>
 <strong>Estimación experimental de tenis individual</strong>
 <div style={{background:'#11213d',color:'white',padding:18,borderRadius:14}}>
 <span style={{fontWeight:800,fontSize:30}}>{show(result.level,'tennis')}</span> · {result.n} {result.n===1?'partido':'partidos'} en los últimos 12 meses</div>
 <span>{result.opponents} rivales distintos · Los cruces repetidos tienen menos peso.</span>
 <span>El cálculo usa el nivel previo de tus rivales y tu porcentaje de juegos. Los partidos recientes y oficiales pesan más.</span>
 <span>{result.influence?'Peso del UTR declarado según su antigüedad y tu actividad al responder'+ ' · '+(result.influence*100).toLocaleString('es-ES',{maximumFractionDigits:2})+' %':'Solo se han usado resultados. No hay un UTR declarado en los últimos 12 meses disponible para este cálculo.'}</span>
 <small>Los niveles de los rivales pueden ser provisionales. Tu mejor ranking se conserva como trayectoria, sin sumar puntos. Esta prueba no modifica tu rating ni acredita un UTR.</small>
 </div></details>
}
function Rotation140({base,sport}:{base:number|null;sport:string}){
 const padel=sport==='padel'
 const example=padel?['5','2','3.5','3.5']:['10','5','7.5','7.5']
 const defaults=()=>base==null?example:Array(4).fill(String(base)) as string[]
 const [values,setValues]=useState<string[]>(defaults)
 const levels=values.map(x=>Number(x.trim().replace(',','.')))
 const valid=values.map((x,i)=>/^\d{1,2}([.,]\d{1,3})?$/.test(x.trim())&&levels[i]>=(padel?0:1)&&levels[i]<=(padel?7:16.5))
 const names=['A','B','C','D']
 const pairs=[[0,1,2,3],[0,2,1,3],[0,3,1,2]].map(([a,b,c,d])=>{
 const left=(levels[a]+levels[b])/2,right=(levels[c]+levels[d])/2
 return {left,right,l:names[a]+' + '+names[b],r:names[c]+' + '+names[d],gap:Math.abs(left-right),spread:Math.max(Math.abs(levels[a]-levels[b]),Math.abs(levels[c]-levels[d]))}
 })
 const best=Math.min(...pairs.map(p=>p.gap))
 const fmt=(n:number)=>n.toLocaleString('es-ES',{maximumFractionDigits:4,minimumFractionDigits:2})
 return <details className="card40 rot140">
 <summary>Comparar parejas de {padel?'pádel':'tenis'} <ChevronDown size={16}/></summary>
 <style>{`.r41 .rot140 .inputs140{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,115px),1fr));gap:10px}.rot140 label{min-width:0;font-weight:600}.r41 .rot140 input{width:100%;box-sizing:border-box;font-size:16px;min-height:44px;background:white;color:#10203a;border:1px solid #8696ac;border-radius:10px;padding:8px}.rot140 :focus-visible{outline:3px solid #146ac6;outline-offset:2px}.rot140 .pair140{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;text-align:center;gap:6px;margin:12px 0}.rot140 .pair140 b{display:block;font-size:20px}`}</style>
 <p>{base==null?'Ejemplo editable.':'A comienza con tu rating de dobles.'} Cambia los cuatro niveles para comparar los cruces. Nada se guarda.</p>
 <div className="inputs140">{values.map((x,i)=><label key={i}>Jugador {names[i]}<input inputMode="decimal" value={x} aria-invalid={!valid[i]} onChange={e=>setValues(values.map((v,j)=>j===i?e.target.value:v))}/></label>)}</div>
 <button type="button" style={{margin:'12px 0',minHeight:44}} onClick={()=>setValues(example)}>Probar ejemplo</button>
 <div aria-live="polite">{!valid.every(Boolean)?<p>Introduce niveles de {padel?"0 a 7":"1 a 16,50"} con un máximo de tres decimales.</p>:pairs.map(p=>{
 const first=p.gap-best<1e-8
 return <div key={p.l} style={{padding:14,marginBottom:10,borderRadius:14,background:first?'#12223e':'#f0f4f9',color:first?'white':'#132440',overflowWrap:'anywhere'}}>
 <span style={{fontWeight:700}}>{first?'Menor diferencia de medias':'Diferencia de medias'} · {fmt(p.gap)}</span>
 <div className="pair140"><div>{p.l}<b style={{color:'inherit'}}>{fmt(p.left)}</b></div><span>vs.</span><div>{p.r}<b style={{color:'inherit'}}>{fmt(p.right)}</b></div></div>
 <span>Mayor diferencia entre compañeros · {fmt(p.spread)}</span></div>
 })}</div>
 <p>Dos parejas pueden tener la misma media y niveles internos muy distintos. El marcador del equipo no permite saber qué aportó cada jugador.</p>
 </details>
}

function group142(external:number[],repeat:number[]){
 const confidence=external.reduce((v,g,i)=>v+(1-Math.exp(-g/8))*(i===0?.30:.35),0)
 const r=repeat.reduce((v,g,i)=>v+g*(i===0?.20:.40),0)
 return (.55+.45*confidence)/Math.sqrt(1+.20*r/(1+r/10))
}
function Compare142({calc}:{calc:(won:number,factor:number)=>string}){
 const options:[string,number[],number[]][]=[
 ['Primer encuentro',[0,0,0],[0,0,0]],
 ['Mismos cuatro y mismas parejas',[0,0,0],[9,9,9]],
 ['Mismos cuatro con rotación',[0,0,0],[3,6,6]],
 ['Tres jugadores con experiencia externa',[12,12,12],[0,0,0]]]
 return <section aria-label="Comparar escenarios de pádel" style={{marginTop:16}}>
 <h3>¿Cómo influye el grupo?</h3>
 <p>Tu nivel y los juegos ganados se mantienen. Solo cambiamos el historial del grupo.</p>
 <div style={{display:'grid',gap:10,gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,230px),1fr))'}}>
 {options.map(([title,other,repeated])=>{
 const factor=group142(other,repeated)
 return <div key={title} style={{padding:14,borderRadius:14,background:'#eef4fa',color:'#11243b',overflowWrap:'anywhere'}}>
 <strong>{title}</strong><p>Factor × {factor.toFixed(2).replace('.',',')}</p>
 <div style={{display:'flex',justifyContent:'space-between',gap:8,flexWrap:'wrap'}}>
 {[1,0].map(w=><span key={w}>{w?'Victoria':'Derrota'}<b style={{display:'block',fontSize:21,color:'#12243a'}}>{calc(w,factor)}</b></span>)}</div></div>})}</div>
 <p>Los dos ejemplos con los mismos cuatro jugadores suponen nueve partidos anteriores entre ellos. En la rotación, cada uno ha sido tu compañero tres veces. En el último ejemplo, cada jugador ha disputado doce partidos sin ti.</p>
 <small>Niveles estimados con tus datos actuales y escenarios ficticios. No se guarda ningún resultado.</small></section>
}
