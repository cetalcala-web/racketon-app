import {lab40} from './Rating40'
import {Proposal08} from './Invites08'
import RacketonDoubles107 from './RacketonDoubles107'
import PlayerChat185 from './PlayerChat185'
import { useEffect, useState, useRef } from 'react';
import { Search, MapPin, ShieldCheck, Users } from 'lucide-react';
import { supabase } from './supabase';

type Player = { user_id: string; display_name: string; country: string; city: string; rating: number; rating_status: string; matches_played: number; preferred_format: string; availability: string };
const slots56=['Sin preferencia','Mañanas','Tardes','Noches','Fin de semana']
const plain56=(s:string)=>String(s||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ')
function slot56(text:string,n:number){
 const s=plain56(text)
 if(!n||!s||/\b(no|excepto|salvo|menos|sin|nunca)\b/.test(s))return false
 return [/^$/,/\bmananas?\b/,/\btardes?\b/,/\bnoches?\b/,/\b(fines? de semana|fin de semana|findes?|sabados?|domingos?)\b/][n].test(s)
}
function covers82(text:string,start:string,end:string){
 const s=plain56(text)
 if(!start||!end||start>=end||/\b(no|excepto|salvo|menos|sin|nunca|ocupad[oa]|indisponible)\b/.test(s))return false
 const mins=(h:string,m='0')=>Number(h)*60+Number(m)
 const parse=(v:string)=>mins(v.slice(0,2),v.slice(3))
 const range=/(?:^|[^\d:./-])([01]?\d|2[0-3])(?:[:.]([0-5]\d))?\s*h?\s*(?:[-–—]|a|hasta)\s*([01]?\d|2[0-3])(?:[:.]([0-5]\d))?\s*h?(?![\d:./-])/g
 for(const m of s.matchAll(range)){
 if(!m[2]&&!m[4]&&!/\bh|\d+h|\sa\s|hasta/.test(m[0])&&+m[1]<7)continue
 if(mins(m[1],m[2])<=parse(start)&&mins(m[3],m[4])>=parse(end))return true
 }
 return false
}
function ranked56(players:Player[],city:string,target:number|null,slot:number,query:string,order:string){
 const key=plain56(query)
 return players.filter(p=>plain56(p.display_name).includes(key)).map(p=>{
 const local=!!plain56(city)&&plain56(city)===plain56(p.city)
 const time=slot56(p.availability,slot)
 const diff=target!=null&&p.rating!=null&&Number.isFinite(+p.rating)?Math.abs(+p.rating-target):Infinity
 return {p,local,time,diff}
 }).sort((a,b)=>{
 const level=a.diff===b.diff?0:a.diff-b.diff
 const place=Number(b.local)-Number(a.local)
 const when=Number(b.time)-Number(a.time)
 return (order==='level'?level||when||place:order==='city'?place||when||level:when||place||level)||(a.p.display_name||'').localeCompare(b.p.display_name||'','es')
 })
}
const css56=`
.sport56 button,.find56 button.primary,.find56 button.outline{border-radius:11px;background:white;color:#1b2942;border:1px solid #dfe4ee;padding:10px;font-size:14px;font-weight:650;cursor:pointer}.sport56 button[aria-pressed=true],.find56 button.primary{background:#bc1232;color:white;border:1px solid #bc1232}.find56 .card56 button.outline:hover,.sport56 button:hover{border-color:#bc1232}.find56 .card56 button{width:100%}
.find56{display:grid;gap:14px;color:#14223d;min-width:0;container-type:inline-size}
.find56 *{min-width:0;box-sizing:border-box;overflow-wrap:anywhere}
.find56 .hero56{background:linear-gradient(116deg,#111e35 25%,#8d1133);color:white;padding:22px;border-radius:20px;display:grid;gap:14px}
.find56 .hero56 h2{color:white;font-size:26px;margin:0}
.find56 .fields56{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}
.find56 label{display:grid;gap:6px;font-size:13px;font-weight:650}
.find56 input,.find56 select{width:100%;border:1px solid #dfe5ef;border-radius:10px;background:white;color:#132039;padding:11px;font-size:16px;min-height:44px}
.find56 .slots56{display:flex;flex-wrap:wrap;gap:7px}
.find56 .slots56 button{width:auto;border:1px solid #ffffff55;background:#ffffff13;color:white;border-radius:20px;font-size:14px;font-weight:600;min-height:42px;padding:8px 14px;cursor:pointer}
.find56 .slots56 button[aria-pressed=true]{background:white;color:#16223b}
.find56 .card56{display:grid;gap:12px;align-content:start;border:1px solid #dfe6f0;border-radius:19px;background:white;padding:18px;box-shadow:0 6px 16px #22305508}
.find56 .tags56{display:flex;gap:6px;flex-wrap:wrap}
.find56 .tags56 span{background:#e5f6ef;color:#116349;padding:6px 9px;border-radius:8px;font-size:12px;font-weight:650}
.find56 .card56 button{min-height:42px}
@container(max-width:600px){.find56 .fields56{grid-template-columns:1fr 1fr}.find56 .fields56 label:last-child{grid-column:1/-1}.find56 .hero56{padding:14px}.find56 .slots56 button{padding:7px 11px}}
`

const inputStyle: React.CSSProperties = { width: '100%', boxSizing: 'border-box', border: '1px solid #dedee3', borderRadius: 9, padding: '11px 12px', fontSize: 15, background: '#fff', color: '#24242a' };
const labelStyle: React.CSSProperties = { display: 'grid', gap: 6, fontWeight: 650, fontSize: 13 };
type Props = {seed?:{city:string;level:number;sport?:string}; userId:string; onChallenge?:(player:{id:string;name:string})=>void}
export default function PlayerSearch(props:Props){
 const [sport,choose]=useState(props.seed?.sport||'Tenis')
 const [peer,chat]=useState('')
 return <>
 {!peer&&<div className="sport56" role="group" aria-label="Deporte" style={{display:'flex',gap:6,flexWrap:'wrap'}}>{['Tenis','Pádel','Pickleball','Bádminton','Tenis de mesa','Tenis playa','Squash'].map(x=><button type="button" key={x} aria-pressed={x===sport} className={x===sport?'primary':'outline'} style={{minHeight:44,flex:'1 0 124px'}} onClick={()=>choose(x)}>{x==='Tenis de mesa'?'Ping pong':x}</button>)}</div>}
 <div hidden={!!peer}><Results key={sport+props.userId} {...props} sport={sport} chat={id=>{chat(id);window.scrollTo(0,0)}} seed={props.seed?.sport===sport?props.seed:{city:props.seed?.city||'',level:0}}/></div>
 {peer&&<PlayerChat185 initialPeer={peer} onReturn={()=>chat('')}/>}
 </>
}
function Results({seed,userId,onChallenge,sport,chat}:Props & {sport:string;chat:(id:string)=>void}){
 const [rival,pick]=useState<Player|null>(null)
 const legacy=['Tenis','Pádel','Pickleball'].includes(sport)
 const [invite,setInvite]=useState<{sport:'Pádel'|'Pickleball';id:string;name:string;role:'partner'|'rival'}|null>(null)
 const [country, setCountry] = useState(''); const [city, setCity] = useState(seed?.city||'');
 const [min, setMin] = useState(seed?.level?Math.max(sport==='Tenis'?1:0,seed.level-1).toFixed(2):sport==='Tenis'?'1':'0'); const [max, setMax] = useState(seed?.level?Math.min(legacy?20:10,seed.level+1).toFixed(2):legacy?'20':'10');
 const [availability, setAvailability] = useState('');
 const [players, setPlayers] = useState<Player[]>([]); const [busy, setBusy] = useState(false);
 const [photos,setPhotos]=useState<Record<string,string>>({});
 const [error, setError] = useState(''); const [searched, setSearched] = useState(false);
 const [slot,H]=useState(0),[query,Q]=useState(''),[order,O]=useState('match')
 const [goal,G]=useState(seed?.level?String(seed.level):'')
 const [near,N]=useState(seed?.city||'')
 const target=goal.trim()!==''&&Number.isFinite(+goal)&&+goal>=0&&+goal<=(legacy?20:10)?+goal:null
 const [from82,fromSet]=useState(''),[to82,toSet]=useState(''),[strict82,strictSet]=useState(false)
 const valid82=!!from82&&!!to82&&from82<to82
 const base82=ranked56(players,near,target,slot,query,order).map(r=>({...r,fit:covers82(r.p.availability,from82,to82)}))
 const hits82=base82.filter(x=>x.fit)
 const ranked=valid82?(strict82?hits82:[...hits82,...base82.filter(x=>!x.fit)]):base82
 const request=useRef(0)
 async function search(all=false) {
  const token=++request.current
  if(all){N('');Q('');setCountry('');setCity('');setMin(sport==='Tenis'?'1':'0');setMax(legacy?'20':'10');setAvailability('')}
  if (!supabase) {setError('Conexión no disponible');return}
  const low = all?(sport==='Tenis'?1:0):Number(min), high = all?(legacy?20:10):Number(max);
  if (!Number.isFinite(low) || !Number.isFinite(high) || low < (sport==='Tenis'?1:0) || high > (legacy?20:10) || low > high) { setError('Introduce un intervalo válido.'); return; }
  if(!all)N(city.trim());setPlayers([]);setBusy(true); setError(''); setSearched(true);
  try {const { data, error: queryError } = await (lab40?supabase.rpc('rk_find92',{p_sport:sport,p_min_rating:low,p_max_rating:high,p_city:all?'':city.trim(),p_country:all?'':country.trim(),p_availability:all?'':availability.trim()}):!legacy?supabase.rpc('rk_search_levels07',{p_sport:sport,p_min_rating:low,p_max_rating:high,p_city:all?'':city.trim(),p_country:all?'':country.trim(),p_availability:all?'':availability.trim()}):supabase.rpc(sport==='Tenis'?'search_tennis_players':'rk_search_sports_04', { ...(sport==='Tenis'?{}:{p_sport:sport}),p_country: all?'':country.trim(), p_city: all?'':city.trim(), p_min_rating: low, p_max_rating: high, p_availability: all?'':availability.trim() }));
  if(token!==request.current)return;setBusy(false);
  if (queryError) { setPlayers([]); setError('No se pudo buscar. Inténtalo de nuevo.'); } else {const found=((data??[]) as Player[]).filter(p=>p.user_id!==userId);
 setPlayers(found);setPhotos({});if(found.length){try{const result=await supabase.rpc('racketon_player_photos_103',{p_ids:found.map(x=>x.user_id)});if(token===request.current&&!result.error)setPhotos(Object.fromEntries((result.data??[]).map((x:{user_id:string;photo_url:string})=>[x.user_id,x.photo_url]))); }catch{/* Fotos opcionales */}}}
 }catch{if(token===request.current){setBusy(false);setError('No se pudo completar la consulta. Vuelve a buscar.')}}
 }
 useEffect(() => { setPlayers([]); setSearched(false); setError(''); if(seed)void search(); return ()=>{request.current++} }, [userId]);
 if(rival)return <Proposal08 sport={sport} rival={rival} people={players} close={()=>pick(null)}/>
 if(invite)return <><button className="outline" type="button" onClick={()=>setInvite(null)}>← Volver a jugadores</button><RacketonDoubles107 userId={userId} invite={invite}/></>
 return <div className="find56" style={{maxWidth:1040,margin:'18px auto 40px'}}><style>{css56}</style>
 <div className="hero56"><div><small>COMPETIR　/　{sport.toUpperCase()}</small><h2>¿Con quién juegas?</h2></div>
 <div className="fields56"><label>Nombre<input type="search" value={query} placeholder="Buscar en la lista" onChange={e=>Q(e.target.value)}/></label>
 <label>Nivel de referencia<input type="number" step="0.001" min={0} max={legacy?20:10} placeholder="Opcional" value={goal} onChange={e=>G(e.target.value)}/></label>
 <label>Ordenar por<select value={order} onChange={e=>O(e.target.value)}><option value="match">Horario, ciudad y nivel</option><option value="level">Nivel más cercano</option><option value="city">Ciudad primero</option></select></label></div>
 {goal!==''&&target==null&&<small>Revisa el nivel de referencia.</small>}
 <div className="slots56">{slots56.map((text,i)=><button type="button" aria-pressed={i===slot} key={i} onClick={()=>H(i)}>{text}</button>)}</div>
 <style>{`.find56 .hours82{border:1px solid #ffffff45;border-radius:16px;background:#ffffff0d;display:flex;align-items:end;flex-wrap:wrap;gap:12px;padding:14px;margin:12px 0;min-width:0}.hours82 legend{padding:0 6px;font-weight:700;color:white}.find56 .hours82 label{display:grid;gap:5px;color:white;font-size:14px;flex:1 1 115px;min-width:0}.find56 .hours82 input,.find56 .hours82 button{min-height:44px;background:white;color:#14213c;border-radius:11px;border:1px solid #ddd;padding:8px;font-size:15px;box-sizing:border-box;min-width:0;width:100%}.find56 .hours82 button{flex:1 1 130px;cursor:pointer;font-weight:700}.find56 .hours82 button[aria-pressed=true]{background:#b70830;color:white}.find56 .hours82 :focus-visible{outline:3px solid #ffbdce;outline-offset:3px}.find56 .hours82 p{flex-basis:100%;margin:0;color:white;font-size:14px;line-height:1.5}`}</style>
 <fieldset className="hours82"><legend>¿A qué hora quieres jugar?</legend>
 <label>Desde<input type="time" value={from82} onChange={e=>fromSet(e.target.value)}/></label>
 <label>Hasta<input type="time" value={to82} onChange={e=>toSet(e.target.value)}/></label>
 {valid82&&<button type="button" aria-pressed={strict82} onClick={()=>strictSet(!strict82)}>Solo compatibles</button>}
 {(from82||to82)&&<button type="button" onClick={()=>{fromSet('');toSet('');strictSet(false)}}>Quitar horario</button>}
 <p role="status">{valid82?(searched&&!busy&&!error?hits82.length+' de '+base82.length+' perfiles indican una franja que cubre todo el horario. ':'')+'Se compara la hora escrita en el perfil. Confirma el día por chat.':from82&&to82?'La hora final debe ser posterior al inicio, dentro del mismo día.':'Opcional. Indica ambas horas para priorizar franjas como 18:00–20:00.'}</p></fieldset>
 <small>Estas preferencias ordenan los perfiles visibles{near?' · Ciudad de referencia: '+near:''}. Confirma la hora por chat.</small></div>
 <div style={{padding:16,background:'#fff',border:'1px solid #e7e7eb',borderRadius:15}}>
   {busy&&<p role="status">Buscando rivales…</p>}
   {seed&&<button type="button" className="outline" disabled={busy} onClick={()=>void search(true)}>Ampliar búsqueda · Todas las ciudades y niveles</button>}
   <details open={!seed?.level&&!seed?.city} style={{marginTop:14}}><summary style={{cursor:'pointer',paddingBlock:10}}>Filtros de búsqueda · {city||'Todas las ciudades'}{' · '+min+' – '+max}</summary>
   <form onSubmit={e=>{e.preventDefault();void search()}} style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(170px,1fr))',gap:14}}>
    <label style={labelStyle}>País<input style={inputStyle} maxLength={80} value={country} onChange={e=>setCountry(e.target.value)} placeholder="Ej. España"/></label>
    <label style={labelStyle}>Ciudad<input style={inputStyle} maxLength={100} value={city} onChange={e=>setCity(e.target.value)} placeholder="Ej. Madrid"/></label>
    {lab40&&<small style={{gridColumn:'1 / -1',color:'#42526b',lineHeight:1.5}} role="status">{Number(min)===(sport==='Tenis'?1:0)&&Number(max)===(legacy?20:10)?'También se muestran jugadores sin rating.':'Este intervalo solo muestra jugadores con rating.'}</small>}
    {<label style={labelStyle}>Rating mínimo<input style={inputStyle} type="number" step="0.001" min={sport==='Tenis'?1:0} max={legacy?20:10} value={min} onChange={e=>setMin(e.target.value)}/></label>}
    {<label style={labelStyle}>Rating máximo<input style={inputStyle} type="number" step="0.001" min={sport==='Tenis'?1:0} max={legacy?20:10} value={max} onChange={e=>setMax(e.target.value)}/></label>}
    <label style={labelStyle}>Texto en disponibilidad<input style={inputStyle} maxLength={100} value={availability} onChange={e=>setAvailability(e.target.value)} placeholder="Ej. tardes"/></label>
    <div style={{display:'flex',alignItems:'end'}}><button type="submit" className="primary" disabled={busy} style={{width:'100%',justifyContent:'center'}}><Search size={17}/>{busy?'Buscando…':'Buscar jugadores'}</button></div>
   </form></details>
  </div>
  {error&&<p role="alert" style={{color:'#b42332'}}>{error}</p>}
  {searched&&!busy&&!error&&<strong role="status">{!ranked.length?valid82&&strict82&&base82.length?'Ningún perfil indica esa franja completa. Desactiva «Solo compatibles» para ver los demás.':query?'No hay coincidencias en esta lista. Prueba otro nombre o amplía la búsqueda.':'Sin coincidencias. Amplía la búsqueda o revisa los filtros.':ranked.length+(ranked.length===1?' jugador visible':' jugadores visibles')}</strong>}
  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(285px,100%),1fr))',gap:14}}>{ranked.map(({p,time,local,diff,fit})=><article key={p.user_id} className="card56">
   <div className="tags56">{valid82&&<span>{fit?'Horario compatible':'Horario por comprobar'}</span>}{time&&<span>{slots56[slot]} en su perfil</span>}{local&&<span>Misma ciudad</span>}{Number.isFinite(diff)&&<span>{diff===0?'Mismo nivel':'Diferencia · '+diff.toLocaleString('es-ES',{maximumFractionDigits:3})}</span>}</div>
   <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12}}><div style={{display:'flex',alignItems:'center',gap:10}}>{photos[p.user_id]?<img src={photos[p.user_id]} alt={'Foto de '+p.display_name} style={{width:56,height:56,borderRadius:'50%',objectFit:'cover'}}/>:<span style={{width:56,height:56,borderRadius:'50%',display:'grid',placeItems:'center',background:'#f1f5f9'}}><Users size={25} color="#c8102e"/></span>}<strong style={{fontSize:18}}>{p.display_name}</strong></div></div>
   <div style={{display:'flex',alignItems:'center',gap:6,color:'#64646d',fontSize:14}}><MapPin size={15}/>{[p.city,p.country].filter(Boolean).join(', ')||'Ubicación sin indicar'}</div>
    {p.rating==null?<span style={{display:'inline-block',background:'#eef2fa',color:'#22395e',padding:'6px 10px',borderRadius:10,fontSize:14,fontWeight:700}}>Sin rating todavía</span>:<div style={{display:'flex',alignItems:'baseline',gap:10}}><strong style={{fontSize:30,color:'#c8102e'}}>{Number(p.rating).toFixed(sport==='Pickleball'?3:2).replace('.',',')}</strong><span style={{fontSize:12,color:'#65656c'}}>RACKETON · {p.rating_status==='provisional'?'Provisional':p.rating_status==='consolidated'?'Consolidado':'En calibración'}</span></div>}
    {legacy&&p.rating!=null&&<div style={{fontSize:13,color:'#555'}}>Partidos registrados: {p.matches_played} · {p.preferred_format}</div>}
   {!p.availability&&<small>Horario por acordar</small>}{p.availability&&<div style={{fontSize:14,background:'#f7f7f8',padding:10,borderRadius:8}}>Disponibilidad: {p.availability}</div>}
   <div style={{display:'flex',gap:6,alignItems:'center',fontSize:12,color:'#667'}}><ShieldCheck size={14}/> Perfil visible por decisión del jugador</div>
   <button type="button" className="outline" style={{minHeight:44}} onClick={()=>chat(p.user_id)}>Abrir chat</button>
   <div style={{background:'#f3f6fb',borderRadius:14,padding:12,display:'grid',gap:9}}><strong style={{fontSize:14}}>¿Cómo quieres jugar?</strong>
   {(sport==='Pádel'||sport==='Pickleball')&&(['partner','rival'] as const).map(role=><button type="button" className={role==='partner'?'outline':'primary'} key={role} onClick={()=>{setInvite({sport:sport as 'Pádel'|'Pickleball',id:p.user_id,name:p.display_name,role});window.scrollTo(0,0)}}>{role==='partner'?'Conmigo · Formar pareja':'Contra mí · Dobles'}</button>)}
   <button type="button" className={sport==='Pádel'?'outline':'primary'} onClick={()=>{pick(p);window.scrollTo(0,0)}}>{sport==='Tenis'?'Desafiar en dobles':legacy?'Contra mí · Individual':'Individual o dobles'}</button>
   {sport==='Tenis' && onChallenge && p.user_id !== userId && <button type="button" className="primary" onClick={() => onChallenge({id:p.user_id,name:p.display_name})}>Desafiar en individual</button>}
  </div></article>)}</div>
  {!searched&&<div style={{textAlign:'center',padding:40,color:'#777'}}><Users size={36} style={{margin:'0 auto 12px'}}/><p>Utiliza los filtros para encontrar jugadores de {sport}.</p></div>}
 </div>;
}
