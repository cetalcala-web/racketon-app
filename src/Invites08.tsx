import {useEffect,useState} from 'react'
import {supabase} from './supabase'
import PlayerChat185 from './PlayerChat185'
type Person={user_id:string;display_name:string}
type Game={movement?:number[];preview?:number|null;due:boolean;rev:number|null;author:string|null;score:string|null;winner:number|null;decision:string|null;id:string;sport:string;starts:string;venue:string;players:string[];names:string[];yes_ids:string[];state:string}
const formats:Record<string,string>={
 'Bádminton':'Al mejor de 3 a 21 (tope 30) o a 15 (tope 21).',
 'Tenis de mesa':'Al mejor de 3, 5 o 7 juegos a 11.',
 'Squash':'Al mejor de 3 o 5 juegos a 11.',
 'Tenis playa':'Dos sets ganados. El tercero puede ser un desempate a 10.',
 'Pickleball':'Un juego a 11, 15 o 21, o al mejor de 3 a 11.'
}
const box:React.CSSProperties={display:'grid',gap:12,padding:18,border:'1px solid #e1e4ec',borderRadius:18,background:'white',color:'#151c30',marginBlock:12,minWidth:0}
const row:React.CSSProperties={display:'flex',gap:8,flexWrap:'wrap',alignItems:'center'}
const field:React.CSSProperties={width:'100%',minWidth:0,boxSizing:'border-box',padding:12,border:'1px solid #ccd3de',borderRadius:10,fontSize:16}
export function Proposal08({sport,rival,people,close}:{sport:string;rival:Person;people:Person[];close:()=>void}){
 const [pair,P]=useState(false),[partner,A]=useState(''),[second,B]=useState(''),[busy,L]=useState(false),[note,N]=useState(''),[done,D]=useState(false)
 const select=(label:string,value:string,set:(x:string)=>void,exclude:string)=><label>{label}<select style={field} required value={value} onChange={e=>set(e.target.value)}><option value="">Elegir jugador</option>{people.filter(x=>x.user_id!==rival.user_id&&x.user_id!==exclude).map(x=><option key={x.user_id} value={x.user_id}>{x.display_name}</option>)}</select></label>
 async function submit(e:React.FormEvent<HTMLFormElement>){
 e.preventDefault();if(!supabase||busy)return
 const f=new FormData(e.currentTarget),date=new Date(String(f.get('date')))
 if(!(date.getTime()>Date.now()))return N('Elige una fecha futura.')
 L(true);N('')
 try{const r=await supabase.rpc('rk_invite08',{p_sport:sport,p_other:pair?[partner,rival.user_id,second]:[rival.user_id],p_start:date.toISOString(),p_venue:String(f.get('venue')).trim()})
 if(r.error){N(r.error.message);return}D(true)}catch{N('Comprueba Mis desafíos antes de volver a enviar.')}finally{L(false)}
 }
 return <form style={box} onSubmit={submit}><small>{sport} · DESAFÍO</small>
 {done?<p role="status">Invitación enviada. Sigue las respuestas en Competir → Desafíos.</p>:<>
 <strong style={{fontSize:22}}>Jugar contra {rival.display_name}</strong>
 {!['Squash','Pickleball'].includes(sport)&&<div style={row}>{['Individual','Dobles'].map((x,i)=><button type="button" className={pair===!!i?'primary':'outline'} key={x} onClick={()=>P(!!i)}>{x}</button>)}</div>}
 {pair&&<>{people.length<3&&<p>Vuelve al buscador y amplía los filtros para encontrar dos jugadores más.</p>}{select('Tu pareja',partner,A,second)}{select('Pareja rival',second,B,partner)}</>}
 <label>Fecha y hora local<input style={field} required type="datetime-local" name="date"/></label>
 <label>Club o lugar<input style={field} required maxLength={150} name="venue"/></label>
 <small>No se reserva pista. {sport==='Pickleball'?'El cambio de nivel es una simulación.':'Al confirmar el marcador, el nivel se actualiza si todos tienen rating y está activa la actualización automática.'}</small>
 {note&&<p role="alert">{note}</p>}<button disabled={busy} className="primary">{busy?'Enviando…':'Enviar invitación'}</button></>}
 <button type="button" disabled={busy} className="outline" onClick={close}>Volver a jugadores</button></form>
}
export function Invites08({user}:{user:string}){
 const [items,I]=useState<Game[]>([]),[busy,L]=useState(false),[note,N]=useState(''),[peer,C]=useState('')
 async function result(g:Game,action:string,score=''){
 if(!supabase||busy)return
 L(true);N('')
 try{
 const r=await supabase.rpc('rk_score09',{p_id:g.id,p_rev:g.rev||0,p_action:action,p_score:score})
 if(r.error){N(r.error.message);window.scrollTo(0,0);return}
 await load()
 }catch{N('Actualiza antes de reenviar.')}finally{L(false)}
 }
 async function load(id?:string,action?:string){
 if(!supabase||busy)return
 L(true);N('')
 try{if(id){const r=await supabase.rpc('rk_reply08',{p_id:id,p_action:action});if(r.error)N(r.error.message)}
 const r=await supabase.rpc('rk_list08')
 if(r.error)throw r.error
 I(r.data||[])}catch{N('No se pudo actualizar. Vuelve a consultar las invitaciones.')}finally{L(false)}
 }
 useEffect(()=>{void load()},[user])
 if(peer)return <PlayerChat185 initialPeer={peer} onReturn={()=>C('')}/>
 return <section style={box}><div style={{...row,justifyContent:'space-between'}}><strong>Partidos multideporte</strong><button className="outline" disabled={busy} onClick={()=>void load()}>Actualizar</button></div>
 {note&&<p role="alert">{note}</p>}
 {!items.length&&<small>{busy?'Consultando…':'No hay partidos en este apartado.'}</small>}
 {items.map(g=>{
 const owner=g.players[0]===user
 const half=g.players.length/2
 const mine=g.players.indexOf(user)<half
 const canReview=g.author&&(g.players.indexOf(g.author)<half)!==mine
 const names=(side:number)=>g.names.slice((side-1)*half,side*half).join(' + ')
 return <article key={g.id} style={{...box,margin:0,borderLeft:'4px solid '+(g.state==='accepted'?'#078465':'#cc1537')}}>
 <strong>{g.sport} · {g.state==='accepted'?'Aceptado':g.yes_ids.length+' de '+g.players.length+' confirmados'}</strong>
 <span>{new Date(g.starts).toLocaleString('es-ES',{dateStyle:'medium',timeStyle:'short'})} · {g.venue}</span>
 <div style={row}>{g.players.map((id,i)=><span key={id}>{i===g.players.length/2?' vs. ':''}{id===user?'Tú':<button className="outline" onClick={()=>C(id)}>Chat · {g.names[i]}</button>}{g.yes_ids.includes(id)?' ✓':''}</span>)}</div>
  {g.due?<div style={{display:'grid',gap:10}}>
 <small>Equipo 1 · {names(1)} / Equipo 2 · {names(2)}</small>
 {g.score&&<><strong style={{fontSize:21}}>{g.score}</strong><span>{g.decision==='confirmed'?'Resultado confirmado':g.decision==='disputed'?'Marcador impugnado':'Pendiente de confirmación'} · {names(g.winner||1)}</span></>}
 {g.movement&&<strong>Tu nivel · {g.movement.map(n=>Number(n).toFixed(2).replace('.',',')).join(' → ')}</strong>}
 {g.decision==='confirmed'&&!g.movement&&g.preview==null&&<small>Resultado registrado sin cambio de nivel.</small>}
 {g.decision==='confirmed'&&g.preview!=null&&<small>Simulación de este partido · {Number(g.preview).toLocaleString('es-ES',{signDisplay:'always',minimumFractionDigits:2})} · Tu rating sigue igual.</small>}
 {g.decision==='review'&&canReview&&<div style={row}><button className="primary" disabled={busy} onClick={()=>{if(window.confirm('¿Confirmar el resultado definitivo '+g.score+'?'))void result(g,'confirm')}}>Confirmar</button><button className="outline" disabled={busy} onClick={()=>void result(g,'dispute')}>Impugnar</button></div>}
 {(!g.rev||g.decision==='disputed')&&<form style={{display:'grid',gap:8}} onSubmit={e=>{e.preventDefault();void result(g,'submit',String(new FormData(e.currentTarget).get('score')).trim().replace(/[,;\s]+/g,' '))}}>
 <strong>{formats[g.sport]}</strong>
 <label>Marcador · equipo 1 primero<input required style={field} name="score" maxLength={60} placeholder={g.sport==='Tenis playa'?'6-4 6-3':g.sport==='Bádminton'?'21-16 21-18':g.sport==='Pickleball'?'11-8 11-7':'11-8 11-7 11-9'}/></label>
 <small>Introduce cada parcial separado por un espacio. El rival debe validar el resultado.</small>
 <button disabled={busy} className="primary">{g.rev?'Enviar corrección':'Enviar marcador'}</button></form>}
 </div>:<div style={row}>{!g.yes_ids.includes(user)&&<button disabled={busy} className="primary" onClick={()=>void load(g.id,'accept')}>Aceptar</button>}
 <button disabled={busy} className="outline" onClick={()=>{if(window.confirm('¿Cancelar esta propuesta para todos?'))void load(g.id,owner?'cancel':'decline')}}>{owner?'Cancelar':g.yes_ids.includes(user)?'Retirarme':'Rechazar'}</button></div>}</article>})}</section>
}
