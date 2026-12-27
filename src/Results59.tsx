import {useEffect,useState} from 'react'
import {supabase} from './supabase'
type Result={id:string;rev:number;names:string[];size:number;side:number;score:string|null;winner:number|null;state:string;todo:boolean;starts:string;sport:string;venue:string}
export function useCount59(uid:string,active:boolean){
 const [count,set]=useState(0)
 useEffect(()=>{
 set(0)
 if(!active)return
 const c=new AbortController()
 async function update(){
 if(!supabase)return
 const {data,error}=await supabase.rpc('rk_results59',{op:'count',p:{}}).abortSignal(c.signal)
 if(!error&&!c.signal.aborted)set(Number(data))
 }
 void update()
 const timer=setInterval(update,30000)
 window.addEventListener('refresh59',update)
 return ()=>{c.abort();clearInterval(timer);window.removeEventListener('refresh59',update)}
 },[uid,active])
 return count
}
export default function Results59(){
 const [only,toggle]=useState(false)
 const [rows,set]=useState<Result[]>([]),[busy,B]=useState(false),[error,E]=useState('')
 async function load(op='list',r?:Result,score?:string){
 B(true);E('')
 try{
 if(!supabase)throw Error()
 const {data,error}=await supabase.rpc('rk_results59',{op,p:r?{id:r.id,rev:r.rev,score}:{}})
 if(error)throw error
 set((data as Result[]).sort((a,b)=>Number(b.todo)-Number(a.todo)))
 if(r)toggle(false)
 if(r)window.dispatchEvent(new Event('refresh59'))
 }catch{E(r?'No se guardó el cambio. Revisa los sets y actualiza el acta antes de volver a intentarlo.':'No se pudieron cargar los resultados. Inténtalo de nuevo.')}
 finally{B(false)}
 }
 useEffect(()=>{void load()},[])
 return <div className="results59">
 <style>{'.results59{display:grid;gap:14px}.results59 .team59{display:flex;align-items:center;gap:6px;padding:12px;background:#142039;color:white;border-radius:12px}.team59 strong{flex:1}.team59 b{background:#ffffff24;text-align:center;padding:7px;border-radius:7px;min-width:28px}.team59 b.win59{background:#b7f5de;color:#103d39}.results59 small{font-weight:600}.results59 .team59 small{color:#ffb1be;display:block}@media(max-width:600px){.results59 .team59{flex-wrap:wrap}.results59 .team59 strong{flex-basis:100%}}.results59 form{border:none;padding:0}'}</style>
 <div className="bar57"><h3>Resultados</h3><button disabled={busy} onClick={()=>load()}>Actualizar actas</button></div>
 {error&&<p role="alert">{error}</p>}
 {!rows.length&&!error&&<p>{busy?'Cargando…':'Aquí verás tus partidos abiertos una vez que haya pasado la hora de inicio.'}</p>}
 {rows.some(r=>r.todo)&&<button aria-pressed={only} onClick={()=>toggle(!only)}>{only?'Ver todos':'Solo pendientes de mi revisión · '+rows.filter(r=>r.todo).length}</button>}
 {rows.filter(r=>!only||!rows.some(x=>x.todo)||r.todo).map(r=>{
 const example=['Tenis','Pádel','Tenis playa'].includes(r.sport)?'6-4 6-3':r.sport==='Bádminton'?'21-16 21-18':'11-8 11-7'
 const blocked=r.state==='incomplete'||r.state==='unpaired'
 return <article key={r.id+r.rev}>
 <div className="bar57"><strong>{r.sport} · {r.venue}</strong><small>{new Date(r.starts).toLocaleString('es-ES',{dateStyle:'medium',timeStyle:'short',timeZone:'Europe/Madrid'})}</small></div>
 {blocked?<p>{r.state==='unpaired'?'No se definieron las parejas antes del inicio.':'Faltan jugadores registrados para validar el resultado.'}</p>:<>
 <strong style={{color:r.state==='confirmed'?'#08705d':'#ac1232'}}>{r.state==='confirmed'?'Confirmado · '+(r.winner===r.side?'Victoria':'Derrota'):r.state==='pending'?r.todo?'Revisa el marcador rival':'Esperando confirmación rival':r.state==='disputed'?'Resultado rechazado · Hay que corregirlo':'Sin resultado'}</strong>
 {[0,1].map(i=><div key={i} className="team59"><strong><small>Equipo {i+1}{i===r.side?' · Tú':''}</small>{r.names.slice(i*r.size,(i+1)*r.size).join(' / ')}</strong>{r.score?.split(/ +/).map((s,j)=>{const a=s.split('-').map(Number);return <b key={j} className={a[i]>a[1-i]?'win59':''}>{a[i]}</b>})}</div>)}
 {r.state==='pending'&&r.todo&&<div className="bar57"><button disabled={busy} className="red57" onClick={()=>{if(window.confirm('¿Confirmar este marcador definitivo?'))void load('confirm',r)}}>Confirmar resultado</button><button disabled={busy} onClick={()=>load('dispute',r)}>Rechazar</button></div>}
 {(r.state==='empty'||r.state==='disputed')&&<form onSubmit={e=>{e.preventDefault();void load('submit',r,String(new FormData(e.currentTarget).get('score')).trim().replace(/ +/g,' '))}}>
 <label>Marcador por sets · Equipo 1 primero<input required name="score" maxLength={36} defaultValue={r.score||''} placeholder={example}/></label>
 <small>Ejemplo · {example}. Solo envíalo cuando termine el partido.</small>
 <button disabled={busy} className="red57">Enviar al rival</button></form>}
 </>}</article>
 })}
 </div>
}
