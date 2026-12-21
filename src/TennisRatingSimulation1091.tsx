import {useEffect,useState} from 'react'
import {supabase} from './supabase'
import {estimate,simulate,sourceWeight,type Match} from './TennisLab'
const fmt=(n:number)=>(Math.round((n+Number.EPSILON*Math.max(1,Math.abs(n))*4)*100)/100).toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2})
const pct=(n:number)=>(100*n).toFixed(1).replace('.',',')+' %'
const presets=['6-0 6-0','6-4 6-4','7-6 7-6','4-6 4-6','6-4 3-6 10-8']
export function Calculator(){
 const [mine,M]=useState('8'),[other,O]=useState('8'),[input,S]=useState('6-4 6-4')
 const me=Number(mine.replace(',','.')),rival=Number(other.replace(',','.'))
 const sets=input.trim().split(/[ ,;]+/).map(x=>/^\d{1,2}[-–:]\d{1,2}$/.test(x)?x.split(/[-–:]/).map(Number):[])
 const x=estimate(me,rival,sets)
 const projected=(verified:boolean)=>{
  if(!x)return '—'
  const w=x.weight*sourceWeight(verified)
  return fmt((3*me+w*x.performance)/(3+w))
 }
 return <section className="lab312">
 <style>{`
 .lab312{font:14px/1.5 system-ui;color:#192139;max-width:930px;margin:16px auto;min-width:0}
 .lab312 *{box-sizing:border-box;min-width:0}
 .lab312 h3{margin:6px 0;font-size:23px;letter-spacing:-.7px;color:inherit}
 .lab312 p{margin:6px 0 14px}
 .lab312 small{font-weight:750;letter-spacing:1.2px}
 .lab312 .labhead{background:linear-gradient(120deg,#0d1327 28%,#63112b);color:white;padding:22px;border-radius:20px}
 .lab312 .labhead p{color:#e2e4ef}
 .lab312 .labpair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
 .lab312 label{display:block;color:inherit;font-weight:650;font-size:13px;margin:8px 0}
 .lab312 input{width:100%;margin-top:5px;border:1px solid #d5d9de;background:white;color:#131927;font:600 16px system-ui;padding:12px;border-radius:11px}
 .lab312 button{font:600 13px system-ui;border-radius:10px;border:1px solid #ffffff60;background:#ffffff10;color:white;padding:10px;cursor:pointer;margin:3px}
 .lab312 button[aria-pressed=true]{background:white;color:#ac1133}
 .lab312 .labnum{display:block;font-size:26px;font-weight:800;letter-spacing:-.7px}
 .lab312 .labpair>div{background:#f3f5fa;padding:14px;border-radius:14px;margin:12px 0}
 .lab312 .labpair>div+div{background:#fff1f4;color:#ae1033}
 .lab312 .labpair>div{padding:10px;overflow-wrap:anywhere}
 .lab312 details{border-top:1px solid #e1e4eb;padding:14px 0}
 .lab312 summary{font-weight:700;cursor:pointer;overflow-wrap:anywhere}
 .lab312 .labpair>div span{font-size:12px}
 .lab312 .meter{height:9px;background:#edf0f5;border-radius:10px;position:relative;margin:10px 0 14px}
 .lab312 .meter i{height:100%;background:#c61038;border-radius:10px;display:block}
 .lab312 .meter b{position:absolute;height:17px;width:3px;background:#12182a;top:-4px}
 `}</style>
 <div className="labhead"><small>RACKETON　/　TENIS</small><h3>Un marcador, dos contextos</h3>
 <p>Compara el mismo resultado en un partido entre jugadores y en una competición verificada. Tu nivel real se mantiene.</p>
 <div className="labpair"><label>Tu nivel<input inputMode="decimal" value={mine} onChange={e=>M(e.target.value)}/></label>
 <label>Nivel rival<input inputMode="decimal" value={other} onChange={e=>O(e.target.value)}/></label></div>
 <label>Marcador · tus juegos primero<input value={input} onChange={e=>S(e.target.value)} placeholder="6-4 6-3"/></label>
 {presets.map(p=><button type="button" key={p} aria-pressed={p===input} onClick={()=>S(p)}>{p}</button>)}</div>
 <div aria-live="polite">{x?<><div className="labpair"><div>Amistoso o desafío<strong className="labnum">{projected(false)}</strong><span>Peso base × 1</span></div>
 <div>Evento verificado<strong className="labnum">{projected(true)}</strong><span>Peso base × 1,5</span></div></div>
 <p>Con el sistema actual quedarías en <b>{fmt(x.old)}</b>. El factor se aplica al peso del partido en la media.</p>
 <b>Juegos ganados · {pct(x.observed)}</b><div className="meter"><i style={{width:100*x.observed+'%'}}/><b style={{left:100*x.expected+'%'}}/></div>
 <p>La marca indica el porcentaje esperado frente a este rival ({pct(x.expected)}). {Math.abs(x.observed-x.expected)<0.0001?'Has rendido según lo previsto.':x.observed>x.expected?'Has superado la expectativa.':'Has quedado por debajo de la expectativa.'}</p></>:<p role="alert">Usa niveles de 1 a 20 y un marcador completo al mejor de tres sets. Ejemplo 6-4 3-6 10-8.</p>}</div>
 <details><summary>Cómo se calcula la propuesta</summary><p>El rendimiento parte del nivel anterior y suma tres veces la diferencia entre la fracción de juegos ganados y la esperada. La expectativa sigue la curva del simulador anterior de RACKETON. Un desempate decisivo a diez cuenta como un juego.</p>
 <p>El nivel previo al primer partido tiene peso 3. Los amistosos y desafíos cuentan. En una competición verificada, el peso base se multiplica por 1,5. El peso base depende de los juegos disputados, la diferencia de nivel y la antigüedad. El peso se reduce a la mitad cada 180 días. Parámetros experimentales pendientes de calibración.</p></details>
 </section>
}
export default function TennisRatingSimulation1091({userId}:{userId:string}){
 const [rows,setRows]=useState<Match[]>([]),[state,setState]=useState('loading'),[version,V]=useState(0)
 useEffect(()=>{
  let active=true
  setRows([]);setState('loading')
  async function load(){
   if(!supabase)throw Error()
   const {data,error}=await supabase.rpc('my_tennis_rating_history_072')
   if(error||!Array.isArray(data))throw Error()
   if(active){setRows(data);setState('ready')}
  }
  void load().catch(()=>{if(active)setState('error')})
  return()=>{active=false}
 },[userId,version])
 const result=simulate(rows)
 return <><Calculator/><section className="lab312"><small>SIMULACIÓN · HISTORIAL CONFIRMADO</small><h3>Tu último año</h3>
 <p>Hasta 30 partidos confirmados en 12 meses, incluidos amistosos y desafíos. Se omiten duplicados y marcadores incompatibles. Solo se añade peso cuando el historial acredita la competición.</p>
 {state==='loading'?<p>Consultando partidos…</p>:state==='error'?<p role="alert">No se pudo consultar el historial.</p>:!result?<p>Sin partidos válidos para estimar tu nivel. Conservas tu nivel actual.</p>:<>
 <div className="labpair"><div>Tras el último partido<strong className="labnum">{fmt(Number(result.eligible[0].row.rating_after))}</strong><span>Historial real</span></div><div>Estimación<strong className="labnum">{fmt(result.rating)}</strong><span>{result.eligible.length} de {rows.length} registros incluidos</span></div></div>
 {result.eligible.map(({row:r,sets,expected,observed,weight,performance})=><details key={r.challenge_id}><summary>{new Date(r.played_at).toLocaleDateString('es-ES')} · {r.opponent_name} · {sets.map(s=>s.join('-')).join(' ')}</summary>
 <p>{r.event_verified===true?'Evento verificado · × 1,5':r.match_kind==='friendly'?'Amistoso · × 1':'Sin evento acreditado · × 1'}</p><p>Tu nivel previo {fmt(+r.rating_before)} · Rival {fmt(+r.opponent_rating_before)} · Nivel posterior registrado {fmt(+r.rating_after)}</p><p>Juegos previstos {pct(expected)} · Ganados {pct(observed)} · Rendimiento {fmt(performance)} · Peso {fmt(weight)}</p></details>)}</>}
 <button type="button" className="outline" style={{color:'#ac1033',borderColor:'#ebc3cc'}} onClick={()=>V(v=>v+1)}>Actualizar historial</button></section></>
}
