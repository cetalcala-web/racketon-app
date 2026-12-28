import {useState} from 'react'
type Person={user_id:string;display_name:string}
type Slot=[string,(v:string)=>void]
export function Equipos47({people,mate,first,second}:{people:Person[];mate?:Slot;first:Slot|Person;second?:Slot}){
 const [query,Q]=useState('')
 const norm=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
 const ids=[mate?.[0],Array.isArray(first)?first[0]:first.user_id,second?.[0]].filter(Boolean)
 const unique=[...new Map(people.map(p=>[p.user_id,p])).values()]
 const free=unique.filter(p=>!ids.includes(p.user_id)&&norm(p.display_name||'').includes(norm(query)))
 function swap(a:Slot,b:Slot){const v=a[0];a[1](b[0]);b[1](v)}
 function slot(title:string,s:Slot|Person){
 if(!Array.isArray(s))return <div><small>{title}</small><div><b>{s.display_name}</b></div></div>
 const [v,set]=s
 const allowed=unique.filter(p=>p.user_id===v||(!ids.includes(p.user_id)&&norm(p.display_name||'').includes(norm(query))))
 return <label>{title}<select required value={v} onChange={e=>set(e.target.value)}><option value="">{allowed.length?'Elegir jugador':'Sin coincidencias'}</option>{allowed.map(p=><option key={p.user_id} value={p.user_id}>{p.display_name||'Jugador'}</option>)}</select></label>
 }
 return <div className="teams47"><style>{'.teams47{min-width:0;display:grid;gap:12px;color:#152139}.teams47 .grid47{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr))}.teams47 .team47{display:grid;align-content:start;gap:14px;border:1px solid #dfe5ef;border-radius:16px;background:#f6f8fc;overflow:hidden;padding:0 16px 18px;min-width:0;overflow-wrap:anywhere}.teams47 h4{margin:0 -16px;background:#121e36;color:white;padding:13px 16px;font-size:15px}.teams47 label,.teams47 small{display:grid;gap:6px;color:#49566d;font-weight:600;font-size:13px}.teams47 select,.teams47 input{width:100%;min-width:0;box-sizing:border-box;background:white;border:1px solid #ccd5e2;border-radius:10px;padding:12px;color:#12213b;font-size:16px}'}</style>
 <style>{`.teams47 .swap85{display:flex;flex-wrap:wrap;gap:8px}.teams47 .swap85 button{min-height:44px;background:white;border:1px solid #bac7db;color:#17233c;border-radius:12px;padding:10px;font-weight:650;cursor:pointer;flex:1 1 155px}.teams47 .meter85{display:flex;gap:5px}.teams47 .meter85 span{height:6px;border-radius:8px;flex:1}.teams47 :focus-visible{outline:3px solid #b61035;outline-offset:2px}.teams47 .team47 label{min-width:0}`}</style>
 {mate&&<><strong aria-live="polite">{1+ids.length} de 4 jugadores seleccionados</strong><div className="meter85" aria-hidden="true">{[0,1,2,3].map(i=><span key={i} style={{background:i<=ids.length?'#b61035':'#dbe1ec'}}/>)}</div><input type="search" aria-label="Filtrar jugadores disponibles" placeholder="Filtrar jugadores por nombre" value={query} onChange={e=>Q(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')e.preventDefault()}}/><small role="status">{ids.length===3?'Equipos completos. Revisa las parejas antes de enviar.':free.length?free.length===1?'1 jugador para elegir':free.length+' jugadores para elegir':query?'Sin coincidencias. Prueba otro nombre.':'No quedan jugadores en esta lista.'}</small></>}
 <div className="grid47"><div className="team47"><h4>{mate?'Tu equipo':'Tú'}</h4><div><small>Organizador</small><b>Tú</b></div>{mate&&slot('Tu compañero/a',mate)}</div>
 <div className="team47"><h4 style={{background:'#b50d32'}}>{mate?'Equipo rival':'Tu rival'}</h4>{slot(mate?'Rival 1':'Jugador',first)}{second&&slot('Rival 2',second)}</div></div>
 {mate&&second&&<div className="swap85">
 {Array.isArray(first)&&mate[0]&&first[0]&&<button type="button" onClick={()=>swap(mate,first)}>Intercambiar compañero y rival 1</button>}
 {mate[0]&&second[0]&&<button type="button" onClick={()=>swap(mate,second)}>Intercambiar compañero y rival 2</button>}
 {query&&<button type="button" onClick={()=>Q('')}>Quitar filtro</button>}</div>}
 {mate&&unique.length<3&&<small>Necesitas tres jugadores más para jugar dobles. Amplía la búsqueda de jugadores.</small>}</div>
}
