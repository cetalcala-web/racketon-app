import ClubMethodologyMediaImporter from './ClubMethodologyMediaImporter';
import ClubMethodologyImporter from './ClubMethodologyImporter';
import {useEffect,useState,useRef} from 'react';
import {supabase} from './supabase';
import './ClubMethodology.css';
type Club={id:string;name:string};
type Method={id:string;name:string;sport_id:string;version_id:string;version_number:number;status:string;can_manage:boolean};
type Item={id:string;[key:string]:unknown};
type Detail={stages:Item[];sections:Item[];has_contents:boolean};
type PageData={items:Item[];has_more:boolean;returned:number};
type Kind='stages'|'sections'|'objectives'|'contents';
const kinds:Kind[]=['stages','sections','objectives','contents'];
const labels={stages:'Etapas y niveles',sections:'Apartados',objectives:'Objetivos',contents:'Contenidos'};
const sports=[['tennis','Tenis'],['padel','Pádel'],['pickleball','Pickleball'],['squash','Squash'],['badminton','Bádminton']];
const str=(v:unknown)=>v==null?'':String(v);
async function rpc<T>(name:string,args:Record<string,unknown>):Promise<T>{if(!supabase)throw Error('Supabase no configurado');const r=await supabase.rpc('racketon_methodology_'+name+'_507',args);if(r.error)throw Error(r.error.message);return r.data as T;}
function NativeSession({item}:{item:Item}){
 const data=item.structured_data as {schema?:string;week?:number;duration_minutes?:number;blocks?:{type:string;style?:string;text?:string;rows?:string[][]}[]} | undefined;
 if(data?.schema!=='racketon.session.v1'||!Array.isArray(data.blocks))return <p className="rkm-body">{str(item.body??item.description)}</p>;
 return <details style={{margin:'12px 0'}}><summary style={{cursor:'pointer',fontWeight:700}}>Abrir ficha completa · Semana {data.week} · {data.duration_minutes} min</summary><div style={{padding:16,lineHeight:1.55,overflowWrap:'anywhere'}}>{data.blocks.map((b,index)=>{
 if(b.type==='table'&&Array.isArray(b.rows))return <div key={index} style={{overflowX:'auto',margin:'12px 0'}}><table style={{borderCollapse:'collapse',width:'100%'}}><tbody>{b.rows.map((r,j)=><tr key={j}>{r.map((cell,k)=><td key={k} style={{border:'1px solid #999',padding:8,verticalAlign:'top'}}>{cell}</td>)}</tr>)}</tbody></table></div>;
 if(b.style==='Title')return <h2 key={index}>{b.text}</h2>;
 if(b.style==='Heading 1')return <h3 key={index} style={{borderBottom:'1px solid #999',paddingBottom:6,marginTop:24}}>{b.text}</h3>;
 if(b.style?.startsWith('Heading'))return <h4 key={index}>{b.text}</h4>;
 return <p key={index} style={{whiteSpace:'pre-wrap',margin:'6px 0',paddingLeft:b.style?.startsWith('List')?16:0}}>{b.style?.startsWith('List Bullet')?'• ':''}{b.text}</p>;
 })}</div></details>;
}
type CopyResult={success:boolean;session_id:string;version_id:string;title:string};
function SessionLibrary({club,sport,revision,onCopy}:{club:string;sport:string;revision:number;onCopy:(id:string)=>Promise<CopyResult>}){
 const [page,Page]=useState(0),[data,Data]=useState<PageData|null>(null),[error,ErrorSet]=useState(''),[selected,Selected]=useState<Item|null>(null),[session,Session]=useState<Item|null>(null),[loading,Loading]=useState(false),[search,Search]=useState('');
 const [tab,Tab]=useState<'global'|'club'>('global'),[copying,Copying]=useState(''),[copyError,CopyError]=useState(''),[copyNotice,CopyNotice]=useState('');
 const [editorId,setEditorId]=useState('');
 const copyLock=useRef(false);
 useEffect(()=>{let active=true;Data(null);ErrorSet('');Selected(null);Session(null);void rpc<PageData>('session_library',{p_club:club,p_sport:sport,p_limit:50,p_offset:page*50}).then(r=>{if(active)Data(r)}).catch(e=>{if(active)ErrorSet(String(e.message??e))});return()=>{active=false}},[club,sport,page,revision]);
 useEffect(()=>{let active=true;Session(null);Loading(!!selected);ErrorSet('');if(selected){void (async()=>{let offset=0;while(active){const r=await rpc<PageData>('contents_page',{p_version:selected.version_id,p_club:club,p_section:selected.section_id,p_limit:100,p_offset:offset});if(!active)return;const found=r.items.find(i=>i.id===selected.id);if(found){Session(found);return}if(!r.has_more||!r.items.length)throw Error('Ficha no encontrada');offset+=r.items.length}})().catch(e=>{if(active)ErrorSet(String(e.message??e))}).finally(()=>{if(active)Loading(false)})}return()=>{active=false}},[selected,club]);

 const items=(data?.items??[]).filter(i=>i.scope===tab&&(tab!=='global'||i.status==='published')&&[i.title,i.level_name,i.methodology_name].some(v=>str(v).toLowerCase().includes(search.toLowerCase())));
 function changeTab(t:'global'|'club'){Tab(t);Page(0);Search('');Selected(null);Session(null);CopyError('');}
 async function copy(i:Item){
   if(copyLock.current||!window.confirm('¿Duplicar esta ficha en la biblioteca privada de tu escuela? El original no cambiará.'))return;
   copyLock.current=true;Copying(i.id);CopyError('');CopyNotice('');
   try{const r=await onCopy(i.id);if(!r.success)throw Error('No se confirmó la duplicación');changeTab('club');CopyNotice('Ficha duplicada correctamente: '+r.title);}
   catch(e){CopyError(e instanceof Error?e.message:String(e));}
   finally{copyLock.current=false;Copying('');}
 }
 return <section className="rklib">
 <style>{`
 .rklib{container-type:inline-size;margin:22px 0;padding:16px;background:#f4f6fa;color:#192539;border-radius:18px}
 .rklib>article{box-shadow:0 4px 14px #14223609;background:white;border:1px solid #dae1eb!important;border-radius:14px!important;padding:18px!important}
 .rklib>article>strong{font-size:17px}.rklib>article p{color:#4a586d}
 .rklib button{cursor:pointer;min-height:40px;border-radius:9px;padding:8px 13px;border:1px solid #ccd5e1;background:white;color:#1a293e;margin:3px;font-weight:600}
 .rklib button:disabled{opacity:.48;cursor:default}
 .rklib button[aria-pressed=true],.rklib button.rkgo{background:#b41332;color:white;border-color:#b41332}
 .rklib button:focus-visible,.rklib input:focus-visible{outline:3px solid #2475bf;outline-offset:2px}
 .rklib .rkref{display:block;color:#546476;font-size:12px;margin-bottom:6px;letter-spacing:.04em}
 `}</style>
 {!editorId&&<h2>Biblioteca de sesiones</h2>}
 {editorId?<RacketonSessions clubId={club} sport={sport} initialId={editorId} level={str(data?.items.find(i=>i.id===editorId)?.level_name)} onClose={()=>setEditorId('')}/>:<><nav className="rkm-tabs" aria-label="Bibliotecas"><button type="button" aria-pressed={tab==='global'} onClick={()=>changeTab('global')}>Biblioteca RACKETON</button><button type="button" aria-pressed={tab==='club'} onClick={()=>changeTab('club')}>Mi biblioteca</button></nav>
 <p>{tab==='global'?'Sesiones oficiales publicadas. Los originales están protegidos.':'Sesiones privadas y adaptadas de tu escuela.'}</p>
 <label>Buscar en esta página<input value={search} onChange={e=>Search(e.target.value)} placeholder="Título, nivel o metodología"/></label>
 <p>Página {page+1} del catálogo <button type="button" disabled={!page||!!copying} onClick={()=>Page(p=>p-1)}>Anterior</button> <button type="button" disabled={!data?.has_more||!!copying} onClick={()=>Page(p=>p+1)}>Siguiente</button></p>
 {copyNotice&&<p role="status">{copyNotice}</p>}{copyError&&<p role="alert" className="rkm-error">{copyError}</p>}{error&&<p role="alert">{error}</p>}{!data&&!error&&<p>Cargando biblioteca…</p>}{data&&!items.length&&<p>Sin fichas de esta biblioteca en esta página.{data.has_more?' Consulta las páginas siguientes.':''}</p>}
 {items.map(i=><article key={i.id} style={{border:'1px solid #aaa',borderRadius:10,padding:12,margin:'10px 0'}}><small className="rkref">{str(i.methodology_name)} · Semana {str(i.week)||'—'} · Ref. {i.id.slice(0,8)}</small><strong>{str(i.title)}</strong><p>{i.scope==='global'?'RACKETON · Oficial':'Mi club · Privada'} · {str(i.level_name)} · {str(i.duration_minutes)} min · {i.assignment==='weekly'?'Semanal':i.assignment==='session'?'Por sesión':str(i.assignment)} · {i.status==='draft'?'Borrador':i.status==='published'?'Publicada':str(i.status)}</p><button type="button" onClick={()=>Selected(i)}>Consultar ficha</button> <button type="button" disabled={!!copying} className="rkgo" onClick={()=>setEditorId(i.id)}>{i.status==='draft'?'Editar ejercicios':'Ver ejercicios'}</button>{i.scope==='global'&&<button type="button" disabled={!!copying} style={{background:'#b91c1c',color:'#fff',marginLeft:8}} onClick={()=>void copy(i)}>{copying===i.id?'Duplicando…':'Duplicar en mi escuela'}</button>}</article>)}
 {loading&&<p>Cargando ficha…</p>}{session&&<div><button type="button" onClick={()=>{Selected(null);Session(null)}}>Cerrar ficha</button><h3>{str(session.title)}</h3><NativeSession item={session}/></div>}</>}</section>
}
const exerciseAreas=[['technical','Técnica'],['tactical','Táctica'],['physical','Física'],['psychological','Psicológica'],['educational','Educativa'],['competitive','Competitiva'],['general','General']];
const exerciseFields=[['description','Descripción'],['main_objective','Objetivo principal'],['secondary_objectives','Objetivos secundarios'],['technical_content','Contenido técnico'],['tactical_content','Contenido táctico'],['methodology','Metodología'],['material','Material'],['organization','Organización'],['development','Desarrollo'],['progressions','Progresiones'],['regressions','Regresiones'],['success_criteria','Criterios de éxito'],['practice_density','Densidad de práctica'],['evaluation_indicators','Indicadores de evaluación']];
type ExerciseDetail={exercise:Item;resources:Item[];total_resources:number};
function ExerciseLibrary({club,sport,methods,revision,onChanged}:{club:string;sport:string;methods:Method[];revision:number;onChanged:()=>Promise<void>}){
 const [scope,Scope]=useState('global'),[search,Search]=useState(''),[area,Area]=useState(''),[level,Level]=useState(''),[age,Age]=useState(''),[difficulty,Difficulty]=useState(''),[duration,Duration]=useState(''),[page,Page]=useState(0),[data,Data]=useState<PageData|null>(null),[error,Err]=useState(''),[notice,Notice]=useState(''),[selected,Selected]=useState(''),[detail,DetailSet]=useState<ExerciseDetail|null>(null),[detailError,DetailError]=useState(''),[busy,Busy]=useState(false),[form,Form]=useState<Record<string,unknown>|null>(null),[target,Target]=useState(''),[levels,Levels]=useState<Item[]>([]),[reload,Reload]=useState(0);
 const lock=useRef(false);
 const drafts=methods.filter(m=>m.sport_id===sport&&m.status==='draft'&&m.can_manage);
 useEffect(()=>{let active=true;Data(null);Err('');const timer=setTimeout(()=>{void rpc<PageData>('exercise_library',{p_club:club,p_sport:sport,p_scope:scope,p_search:search.trim()||null,p_area:area||null,p_stage_code:level.trim()||null,p_age:age===''?null:Number(age),p_difficulty:difficulty===''?null:Number(difficulty),p_max_duration:duration===''?null:Number(duration),p_limit:25,p_offset:page*25}).then(r=>{if(active)Data(r)}).catch(e=>{if(active)Err(String(e.message??e))})},250);return()=>{active=false;clearTimeout(timer)}},[club,sport,scope,search,area,level,age,difficulty,duration,page,revision,reload]);
 useEffect(()=>{let active=true;DetailSet(null);DetailError('');if(selected)void rpc<ExerciseDetail>('exercise_detail',{p_club:club,p_exercise:selected}).then(r=>{if(active)DetailSet(r)}).catch(e=>{if(active)DetailError(String(e.message??e))});return()=>{active=false}},[club,selected,reload,revision]);
 useEffect(()=>{let active=true;Levels([]);if(target)void rpc<Detail>('structure',{p_version:target,p_club:club}).then(r=>{if(active)Levels(r.stages)}).catch(e=>{if(active)Err(String(e.message??e))});return()=>{active=false}},[target,club]);
 function filter(set:(v:string)=>void,v:string){set(v);Page(0);Selected('');Form(null);}
 async function mutate(fn:()=>Promise<void>){if(lock.current)return;lock.current=true;Busy(true);Err('');Notice('');try{await fn()}catch(e){Err(e instanceof Error?e.message:String(e))}finally{lock.current=false;Busy(false)}}
 async function changed(){Reload(r=>r+1);try{await onChanged()}catch(e){Err('Cambio guardado; no se pudo actualizar el catálogo: '+String(e));}}
 function edit(item?:Item){const v=item?str(item.version_id):drafts[0]?.version_id||'';Target(v);Form(item?{...item,tags:Array.isArray(item.tags)?item.tags.join(', '):''}:{title:'',area:'general',tags:''});}
 async function saveExercise(){if(!form||!target)return;const payload:Record<string,unknown>={};for(const k of ['title','code','area',...exerciseFields.map(f=>f[0])])payload[k]=str(form[k]);for(const k of ['difficulty','age_min','age_max','duration_minutes'])payload[k]=str(form[k])===''?null:Number(form[k]);payload.stage_id=str(form.stage_id)||null;payload.tags=str(form.tags).split(',').map(s=>s.trim()).filter(Boolean);const r=await rpc<{success:boolean;exercise_id:string}>('exercise_save',{p_club:club,p_version:target,p_id:form.id??null,p_data:payload});if(!r.success)throw Error('No se confirmó el guardado');Form(null);Selected(r.exercise_id);Notice('Ejercicio guardado');await changed();}
 return <section style={{border:'1px solid #999',borderRadius:12,padding:16,margin:'16px 0'}}><h2>Banco de ejercicios RACKETON</h2><fieldset disabled={busy}><nav className="rkm-tabs"><button type="button" aria-pressed={scope==='global'} onClick={()=>filter(Scope,'global')}>Banco oficial</button><button type="button" aria-pressed={scope==='club'} onClick={()=>filter(Scope,'club')}>Mi biblioteca</button></nav><div className="rkm-controls"><label>Buscar<input value={search} onChange={e=>filter(Search,e.target.value)}/></label><label>Área<select value={area} onChange={e=>filter(Area,e.target.value)}><option value="">Todas</option>{exerciseAreas.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label><label>Código de nivel<input value={level} onChange={e=>filter(Level,e.target.value)} placeholder="Ej. MINITENIS"/></label><label>Edad<input type="number" min="0" value={age} onChange={e=>filter(Age,e.target.value)}/></label><label>Dificultad<select value={difficulty} onChange={e=>filter(Difficulty,e.target.value)}><option value="">Todas</option>{[1,2,3,4,5].map(n=><option key={n}>{n}</option>)}</select></label><label>Duración máxima (min)<input type="number" min="1" value={duration} onChange={e=>filter(Duration,e.target.value)}/></label></div><button type="button" disabled={!drafts.length} onClick={()=>edit()}>Nuevo ejercicio</button>{!drafts.length&&<p>Selecciona o crea una metodología editable para añadir ejercicios.</p>}<p>Página {page+1} <button type="button" disabled={!page} onClick={()=>{Page(p=>p-1);Selected('');Form(null)}}>Anterior</button> <button type="button" disabled={!data?.has_more} onClick={()=>{Page(p=>p+1);Selected('');Form(null)}}>Siguiente</button></p>{error&&<p role="alert">{error} <button type="button" onClick={()=>Reload(r=>r+1)}>Reintentar</button></p>}{notice&&<p role="status">{notice}</p>}{!data&&!error&&<p>Cargando ejercicios…</p>}{data&&!data.items.length&&<p>No hay ejercicios para estos filtros.</p>}{data?.items.map(i=><article key={i.id} style={{border:'1px solid #aaa',borderRadius:10,padding:12,margin:'10px 0'}}><strong>{str(i.title)}</strong><p>{str(i.level_name)||'Sin nivel'} · {exerciseAreas.find(a=>a[0]===i.area)?.[1]||str(i.area)} · {str(i.duration_minutes)||'—'} min · {i.status==='draft'?'Borrador':'Publicado'}</p><p>{str(i.main_objective)}</p><button type="button" onClick={()=>{Selected(i.id);Form(null)}}>Consultar ejercicio</button>{i.can_copy===true&&<button className="rk57-remove" type="button" onClick={()=>{if(window.confirm('¿Duplicar este ejercicio en tu escuela?'))void mutate(async()=>{const r=await rpc<{success:boolean;exercise_id:string}>('copy_exercise',{p_club:club,p_exercise:i.id});if(!r.success)throw Error('No se confirmó la copia');Scope('club');Search('');Area('');Level('');Age('');Difficulty('');Duration('');Page(0);Form(null);Selected(r.exercise_id);Notice('Ejercicio duplicado');await changed()})}}>Duplicar en mi escuela</button>}</article>)}{selected&&!detail&&!detailError&&<p>Cargando ficha…</p>}{detailError&&<p role="alert">{detailError}</p>}{detail&&<article style={{padding:16,border:'1px solid #999',borderRadius:10}}><button type="button" onClick={()=>{Selected('');Form(null)}}>Cerrar ficha</button><h3>{str(detail.exercise.title)}</h3><p>{str(detail.exercise.level_name)} · {str(detail.exercise.duration_minutes)} min · Dificultad {str(detail.exercise.difficulty)}</p>{exerciseFields.map(([k,t])=>str(detail.exercise[k])?<div key={k}><strong>{t}</strong><p style={{whiteSpace:'pre-wrap'}}>{str(detail.exercise[k])}</p></div>:null)}<p>Etiquetas: {Array.isArray(detail.exercise.tags)?detail.exercise.tags.join(', '):''}</p><h4>Recursos ({detail.total_resources})</h4>{detail.resources.map(r=><p key={r.id}>{str(r.name)} · {str(r.resource_type)}</p>)}{detail.total_resources>0&&<p>La apertura de archivos se habilitará tras validar sus permisos.</p>}{detail.exercise.can_manage===true&&<button type="button" onClick={()=>edit(detail.exercise)}>Editar ejercicio</button>}</article>}{form&&<form onSubmit={e=>{e.preventDefault();void mutate(saveExercise)}}><h3>{form.id?'Editar ejercicio':'Nuevo ejercicio'}</h3><label>Biblioteca y versión<select required disabled={!!form.id} value={target} onChange={e=>{Target(e.target.value);Form(f=>f?{...f,stage_id:null}:f)}}><option value="">Seleccionar</option>{drafts.map(m=><option key={m.version_id} value={m.version_id}>{m.name} · V{m.version_number}</option>)}</select></label><label>Nivel<select value={str(form.stage_id)} onChange={e=>Form(f=>({...f,stage_id:e.target.value}))}><option value="">Sin nivel</option>{levels.map(l=><option key={l.id} value={l.id}>{str(l.name)}</option>)}</select></label>{[['title','Título'],['code','Código'],['tags','Etiquetas (separadas por comas)']].map(([k,t])=><label key={k}>{t}<input required={k==='title'} value={str(form[k])} onChange={e=>Form(f=>({...f,[k]:e.target.value}))}/></label>)}<label>Área<select value={str(form.area)} onChange={e=>Form(f=>({...f,area:e.target.value}))}>{exerciseAreas.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label>{[['difficulty','Dificultad'],['age_min','Edad mínima'],['age_max','Edad máxima'],['duration_minutes','Duración (min)']].map(([k,t])=><label key={k}>{t}<input type="number" min={k.startsWith('age')?0:1} max={k==='difficulty'?5:undefined} value={str(form[k])} onChange={e=>Form(f=>({...f,[k]:e.target.value}))}/></label>)}{exerciseFields.map(([k,t])=><label key={k}>{t}<textarea rows={3} value={str(form[k])} onChange={e=>Form(f=>({...f,[k]:e.target.value}))}/></label>)}<button type="submit" disabled={!target||!str(form.title).trim()}>Guardar ejercicio</button> <button type="button" onClick={()=>Form(null)}>Cancelar</button></form>}</fieldset></section>
}

export default function ClubMethodology(){
 const [clubs,C]=useState<Club[]>([]),[club,S]=useState(''),[sport,SP]=useState('tennis'),[methods,M]=useState<Method[]>([]),[version,V]=useState(''),[detail,D]=useState<Detail|null>(null),[kind,K]=useState<Kind>('stages'),[form,F]=useState<Record<string,unknown>>({}),[editing,E]=useState(false),[busy,B]=useState(false),[error,X]=useState(''),[notice,N]=useState(''),[name,Name]=useState(''),[file,FileSet]=useState<File|null>(null),[resourceName,RN]=useState(''),[url,U]=useState(''),[resourceContent,RC]=useState('');
 const [page,Page]=useState(0),[stage,Stage]=useState(''),[section,Section]=useState('');
 const [remote,Remote]=useState<PageData|null>(null),[media,Media]=useState<PageData|null>(null),[mediaPage,MediaPage]=useState(0),[revision,Revision]=useState(0);
 const [remoteError,RemoteError]=useState(''),[mediaError,MediaError]=useState('');
 const [resourceTitle,ResourceTitle]=useState('');
 const paged=kind==='contents'||kind==='objectives';
 const filteredSections=(detail?.sections??[]).filter(i=>!stage||i.stage_id===stage);
 const rows=kind==='stages'?(detail?.stages??[]):kind==='sections'?filteredSections:(remote?.items??[]);
 const visible=paged?rows:rows.slice(page*50,(page+1)*50);
 const more=paged?!!remote?.has_more:(page+1)*50<rows.length;
 useEffect(()=>{
   let active=true; Remote(null); RemoteError('');
   if(detail&&version&&club&&paged&&(kind!=='contents'||section)){
     const args={p_version:version,p_club:club,p_section:section||null,p_limit:50,p_offset:page*50};
     void rpc<PageData>(kind==='contents'?'contents_page':'objectives_page',kind==='objectives'?{...args,p_stage:stage||null}:args).then(r=>{if(active)Remote(r)}).catch(e=>{if(active)RemoteError(String(e.message??e))});
   }
   return ()=>{active=false};
 },[detail,version,club,kind,paged,section,stage,page,revision]);
 useEffect(()=>{
   let active=true; Media(null); MediaError('');
   if(detail&&version&&club)void rpc<PageData>('resources_page',{p_version:version,p_club:club,p_content:resourceContent||null,p_limit:50,p_offset:mediaPage*50}).then(r=>{if(active)Media(r)}).catch(e=>{if(active)MediaError(String(e.message??e))});
   return ()=>{active=false};
 },[detail,version,club,resourceContent,mediaPage,revision]);
 function resetNavigation(){Page(0);Stage('');Section('');RC('');ResourceTitle('');MediaPage(0);Remote(null);Media(null);}
 function selectResource(id:string,title:string){if(id!==resourceContent||mediaPage!==0){RC(id);ResourceTitle(title);MediaPage(0);Media(null);}}

 const selected=methods.find(m=>m.version_id===version);const writable=!!selected?.can_manage&&selected.status==='draft';
 async function run(fn:()=>Promise<void>){B(true);X('');N('');try{await fn()}catch(e){X(e instanceof Error?e.message:String(e))}finally{B(false)}}
 async function catalog(c:string,choose=''){const rows=await rpc<Method[]>('list',{p_club:c});M(rows);V(choose&&rows.some(r=>r.version_id===choose)?choose:'');D(null);E(false);resetNavigation()}
 async function copySession(id:string):Promise<CopyResult>{B(true);X('');N('');try{const result=await rpc<CopyResult>('copy_session',{p_club:club,p_session:id});if(result.success){try{M(await rpc<Method[]>('list',{p_club:club}));}catch(e){X('Ficha duplicada, pero no se pudo actualizar el catálogo: '+(e instanceof Error?e.message:String(e)));}Revision(r=>r+1);}return result;}finally{B(false);}}
 async function refresh(v:string){D(await rpc<Detail>('structure',{p_version:v,p_club:club}));Revision(r=>r+1);}
 useEffect(()=>{void run(async()=>{if(!supabase)throw Error('Supabase no configurado');const r=await supabase.from('racketon_clubs').select('id,name').order('name');if(r.error)throw Error(r.error.message);C(r.data??[]);if(r.data?.length){S(r.data[0].id);await catalog(r.data[0].id)}})},[]);
 function field(key:string,label:string,options?:[string,string][],required=false){return <label key={key}>{label}{options?<select required={required} value={str(form[key])} onChange={e=>F(f=>({...f,[key]:e.target.value}))}><option value="">Seleccionar</option>{options.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select>:['body','description','success_criteria'].includes(key)?<textarea rows={key==='body'?8:3} value={str(form[key])} onChange={e=>F(f=>({...f,[key]:e.target.value}))}/>:<input required={required} value={str(form[key])} onChange={e=>F(f=>({...f,[key]:e.target.value}))}/>}</label>}
 const opts=(rows:Item[]|undefined):[string,string][] =>(rows??[]).map(r=>[r.id,str(r.name??r.title)]);
 function start(item?:Item){F(item?{...item}:{stage_type:'level',section_type:'general',objective_type:'specific',area:'general',content_type:'text',sort_order:0,stage_id:stage||null,section_id:section||null});E(true)}
 async function save(){const a={p_version:version,p_id:form.id??null,p_sort_order:Number(form.sort_order??0)};const text=(k:string)=>str(form[k]);const nullable=(k:string)=>text(k)||null;const num=(k:string)=>text(k)===''?null:Number(text(k));
 if(kind==='stages')await rpc('save_stage',{...a,p_code:text('code'),p_name:text('name'),p_description:text('description'),p_stage_type:text('stage_type'),p_color:nullable('color'),p_age_min:num('age_min'),p_age_max:num('age_max')});
 if(kind==='sections')await rpc('save_section',{...a,p_stage:nullable('stage_id'),p_title:text('title'),p_description:text('description'),p_section_type:text('section_type')||'general'});
 if(kind==='objectives')await rpc('save_objective',{...a,p_stage:nullable('stage_id'),p_section:nullable('section_id'),p_title:text('title'),p_description:text('description'),p_objective_type:text('objective_type'),p_area:text('area'),p_success_criteria:text('success_criteria')});
 if(kind==='contents')await rpc('save_content',{...a,p_section:nullable('section_id'),p_title:text('title'),p_body:text('body'),p_content_type:text('content_type'),p_structured_data:form.structured_data??{}});
 await refresh(version);E(false);N('Cambios guardados');}
 async function upload(){if(!supabase||!file)throw Error('Selecciona un archivo');if(file.size>52428800)throw Error('Máximo 50 MB');const types:Record<string,string>={'image/jpeg':'image','image/png':'image','image/webp':'image','image/gif':'image','video/mp4':'video','video/webm':'video','audio/mpeg':'audio','audio/mp4':'audio','audio/wav':'audio','application/pdf':'pdf'};const type=types[file.type];if(!type)throw Error('Formato no habilitado en esta interfaz');const filename=file.name.replace(/[^A-Za-z0-9._-]/g,'_').replace(/\.{2,}/g,'.').slice(-170);const r=await rpc<{storage_path:string}>('media_register',{p_version:version,p_content:resourceContent||null,p_name:resourceName||file.name,p_resource_type:type,p_filename:'f_'+filename,p_mime_type:file.type});const result=await supabase.storage.from('racketon-methodology').upload(r.storage_path,file,{upsert:false,contentType:file.type});await refresh(version);if(result.error)throw Error('Recurso registrado, subida fallida: '+result.error.message);FileSet(null);RN('');N('Archivo incorporado');}
 return <section className="rkmethod"><p>Metodologías privadas y plantillas autorizadas. Edición exclusiva de borradores.</p><fieldset disabled={busy}><div className="rkm-controls"><label>Club<select value={club} onChange={e=>{const c=e.target.value;S(c);M([]);V('');D(null);E(false);resetNavigation();void run(()=>catalog(c))}}><option value="">Seleccionar club</option>{clubs.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label><label>Deporte<select value={sport} onChange={e=>{SP(e.target.value);V('');D(null);E(false);resetNavigation()}}>{sports.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label><button onClick={()=>void run(()=>catalog(club))} disabled={!club}>Actualizar catálogo</button></div>{club&&<SessionLibrary key={club+sport} club={club} sport={sport} revision={revision} onCopy={copySession}/>}{club&&<div className="rk-general-bank"><ExerciseLibrary key={club+sport+"-exercises"} club={club} sport={sport} methods={methods} revision={revision} onChanged={async()=>{M(await rpc<Method[]>("list",{p_club:club}));Revision(r=>r+1)}}/></div>}<form className="rkm-controls" onSubmit={e=>{e.preventDefault();void run(async()=>{const r=await rpc<{version_id:string}>('create',{p_club:club,p_sport:sport,p_name:name});await catalog(club,r.version_id);await refresh(r.version_id);Name('');N('Metodología creada')})}}><label>Nueva metodología<input required maxLength={200} value={name} onChange={e=>Name(e.target.value)}/></label><button disabled={!club||!name.trim()}>Crear</button></form><label>Metodología y versión<select value={version} onChange={e=>{const v=e.target.value;V(v);D(null);E(false);resetNavigation();if(v)void run(()=>refresh(v))}}><option value="">Seleccionar versión</option>{methods.filter(m=>m.sport_id===sport).map(m=><option key={m.version_id} value={m.version_id}>{m.name} · V{m.version_number} · {m.status}</option>)}</select></label>{selected&&detail&&<><ClubMethodologyMediaImporter key={version+"-media"} version={version} club={club} sections={detail.sections} onDone={()=>refresh(version)}/><ClubMethodologyImporter key={version} version={version} club={club} onDone={()=>refresh(version)}/><div className="rkm-controls"><strong>{selected.name} · V{selected.version_number} · {selected.status}</strong><button disabled={!selected.can_manage} onClick={()=>void run(async()=>{const r=await rpc<{version_id:string}>('duplicate',{p_source_version:version});await catalog(club,r.version_id);await refresh(r.version_id);N('Borrador duplicado')})}>Duplicar versión</button><button disabled={!writable||!detail.has_contents} onClick={()=>{if(window.confirm('¿Publicar esta versión y archivar la anterior? Comprueba antes todos los recursos.'))void run(async()=>{await rpc('publish',{p_version:version});await catalog(club,version);await refresh(version);N('Versión publicada')})}}>Publicar</button></div><nav className="rkm-tabs">{kinds.map(k=><button key={k} aria-pressed={kind===k} onClick={()=>{if(k!==kind){K(k);Page(0);Remote(null);E(false)}}}>{labels[k]}{k==='stages'||k==='sections'?` (${detail[k].length})`:''}</button>)}</nav><div className="rkm-controls"><label>Nivel<select value={stage} onChange={e=>{Stage(e.target.value);Section('');Page(0);Remote(null);E(false)}}><option value="">Todos los niveles</option>{opts(detail.stages).map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label><label>Apartado<select value={section} onChange={e=>{Section(e.target.value);Page(0);Remote(null);E(false)}}><option value="">Seleccionar apartado</option>{opts(filteredSections).map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label></div><div className="rkm-layout"><div><button disabled={!writable} onClick={()=>start()}>Nuevo elemento</button><p>Página {page+1} {!paged&&`de ${Math.max(1,Math.ceil(rows.length/50))}`} <button type="button" disabled={page===0} onClick={()=>{Remote(null);Page(p=>p-1);E(false)}}>Anterior</button> <button type="button" disabled={!more} onClick={()=>{Remote(null);Page(p=>p+1);E(false)}}>Siguiente</button></p>{kind==='contents'&&!section?<p>Selecciona un apartado para consultar sus contenidos.</p>:remoteError&&paged?<p role="alert">{remoteError} <button onClick={()=>Revision(r=>r+1)}>Reintentar</button></p>:paged&&!remote?<p role="status">Cargando…</p>:!visible.length?<p>Sin elementos todavía.</p>:visible.map(i=><article key={i.id}><strong>{str(i.name??i.title)}</strong><NativeSession item={i}/><button disabled={!writable} onClick={()=>start(i)}>Editar</button>{kind==='contents'&&<button onClick={()=>selectResource(i.id,str(i.title))}>Ver recursos</button>}</article>)}</div>{editing&&writable&&<form onSubmit={e=>{e.preventDefault();void run(save)}}><h3>{form.id?'Editar':'Crear'} · {labels[kind]}</h3>{kind==='stages'?<>{field('code','Código',undefined,true)}{field('name','Nombre',undefined,true)}{field('stage_type','Tipo',[['stage','Etapa'],['level','Nivel'],['adult','Adultos'],['physical','Preparación física'],['general','General']],true)}{field('color','Color')}{field('age_min','Edad mínima')}{field('age_max','Edad máxima')}</>:<>{field('title','Título',undefined,true)}{kind!=='contents'&&field('stage_id','Etapa',opts(detail.stages))}{kind==='sections'&&field('section_type','Tipo de apartado')}{(kind==='objectives'||kind==='contents')&&field('section_id','Apartado',opts(detail.sections),kind==='contents')}{kind==='objectives'&&<>{field('objective_type','Tipo',[['general','General'],['specific','Específico']],true)}{field('area','Área',['technical','tactical','physical','psychological','competitive','educational','general'].map((v,i)=>[v,['Técnica','Táctica','Física','Psicológica','Competitiva','Educativa','General'][i]]),true)}{field('success_criteria','Criterios de éxito')}</>}{kind==='contents'&&<>{field('content_type','Tipo',['text','rich_text','table','image','video','diagram','exercise','document','link','interactive'].map(v=>[v,v]),true)}{field('body','Contenido')}</>}</>}{kind!=='contents'&&field('description','Descripción')}{field('sort_order','Orden')}<button>Guardar</button> <button type="button" onClick={()=>E(false)}>Cancelar</button></form>}</div><h3>Recursos multimedia · {resourceTitle||'Generales'}</h3><button onClick={()=>selectResource('','')}>Recursos generales</button><p>Página {mediaPage+1} <button disabled={mediaPage===0} onClick={()=>{Media(null);MediaPage(p=>p-1)}}>Anterior</button> <button disabled={!media?.has_more} onClick={()=>{Media(null);MediaPage(p=>p+1)}}>Siguiente</button></p>{mediaError?<p role="alert">{mediaError} <button onClick={()=>Revision(r=>r+1)}>Reintentar</button></p>:!media?<p role="status">Cargando recursos…</p>:!media.items.length?<p>Sin recursos.</p>:null}{(media?.items??[]).map(r=><article key={r.id}><strong>{str(r.name)}</strong> · {str(r.resource_type)} {r.storage_path?<button onClick={()=>void run(async()=>{if(!supabase)throw Error('Sin conexión');const a=await supabase.storage.from('racketon-methodology').createSignedUrl(str(r.storage_path),60);if(a.error)throw Error(a.error.message);window.open(a.data.signedUrl,'_blank','noopener,noreferrer')})}>Abrir archivo</button>: /^https:\/\//i.test(str(r.external_url))?<a href={str(r.external_url)} target="_blank" rel="noopener noreferrer">Abrir enlace</a>:null}</article>)}{writable&&<div className="rkm-controls"><p>Destino: {resourceTitle||'Recurso general'}. Para vincular un archivo a un contenido, pulsa «Ver recursos» en ese contenido.</p><label>Nombre<input value={resourceName} onChange={e=>RN(e.target.value)}/></label><label>Archivo<input type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,audio/mpeg,audio/mp4,audio/wav,application/pdf" onChange={e=>FileSet(e.target.files?.[0]??null)}/></label><button disabled={!file} onClick={()=>void run(upload)}>Subir archivo</button><label>Enlace HTTPS<input value={url} onChange={e=>U(e.target.value)}/></label><button disabled={!url||!resourceName.trim()} onClick={()=>void run(async()=>{await rpc('external_register',{p_version:version,p_content:resourceContent||null,p_name:resourceName,p_resource_type:'link',p_url:url});await refresh(version);U('');RN('');N('Enlace guardado')})}>Añadir enlace</button></div>}</>}</fieldset>{busy&&<p role="status">Procesando…</p>}{error&&<p role="alert" className="rkm-error">{error}</p>}{notice&&<p role="status">{notice}</p>}<p>Importación Genially, edición jerárquica avanzada y acceso de entrenadores pendientes.</p></section>
}

// RACKETON 5.8.5.7 · Editor y consulta de sesiones

// El grupo pertenece a la programación concreta, no a la plantilla compartida.
type SessionGroup={clubId:string;sessionId:string;name?:string;number?:string|number;ages?:string;size?:number;coachName?:string;court?:string;schedule?:string;level?:string}
type Props={group?:SessionGroup;level?:string;clubId:string;sport?:string;coach?:boolean;initialId?:string;onClose?:()=>void}
type Entry={scope?:string;version_id?:string;can_copy?:boolean;id:string;title:string;methodology_name?:string;duration_minutes?:number;status?:string}
type Page={items:Entry[];has_more:boolean}
type Exercise={link_id?:string;title?:string;exercise_snapshot?:{title?:string};duration_minutes:number;adaptation_notes:string}
type SessionViewData=Entry & {body?:string;can_edit:boolean;exercises:Exercise[];week?:number;structured_data?:{week?:number;objectives?:unknown};objectives?:unknown}
function sessionRestriction(session:Entry,x:Entry){
 if(session.scope==='club'){
  if(x.scope==='club')return ''
  if(x.scope==='global'&&x.status==='draft')return 'Borrador oficial. Solo se puede incorporar a tu club cuando esté publicado y autorizado.'
  if(x.scope==='global'&&x.can_copy===true)return ''
  return 'Solo consulta. No hay permiso para reutilizar este ejercicio en tu club.'
 }
 if(session.scope==='global'&&x.scope==='global'&&(x.status==='published'||(x.version_id&&session.version_id===x.version_id)))return ''
 return 'Este ejercicio no está disponible para esta sesión.'
}
const empty:Page={items:[],has_more:false}
export function RacketonSessions(p:Props){
 return p.clubId?<Panel key={JSON.stringify([p.clubId,p.sport,p.coach,p.initialId])} {...p}/>:<p>Selecciona un club.</p>
}
function Panel({group,level,clubId,sport='tennis',coach=false,initialId,onClose}:Props){
 const [page,P]=useState(empty),[offset,O]=useState(0),[detail,D]=useState<SessionViewData>(),[busy,B]=useState(true),[error,E]=useState('')
 const [bank,K]=useState(empty),[query,Q]=useState(''),[start,S]=useState(0),[rev,R]=useState(0)
 const [court,setCourt]=useState(false),[scope,setScope]=useState('all'),[searched,setSearched]=useState(false)
 const palette=['#ff4564','#32d4bd','#ffc063','#7ebaff','#bf9cff']
 const [dirty,mark]=useState<number[]>([])
 const discard=(except=-1)=>!dirty.some(i=>i!==except)||window.confirm('Se perderán los cambios sin guardar de otros campos. ¿Continuar?')
 const base={p_sport:sport}, list=coach?'coach_sessions':'methodology_session_library'
 async function call<T>(name:string,args:Record<string,unknown>):Promise<T>{
  if(!supabase)throw Error('Falta la conexión a Supabase')
  const {data,error}=await supabase.rpc('racketon_'+name+'_507',{p_club:clubId,...args})
  if(error)throw Error(error.message)
  return data as T
 }
 async function run(fn:()=>Promise<void>){
  B(true);E('')
  try{await fn()}catch(e){E(e instanceof Error?e.message:'No se pudo completar la operación')}finally{B(false)}
 }
 async function load(n:number){
  P(await call<Page>(list,{...base,p_limit:12,p_offset:n}));O(n);D(undefined);mark([]);K(empty);Q('')
 }
 useEffect(()=>{let live=true
  if(initialId){void run(()=>open(initialId));return}
  call<Page>(list,{...base,p_limit:12,p_offset:0}).then(v=>{if(live)P(v)}).catch(e=>{if(live)E(e.message)}).finally(()=>{if(live)B(false)})
 },[clubId,sport,coach,initialId])
 async function open(id:string){
  const v=coach?(await call<{items:SessionViewData[]}>('coach_sessions',{...base,p_session:id})).items[0]:
   await call<SessionViewData>('methodology_session_detail',{p_session:id})
  if(!v)throw Error('Sesión no disponible')
  D(v);mark([]);R(x=>x+1)
 }
 const rows=detail?.exercises||[], edit=!court&&!coach&&detail?.can_edit===true
 const used=rows.reduce((s,x)=>s+Number(x.duration_minutes||0),0),total=Number(detail?.duration_minutes||0),left=total-used
 function save(action:string,args:Record<string,unknown>){
  if(!edit||!detail||busy)return
  if(!discard(action==='edit'?rows.findIndex(x=>x.link_id===args.p_link):-1))return
  const id=detail.id
  void run(async()=>{
   await call('methodology_session_'+action+'_exercise'+(action==='reorder'?'s':''),{p_session:id,...args})
   D(undefined)
   try{await open(id)}catch{throw Error('Cambio guardado. Vuelve a abrir la sesión para actualizarla.')}
  })
 }
 function move(i:number,j:number){
  if(i===j||i<0||j<0||i>=rows.length||j>=rows.length)return
  const ids=rows.map(x=>x.link_id)
  ids.splice(j,0,...ids.splice(i,1));save('reorder',{p_links:ids})
 }
 function search(n:number){void run(async()=>{
  K(await call<Page>('methodology_exercise_library',{...base,p_search:query,p_scope:scope,p_limit:8,p_offset:n}));S(n);setSearched(true)
 })}
 const assigned=group && group.clubId===clubId && group.sessionId===detail?.id ? group : undefined
 const groupTitle=[assigned?.name?.trim(),assigned?.number!=null?'N.º '+assigned.number:''].filter(Boolean).join(' · ')
 const pct=total>0?Math.round(used*100/total):0
 const span=Math.max(total,used,1)
 let elapsed=0
 const segments=rows.map((row,index)=>{
   const from=elapsed
   elapsed+=Number(row.duration_minutes||0)
   return {from,to:elapsed,color:palette[index%palette.length]}
 })
 const ring='conic-gradient('+[...segments.map(t=>t.color+' '+100*t.from/span+'% '+100*t.to/span+'%'),'#35465f '+100*elapsed/span+'% 100%'].join(',')+')'
 const objectives=detail?.objectives??detail?.structured_data?.objectives
 return <section className="rks" aria-busy={busy}>
 <style>{`
 .rkmethod:has(.rks) .rk-general-bank{display:none}
 .rks{background:#f5f6f8;color:#182133;padding:18px;border-radius:16px;font:15px/1.5 system-ui}
 .rks fieldset{border:0;padding:0;margin:0;min-width:0}.rks article,.rks details{background:white;border:1px solid #dae0e7;padding:14px;border-radius:12px;margin:10px 0;overflow-wrap:anywhere}
 .rks button,.rks input{background:white;color:#182133;border:1px solid #bac4d0;padding:9px;border-radius:8px;font:inherit;max-width:100%;margin:3px;box-sizing:border-box}
 .rks button{cursor:pointer}.rks button:disabled{opacity:.5;cursor:default}.rks button.primary{background:#ae1830;color:white;border-color:#ae1830}
 .rks progress{width:100%;accent-color:#ae1830}.rks summary{cursor:pointer}.rks h2{line-height:1.2}.rks .line{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.rks strong{flex:1 1 180px}

 .rks{padding:0;background:transparent}.rks *{box-sizing:border-box}

 .rks .rk56-head{display:grid;grid-template-columns:minmax(210px,32%) minmax(0,1fr);margin:14px 0 18px;background:#142236;color:white;border-radius:16px;overflow:hidden;text-align:left;overflow-wrap:anywhere}
 .rk56-group,.rk56-info{min-width:0;padding:clamp(16px,2.4cqw,26px)}
 .rk56-group{background:#203550;border-right:1px solid #ffffff25}
 .rk56-info{display:flex;flex-direction:column;justify-content:center}
 .rk56-head .rk56-kicker{display:block;color:#cad9ef;font-size:12px;font-weight:650;letter-spacing:.07em;text-transform:uppercase}
 .rk56-group .rk56-level{font-size:21px;font-weight:750;margin:3px 0 12px;color:white}
 .rk56-group dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:7px 12px;font-size:14px;margin:0}
 .rk56-group dt{color:#cbd9ee}.rk56-group dd{margin:0;color:white;font-weight:600}
 .rks .rk56-info h2{color:white;margin:6px 0 17px;font-size:clamp(21px,3cqw,30px);text-align:left}
 .rk56-metrics{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;font-size:14px}
 .rk56-info .rk56-foot{color:#cbd9ee;font-size:13px}
 @container(max-width:640px){.rks .rk56-head{grid-template-columns:1fr}.rk56-group{border-right:none;border-bottom:1px solid #ffffff25}.rk56-group dl{gap:4px 12px}}
 .rks .track{display:flex;height:13px;border-radius:9px;overflow:hidden;background:#435269;margin:12px 0}
 .rks .track span{border-right:2px solid #142236}
 .rks .plan{display:grid;gap:14px;align-items:start;grid-template-columns:minmax(0,1fr)}
 .rks .plan>div,.rks .plan>aside{min-width:0}
 .rks .plan aside{background:#e8edf4;padding:14px;border-radius:14px}
 .rks h3{margin:4px 0 12px;color:#192539;font-size:18px}
 .rks form label{display:block;font-size:14px;font-weight:600;color:#445469}
 .rks form input{display:block;width:100%;margin:5px 0 12px;min-height:42px}
 .rks .step{display:flex;align-items:center;gap:10px;margin-bottom:12px;font-size:17px}
 .rks .step b{background:#192539;color:white;padding:5px 9px;border-radius:9px}
 .rks .step em{font-size:14px;font-style:normal;white-space:nowrap}
 .rks .step strong{min-width:0}.rks .court .step{font-size:21px}.rks .court article{font-size:18px}
 .rks .fields{display:grid;gap:12px;grid-template-columns:90px minmax(0,1fr)}
 .rks .plan button{min-height:42px}.rks .plan aside article{padding:12px}
 @container(min-width:800px){.rks .plan.edit{grid-template-columns:minmax(0,1fr) minmax(300px,36%)}}
 @container(max-width:450px){.rks .fields{display:block}.rks .step{flex-wrap:wrap}.rks article{padding:10px}}

 .rks{container-type:inline-size;font-family:Inter,system-ui,sans-serif}
 .rks .rk57-brand{display:block;color:#a71633;font-weight:800;font-size:11px;letter-spacing:1.6px;margin-bottom:8px}
 .rks .rk56-head{grid-template-columns:26% minmax(0,1fr) 24%;background:radial-gradient(ellipse at 86% 30%,#223754,transparent 58%),#101e32;border-radius:20px;box-shadow:0 10px 24px #10274617;align-items:stretch}
 .rks .rk56-group{background:#ffffff08;display:flex;flex-direction:column;justify-content:center;padding:22px}
 .rks .rk56-group dl{display:grid;grid-template-columns:auto minmax(0,1fr);margin:0;gap:6px 12px;font-size:13px}
 .rks .rk56-group dd{color:white;font-weight:650;margin:0}
 .rks .rk56-group .rk56-level{font-size:clamp(20px,2.4cqw,29px);letter-spacing:-.03em}
 .rks .rk56-info h2{color:white;line-height:1.16;font-size:clamp(23px,3cqw,36px);letter-spacing:-.035em;margin:10px 0 16px}
 .rks .rk56-head .rk56-kicker{color:#b4c7df;font-size:11px;letter-spacing:1.2px;font-weight:750}
 .rk57-clock{display:grid;justify-items:center;align-content:center;gap:10px;padding:20px 10px;color:white;font-size:13px}
 .rk57-ring{width:clamp(128px,16cqw,174px);aspect-ratio:1;border-radius:50%;display:grid;place-items:center;position:relative}
 .rk57-ring:before{content:"";position:absolute;inset:10%;border-radius:50%;background:repeating-conic-gradient(#c0d3eb99 0 1deg,transparent 1deg 6deg);mask:radial-gradient(closest-side,transparent 92%,black 93%);z-index:1}
 .rk57-dial{background:#101e32;width:92%;height:92%;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-direction:column}
 .rk57-dial strong{color:white;font-size:clamp(32px,4cqw,46px);line-height:1.1;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
 .rk57-dial span{font-size:12px;color:#c3d6ec}
 .rk57-stat{color:#c3d6ec;font-size:14px}.rk57-stat strong{color:white;font-size:21px}
 .rk57-legend,.rk57-time,.rk57-legend span{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
 .rk57-legend{margin-top:10px;color:#d9e5f4;font-size:12px;gap:7px 16px}
 .rk57-legend i,.rk57-time i{width:9px;height:9px;border-radius:50%;display:inline-block}
 .rk57-time{font-size:11px;font-weight:750;color:#506077;letter-spacing:1px;margin-bottom:8px}
 .rks .plan{gap:20px;margin-top:22px}
 .rks .plan article,.rks details{border:1px solid #e0e6ef;box-shadow:0 4px 12px #172f5108;border-radius:15px;padding:18px}
 .rks .plan aside{background:#e8eef6;border-radius:16px;padding:18px}
 .rks .plan h3{font-size:18px;letter-spacing:-.025em;margin-bottom:15px}
 .rks .step em{background:#edf3fa;border-radius:20px;padding:4px 11px;font-weight:700;font-size:13px}
 .rks button,.rks input,.rks select{border-radius:10px;font-size:14px;min-height:42px}
 .rks button{font-weight:650;padding:9px 14px}.rks button.primary{background:#be1336;border-color:#be1336}
 .rks button.rk57-remove{color:#ab1631;border-color:transparent}
 .rks button:hover:enabled{box-shadow:0 3px 9px #10274622;filter:brightness(.96)}
 .rks .plan aside>form button{width:100%;margin:0;background:#182c47;color:white}
 .rks .plan input,.rks .plan select{margin-left:0;margin-right:0;background:white;color:#142236;border:1px solid #c8d3e2}
 .rks .plan .step b{border-radius:9px}
 @container(max-width:760px){.rks .rk56-head{grid-template-columns:minmax(0,1fr) 170px}.rks .rk56-group{grid-column:1/-1;padding:16px;border:0;border-bottom:1px solid #ffffff25}.rks .rk56-group dl{grid-template-columns:auto 1fr auto 1fr}.rks .rk56-group .rk56-level{margin-bottom:6px}}
 @container(max-width:500px){.rks .rk56-head{grid-template-columns:minmax(0,1fr) 124px}.rks .rk56-group dl{grid-template-columns:auto 1fr}.rk57-ring{width:106px}.rk57-dial strong{font-size:27px}.rk57-dial span,.rk57-clock b{font-size:10px}.rks .rk56-info{padding:14px 0 14px 14px}.rks .rk56-info h2{font-size:19px}.rk57-legend{display:none}.rks .plan article{padding:12px}.rks .plan button{padding:9px}}
 @container(max-width:315px){.rks .rk56-head{grid-template-columns:1fr}.rks .rk56-info{padding:15px}.rk57-clock{padding-top:0}}
 `}</style>
 <small className="rk57-brand">RACKETON · {coach?'ENTRENADOR':'PLANIFICACIÓN'}</small>
 {error&&<p role="alert" style={{background:"#ffe5e5",color:"#951628",padding:12}}>{error}</p>}{busy&&<p role="status">Actualizando…</p>}
 <fieldset disabled={busy}>
 {onClose&&<button type="button" onClick={()=>{if(discard())onClose()}}>Cerrar editor</button>}
 {!detail&&initialId?<button type="button" onClick={()=>run(()=>open(initialId))}>Recargar ficha</button>:!detail?<><h2>Sesiones</h2>{!busy&&!page.items.length&&!error&&<p>No hay sesiones disponibles.</p>}
 {page.items.map(x=><article key={x.id} className="line"><strong>{x.title}<br/><small>{x.methodology_name} · {x.duration_minutes} min</small></strong>
 <button type="button" className="primary" onClick={()=>run(()=>open(x.id))}>Abrir</button></article>)}
 <button type="button" disabled={!offset} onClick={()=>run(()=>load(offset-12))}>Anterior</button>
 <button type="button" onClick={()=>run(()=>load(offset))}>Actualizar</button>
 <button type="button" disabled={!page.has_more} onClick={()=>run(()=>load(offset+12))}>Siguiente</button></>:<>
 {!initialId&&<button type="button" onClick={()=>{if(discard())void run(()=>load(offset))}}>← Sesiones</button>} {edit?'Borrador editable':'Solo lectura'}
 {!coach&&<button type="button" aria-pressed={court} onClick={()=>setCourt(!court)}>{court?'Volver al editor':'Vista de pista'}</button>}
 <div className="rk56-head">
 <div className="rk56-group">
 <span className="rk56-kicker">{assigned?.level?'Nivel del grupo':'Nivel de la ficha'}</span>
 <div className="rk56-level">{assigned?.level||level||'Sin especificar'}</div>
 <dl><dt>Grupo</dt><dd>{groupTitle||'Sin asignar'}</dd>
 <dt>Edades</dt><dd>{assigned?.ages||'Por definir'}</dd>
 <dt>Alumnos</dt><dd>{assigned?.size??'—'}</dd>
 {assigned?.coachName&&<><dt>Entrenador</dt><dd>{assigned.coachName}</dd></>}
 {assigned?.schedule&&<><dt>Horario</dt><dd>{assigned.schedule}</dd></>}
 {assigned?.court&&<><dt>Pista</dt><dd>{assigned.court}</dd></>}
 </dl></div>
 <div className="rk56-info">
 <span className="rk56-kicker">Semana {detail.structured_data?.week??detail.week??'—'} · {rows.length} {rows.length===1?'ejercicio':'ejercicios'}</span>
 <h2>{detail.title}</h2>
 <div className="rk57-stat"><strong>{used}</strong> de {total} min planificados</div>
 <div className="rk57-legend">{segments.map((t,i)=><span key={i} title={rows[i].exercise_snapshot?.title||rows[i].title}><i style={{background:t.color}}/>{i+1} · {t.to-t.from} min</span>)}</div>
 </div>
 <div className="rk57-clock" role="img" aria-label={used+' minutos planificados de '+total}>
 <div className="rk57-ring" style={{background:ring}}>
 <div className="rk57-dial"><strong>{Math.abs(left)}</strong><span>{left<0?'min de exceso':left===0?'min pendientes':'min libres'}</span></div>
 </div><b>{pct}% {left===0?'· Completa':'planificado'}</b>
 </div></div>
 {typeof objectives==='string'&&<p>{objectives}</p>}
 {Array.isArray(objectives)&&<ul>{objectives.map((o,i)=>typeof o==='string'?<li key={i}>{o}</li>:null)}</ul>}
 {detail.structured_data?<NativeSession item={{...detail}}/>:detail.body&&<details><summary>Ficha original</summary><div style={{whiteSpace:'pre-wrap'}}>{detail.body}</div></details>}
 <div className={'plan '+(edit?'edit':'court')}><div><h3>Secuencia de ejercicios</h3>
 {dirty.length>0&&<p role="status">Hay cambios sin guardar. El tiempo refleja la última versión guardada.</p>}
 {!rows.length&&<article>{edit?'Busca un ejercicio en el banco e indica los minutos para comenzar.':'Sin ejercicios vinculados.'}</article>}
 {rows.map((x,i)=><article key={rev+'-'+i} draggable={edit&&!busy}
 onDragStart={e=>e.dataTransfer.setData('application/x-racketon',String(i))}
 onDragOver={e=>{if(edit)e.preventDefault()}} onDrop={e=>{e.preventDefault();const n=e.dataTransfer.getData('application/x-racketon');if(n)move(Number(n),i)}}>
 <div className="rk57-time"><i style={{background:segments[i].color}}/>MIN {segments[i].from} – {segments[i].to}</div>
 <div className="step"><b style={{borderBottom:'4px solid '+palette[i%5]}}>{i+1}</b><strong>{x.exercise_snapshot?.title||x.title||'Ejercicio'}</strong><em>{x.duration_minutes} min</em></div>
 <div hidden={!edit}>{!coach&&detail.can_edit&&<form onChange={()=>mark(d=>d.includes(i)?d:[...d,i])} onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);save('edit',{p_link:x.link_id,p_duration:Number(f.get('min')),p_adaptation_notes:String(f.get('notes')??'')})}}>
 <div className="fields"><label>Minutos<input name="min" type="number" min={1} max={left+x.duration_minutes} defaultValue={x.duration_minutes} required/></label>
 <label>Adaptación<input name="notes" placeholder="Indica una variante para el grupo" defaultValue={x.adaptation_notes}/></label></div>
 <button className="primary">Guardar</button>
 <button type="button" disabled={!i} onClick={()=>move(i,i-1)}>Subir</button>
 <button type="button" disabled={i===rows.length-1} onClick={()=>move(i,i+1)}>Bajar</button>
 <button className="rk57-remove" type="button" onClick={()=>{if(window.confirm('¿Retirar este ejercicio de la sesión?'))save('remove',{p_link:x.link_id})}}>Retirar</button>
 </form>}</div>{!edit&&<p>{x.adaptation_notes}</p>}</article>)}
 </div>{edit&&<aside><h3>Banco de ejercicios</h3>
 <label>Biblioteca<select style={{width:'100%',padding:9,marginBottom:10}} value={scope} onChange={e=>{setScope(e.target.value);S(0);K(empty);setSearched(false)}}><option value="all">Todas</option><option value="club">Mi club</option><option value="global">RACKETON</option></select></label>
 <form onSubmit={e=>{e.preventDefault();search(0)}}><input placeholder="Nombre del ejercicio" aria-label="Buscar ejercicios" value={query} onChange={e=>{Q(e.target.value);setSearched(false);K(empty);S(0)}}/><button>Buscar</button></form>
 {searched&&!bank.items.length&&<p>Sin resultados. Prueba otra biblioteca o cambia el texto.</p>}
 {bank.items.map(x=>{
 const reason=sessionRestriction(detail,x)
 return <article key={x.id}><small>{x.scope==='club'?'MI CLUB':'RACKETON'} · {x.status==='draft'?'Borrador':'Publicado'}</small>
 <div><strong>{x.title}</strong></div>
 {reason?<p style={{color:'#854000',background:'#fff4dc',padding:10,borderRadius:8}}>{reason}</p>:
 <form className="line" onSubmit={e=>{e.preventDefault();save('add',{p_exercise:x.id,p_duration:Number(new FormData(e.currentTarget).get('min'))})}}>
 <label>Minutos<input type="number" style={{width:95}} name="min" min={1} max={left} required defaultValue={x.duration_minutes||1}/></label>
 <button className="primary" disabled={left<1}>Añadir</button></form>}</article>})}
 {!!start&&<button type="button" onClick={()=>search(start-8)}>Anterior</button>}
 {bank.has_more&&<button type="button" onClick={()=>search(start+8)}>Más ejercicios</button>}</aside>}</div>
 </>}
 </fieldset></section>
}
