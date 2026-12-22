import {useEffect,useState} from 'react'
import {supabase} from './supabase'
const sports=['Tenis','Pádel','Pickleball','Bádminton','Tenis de mesa','Tenis playa','Squash']
type Result={movement?:number[];id:string;when:string|null;won:boolean;opponent:string;score:string;delta:number|null;mode:string}
type Duel={movement?:number[];sport:string;id:string;decision:string;winner:number;players:string[];names:string[];starts:string;score:string;preview?:number}
type Pair={sport:string;id:string;status:string;players:{user_id:string;team:number;name:string}[];winning_team:number;score:number[][];proposed_at:string|null}
export function normalize11(sport:string,user:string,duels:Duel[],pairs:Pair[]){
 const out:Result[]=[]
 for(const m of duels){
 const i=m.players.indexOf(user),h=m.players.length/2
 if(m.sport!==sport||m.decision!=='confirmed'||i<0||![1,2].includes(m.winner))continue
 const first=i<h
 out.push({movement:m.movement,id:'s'+m.id,when:m.starts,won:m.winner===(first?1:2),opponent:(first?m.names.slice(h):m.names.slice(0,h)).join(' + '),score:first?m.score:m.score.split(' ').map(x=>x.split('-').reverse().join('-')).join(' '),mode:h===1?'Individual':'Dobles',delta:m.preview==null?null:Number(m.preview)})
 }
 for(const m of pairs){
 if(m.sport!==sport||m.status!=='confirmed'||![1,2].includes(m.winning_team))continue
 const team=m.players.find(p=>p.user_id===user)?.team
 if(team!==1&&team!==2)continue
 out.push({id:'d'+m.id,when:m.proposed_at,won:team===m.winning_team,opponent:m.players.filter(p=>p.team!==team).map(p=>p.name).join(' + '),score:(m.score||[]).map(x=>team===1?x.join('-'):[x[1],x[0]].join('-')).join(' '),mode:'Dobles',delta:null})
 }
 return Array.from(new Map(out.map(x=>[x.id,x])).values()).sort((a,b)=>(b.when?Date.parse(b.when):0)-(a.when?Date.parse(a.when):0))
}
const row:React.CSSProperties={display:'flex',gap:10,alignItems:'center',flexWrap:'wrap',justifyContent:'space-between'}
export default function History11({user,initial,children}:{user:string;initial:string;children:React.ReactNode}){
 const [sport,S]=useState(initial),[items,I]=useState<Result[]>([]),[level,L]=useState<number|null>(null),[status,T]=useState(''),[mode,M]=useState('Todos'),[retry,R]=useState(0)
 useEffect(()=>{
 let alive=true
 const db=supabase
 if(sport==='Tenis')return
 async function read(){
 T('Cargando historial…');I([]);L(null)
 if(!db)throw Error()
 const [a,b,c,d]=await Promise.all([
 sport==='Pádel'?null:db.rpc('rk_list08'),
 ['Pádel','Pickleball'].includes(sport)?db.rpc('my_doubles_107'):null,
 ['Pádel','Pickleball'].includes(sport)?db.from('racket_sport_ratings').select('sport,rating').eq('user_id',user).eq('sport',sport):db.rpc('rk_levels07'),
 ['Pádel','Pickleball'].includes(sport)?db.rpc('rk_deltas15'):null
 ])
 if(!alive)return
 if(a?.error||b?.error||c.error)throw Error()
 const value=c.data?.find((x:{sport:string})=>x.sport===sport)?.rating
 L(value==null?null:Number(value));I(normalize11(sport,user,a?.data||[],b?.data||[]).map(x=>x.id.startsWith('d')?{...x,movement:d?.data?.[x.id.slice(1)]}:x));T('')
 }
 void read().catch(()=>{if(alive)T('No se pudo cargar el historial completo.')})
 return ()=>{alive=false}
 },[user,sport,retry])
 const list=items.filter(x=>mode==='Todos'||mode===x.mode),wins=list.filter(x=>x.won).length
 return <section style={{display:'grid',gap:16,minWidth:0}}>
 <div style={row}><h2 style={{margin:0}}>Mi evolución</h2><select aria-label="Deporte del historial" style={{padding:12,borderRadius:12,fontSize:16,maxWidth:'100%'}} value={sport} onChange={e=>{I([]);L(null);M('Todos');T('Cargando historial…');S(e.target.value)}}>{sports.map(x=><option key={x}>{x}</option>)}</select></div>
 {sport==='Tenis'?children:status?<div role="status">{status} {status.startsWith('No')&&<button className="outline" onClick={()=>R(retry+1)}>Reintentar</button>}</div>:<>
 <div style={{background:'linear-gradient(115deg,#10192f 32%,#671530)',padding:22,color:'white',borderRadius:18}}>
 <small>RACKETON · {sport.toUpperCase()}</small>
 <div style={{...row,marginBlock:12}}><strong style={{fontSize:32}}>{level===null?'Sin evaluar':level.toLocaleString('es-ES',{minimumFractionDigits:2})}</strong><span>Nivel actual</span></div>
 <div style={row}><span>{list.length} partidos</span><span>{wins} victorias</span><span>{list.length-wins} derrotas</span></div>
 {list.length>0&&<div style={{marginTop:16}}><small>Últimos resultados · más reciente primero</small><div style={{...row,justifyContent:'flex-start',marginTop:8}}>{list.slice(0,8).map(x=><b key={x.id} style={{padding:'6px 10px',borderRadius:9,background:x.won?'#14715e':'#8c334a'}}>{x.won?'V':'D'}</b>)}</div></div>}
 </div>
 <div style={row}>{Array.from(new Set(items.map(x=>x.mode))).length>1&&['Todos','Individual','Dobles'].map(x=><button key={x} className={mode===x?'primary':'outline'} onClick={()=>M(x)}>{x}</button>)}<button className="outline" onClick={()=>R(retry+1)}>Actualizar</button></div>
 {!list.length?<p>Aquí aparecerán tus partidos cuando se confirme el marcador.</p>:<small>Tu marcador aparece primero. Las simulaciones son independientes y no cambian tu nivel.</small>}
 {list.map(x=><article key={x.id} style={{border:'1px solid #e1e4ee',padding:16,borderRadius:14,display:'grid',gap:9}}>
 <div style={row}><b style={{color:x.won?'#11634e':'#aa1238'}}>{x.won?'Victoria':'Derrota'}</b><small>{x.mode} · {x.when?new Date(x.when).toLocaleDateString('es-ES'):'Sin fecha'}</small></div>
 <strong>Contra {x.opponent||'rival'}</strong><div style={{fontSize:20,fontWeight:700}}>{x.score}</div>
 {x.movement&&<strong>Nivel · {x.movement.map(n=>Number(n).toFixed(2).replace('.',',')).join(' → ')}</strong>}
 {x.delta!=null&&<small>Simulación · {x.delta.toLocaleString('es-ES',{signDisplay:'always',minimumFractionDigits:2})}</small>}
 </article>)}
 </>}
 </section>
}
