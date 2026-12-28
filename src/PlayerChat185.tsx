import {Inbox31,Badge37} from './Liga31'
import {Trophy as Trophy38} from 'lucide-react'
import {useEffect,useState,useRef,useLayoutEffect} from 'react';
import {MessageCircle,CalendarDays,Send,Search,ArrowLeft,Shield,MoreVertical,ArrowDown,X} from 'lucide-react';
import {supabase} from './supabase';
type Contact={unread?:number;player_id:string;name:string;blocked_by_me:boolean;available:boolean};
type Message={id:number;mine:boolean;body:string;created_at:string};
type DateProposal={id:number;mine:boolean;starts_at:string;venue:string;status:string};
function ChatDates186({peer}:{peer:string}){
 const [rows,setRows]=useState<DateProposal[]>([]),[date,setDate]=useState(''),[venue,setVenue]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[open,setOpen]=useState(false);
 const seq=useRef(0);
 async function request(action='read',id:number|null=null){const g=++seq.current;if(action!=='read')setBusy(true);try{if(!supabase)throw new Error('Sin conexión');const r=await supabase.rpc('racketon_chat_dates_186',{p_peer:peer,p_action:action,p_id:id,p_start:action==='propose'?new Date(date).toISOString():null,p_venue:action==='propose'?venue:null}).abortSignal(AbortSignal.timeout(15000));if(r.error)throw r.error;if(g===seq.current){setRows(r.data||[]);setError('');if(action==='propose'){setDate('');setVenue('');setOpen(false)}}}catch(e){if(g===seq.current)setError((e as Error).message)}finally{if(action!=='read')setBusy(false)}}
 useEffect(()=>{if(busy)return;void request();const t=setInterval(()=>void request(),8000);return()=>{clearInterval(t);seq.current++}},[peer,busy]);
 return <section style={{border:'1px solid #ddd',borderRadius:12,padding:12,display:'grid',gap:8}}><div style={{display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:8}}><strong><CalendarDays size={17}/> Organizar encuentro</strong><button onClick={()=>setOpen(!open)}>{open?'Cerrar':'Proponer fecha'}</button></div><small>Acuerdo entre jugadores. No implica reserva de pista ni asignación a un partido oficial.</small>{error&&<p role="alert">{error}</p>}{open&&<form style={{display:'grid',gap:8}} onSubmit={e=>{e.preventDefault();if(!busy&&date&&venue.trim())void request('propose')}}><label>Fecha y hora local<input type="datetime-local" required value={date} onChange={e=>setDate(e.target.value)}/></label><label>Lugar<input required maxLength={200} value={venue} onChange={e=>setVenue(e.target.value)} placeholder="Club o instalación"/></label><button disabled={busy} type="submit">Enviar propuesta</button></form>}{rows.map(r=><div key={r.id} style={{borderTop:'1px solid #ddd',paddingTop:8,display:'grid',gap:5}}><strong>{new Date(r.starts_at).toLocaleString('es-ES')}</strong><span>{r.venue}</span><small>{r.mine?'Tu propuesta':'Propuesta del rival'} · {({pending:'Pendiente',accepted:'Aceptada',rejected:'Rechazada',cancelled:'Cancelada'} as Record<string,string>)[r.status]}</small><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{r.status==='pending'&&!r.mine&&<><button disabled={busy||new Date(r.starts_at)<=new Date()} onClick={()=>void request('accept',r.id)}>Aceptar</button><button disabled={busy} onClick={()=>void request('reject',r.id)}>Rechazar</button></>}{((r.status==='pending'&&r.mine)||(r.status==='accepted'&&new Date(r.starts_at)>new Date()))&&<button disabled={busy} onClick={()=>void request('cancel',r.id)}>Cancelar</button>}</div></div>)}</section>
}
export default function PlayerChat185({initialPeer="",onReturn,paused=false}:{paused?:boolean;onReturn?:()=>void;initialPeer?:string}){
 const [contacts,setContacts]=useState<Contact[]>([]),[peer,setPeer]=useState(initialPeer),[messages,setMessages]=useState<Message[]>([]),[older,setOlder]=useState<Message[]>([]),[draft,setDraft]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false),[loading,setLoading]=useState(true),[search,setSearch]=useState('');
 const [showDates,setShowDates]=useState(false);
 const [menu,setMenu]=useState(false),[mobile,setMobile]=useState(()=>window.matchMedia('(max-width:760px)').matches),[away,setAway]=useState(false);
 const feed=useRef<HTMLDivElement>(null),composer=useRef<HTMLTextAreaElement>(null),shell=useRef<HTMLDivElement>(null),nearEnd=useRef(true);
 useEffect(()=>{const q=window.matchMedia('(max-width:760px)');const change=()=>setMobile(q.matches);q.addEventListener('change',change);return()=>q.removeEventListener('change',change)},[]);
 const selected=contacts.find(c=>c.player_id===peer);
 useEffect(()=>{if(!mobile||!selected)return;const el=shell.current;if(!el)return;const old=document.body.style.overflow;document.body.style.overflow='hidden';const vv=window.visualViewport;const resize=()=>{el.style.setProperty('--chat-height',`${vv?.height??window.innerHeight}px`);el.style.setProperty('--chat-top',`${vv?.offsetTop??0}px`);if(nearEnd.current&&feed.current)feed.current.scrollTop=feed.current.scrollHeight};resize();vv?.addEventListener('resize',resize);vv?.addEventListener('scroll',resize);window.addEventListener('resize',resize);return()=>{document.body.style.overflow=old;vv?.removeEventListener('resize',resize);vv?.removeEventListener('scroll',resize);window.removeEventListener('resize',resize)}},[mobile,peer,!!selected]);
 const jump=()=>{if(feed.current)feed.current.scrollTop=feed.current.scrollHeight;nearEnd.current=true;setAway(false)};
 useLayoutEffect(()=>{const el=composer.current;if(el&&mobile){el.style.height='auto';el.style.height=Math.min(112,Math.max(44,el.scrollHeight))+'px'}},[draft,mobile,peer]);
const bottom=useRef<HTMLDivElement>(null);const generation=useRef(0);
 const order79=useRef(0)
 const [only79,filter79]=useState(false),[late79,warn79]=useState(false)
 async function contactsRead(){
 if(!supabase)return
 const seq=++order79.current
 try{
 const r=await supabase.rpc('rk_contacts79').abortSignal(AbortSignal.timeout(9000))
 if(seq!==order79.current)return
 if(r.error||!Array.isArray(r.data))throw Error()
 setContacts(r.data);warn79(false)
 }catch{
 if(seq!==order79.current)return
 warn79(true)
 const r=await supabase.rpc('racketon_chat_contacts_185').abortSignal(AbortSignal.timeout(9000))
 if(seq===order79.current&&!r.error&&Array.isArray(r.data))setContacts(r.data)
 }
 }
 useEffect(()=>{
 let active=true
 const load=()=>{if(!document.hidden)void contactsRead().catch(()=>warn79(true)).finally(()=>{if(active)setLoading(false)})}
 load();const t=setInterval(load,7000)
 document.addEventListener('visibilitychange',load)
 return()=>{active=false;order79.current++;clearInterval(t);document.removeEventListener('visibilitychange',load)}
 },[])
 async function rpc(id:string,action:string,body:string|null=null,before:number|null=null){if(!supabase)throw new Error('Sin conexión');const r=await supabase.rpc('racketon_chat_185',{p_peer:id,p_action:action,p_body:body,p_before:before}).abortSignal(AbortSignal.timeout(15000));if(r.error)throw r.error;return r.data as Message[]}
 useEffect(()=>{if(paused)return;const g=++generation.current;setMessages([]);setOlder([]);setError('');if(!peer||!selected?.available)return;let running=false;const load=async()=>{if(running)return;running=true;try{const rows=await rpc(peer,'read');if(generation.current===g){setMessages(rows);}}catch(e){if(generation.current===g)setError((e as Error).message)}finally{running=false}};void load();const t=setInterval(load,4000);return()=>{generation.current++;clearInterval(t)}},[peer,selected?.available,paused]);
 const last=messages.at(-1)?.id
 useLayoutEffect(()=>{if(nearEnd.current)jump()},[last,peer,mobile])
 const [seenError77,fail77]=useState(false)
 useEffect(()=>{
  fail77(false)
  const marker=bottom.current,db=supabase
  if(!marker||!db||paused||!selected?.available||!last||!peer)return
  let active=true,visible=false,busy=false,done=false
  async function mark(){
   if(!active||busy||done||!visible||document.hidden||!db||!marker?.isConnected)return
   busy=true
   try{
    const r=await db.rpc('racketon_chat_seen_187',{p_peer:peer,p_last:last}).abortSignal(AbortSignal.timeout(10000))
    if(r.error)throw r.error
    done=true
    window.dispatchEvent(new Event("read79"))
    if(active)void contactsRead().catch(()=>warn79(true))
    if(active)fail77(false)
   }catch{if(active)fail77(true)}finally{busy=false}
  }
  const obs=new IntersectionObserver(entries=>{visible=entries[entries.length-1].intersectionRatio>0;void mark()},{threshold:[0,0.5,1]})
  obs.observe(marker)
  document.addEventListener('visibilitychange',mark)
  const timer=setInterval(mark,5000)
  return()=>{active=false;obs.disconnect();clearInterval(timer);document.removeEventListener('visibilitychange',mark)}
 },[last,paused,peer,selected?.available])
 useEffect(()=>{setDraft('');setShowDates(false);setMenu(false);nearEnd.current=true;setAway(false)},[peer]);
 async function act(action:string){if(busy||!peer)return;const g=generation.current;setBusy(true);setError('');try{if(action==='block'&&!window.confirm('¿Bloquear a este jugador?'))return;const rows=await rpc(peer,action,action==='send'?draft:null,action==='older'?(older[0]?.id||messages[0]?.id):null);if(g!==generation.current)return;if(action==='send'){nearEnd.current=true;setMessages(rows);setDraft('');setAway(false)}else if(action==='read'){setMessages(rows)}else{await contactsRead();setMessages([]);setOlder([])}}catch(e){if(g===generation.current)setError((e as Error).message)}finally{setBusy(false)}}
 async function previous(){if(busy)return;const g=generation.current;setBusy(true);try{const rows=await rpc(peer,'read',null,older[0]?.id||messages[0]?.id);if(g===generation.current){const el=feed.current;const h=el?.scrollHeight??0;const top=el?.scrollTop??0;setOlder(o=>[...rows,...o]);if(mobile)requestAnimationFrame(()=>{if(el)el.scrollTop=top+el.scrollHeight-h})}}catch(e){setError((e as Error).message)}finally{setBusy(false)}}
 const initials=(name:string)=>name.trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
 const clean77=(v:string)=>v.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
 const pending79=contacts.filter(c=>c.available&&c.unread).length
 const narrow79=only79&&pending79>0
 useEffect(()=>{if(!pending79)filter79(false)},[pending79])
 const filtered=contacts.filter(c=>(!narrow79||!!c.unread)&&clean77(c.name).includes(clean77(search))).sort((a,b)=>Number(!!b.unread)-Number(!!a.unread));
 const timeline=Array.from(new Map([...older,...messages].map(m=>[m.id,m])).values()).sort((a,b)=>a.id-b.id);
 return <section className={onReturn?'rkchat rk-direct':'rkchat'}>
 {onReturn&&<><button type="button" className="outline" disabled={busy} onClick={onReturn}>← Volver a mis desafíos</button>
 {!selected&&<p role="status">{loading?'Abriendo conversación…':error?'No se pudo cargar el chat.':'Este rival aún no está habilitado para el chat. Puedes volver al desafío.'}</p>}
 <style>{'.rkchat.rk-direct .rc-side,.rkchat.rk-direct .rc-shell:not(.has-peer){display:none!important}.rkchat.rk-direct .rc-shell.has-peer{grid-template-columns:minmax(0,1fr)}'}</style></>}
 <style>{`
 .rkchat{--red:#c8102e;--ink:#171923;--muted:#697386;color:var(--ink);width:100%;min-width:0;display:grid;gap:16px}
 .rkchat *{box-sizing:border-box}.rkchat button{font:inherit;cursor:pointer}.rkchat button:disabled{opacity:.5;cursor:not-allowed}.rkchat h2,.rkchat h3,.rkchat p{margin:0}.rkchat .rc-hero{display:flex;align-items:center;gap:16px;padding:22px 26px;background:linear-gradient(115deg,#d10c30,#a50825);color:white;border-radius:20px}.rkchat .rc-hero h2{color:white;font-size:26px;letter-spacing:-.6px}.rkchat .rc-hero p{color:#ffe1e7;font-size:13px;margin-top:4px}.rkchat .rc-hero-icon{display:grid;place-items:center;background:#ffffff20;border-radius:16px;width:54px;height:54px;flex:none}
 .rkchat .rc-shell{display:grid;grid-template-columns:minmax(230px,30%) minmax(0,1fr);border:1px solid #e4e7ed;border-radius:20px;overflow:hidden;background:white;min-height:520px;box-shadow:0 8px 28px #1820330b}.rkchat .rc-side{border-right:1px solid #e4e7ed;min-width:0;display:flex;flex-direction:column}.rkchat .rc-sidehead{padding:22px 18px 14px}.rkchat .rc-sidehead h3{font-size:19px}.rkchat .rc-count{font-size:12px;color:var(--muted);margin-top:4px}.rkchat .rc-search{display:flex;align-items:center;gap:8px;background:#f3f5f8;border:1px solid #e7e9ef;border-radius:12px;padding:0 12px;margin:0 14px 12px;color:var(--muted)}.rkchat .rc-search input{border:0!important;background:transparent!important;box-shadow:none!important;min-width:0;width:100%;padding:12px 0!important;margin:0!important}.rkchat .rc-list{overflow:auto;max-height:520px;padding:0 8px 12px}.rkchat .rc-contact{display:flex;align-items:center;gap:11px;width:100%;text-align:left;padding:13px 10px;border:0;border-radius:12px;background:white;color:var(--ink);margin:3px 0}.rkchat .rc-contact:hover,.rkchat .rc-contact.active{background:#fff0f3;color:var(--red)}.rkchat .rc-contact.active{box-shadow:inset 3px 0 var(--red)}.rkchat .rc-avatar{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#fce5eb;color:var(--red);font-weight:800;flex:none}.rkchat .rc-person{flex:1;min-width:0}.rkchat .rc-person strong{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px}.rkchat .rc-person small{display:block;color:var(--muted);font-size:11px;margin-top:4px}.rkchat .rc-empty{display:grid;place-content:center;justify-items:center;text-align:center;gap:12px;padding:30px;color:var(--muted);min-height:180px}.rkchat .rc-empty h3{color:var(--ink);font-size:19px}.rkchat .rc-main{min-width:0;display:flex;flex-direction:column}.rkchat .rc-top{display:flex;align-items:center;gap:10px;padding:15px 18px;border-bottom:1px solid #e4e7ed;flex-wrap:wrap}.rkchat .rc-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:1px solid #e3e6ed;border-radius:10px;padding:10px 12px;background:white;color:var(--ink);font-size:12px;font-weight:700}.rkchat .rc-primary{background:var(--red);color:white;border-color:var(--red)}.rkchat .rc-back{display:none}.rkchat .rc-dates{padding:12px 18px;background:#fff8f9;max-height:260px;overflow:auto}.rkchat .rc-feed{height:clamp(300px,48vh,540px);overflow:auto;display:flex;flex-direction:column;gap:9px;padding:20px;background-color:#f3f5f8;background-image:radial-gradient(#dfe3ea 0.7px,transparent 0.7px);background-size:18px 18px}.rkchat .rc-day{align-self:center;background:#e5e9ef;color:#596273;border-radius:20px;padding:5px 12px;font-size:11px;margin:6px 0}.rkchat .rc-bubble{max-width:82%;padding:11px 14px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.45;box-shadow:0 2px 5px #1820330b}.rkchat .rc-bubble.mine{align-self:flex-end;background:var(--red);color:white;border-radius:16px 16px 3px 16px}.rkchat .rc-bubble.theirs{align-self:flex-start;background:white;border-radius:16px 16px 16px 3px}.rkchat .rc-time{display:block;text-align:right;font-size:10px;opacity:.72;margin-top:5px}.rkchat .rc-compose{display:flex;align-items:flex-end;gap:10px;padding:14px 18px;border-top:1px solid #e4e7ed;background:white}.rkchat .rc-compose textarea{flex:1;min-width:0;resize:vertical;min-height:48px;max-height:140px;border:1px solid #e0e4eb;border-radius:14px;padding:12px;background:#f7f8fa;font:inherit;margin:0}.rkchat .rc-send{min-height:48px}.rkchat .rc-note{font-size:11px;color:var(--muted);display:flex;align-items:center;gap:6px;padding:0 18px 12px}.rkchat .rc-error{padding:12px;border:1px solid #f5c4cc;background:#fff2f4;color:#a50825;border-radius:12px}
 @media(max-width:760px){.rkchat .rc-hero{padding:16px}.rkchat .rc-hero h2{font-size:22px}.rkchat .rc-shell{grid-template-columns:1fr;min-height:440px}.rkchat .rc-side{border:0}.rkchat .rc-shell.has-peer .rc-side,.rkchat .rc-shell:not(.has-peer) .rc-main{display:none}.rkchat .rc-back{display:inline-flex}.rkchat .rc-top{padding:12px}.rkchat .rc-feed{height:clamp(280px,46dvh,480px);padding:12px}.rkchat .rc-compose{padding:10px}.rkchat .rc-bubble{max-width:90%}.rkchat .rc-send span{display:none}}

 .rkchat .rc-shell{height:clamp(480px,72dvh,900px);min-height:0;grid-template-columns:minmax(220px,32%) minmax(0,1fr);border-radius:12px;gap:0}.rkchat .rc-side,.rkchat .rc-main{min-height:0;overflow:hidden}.rkchat .rc-sidehead{padding:18px 16px 12px}.rkchat .rc-sidehead h3{display:flex;align-items:center;justify-content:space-between;font-size:25px;color:#c8102e}.rkchat .rc-list{flex:1;min-height:0;max-height:none;padding:0;overflow-y:auto}.rkchat .rc-contact{margin:0!important;border-radius:0!important;border-bottom:1px solid #edf0f2!important;padding:14px 16px!important;min-height:72px;box-shadow:none!important}.rkchat .rc-avatar{width:48px;height:48px}.rkchat .rc-person strong{font-size:15px}.rkchat .rc-person small{font-size:12px}.rkchat .rc-top{background:#f5f6f7;padding:10px 14px;flex:none;min-height:68px}.rkchat .rc-top .rc-avatar{width:40px;height:40px}.rkchat .rc-top .rc-btn{padding:8px;font-size:11px}.rkchat .rc-feed{flex:1;min-height:0;height:auto;overflow-y:auto;background-color:#eee9e5;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill='none' stroke='%23c4b9b0' stroke-opacity='.25' stroke-width='1'%3E%3Ccircle cx='20' cy='20' r='9'/%3E%3Cpath d='M12 16q8 9 16 8M65 14l15 15-15 15-15-15zM20 64l12 12m-12 0 12-12M65 68q15-10 20 3t-12 15l-8 5 2-8q-10-6-2-15z'/%3E%3C/g%3E%3C/svg%3E");background-size:100px 100px;padding:20px clamp(12px,4vw,48px);gap:5px}.rkchat .rc-bubble{max-width:76%;padding:8px 11px;border-radius:8px!important;box-shadow:0 1px 2px #0002}.rkchat .rc-bubble.mine{background:#fbdce3;color:#23181b;border-top-right-radius:2px!important}.rkchat .rc-bubble.theirs{border-top-left-radius:2px!important}.rkchat .rc-day{background:#fff9;border-radius:7px;color:#555}.rkchat .rc-compose{flex:none;background:#f2f3f4;padding:10px 14px;border:0;align-items:center}.rkchat .rc-compose textarea{background:white;border:0;border-radius:24px;min-height:44px;padding:12px 16px;resize:none}.rkchat .rc-compose .rc-send{border-radius:50%;width:44px;height:44px;min-height:44px;padding:0;flex:none}.rkchat .rc-note{display:none}.rkchat .rc-main>.rc-empty{background:#f4f5f6}.rkchat .rc-dates{flex:none;max-height:35%;overflow:auto}.rkchat .rc-dates[hidden]{display:none!important}@media(max-width:760px){.rkchat .rc-shell{grid-template-columns:1fr;height:clamp(420px,70dvh,800px)}.rkchat .rc-feed{height:auto;padding:12px}.rkchat .rc-bubble{max-width:88%}.rkchat .rc-top{gap:6px}.rkchat .rc-top .rc-btn{padding:6px}.rkchat .rc-top .rc-person{min-width:65px}.rkchat .rc-compose{padding:8px}}
 @media(max-width:760px){
 .rkchat .rc-shell{height:auto;min-height:360px;border-radius:16px;box-shadow:none}.rkchat .rc-sidehead{padding:20px 16px 12px}.rkchat .rc-sidehead h3{font-size:28px}.rkchat .rc-list{max-height:65dvh}.rkchat .rc-contact{min-height:78px;padding:14px!important}.rkchat .rc-avatar{width:50px;height:50px}.rkchat .rc-search input{font-size:16px!important}.rkchat .rc-shell.has-peer{position:fixed!important;inset:auto 0 auto 0!important;top:var(--chat-top,0px)!important;height:var(--chat-height,100dvh)!important;width:100%!important;max-width:none!important;z-index:2147483000;border:0;border-radius:0;min-height:0;background:white;display:flex;flex-direction:column}.rkchat .rc-shell.has-peer .rc-main{flex:1;min-height:0;position:relative}.rkchat .rc-top{flex-wrap:nowrap;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 10px 8px;background:#c8102e;color:white;min-height:64px}.rkchat .rc-top .rc-person small{color:#ffe2e8}.rkchat .rc-top .rc-person strong{color:white;font-size:16px}.rkchat .rc-top .rc-avatar{background:#fff;color:#c8102e;width:38px;height:38px}.rkchat .rc-top .rc-btn{background:transparent!important;color:white!important;border:0!important;min-width:44px;min-height:44px;padding:0!important}.rkchat .rc-top .rc-person{min-width:0}.rkchat .rc-desktop-block{display:none!important}.rkchat .rc-top .rc-calendar-label{display:none}.rkchat .rc-feed{padding:12px 10px;gap:5px;overscroll-behavior:contain}.rkchat .rc-bubble{font-size:15px;max-width:86%;padding:8px 10px}.rkchat .rc-compose{padding:8px 10px calc(8px + env(safe-area-inset-bottom));gap:7px}.rkchat .rc-compose textarea{font-size:16px!important;line-height:22px;max-height:112px;min-height:44px}.rkchat .rc-compose .rc-send{width:46px;height:46px}.rkchat .rc-dates{max-height:55%;padding:10px}.rkchat .rc-mobile-menu{position:absolute;right:8px;top:calc(65px + env(safe-area-inset-top));z-index:3;background:white;border-radius:12px;box-shadow:0 6px 24px #0003;padding:6px}.rkchat .rc-mobile-menu button{display:flex;align-items:center;gap:10px;background:white;border:0;padding:14px;color:#222}.rkchat .rc-jump{position:absolute;right:16px;bottom:80px;border-radius:50%;width:44px;height:44px;background:white;color:#c8102e;border:1px solid #ddd;box-shadow:0 2px 8px #0002;display:grid;place-items:center}.rkchat .rc-mobile-error{padding:8px 12px;font-size:13px;background:#fff1f2;color:#a50825}.rkchat .rc-shell.has-peer .rc-main .rc-empty{min-height:0}
 }
 `}</style>
 
 {error&&!(mobile&&selected)&&<p role="alert" className="rc-error">{/schema cache|Could not find/i.test(error)?"No se ha podido cargar el chat. Vuelve a intentarlo en unos segundos.":error}</p>}
 <div ref={shell} className={'rc-shell'+(selected?' has-peer':'')}>
 <aside className="rc-side"><div className="rc-sidehead"><h3>Contactos</h3><div className="rc-count">{contacts.length===1?"1 jugador":contacts.length+" jugadores"}</div>{late79&&<small role="status">No se han actualizado los contadores.</small>}{!!pending79&&<button type="button" className="filter79" aria-pressed={narrow79} onClick={()=>{setSearch('');filter79(!narrow79)}}>Sin leer · {pending79}</button>}</div><label className="rc-search"><Search size={17}/><input aria-label="Buscar jugador" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar jugador…"/></label>
 <div className="rc-list">{loading?<div className="rc-empty">Cargando contactos…</div>:!filtered.length?<div className="rc-empty"><MessageCircle size={30}/>{contacts.length?'No hay coincidencias.':'Aún no tienes contactos habilitados.'}</div>:filtered.map(c=><button type="button" key={c.player_id} disabled={busy} aria-pressed={peer===c.player_id} className={'rc-contact'+(peer===c.player_id?' active':'')} onClick={()=>setPeer(c.player_id)}><span className="rc-avatar">{initials(c.name)}</span><span className="rc-person"><strong>{c.name}{!!c.unread&&<span aria-label={c.unread+' sin leer'}><Badge37 n={c.unread}/></span>}</strong><small>{c.blocked_by_me?'Bloqueado':c.available?'Abrir conversación':'No disponible'}</small></span></button>)}</div></aside>
 <div className="rc-main">{!selected?<div className="rc-empty welcome38" style={{flex:1}}><MessageCircle size={48} color="#c8102e"/><h3>Selecciona un jugador</h3><p>Abre un chat para escribir o proponer una fecha de juego.</p></div>:<><header className="rc-top"><button type="button" className="rc-btn rc-back" aria-label={onReturn?'Volver a mis desafíos':'Volver a conversaciones'} disabled={busy} onClick={()=>onReturn?onReturn():setPeer('')}><ArrowLeft size={18}/></button><span className="rc-avatar">{initials(selected.name)}</span><div className="rc-person"><strong>{selected.name}</strong><small>{selected.available?'Contacto deportivo':'Conversación no disponible'}</small></div>{selected.available&&<button type="button" className="rc-btn rc-primary" aria-label="Organizar encuentro" aria-expanded={showDates} onClick={()=>setShowDates(v=>!v)}><CalendarDays size={19}/><span className="rc-calendar-label">Encuentro</span></button>}<button type="button" className="rc-btn rc-desktop-block" disabled={busy} onClick={()=>act(selected.blocked_by_me?'unblock':'block')}><Shield size={15}/>{selected.blocked_by_me?'Desbloquear':'Bloquear'}</button>{mobile&&<button type="button" className="rc-btn" aria-label="Opciones de conversación" aria-expanded={menu} onClick={()=>setMenu(v=>!v)}><MoreVertical size={23}/></button>}</header>{mobile&&menu&&<div className="rc-mobile-menu"><button type="button" disabled={busy} onClick={()=>{setMenu(false);void act(selected.blocked_by_me?'unblock':'block')}}><Shield size={18}/>{selected.blocked_by_me?'Desbloquear':'Bloquear'}</button><button type="button" onClick={()=>setMenu(false)}><X size={18}/>Cerrar</button></div>}{mobile&&error&&<div role="alert" className="rc-mobile-error">{error}</div>}
 {!selected.available?<div className="rc-empty">Conversación no disponible.</div>:<><div className="rc-dates" hidden={!showDates}><ChatDates186 key={peer} peer={peer}/></div><div ref={feed} onScroll={e=>{{const el=e.currentTarget;nearEnd.current=el.scrollHeight-el.scrollTop-el.clientHeight<100;setAway(!nearEnd.current)}}} className="rc-feed" role="log" aria-label="Mensajes de la conversación">{messages.length>=100&&<button type="button" className="rc-btn" disabled={busy} onClick={previous}>Ver mensajes anteriores</button>}{!timeline.length&&<div className="rc-empty"><MessageCircle size={30}/><p>Inicia la conversación.</p></div>}{timeline.map((m,i)=>{const day=new Date(m.created_at).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'});const previousDay=i?new Date(timeline[i-1].created_at).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'}):'';return <MessageEntry key={m.id} message={m} day={day!==previousDay?day:''}/>})}<div ref={bottom} style={{height:2,flexShrink:0}}/></div>{seenError77&&<small role="status">No se pudo actualizar la lectura. Reintentando…</small>}{away&&<button type="button" className="rc-jump" aria-label="Ir al último mensaje" onClick={jump}><ArrowDown size={20}/></button>}<form className="rc-compose" onSubmit={e=>{e.preventDefault();if(draft.trim())void act('send')}}><textarea ref={composer} aria-label="Mensaje" rows={1} value={draft} maxLength={2000} onChange={e=>setDraft(e.target.value)} placeholder="Escribe un mensaje…" onKeyDown={e=>{if(!mobile&&e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();if(!busy&&draft.trim())void act('send')}}}/><button className="rc-btn rc-primary rc-send" aria-label="Enviar mensaje" type="submit" disabled={busy||!draft.trim()}><Send size={19}/></button></form><div className="rc-note"><Shield size={13}/> Comunícate sin compartir tu teléfono.</div></>}</> }</div></div></section>
}
function MessageEntry({message:m,day}:{message:Message;day:string}){return <>{day&&<div className="rc-day">{day}</div>}<div className={'rc-bubble '+(m.mine?'mine':'theirs')}>{m.body}<small className="rc-time">{new Date(m.created_at).toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})}</small></div></>}

export function Messages38({user,initialPeer,book,counts,direct,preferDirect=false}:{preferDirect?:boolean;user:string;initialPeer:string;book:()=>void;counts:Record<string,number>;direct:number}){
 const league=Object.values(counts).reduce((a,b)=>a+b,0)
 const [tab,select]=useState(initialPeer||preferDirect?'direct':'')
 useEffect(()=>{if(!tab&&league>0&&direct===0)select('league')},[league,direct,tab])
 const showLeague=tab==='league'||(!tab&&league>0&&direct===0)
 return <section className="msg38">
 <style>{`
 .msg38 .filter79{min-height:44px;margin-top:8px;padding:8px 14px;border:1px solid #ced5df;border-radius:22px;background:white;color:#192844;font-weight:700;cursor:pointer}.msg38 .filter79[aria-pressed=true]{background:#192844;color:white}
 .msg38 :is(button,input,textarea):focus-visible{outline:3px solid #bf123a;outline-offset:-3px}
 .msg38 .rc-jump{align-self:center;min-height:44px;min-width:44px;background:white;color:#94142f;border-radius:22px;border:1px solid #ddd}
 .msg38{color:#121e35;min-width:0;container-type:inline-size}
 .msg38 .heading38{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin:0 0 18px}
 .msg38 .heading38 h2{margin:0;color:#131d33;font-size:clamp(24px,4cqi,32px);letter-spacing:-1px;line-height:1.2}
 .msg38 .mode38{display:flex;padding:5px;border:1px solid #dfe4ed;background:#fff;border-radius:16px;gap:4px}
 .msg38 .mode38 button{display:flex;gap:7px;align-items:center;justify-content:center;min-height:42px;width:auto;padding:8px 17px;border:none;border-radius:12px;background:white;color:#44536b;cursor:pointer;font:700 14px system-ui;box-shadow:none}
 .msg38 .mode38 button[aria-pressed=true]{color:white;background:#141e35}
 .msg38 .mode38 button:hover{box-shadow:inset 0 0 0 2px #c81036}
 .msg38 .rkchat .rc-shell{border-radius:19px;border-color:#dfe4ed;box-shadow:0 7px 25px #1421350a}
 .msg38 .rkchat .rc-sidehead h3{font-size:18px;color:#152139}
 .msg38 .rkchat .rc-sidehead{padding:21px 18px 14px}
 .msg38 .rkchat .rc-contact{justify-content:flex-start!important;text-decoration:none!important;text-align:left!important}
 .msg38 .rkchat .rc-contact.active{background:#fff0f3;box-shadow:inset 4px 0 #c61037!important}
 .msg38 .rkchat .rc-avatar{background:#182440;color:white}
 .msg38 .rkchat .rc-top{background:white;border-bottom:1px solid #e3e7ed}
 .msg38 .rkchat .rc-feed{background:#f1f4f9;padding:18px}
 .msg38 .rkchat .rc-bubble.mine{background:#192941;color:white;border-radius:17px 17px 4px 17px!important}
 .msg38 .rkchat .rc-bubble.mine .rc-time{color:#d5deed}
 .msg38 .rkchat .rc-bubble.theirs{border-radius:17px 17px 17px 4px!important}
 .msg38 .rkchat .rc-compose{background:white}
 .msg38 .rkchat .rc-empty p{max-width:320px;line-height:1.6}
 .msg38 .welcome38{background:radial-gradient(ellipse at center,#fff,#f2f5fa);color:#51627a}
 .msg38 .welcome38 svg{background:#ffe5eb;padding:17px;width:68px;height:68px;border-radius:24px;transform:rotate(-7deg)}
 @media(min-width:761px){.msg38 .rkchat .rc-shell{height:clamp(420px,calc(100dvh - 300px),800px)}}
 @container(max-width:540px){.msg38 .mode38{width:100%}.msg38 .mode38 button{flex:1;padding:6px;font-size:13px}}
 `}</style>
 <div className="heading38"><h2>Mensajes</h2><div className="mode38" role="group" aria-label="Tipo de conversación">
 <button type="button" aria-pressed={!showLeague} onClick={()=>select('direct')}><MessageCircle size={18}/>Privados<Badge37 n={direct}/></button>
 <button type="button" aria-pressed={showLeague} onClick={()=>select('league')}><Trophy38 size={18}/>Partidos<Badge37 n={league}/></button></div></div>
 <div hidden={showLeague} onFocusCapture={()=>select("direct")} onClickCapture={()=>select("direct")}><PlayerChat185 initialPeer={initialPeer} paused={showLeague}/></div>
 {showLeague&&<Inbox31 user={user} counts={counts} book={book} full/>}
 </section>
}
