import {Proposal08} from './Invites08'
import RacketonDoubles107 from './RacketonDoubles107'
import {useCallback,useEffect,useState} from 'react';
import {Trophy,RefreshCw} from 'lucide-react';
import {supabase} from './supabase';
import {CountrySelect} from './CountrySelect';


type Sport='Tenis'|'Pádel'|'Pickleball';
type Row={position:number;user_id:string;display_name:string;country:string;city:string;rating:number;rating_status:string;matches_played:number;wins:number;losses:number};
const input:React.CSSProperties={width:'100%',boxSizing:'border-box',padding:'10px 12px',border:'1px solid #d8d8df',borderRadius:9,background:'#fff',fontSize:14};
const statusLabel=(s:string)=>s==='consolidated'?'Consolidado':s==='calibrating'?'En calibración':'Provisional';
function Original108({userId,onChallenge}:{userId:string;onChallenge?:(player:{id:string;name:string})=>void}){
 const [sport,setSport]=useState<Sport>('Tenis');
 const [sex,setSex]=useState('all');const [country,setCountry]=useState('');const [city,setCity]=useState('');const [status,setStatus]=useState('all');
 const [rows,setRows]=useState<Row[]>([]);const [page,setPage]=useState(0);const [busy,setBusy]=useState(false);const [error,setError]=useState('');
 const load=useCallback(async (p:number)=>{
  if(!supabase)return;
  setBusy(true);setError('');
  const {data,error:e}=await supabase.rpc('racketon_leaderboard_108',{p_sport:sport,p_sex:sex,p_country:country,p_city:city.trim(),p_status:status,p_limit:50,p_offset:p*50});
  if(e){setRows([]);setError(e.message);}else{setRows((data||[]) as Row[]);setPage(p);}
  setBusy(false);
 },[sport,sex,country,city,status]);
 useEffect(()=>{void load(0);},[load,userId]);
 return <section style={{maxWidth:1100,margin:'0 auto'}}>
  <div style={{display:'flex',gap:9,flexWrap:'wrap',margin:'0 0 20px'}}>{(['Tenis','Pádel','Pickleball'] as Sport[]).map(s=><button type="button" key={s} onClick={()=>{setSport(s);setPage(0);setRows([]);setError('');}} style={{padding:'12px 20px',borderRadius:12,border:s===sport?'2px solid #c8102e':'1px solid #dedee3',background:s===sport?'#c8102e':'white',fontWeight:700,cursor:'pointer',color:s===sport?'white':'#20202a'}}>{s}</button>)}</div>
  {<div style={{background:'white',border:'1px solid #e7e7eb',borderRadius:16,padding:'clamp(14px,3vw,24px)'}}>
   <div style={{display:'flex',alignItems:'center',gap:12,background:'linear-gradient(120deg,#d20b24,#a70820)',color:'#fff',borderRadius:20,padding:'22px 24px',boxShadow:'0 8px 22px #a7082020'}}><Trophy color="white"/><div><h2 style={{margin:0}}>Clasificación RACKETON · {sport}</h2><p style={{margin:'6px 0 0',fontSize:13,color:'#ffe2e7'}}>Escala {sport==='Tenis'?'RACKETON Tenis':sport==='Pádel'?'0–7':'2–8'} · rating propio RACKETON, no oficial de plataformas externas</p></div></div>
   <div style={{display:'flex',gap:9,flexWrap:'wrap',marginTop:18}}>{[{v:'all',l:'Global'},{v:'male',l:'Masculina'},{v:'female',l:'Femenina'}].map(x=><button key={x.v} type="button" onClick={()=>{setSex(x.v);setPage(0)}} style={{padding:'10px 17px',borderRadius:10,border:sex===x.v?'2px solid #c8102e':'1px solid #ddd',background:sex===x.v?'#fff1f2':'#fff',fontWeight:700,cursor:'pointer'}}>{x.l}</button>)}</div>
   <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:12,margin:'20px 0'}}>
    <label style={{fontSize:13,fontWeight:600}}>País<CountrySelect includeAll style={input} value={country} onChange={setCountry}/></label>
    <label style={{fontSize:13,fontWeight:600}}>Ciudad<input style={input} value={city} maxLength={100} onChange={e=>setCity(e.target.value)} placeholder="Todas"/></label>
    <label style={{fontSize:13,fontWeight:600}}>Estado<select style={input} value={status} onChange={e=>setStatus(e.target.value)}><option value="all">Todos</option><option value="provisional">Provisional</option><option value="calibrating">En calibración</option><option value="consolidated">Consolidado</option></select></label>
    <button type="button" className="outline" disabled={busy} onClick={()=>void load(0)} style={{alignSelf:'end'}}><RefreshCw size={15}/> Actualizar</button>
   </div>
   <p style={{fontSize:12,color:'#64748b'}}>Clasificación experimental. Las autoevaluaciones son provisionales y no acreditan resultados competitivos. Solo aparecen perfiles adultos que han autorizado su visibilidad.</p>
   {error&&<p role="alert" style={{color:'#b42332'}}>Error al cargar la clasificación: {error}</p>}
       <div style={{display:'grid',gap:9}}>{rows.map(r=><article key={r.user_id} style={{display:'flex',alignItems:'center',gap:12,flexWrap:'wrap',padding:14,borderRadius:14,border:r.user_id===userId?'1px solid #e9a0ad':'1px solid #e8e8ea',background:r.user_id===userId?'#fff0f2':'#fff',boxShadow:'0 3px 12px #00000006'}}><strong style={{width:30,color:'#c8102e',fontSize:20,textAlign:'center'}}>{r.position}</strong><span aria-hidden="true" style={{width:44,height:44,borderRadius:'50%',background:'#fce8ec',color:'#c8102e',display:'grid',placeItems:'center',fontWeight:850}}>{(r.display_name||'J').slice(0,2).toUpperCase()}</span><div style={{flex:'1 1 140px',minWidth:0}}><strong>{r.display_name}{r.user_id===userId?' · Tú':''}</strong><div style={{fontSize:12,color:'#667085'}}>{[r.country,r.city].filter(Boolean).join(' · ')}</div><small style={{color:'#667085'}}>{statusLabel(r.rating_status)} · {r.matches_played} PJ · {r.wins} G · {r.losses} P</small></div><div style={{textAlign:'right'}}><small style={{color:'#667085'}}>RATING</small><div style={{fontSize:25,fontWeight:900,color:'#c8102e'}}>{Number(r.rating).toFixed(2)}</div></div>{sport==='Tenis'&&onChallenge&&r.user_id!==userId&&<button type="button" className="outline" onClick={()=>onChallenge({id:r.user_id,name:r.display_name})}>Desafiar</button>}</article>)}</div>
{!busy&&!error&&rows.length===0&&<p style={{padding:20,textAlign:'center',color:'#64748b'}}>No hay jugadores visibles para estos filtros.</p>}
   {busy&&<p role="status">Cargando clasificación…</p>}
   <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:16}}><button className="outline" type="button" disabled={busy||page===0} onClick={()=>void load(page-1)}>Anterior</button><span style={{fontSize:12}}>Página {page+1}</span><button className="outline" type="button" disabled={busy||rows.length<50} onClick={()=>void load(page+1)}>Siguiente</button></div>
  </div>}
 </section>;
}

const labels49:Record<string,string>={padel:'Pádel',tennis:'Tenis',pickleball:'Pickleball',squash:'Squash',badminton:'Bádminton',table_tennis:'Tenis de mesa',beach_tennis:'Tenis playa'}
type Entry49={id:string;name:string;level:number|null;played:number;wins:number;shared:boolean}
export default function RacketonNationalRanking108(props:Parameters<typeof Original108>[0]){
 if(import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/,'')!=='https://fktnnyqpwcxddusxdmqq.supabase.co')return <Original108 {...props}/>
 return <Board49 key={props.userId} uid={props.userId} challenge={props.onChallenge}/>
}
function Board49({uid,challenge}:{uid:string;challenge?: (p:{id:string;name:string})=>void}){
 const [sport,S]=useState('padel'),[mode,M]=useState(2),[friends,F]=useState(false)
 type Link50={id:string;name:string;state:'incoming'|'sent'|'friend'}
 const [profile52,J]=useState<Entry49|null>(null)
 const [rival51,V]=useState<Entry49|null>(null)
 const [links,Z]=useState<Link50[]>([]),[working,W]=useState(false),[warning,G]=useState('')
 const incoming=links.filter(x=>x.state==='incoming'),accepted=links.filter(x=>x.state==='friend'),sent=links.filter(x=>x.state==='sent')
 async function change(op:string,peer:string){
 if(!supabase||working||busy)return
 W(true);G('')
 try{const r=await supabase.rpc('rk_friends50',{op,peer})
 if(r.error||!Array.isArray(r.data))throw Error()
 Z(r.data);C('');window.dispatchEvent(new Event('friends51'))
 }catch{G('No se pudo actualizar la amistad. Actualiza la lista e inténtalo de nuevo.')}finally{W(false)}
 }
 const key='rk49-'+uid
 const [stars,A]=useState<string[]>(()=>{try{const v=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(v)?v:[]}catch{return []}})
 const [focus,C]=useState(''),[query,Q]=useState(''),[rev,R]=useState(0)
 const [rows,L]=useState<Entry49[]>([]),[busy,B]=useState(true),[error,E]=useState('')
 function reset(){C('');Q('');L([]);B(true)}
 useEffect(()=>{let active=true
 B(true);E('')
 async function load(){try{
 if(!supabase)throw Error()
 const r=await supabase.rpc('rk_board49',{p_sport:sport,p_size:mode,p_share:null})
 if(r.error||!Array.isArray(r.data))throw Error()
 const social=await supabase.rpc('rk_friends50',{op:'list',peer:null})
 if(active){L(r.data);Z(social.data||[]);G(social.error?'No se pudieron cargar las amistades. Comprueba la instalación de LAB.':'')}
 }catch{if(active){L([]);E('No se pudo cargar la clasificación de LAB. Comprueba tu acceso y vuelve a intentarlo.')}}finally{if(active)B(false)}}
 void load();return()=>{active=false}},[sport,mode,rev])
 useEffect(()=>{const refresh=()=>{if(!busy&&!working&&document.visibilityState==='visible')R(x=>x+1)}
 window.addEventListener('focus',refresh)
 return()=>window.removeEventListener('focus',refresh)},[busy,working])
 async function share(v:boolean){
 if(!supabase||busy)return
 B(true);E('')
 try{const r=await supabase.rpc('rk_board49',{p_sport:sport,p_size:mode,p_share:v})
 if(r.error)throw Error()
 L(r.data)}catch{E('No se pudo comprobar el cambio de visibilidad. Actualiza la lista.')}finally{B(false)}}
 const mine=rows.find(x=>x.id===uid),other=rows.find(x=>x.id===focus)
 const list=rows.filter(x=>x.shared&&x.level!=null&&(!friends||x.id===uid||accepted.some(a=>a.id===x.id))).sort((a,b)=>Number(b.level)-Number(a.level)||a.name.localeCompare(b.name))
 const rank=(x:Entry49)=>list.findIndex(y=>y.level===x.level)+1
 const fmt=(n:number|null)=>n==null?'—':n.toFixed(sport==='pickleball'?3:2).replace('.',',')
 const shown=list.filter(x=>x.name.toLowerCase().includes(query.trim().toLowerCase()))
 function star(id:string){const next=stars.includes(id)?stars.filter(x=>x!==id):[...stars,id];A(next);C('');try{localStorage.setItem(key,JSON.stringify(next))}catch{E('Favoritos disponibles solo durante esta sesión.')}}
 function start51(x:Entry49){
 if(sport==='tennis'&&mode===1&&challenge)challenge({id:x.id,name:x.name})
 else V(x)
 window.scrollTo(0,0)
 }
 if(rival51){
 const name=labels49[sport]
 const close=()=>{V(null);R(v=>v+1)}
 if(mode===2&&(sport==='padel'||sport==='pickleball'))return <><button type="button" className="outline" onClick={close}>← Volver a clasificación</button><RacketonDoubles107 userId={uid} invite={{sport:sport==='padel'?'Pádel':'Pickleball',id:rival51.id,name:rival51.name,role:'rival'}}/></>
 return <Proposal08 initialPair={mode===2} sport={name} rival={{user_id:rival51.id,display_name:rival51.name}} people={rows.filter(y=>y.shared&&y.id!==uid).map(y=>({user_id:y.id,display_name:y.name}))} close={close}/>
 }
 if(profile52)return <Profile52 player={profile52} sport={sport} mode={mode} back={()=>{J(null);R(r=>r+1)}} actions={accepted.some(y=>y.id===profile52.id)&&<><button type="button" onClick={()=>{window.dispatchEvent(new CustomEvent('racketon-chat-open',{detail:profile52.id}));window.scrollTo(0,0)}}>Chat</button><button type="button" style={{background:'#bc1132',color:'white'}} onClick={()=>start51(profile52)}>Desafiar</button></>}/>
 return <section className="board49">
 <style>{'.board49{display:grid;gap:14px;color:#142139;container-type:inline-size;min-width:0}.board49 .line49{display:flex;flex-wrap:wrap;gap:7px;align-items:center}.board49 button,.board49 select,.board49 input{border:1px solid #dfe4ed;background:white;color:#162338;font:inherit;font-weight:600;font-size:14px;min-height:44px;padding:10px 14px;border-radius:12px;max-width:100%;width:auto;cursor:pointer}.board49 button[aria-pressed=true]{background:#142139;color:white}.board49 .box49{background:white;border:1px solid #e3e7ed;border-radius:18px;padding:18px;display:grid;gap:12px;min-width:0;overflow-wrap:anywhere}.board49 .hero49{background:linear-gradient(115deg,#10192f 40%,#95112e);color:white;grid-template-columns:1fr 1fr;padding:22px}.board49 .hero49 b{display:block;font-size:30px;margin-top:6px}.board49 .person49{display:grid;align-items:center;gap:12px;grid-template-columns:38px minmax(0,1fr) auto minmax(180px,420px);border-top:1px solid #edf0f5;padding-top:12px}.board49 .person49 small{display:block;color:#546176;margin-top:4px}.board49 .person49 strong{font-size:21px}.board49 .pos49{background:#f0f3f9;padding:9px 0;border-radius:10px;text-align:center}.board49 .star49{font-size:21px;color:#ad1233}.board49 .compare49{display:grid;grid-template-columns:1fr 1fr;gap:10px}.board49 .compare49 div{padding:14px;border-radius:12px;background:#f3f6fa}.board49 .compare49 b{display:block;font-size:23px;margin:6px 0}@container(max-width:820px){.board49 .person49{grid-template-columns:32px 1fr auto;gap:7px}.board49 .person49 .line49{grid-column:2/-1}.board49 .box49{padding:12px}.board49 .line49 select{width:100%}}'}</style>
 <div className="line49"><select disabled={busy||working} aria-label="Deporte" value={sport} onChange={e=>{reset();S(e.target.value);M(e.target.value==='padel'?2:1)}}>{Object.entries(labels49).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
 {(sport==='padel'?[2,1]:[1,2]).map(n=><button type="button" disabled={busy||working} key={n} aria-pressed={mode===n} onClick={()=>{if(mode!==n){reset();M(n)}}}>{n===2?'Dobles':'Individual'}</button>)}<button type="button" aria-label="Actualizar" disabled={busy||working} onClick={()=>R(rev+1)}><RefreshCw size={16}/></button></div>
 {error&&<div role="alert">{error}</div>}
 {busy?<div role="status">Actualizando clasificación…</div>:mine&&<>
 {warning&&<div role="alert">{warning}</div>}
 {incoming.length>0&&<div className="box49" style={{borderLeft:'4px solid #bd1134'}}><strong>Solicitudes de amistad · {incoming.length}</strong>{incoming.map(x=><div className="line49" key={x.id}><b style={{flex:'1 1 150px'}}>{x.name}</b><button type="button" disabled={working} style={{background:'#bc1132',color:'white'}} onClick={()=>change('accept',x.id)}>Aceptar</button><button type="button" disabled={working} onClick={()=>change('decline',x.id)}>Rechazar</button></div>)}</div>}
 <div className="box49 hero49"><div>Tu nivel · {labels49[sport]}<b>{fmt(mine.level)}</b>{mine.played} partidos</div><div>Tu puesto · {friends?'Amigos':'LAB'}<b>{mine.shared&&mine.level!=null?'#'+rank(mine):'—'}</b>{mine.shared?'Visible':'Privado'}</div></div>
 <div className="line49"><small style={{flex:'1 1 210px'}}>{mine.level==null?'Completa el cuestionario en Mi rating. ':''}Compartir muestra tu alias, nivel, partidos y victorias a los jugadores de LAB solo en esta modalidad.</small><button type="button" disabled={working||!mine.shared&&mine.level==null} onClick={()=>void share(!mine.shared)}>{mine.shared?'Dejar de compartir':'Compartir mi nivel'}</button></div>
 <div className="box49">
 <div className="line49">{['Clasificación LAB','Amigos · '+accepted.length].map((t,i)=><button type="button" key={t} aria-pressed={friends===!!i} onClick={()=>{F(!!i);C('');Q('')}}>{t}</button>)}<input type="search" placeholder="Buscar jugador" aria-label="Buscar jugador" style={{flex:'1 1 150px',minWidth:0}} value={query} onChange={e=>Q(e.target.value)}/></div>
 <small>{friends?'La tabla solo incluye los niveles compartidos en esta modalidad.':'★ guarda un favorito en este navegador. Al solicitar amistad compartes tu alias con el destinatario.'}</small>
 {sent.length>0&&<details><summary style={{cursor:'pointer'}}>Solicitudes enviadas · {sent.length}</summary>{sent.map(x=><div className="line49" key={x.id}>{x.name}<button type="button" disabled={working} onClick={()=>change('cancel',x.id)}>Cancelar solicitud</button></div>)}</details>}
 {friends&&accepted.length>0&&<details><summary style={{cursor:'pointer'}}>Gestionar amistades · {accepted.length}</summary>{accepted.map(x=><div className="line49" key={x.id}>{x.name}<button type="button" disabled={working} onClick={()=>{if(window.confirm('¿Eliminar a '+x.name+' de tus amigos?'))void change('remove',x.id)}}>Eliminar amistad</button></div>)}</details>}
 {friends&&!accepted.length&&<p>Abre Clasificación LAB y pulsa «Añadir amigo» junto al jugador.</p>}
 {other&&<><div className="compare49">{[mine,other].map(x=><div key={x.id}>{x.id===uid?'Tú':x.name}<b>{fmt(x.level)}</b>{x.wins} victorias de {x.played}</div>)}</div><div className="line49"><strong>{mine.level!=null&&other.level!=null?'Diferencia de nivel · '+fmt(Math.abs(mine.level-other.level)):'Completa tu nivel para comparar'}</strong><button type="button" onClick={()=>C('')}>Cerrar</button></div></>}
 {!shown.length&&<p>{query?'Sin coincidencias.':friends?'Aún no hay niveles compartidos en este grupo.':'Todavía nadie comparte su nivel en esta modalidad.'}</p>}
 {shown.map(x=><div className="person49" key={x.id}><b className="pos49">{rank(x)}</b><div>{x.id===uid?<b>{x.name} · Tú</b>:<button className="link52" type="button" onClick={()=>{J(x);window.scrollTo(0,0)}}>{x.name}<small>Ver ficha →</small></button>}<small>{x.played?x.wins+' victorias de '+x.played:'Nivel inicial'}</small></div><strong>{fmt(x.level)}</strong><div className="line49">{x.id!==uid&&<>{links.some(y=>y.id===x.id)?<small>{accepted.some(y=>y.id===x.id)?'✓ Amigos':sent.some(y=>y.id===x.id)?'Solicitud enviada':'Solicitud recibida'}</small>:<button type="button" disabled={working} onClick={()=>change('send',x.id)}>Añadir amigo</button>} {accepted.some(y=>y.id===x.id)&&<><button type="button" onClick={()=>{window.dispatchEvent(new CustomEvent('racketon-chat-open',{detail:x.id}));window.scrollTo(0,0)}}>Chat</button><button type="button" style={{background:'#bc1132',color:'white'}} onClick={()=>start51(x)}>Desafiar</button></>}<button type="button" className="star49"  aria-label={'Favorito '+x.name} aria-pressed={stars.includes(x.id)} onClick={()=>star(x.id)}>{stars.includes(x.id)?'★':'☆'}</button><button type="button" aria-pressed={focus===x.id} onClick={()=>C(focus===x.id?'':x.id)}>Comparar</button></>}</div></div>)}
 </div></>}
 </section>
}

type Game52={at:string;score:string;won:boolean;together:boolean;origin:string}
function Profile52({player,sport,mode,back,actions}:{player:Entry49;sport:string;mode:number;back:()=>void;actions:React.ReactNode}){
 const [history,H]=useState<Game52[]|null>(null),[failed,F]=useState(false),[team,T]=useState(false),[limit,L]=useState(5)
 useEffect(()=>{let alive=true
 async function read(){try{if(!supabase)throw Error()
 const r=await supabase.rpc('rk_profile52',{peer:player.id,p_sport:sport,p_size:mode}).abortSignal(AbortSignal.timeout(15000))
 if(r.error||!Array.isArray(r.data))throw Error()
 if(alive)H(r.data)
 }catch{if(alive)F(true)}}
 void read();return()=>{alive=false}},[player.id,sport,mode])
 const games=(history||[]).filter(g=>g.together===team),wins=games.filter(g=>g.won).length
 const percent=player.played?Math.round(player.wins/player.played*100):null
 const origin:Record<string,string>={friendly:'Amistoso',league:'Liga',challenge:'Desafío',tournament:'Torneo',official:'Torneo oficial'}
 return <section className="pf52">
 <style>{'.pf52{container-type:inline-size;color:#15223d;display:grid;gap:14px;min-width:0}.pf52 button,.board49 button.link52{cursor:pointer;background:white;color:#19243e;border:1px solid #dde2eb;border-radius:12px;padding:11px 14px;min-height:44px;width:auto;font-weight:700}.board49 button.link52{padding:0;text-align:left;border:none;overflow-wrap:anywhere}.link52 small{color:#ae1031!important}.pf52 .panel52{background:white;border-radius:20px;padding:20px;min-width:0}.pf52 .intro52{background:linear-gradient(112deg,#111b34 35%,#9f1030);color:white;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.pf52 h2,.pf52 h3{margin:4px 0;color:inherit;overflow-wrap:anywhere}.pf52 .line52{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.pf52 button[aria-pressed=true]{color:white;background:#15223d}.pf52 .stats52{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.stats52 div{background:white;padding:16px;border-radius:15px}.stats52 b{display:block;font-size:25px}.pf52 .game52{display:flex;align-items:center;justify-content:space-between;border-top:1px solid #e8ebf3;padding:16px 0;gap:12px;flex-wrap:wrap}.pf52 .score52{font-size:19px;font-weight:800;letter-spacing:1px;font-variant-numeric:tabular-nums;word-spacing:6px}.pf52 .game52 small{display:block;color:#58657a;margin-top:5px}@container(max-width:550px){.pf52 .stats52{grid-template-columns:1fr 1fr}.pf52 .panel52{padding:14px}}'}</style>
 <div className="line52"><button type="button" onClick={back}>← Volver a la lista</button></div>
 {failed?<p role="alert">No se pudo abrir la ficha. Vuelve a la lista para actualizar la visibilidad.</p>:!history?<p role="status">Cargando ficha…</p>:<>
 <div className="panel52 intro52"><div style={{minWidth:0}}><small>{labels49[sport]} · {mode===2?'Dobles':'Individual'}</small><h2>{player.name}</h2><div className="line52">{actions}</div></div><div><small>Nivel RACKETON</small><b style={{display:'block',fontSize:42}}>{player.level?.toFixed(sport==='pickleball'?3:2).replace('.',',')}</b></div></div>
 <div className="stats52">{['Partidos','Victorias','Derrotas','Efectividad'].map((s,i)=><div key={s}><small>{s}</small><b>{[player.played,player.wins,player.played-player.wins,percent==null?'—':percent+' %'][i]}</b></div>)}</div>
 <div className="panel52"><h3>Vuestro historial</h3>
 {mode===2&&<div className="line52" style={{margin:'16px 0'}}>{['Como rivales','Como pareja'].map((s,i)=><button type="button" key={s} aria-pressed={team===!!i} onClick={()=>{T(!!i);L(5)}}>{s} · {history.filter(g=>g.together===!!i).length}</button>)}</div>}
 {!games.length?<p>{team?'Todavía no habéis jugado juntos.':'Todavía no os habéis enfrentado.'}</p>:<>
 <div style={{padding:18,background:'#f1f4fa',borderRadius:14,display:'flex',alignItems:'center',justifyContent:'space-around',gap:10,textAlign:'center',margin:'14px 0'}}><strong>{team?'Victorias':'Tú'}</strong><b style={{fontSize:27,whiteSpace:'nowrap'}}>{wins} – {games.length-wins}</b><strong style={{overflowWrap:'anywhere'}}>{team?'Derrotas':player.name}</strong></div>
 <p><small>Resultados confirmados · Tu marcador aparece primero.</small></p>
 {games.slice(0,limit).map((g,i)=><div className="game52" key={i}><div><b style={{color:g.won?'#057453':'#b41938'}}>{g.won?'Victoria':'Derrota'}</b><small>{origin[g.origin]||'Partido'} · {new Date(g.at).toLocaleDateString('es-ES',{dateStyle:'medium',timeZone:'Europe/Madrid'})}</small></div><span className="score52">{g.score}</span></div>)}
 {games.length>limit&&<button type="button" onClick={()=>L(limit+5)}>Ver más partidos</button>}</>}</div>
 <small>Las estadísticas generales cuentan partidos con nivel calculado. El historial incluye los resultados confirmados que compartís.</small></>}
 </section>
}
