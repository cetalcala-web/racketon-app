import {Proposal08} from './Invites08'
import RacketonDoubles107 from './RacketonDoubles107'
import PlayerChat185 from './PlayerChat185'
import { useEffect, useState, useRef } from 'react';
import { Search, MapPin, ShieldCheck, Users } from 'lucide-react';
import { supabase } from './supabase';

type Player = { user_id: string; display_name: string; country: string; city: string; rating: number; rating_status: string; matches_played: number; preferred_format: string; availability: string };
const inputStyle: React.CSSProperties = { width: '100%', boxSizing: 'border-box', border: '1px solid #dedee3', borderRadius: 9, padding: '11px 12px', fontSize: 15, background: '#fff', color: '#24242a' };
const labelStyle: React.CSSProperties = { display: 'grid', gap: 6, fontWeight: 650, fontSize: 13 };
type Props = {seed?:{city:string;level:number;sport?:string}; userId:string; onChallenge?:(player:{id:string;name:string})=>void}
export default function PlayerSearch(props:Props){
 const [sport,choose]=useState(props.seed?.sport||'Tenis')
 const [peer,chat]=useState('')
 return <>
 {!peer&&<div role="group" aria-label="Deporte" style={{display:'flex',gap:6,flexWrap:'wrap'}}>{['Tenis','Pádel','Pickleball','Bádminton','Tenis de mesa','Tenis playa','Squash'].map(x=><button type="button" key={x} aria-pressed={x===sport} className={x===sport?'primary':'outline'} style={{minHeight:44,flex:'1 0 124px'}} onClick={()=>choose(x)}>{x==='Tenis de mesa'?'Ping pong':x}</button>)}</div>}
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
 const request=useRef(0)
 async function search(all=false) {
  const token=++request.current
  if(all){setCountry('');setCity('');setMin(sport==='Tenis'?'1':'0');setMax(legacy?'20':'10');setAvailability('')}
  if (!supabase) {setError('Conexión no disponible');return}
  const low = all?(sport==='Tenis'?1:0):Number(min), high = all?20:Number(max);
  if (!Number.isFinite(low) || !Number.isFinite(high) || low < (sport==='Tenis'?1:0) || high > 20 || low > high) { setError('Introduce un intervalo válido.'); return; }
  setBusy(true); setError(''); setSearched(true);
  try {const { data, error: queryError } = await (!legacy?supabase.rpc('rk_search_levels07',{p_sport:sport,p_min_rating:low,p_max_rating:high,p_city:all?'':city.trim(),p_country:all?'':country.trim(),p_availability:all?'':availability.trim()}):supabase.rpc(sport==='Tenis'?'search_tennis_players':'rk_search_sports_04', { ...(sport==='Tenis'?{}:{p_sport:sport}),p_country: all?'':country.trim(), p_city: all?'':city.trim(), p_min_rating: low, p_max_rating: high, p_availability: all?'':availability.trim() }));
  if(token!==request.current)return;setBusy(false);
  if (queryError) { setPlayers([]); setError('No se pudo buscar. Inténtalo de nuevo.'); } else {const found=((data??[]) as Player[]).filter(p=>p.user_id!==userId);
 if(seed?.level)found.sort((a,b)=>Math.abs(a.rating-seed.level)-Math.abs(b.rating-seed.level));setPlayers(found);setPhotos({});if(found.length){const result=await supabase.rpc('racketon_player_photos_103',{p_ids:found.map(x=>x.user_id)});if(token===request.current&&!result.error)setPhotos(Object.fromEntries((result.data??[]).map((x:{user_id:string;photo_url:string})=>[x.user_id,x.photo_url])));}}
 }catch{if(token===request.current){setBusy(false);setError('No se pudo completar la consulta. Vuelve a buscar.')}}
 }
 useEffect(() => { setPlayers([]); setSearched(false); setError(''); if(seed)void search(); return ()=>{request.current++} }, [userId]);
 if(rival)return <Proposal08 sport={sport} rival={rival} people={players} close={()=>pick(null)}/>
 if(invite)return <><button className="outline" type="button" onClick={()=>setInvite(null)}>← Volver a jugadores</button><RacketonDoubles107 userId={userId} invite={invite}/></>
 return <div style={{maxWidth:980,margin:'24px auto 48px',display:'grid',gap:20}}>
  <div style={{padding:20,background:'#fff',border:'1px solid #e7e7eb',borderRadius:15}}>
   <div style={{display:'flex',gap:10,alignItems:'center',marginBottom:16}}><Search color="#c8102e"/><div><strong>Buscar jugadores · {sport}</strong><p style={{margin:'4px 0 0',color:'#65656c',fontSize:14}}>Solo aparecen jugadores que han autorizado expresamente su visibilidad.</p></div></div>
   {busy&&<p role="status">Buscando rivales…</p>}
   {seed&&<button type="button" className="outline" disabled={busy} onClick={()=>void search(true)}>Ver todas las ciudades y niveles</button>}
   <details open={!seed?.level&&!seed?.city} style={{marginTop:14}}><summary style={{cursor:'pointer',paddingBlock:10}}>Filtros · {city||'Todas las ciudades'}{' · '+min+' – '+max}</summary>
   <form onSubmit={e=>{e.preventDefault();void search()}} style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(170px,1fr))',gap:14}}>
    <label style={labelStyle}>País<input style={inputStyle} maxLength={80} value={country} onChange={e=>setCountry(e.target.value)} placeholder="Ej. España"/></label>
    <label style={labelStyle}>Ciudad<input style={inputStyle} maxLength={100} value={city} onChange={e=>setCity(e.target.value)} placeholder="Ej. Madrid"/></label>
    {<label style={labelStyle}>Rating mínimo<input style={inputStyle} type="number" step="0.01" min={sport==='Tenis'?1:0} max={legacy?20:10} value={min} onChange={e=>setMin(e.target.value)}/></label>}
    {<label style={labelStyle}>Rating máximo<input style={inputStyle} type="number" step="0.01" min={sport==='Tenis'?1:0} max={legacy?20:10} value={max} onChange={e=>setMax(e.target.value)}/></label>}
    <label style={labelStyle}>Disponibilidad<input style={inputStyle} maxLength={100} value={availability} onChange={e=>setAvailability(e.target.value)} placeholder="Ej. tardes"/></label>
    <div style={{display:'flex',alignItems:'end'}}><button type="submit" className="primary" disabled={busy} style={{width:'100%',justifyContent:'center'}}><Search size={17}/>{busy?'Buscando…':'Buscar jugadores'}</button></div>
   </form></details>
  </div>
  {error&&<p role="alert" style={{color:'#b42332'}}>{error}</p>}
  {searched&&!busy&&!error&&<p style={{color:'#64646d',margin:0}}>{players.length===0?'No hay jugadores visibles que coincidan con los filtros.':`${players.length} jugador(es) encontrado(s)${players.length===50?' (máximo mostrado: 50)':''}.`}</p>}
  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(260px,100%),1fr))',gap:14}}>{players.map(p=><article key={p.user_id} style={{padding:20,background:'#fff',border:'1px solid #e7e7eb',borderRadius:15,display:'grid',gap:12}}>
   <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12}}><div style={{display:'flex',alignItems:'center',gap:10}}>{photos[p.user_id]?<img src={photos[p.user_id]} alt={'Foto de '+p.display_name} style={{width:56,height:56,borderRadius:'50%',objectFit:'cover'}}/>:<span style={{width:56,height:56,borderRadius:'50%',display:'grid',placeItems:'center',background:'#f1f5f9'}}><Users size={25} color="#c8102e"/></span>}<strong style={{fontSize:18}}>{p.display_name}</strong></div></div>
   <div style={{display:'flex',alignItems:'center',gap:6,color:'#64646d',fontSize:14}}><MapPin size={15}/>{p.city}, {p.country}</div>
    {p.rating==null?<small>Sin evaluar</small>:<div style={{display:'flex',alignItems:'baseline',gap:10}}><strong style={{fontSize:30,color:'#c8102e'}}>{Number(p.rating).toFixed(2)}</strong><span style={{fontSize:12,color:'#65656c'}}>RACKETON · {p.rating_status==='provisional'?'Provisional':p.rating_status==='consolidated'?'Consolidado':'En calibración'}</span></div>}
    {legacy&&<div style={{fontSize:13,color:'#555'}}>Partidos registrados: {p.matches_played} · {p.preferred_format}</div>}
   {p.availability&&<div style={{fontSize:14,background:'#f7f7f8',padding:10,borderRadius:8}}>Disponibilidad: {p.availability}</div>}
   <div style={{display:'flex',gap:6,alignItems:'center',fontSize:12,color:'#667'}}><ShieldCheck size={14}/> Perfil visible por decisión del jugador</div>
   <button type="button" className="outline" style={{minHeight:44}} onClick={()=>chat(p.user_id)}>Abrir chat</button>
   <div style={{background:'#f3f6fb',borderRadius:14,padding:12,display:'grid',gap:9}}><strong style={{fontSize:14}}>¿Cómo quieres jugar?</strong>
   {(sport==='Pádel'||sport==='Pickleball')&&(['partner','rival'] as const).map(role=><button type="button" className={role==='partner'?'outline':'primary'} key={role} onClick={()=>{setInvite({sport:sport as 'Pádel'|'Pickleball',id:p.user_id,name:p.display_name,role});window.scrollTo(0,0)}}>{role==='partner'?'Conmigo · Formar pareja':'Contra mí · Dobles'}</button>)}
   {(!legacy||sport==='Pickleball')&&<button type="button" className="primary" onClick={()=>{pick(p);window.scrollTo(0,0)}}>{sport==='Pickleball'?'Contra mí · Individual':sport==='Squash'?'Individual':'Individual o dobles'}</button>}
   {sport==='Tenis' && onChallenge && p.user_id !== userId && <button type="button" className="primary" onClick={() => onChallenge({id:p.user_id,name:p.display_name})}>Desafiar en individual</button>}
  </div></article>)}</div>
  {!searched&&<div style={{textAlign:'center',padding:40,color:'#777'}}><Users size={36} style={{margin:'0 auto 12px'}}/><p>Utiliza los filtros para encontrar jugadores de {sport}.</p></div>}
 </div>;
}
