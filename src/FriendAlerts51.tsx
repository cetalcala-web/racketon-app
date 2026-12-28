import {useEffect,useState} from 'react'
import {supabase} from './supabase'
type Request51={id:string;name:string;state:string}
export function useFriends51(uid:string,enabled:boolean,review:boolean){
 const [rows,set]=useState<Request51[]>([]),[busy,B]=useState(false),[error,E]=useState(''),[owner,O]=useState('')
 useEffect(()=>{if(!enabled||!uid||busy)return
 let alive=true,running=false,again=false
 async function read(){
 if(!supabase||document.hidden)return
 if(running){again=true;return}
 running=true
 try{
 const r=await supabase.rpc('rk_friends50',{op:'list',peer:null}).abortSignal(AbortSignal.timeout(12000))
 if(r.error||!Array.isArray(r.data))throw Error()
 if(alive){O(uid);set(r.data.filter((x:Request51)=>x.state==='incoming'));E('')}
 }catch{if(alive)E('No se pudieron actualizar las solicitudes de amistad.')}
 finally{running=false;if(again&&alive){again=false;void read()}}
 }
 void read()
 const timer=setInterval(read,30000)
 window.addEventListener('friends51',read);window.addEventListener('focus',read);document.addEventListener('visibilitychange',read)
 return()=>{alive=false;clearInterval(timer);window.removeEventListener('friends51',read);window.removeEventListener('focus',read);document.removeEventListener('visibilitychange',read)}
 },[uid,enabled,review,busy])
 const incoming=enabled&&owner===uid?rows:[]
 const [notice,N]=useState('')
 useEffect(()=>{N('')},[review,uid])
 async function respond(x:Request51,op:string){
 if(!supabase||busy)return
 B(true);N('')
 try{const r=await supabase.rpc('rk_friends50',{op,peer:x.id}).abortSignal(AbortSignal.timeout(15000))
 if(r.error||!Array.isArray(r.data))throw Error()
 set(r.data.filter((v:Request51)=>v.state==='incoming'));O(uid)
 N(r.data.some((v:Request51)=>v.id===x.id&&v.state==='friend')?x.name+' ya está en Amigos.':op==='decline'?'Solicitud descartada.':'La solicitud ya no está disponible.')
 }catch{N('No se pudo confirmar la respuesta. Revisa la lista actualizada.')}finally{B(false)}
 }
 return {incoming,respond,busy,error,notice}
}
export function FriendAlerts51({state,open}:{state:ReturnType<typeof useFriends51>;open:()=>void}){
 const {incoming,respond,busy,error,notice}=state
 if(!incoming.length&&!error&&!notice)return null
 return <section id="friend80" aria-label="Solicitudes de amistad" tabIndex={-1} style={{padding:18,borderRadius:18,background:'white',borderLeft:'4px solid #c8102e',marginBottom:16,color:'#142139'}}>
 <style>{`#friend80 button{min-height:44px}#friend80 button:focus-visible,#friend80:focus{outline:3px solid #ac1035;outline-offset:3px}#friend80 .invite80{background:#f6f8fc;padding:14px;border-radius:16px}#friend80 .buttons80{display:flex;gap:8px;flex-wrap:wrap}#friend80 .buttons80 button{flex:1}@media(max-width:600px){#friend80 .buttons80{width:100%}}`}</style>
 <div style={{display:'flex',justifyContent:'space-between' ,alignItems:'center',flexWrap:'wrap',gap:12}}><strong>Solicitudes de amistad · {incoming.length}</strong><button type="button" className="rkt-header-chip" onClick={open}>Ver clasificación →</button></div>
 {error&&<p role="alert">{error}</p>}{notice&&<p role="status">{notice}</p>}
 {incoming.map(x=><div className="invite80" key={x.id} style={{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap',borderTop:'1px solid #ebedf4',marginTop:14,paddingTop:14}}>
 <span style={{background:'#ffebef',borderRadius:'50%',padding:12,fontWeight:800,color:'#b20c2b'}}>{x.name.slice(0,2).toUpperCase()}</span>
 <div style={{flex:'1 1 155px',overflowWrap:'anywhere'}}><b>{x.name}</b><br/><small>Quiere ser tu amigo en RACKETON</small></div>
 <div className="buttons80">{['accept' ,'decline'].map((op,i)=><button type="button" key={op} aria-label={(i?'Rechazar':'Aceptar')+' solicitud de '+x.name} disabled={busy} onClick={()=>respond(x,op)} style={{width:'auto',background:i?'#edf1f7':'#ba0d2f',color:i?'#12213a':'white',border:0,borderRadius:12,padding:'12px 16px',fontWeight:700,cursor:'pointer'}}>{i?'Rechazar':'Aceptar'}</button>)}</div></div>)}</section>
}
