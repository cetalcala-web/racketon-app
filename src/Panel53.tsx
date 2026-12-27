import {useEffect,useState,type ReactNode} from 'react'
import {CalendarCheck,Clock,Medal,UserPlus,Bell,MessageCircle,Trophy,CalendarDays,Users,Swords,ChevronRight,BarChart3} from 'lucide-react'
import {supabase} from './supabase'
const sports:Record<string,string>={tennis:'Tenis',padel:'Pádel',pickleball:'Pickleball',badminton:'Bádminton',squash:'Squash',table_tennis:'Tenis de mesa',beach_tennis:'Tenis playa'}
type Match={sport:string;size:number;won:boolean;mine:boolean;ready:boolean;score:string;at:string;league:string;after:number;home:string;away:string}
type Data={levels:Record<string,number|null>;history:Match[]}
export type Nav53={actions:number;messages:number;open:(key:string)=>void}
export function Panel53({nav,name,photo,city,play,pick,agenda,quick}:{nav:Nav53;name:string;photo:string;city:string;play:string;pick:(s:string)=>void;agenda:ReactNode;quick:(level:number,sport:string)=>void}){
 const sport=Object.keys(sports).find(k=>sports[k]===play)||'tennis'
 const [size,M]=useState(play==='Pádel'?2:1),[data,L]=useState<Data>(),[failed,F]=useState(false),[reload,R]=useState(0)
 useEffect(()=>{let active=true
 async function read(){try{if(!supabase)throw Error()
 const r=await supabase.rpc('rk_rating44').abortSignal(AbortSignal.timeout(15000))
 if(r.error||!Array.isArray(r.data?.history)||!r.data.levels)throw Error()
 if(active){L(r.data);F(false)}
 }catch{if(active)F(true)}}
 void read();return()=>{active=false}},[reload])
 useEffect(()=>M(play==='Pádel'?2:1),[play])
 const games=(data?.history||[]).filter(m=>m.sport===sport&&m.size===size).reverse()
 const level=games.find(m=>m.ready)?.after??data?.levels[sport]
 const wins=games.filter(m=>m.won).length
 const {open}=nav
 return <section className="dash53">
 <style>{styles}</style>
 <div className="head53">
 <button className="identity53" type="button" onClick={()=>open('profile')}>
 {photo?<img src={photo} alt=""/>:<b>{(name||'R').trim().split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase()}</b>}
 <span><small>MI PANEL</small><strong>{name||'Jugador RACKETON'}</strong>{city||'Ver mi perfil'}</span><ChevronRight/></button>
 <div className="alerts53">{([['alerts','Acciones pendientes',nav.actions,Bell],['messages','Mensajes sin leer',nav.messages,MessageCircle]] as const).map(([k,t,n,I])=><button type="button" key={k} onClick={()=>open(k)}><I size={19}/><span>{t}</span><b style={{background:n?'#c61033':'#e9edf4',color:n?'white':'#43516b'}}>{n}</b></button>)}</div></div>
 <div className="split53">
 <div className="box53 agenda53">{agenda}</div>
 <div className="box53"><h3>Accesos rápidos</h3><div className="quick53">
 {([['book','Reservar pista',CalendarDays],['reservations','Mis reservas',CalendarCheck],['agenda','Mi agenda',Clock],['matches','Partidos abiertos',UserPlus],['events','Buscar torneos',Medal],['leagues','Mis ligas',Trophy],['challenge','Desafíos',Swords],['friends','Rankings y amigos',Users]] as const).map(([k,t,I])=><button type="button" key={k} onClick={()=>open(k)}><I size={20}/>{t}</button>)}</div></div></div>
 <div className="box53"><div className="row53"><h3>Mi rendimiento</h3><select aria-label="Deporte" value={sport} onChange={e=>{pick(sports[e.target.value]);M(e.target.value==='padel'?2:1)}}>{Object.keys(sports).map(k=><option key={k} value={k}>{sports[k]}</option>)}</select>
 <div className="modes53">{(sport==='padel'?[2,1]:[1,2]).map(n=><button type="button" key={n} aria-pressed={size===n} onClick={()=>M(n)}>{n===2?'Dobles':'Individual'}</button>)}</div></div>
 {failed?<button type="button" onClick={()=>{F(false);R(reload+1)}}>No se pudo cargar el nivel. Reintentar</button>:!data?<p role="status">Consultando resultados…</p>:<>
 <div className="stats53">{['Nivel','Partidos','Victorias','Efectividad'].map((t,i)=><div key={t}>{t}<b>{[level==null?'—':level.toFixed(sport==='pickleball'?3:2).replace('.',','),games.length,wins,games.length?Math.round(wins*100/games.length)+' %':'—'][i]}</b></div>)}</div>
 {games.slice(0,3).map((m,i)=><div key={i} className="match53"><b style={{color:m.won?'#057553':'#b41435'}}>{m.won?'Victoria':'Derrota'}</b><span>{m.mine?m.away:m.home}<small>{m.league} · {new Date(m.at).toLocaleDateString('es-ES',{dateStyle:'medium',timeZone:'Europe/Madrid'})}</small></span><strong>{m.mine?m.score:m.score.split(' ').map(v=>v.split('-').reverse().join('-')).join(' ')}</strong></div>)}
 {!games.length&&<p>Aún no hay resultados de {sports[sport]} en {size===2?'dobles':'individual'}.</p>}
 <div className="row53"><button type="button" onClick={()=>open(level==null?'test:'+sports[sport]:'rating')}><BarChart3 size={18}/>{level==null?'Completar mi nivel':'Mi rating'}</button>
 <button type="button" className="play53" onClick={()=>quick(level??0,sports[sport])}>Buscar jugadores · {sports[sport]} <ChevronRight size={17}/></button></div></>}
 </div></section>
}
const styles=`
.dash53{display:grid;gap:14px;min-width:0;container-type:inline-size;color:#17233b;margin-bottom:16px}
.dash53 *{box-sizing:border-box;min-width:0;overflow-wrap:anywhere}
.dash53 button,.dash53 select{width:auto;display:inline-flex;align-items:center;justify-content:center;gap:8px;color:#152139;font:inherit;font-size:14px;font-weight:650;cursor:pointer;background:white;border:1px solid #dfe5ec;min-height:44px;padding:10px 14px;border-radius:12px}
.dash53 button:hover{box-shadow:0 0 0 2px #c6153733}
.dash53 .head53,.dash53 .split53{display:grid;grid-template-columns:1.1fr 1fr;gap:14px}
.dash53 .head53{background:linear-gradient(112deg,#101d36 25%,#441534 70%,#b70c30);border-radius:20px;padding:22px}
.dash53 .identity53{background:transparent;color:white;border:0;text-align:left;justify-content:flex-start;gap:16px;padding:0}
.identity53 img,.identity53 b{border-radius:50%;width:68px;height:68px;object-fit:cover;flex:none;border:2px solid #ffffff88;background:#fff2;display:grid;place-items:center;font-size:22px}
.identity53 strong{display:block;font-size:23px;margin:4px 0}
.identity53 small{letter-spacing:2px;color:#ffa5b4}
.alerts53{display:grid;gap:8px}
.dash53 .alerts53 button{justify-content:flex-start;text-align:left}
.alerts53 b{margin-left:auto;border-radius:30px;padding:5px 10px}
.dash53 .box53{padding:20px;background:white;border:1px solid #e2e7ef;border-radius:18px;display:grid;gap:14px}
.dash53 h3,.dash53 p{margin:0}
.quick53,.modes53,.stats53{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.dash53 .quick53 button{justify-content:flex-start;text-align:left;background:#f7f9fc;min-height:60px;border:1px solid #e6ebf4;padding:10px;overflow-wrap:normal;hyphens:auto}
.dash53 .quick53 button:first-child{background:#12203c;color:white}
.dash53 .quick53 button:first-child svg{color:white;background:#ffffff20}
.dash53 .quick53 svg{flex:none;background:white;padding:6px;border-radius:10px;width:32px;height:32px}
.dash53 button:focus-visible{outline:3px solid #ee4566;outline-offset:2px}
@container(max-width:440px){.dash53 .quick53 button{flex-direction:column;text-align:center;justify-content:center;padding:8px;font-size:13px}}
.quick53 svg,.agenda53 svg{color:#bb1033}
.agenda53 article{display:grid;align-content:center;gap:10px}
.agenda53 .r31-line,.dash53 .row53{display:flex;align-items:center;flex-wrap:wrap;gap:8px;justify-content:space-between}
.agenda53 .r31-day{font-size:26px;font-weight:800}
.agenda53 p,.match53 small{color:#52617a;font-size:13px}
.dash53 button[aria-pressed=true],.stats53 div:first-child{background:#16233d;color:white}
.dash53 .play53{background:#bf1031;color:white}
.stats53{grid-template-columns:repeat(4,1fr)}
.stats53 div{background:#f2f5fa;border-radius:14px;padding:15px;font-size:13px}
.stats53 b{display:block;font-size:26px;margin-top:5px}
.match53{display:grid;grid-template-columns:78px 1fr auto;gap:10px;align-items:center;border-bottom:1px solid #eef0f5;padding:8px 0;font-size:14px}
.match53 small{display:block;margin-top:4px}
.match53 strong{word-spacing:6px}
@container(max-width:680px){.dash53 .head53,.dash53 .split53{grid-template-columns:1fr}.dash53 .box53,.dash53 .head53{padding:14px}.stats53{grid-template-columns:1fr 1fr}.match53{grid-template-columns:65px 1fr}.match53 strong{grid-column:2}.dash53 .modes53,.dash53 .row53>button{width:100%}.identity53 img,.identity53 b{width:54px;height:54px}.identity53 strong{font-size:19px}}
`
