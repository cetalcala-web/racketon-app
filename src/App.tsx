import {useCount59} from './Results59'
import {useCounts58} from './Room58'
import Open57,{usePrep60} from './Open57'
import {Agenda54,useGames54,local54,useClock55,upcoming55,time55,label55} from './Agenda54'
import {Panel53,type Nav53} from './Panel53'
import {FriendAlerts51,useFriends51} from './FriendAlerts51'
import {Context31,Inbox31,useMatches31} from './Liga31';
import './Competir24.css'
import {Users as Pair241,UserRound as Single241,ShieldCheck as Shield241,MapPin as Pin24,CalendarDays as Cal24,Clock3 as Clock24,ArrowRight as Arrow24,SlidersHorizontal as Filter24} from 'lucide-react'
import {Wallet17} from './Wallet17'
import Bookings16 from './Bookings16'
import History11 from './History11'
import {Invites08} from './Invites08'
import './PlayerPanel.css';
import PlayerStart from './PlayerStart';
import ClubNavigation from './ClubNavigation';
import Family202 from './Family202';
import GlobalModeration195 from './GlobalModeration195';
import {Messages38} from './PlayerChat185';
import SchoolManager090 from './SchoolManager091';
import {PlayerEnrollments084} from './RankingEnrollments084';
import { useEffect, useState } from 'react';
import { Home, Trophy, CalendarDays, Users, UserRound, LogIn, LogOut, Menu, X, ChartNoAxesColumnIncreasing, ShieldCheck, ArrowRight, MapPin, Wallet, Bell, Dumbbell, CheckCircle2, RotateCcw, Search, Swords, ListChecks, UserPen } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { configured, supabase } from './supabase';
import PlayerSearch from './PlayerSearch';
import { CountrySelect } from './CountrySelect';
import TennisChallenges from './TennisChallenges';
import TennisLeaderboard from './TennisLeaderboard';
import RacketonNationalRanking108 from './RacketonNationalRanking108';
import TennisResults from './TennisResults';
import RacketonDoubles107,{useResults88} from './RacketonDoubles107';
import TennisRatingHistory from './TennisRatingHistory';
import TennisRatingSimulation1091 from './TennisRatingSimulation1091';
import TennisCompetitiveProfile from './TennisCompetitiveProfile';
import {Rating40,lab40} from './Rating40';
import {useLeague37,Badge37} from './Liga31';
import {ClubPortal,PlayerLeagues,Pending35Alert} from './RacketonAccess085';
import ClubRankingsAdmin084 from './ClubRankingsAdmin084';

type Tab = 'Inicio'|'Jugadores'|'Desafíos'|'Rankings'|'Mis ligas'|'Clubes'|'Escuelas'|'Torneos'|'Reservas'|'Perfil';
const tabs: {name:Tab;icon:LucideIcon}[] = [{name:'Inicio',icon:Home},{name:'Jugadores',icon:Users},{name:'Desafíos',icon:Trophy},{name:'Rankings',icon:ChartNoAxesColumnIncreasing},{name:'Mis ligas',icon:Users},{name:'Clubes',icon:ShieldCheck},{name:'Escuelas',icon:Users},{name:'Torneos',icon:Trophy},{name:'Reservas',icon:CalendarDays},{name:'Perfil',icon:UserRound}];
const playerTabs:Tab[]=['Inicio','Jugadores','Desafíos','Rankings','Mis ligas','Torneos','Reservas','Perfil'];
const clubTabs:Tab[]=['Escuelas','Rankings','Torneos','Clubes'];
const roleCards=[
 {id:'player',title:'Jugador',subtitle:'Mi ranking, resultados, historial, torneos, ligas y perfil',icon:'🎾'},
 {id:'club',title:'Club',subtitle:'Escuelas, alumnos, pistas, personal, tienda y administración',icon:'🏟️'},
 {id:'referee',title:'Árbitro',subtitle:'Área profesional de arbitraje · Próximamente',icon:'📋'},
 {id:'federation',title:'Federación',subtitle:'Gestión territorial y federativa · Próximamente',icon:'🏆'}
] as const;
const sections: Record<Tab,{title:string;subtitle:string;icon:LucideIcon;items:string[]}> = {
  Inicio:{title:'Tu pista. Tu comunidad.',subtitle:'La plataforma de los deportes de raqueta.',icon:Home,items:[]},
  Jugadores:{title:'Encuentra jugadores',subtitle:'Conecta con rivales de tu deporte y nivel.',icon:Users,items:['Búsqueda por deporte y nivel','Desafíos entre jugadores','Historial de enfrentamientos']},
  'Desafíos':{title:'Mis desafíos',subtitle:'Gestiona propuestas de partidos amistosos y de ranking.',icon:Trophy,items:[]},
  Rankings:{title:'Rankings y niveles',subtitle:'Consulta clasificaciones y sigue tu progresión.',icon:ChartNoAxesColumnIncreasing,items:['Rating independiente por deporte','Clasificaciones territoriales','Divisiones y estadísticas']},
  'Mis ligas':{title:'Mis ligas privadas',subtitle:'Organiza competiciones entre amigos.',icon:Users,items:[]},
  Escuelas:{title:'Escuelas y entrenamiento',subtitle:'Programas, temporadas y grupos del club.',icon:Users,items:[]},
  Clubes:{title:'Acceso profesional de clubes',subtitle:'Gestiona únicamente los clubes que te hayan autorizado.',icon:ShieldCheck,items:[]},
  Torneos:{title:'Torneos y cuadros',subtitle:'Compite en eventos adaptados a tu nivel.',icon:Trophy,items:['Inscripción a torneos','Cuadros eliminatorios','Fases de grupos y ligas']},
  Reservas:{title:'Reserva tu pista',subtitle:'La disponibilidad de pistas llegará con los clubes colaboradores.',icon:CalendarDays,items:['Instalaciones y pistas','Calendario de disponibilidad','Reservas y confirmaciones']},
  Perfil:{title:'Tu perfil deportivo',subtitle:'Una cuenta, todos tus deportes de raqueta.',icon:UserRound,items:['Perfil personal','Deportes y niveles','Historial deportivo']}
};
type SportLevel = 'Sin evaluar' | 'Iniciación' | 'Intermedio' | 'Avanzado' | 'Competición';
const sportNames = ['Tenis', 'Pádel', 'Pickleball', 'Squash', 'Bádminton'] as const;
type SportName = typeof sportNames[number];
type SportChoice = { enabled: boolean; level: SportLevel };
type SportsState = Record<SportName, SportChoice>;
type PlayerDetails = {
  display_name: string;
  city: string;
  birth_year: string;
  preferred_format: string;
  availability: string;
  sports: SportsState;
};
const defaultSports = (): SportsState => Object.fromEntries(sportNames.map(name => [name, {enabled:false, level:'Sin evaluar'}])) as SportsState;
const emptyDetails = (): PlayerDetails => ({display_name:'', city:'', birth_year:'', preferred_format:'Individual y dobles', availability:'', sports:defaultSports()});
const fieldStyle: React.CSSProperties = {display:'block',width:'100%',boxSizing:'border-box',padding:'12px',border:'1px solid #d8d8dc',borderRadius:9,marginTop:6,background:'#fff',color:'#202027',fontSize:15};

function PlayerProfile({user,mode='personal'}:{user:User;mode?:'personal'|'privacy'}) {
  const [details,setDetails] = useState<PlayerDetails>(emptyDetails);
  const [loading,setLoading] = useState(true);
  const [saving,setSaving] = useState(false);
  const [message,setMessage] = useState('');
  const [saved83,save83]=useState<{visible:boolean;flag:boolean}|null>(null)
  const [discoverable,setDiscoverable] = useState(true);
  const [country,setCountry] = useState('');
  const [rankingSex,setRankingSex] = useState('');
  const [nationality,setNationality] = useState('');
  const [showNationality,setShowNationality] = useState(false);
  const [photoUrl,setPhotoUrl] = useState('');
  const [loadFailed,failed]=useState(false)
  const [retry,reload]=useState(0)
  const [photoBusy,setPhotoBusy] = useState(false);
  useEffect(()=>{
    let active=true;
    async function load(){
      if(!supabase)return;
      setLoading(true);failed(false);setMessage('');
      const {data,error}=await supabase.from('player_details').select('display_name,city,birth_year,preferred_format,availability,sports,photo_url,ranking_sex').eq('user_id',user.id).maybeSingle();
      if(!active)return;
      if(error){failed(true);setLoading(false);return}
      else if(data){
        const savedSports=data.sports && typeof data.sports==='object' ? data.sports as Record<string, Partial<SportChoice>> : {};
        const sports=defaultSports();
        for(const name of sportNames){const saved=savedSports[name];if(saved){sports[name]={enabled:saved.enabled===true,level:(['Sin evaluar','Iniciación','Intermedio','Avanzado','Competición'].includes(String(saved.level))?saved.level:'Sin evaluar') as SportLevel}}}
        setPhotoUrl(typeof data.photo_url==='string'?data.photo_url:'');
        setRankingSex(data.ranking_sex??'');
        setDetails({display_name:data.display_name??'',city:data.city??'',birth_year:data.birth_year==null?'':String(data.birth_year),preferred_format:data.preferred_format??'Individual y dobles',availability:data.availability??'',sports});
      }
      const {data:visibility,error:visibilityError}=await supabase.from('player_discovery_preferences').select('discoverable,country,nationality,show_nationality').eq('user_id',user.id).maybeSingle();
      if(!active)return;
      if(visibilityError)failed(true);
      else {save83(visibility?{visible:visibility.discoverable===true,flag:visibility.show_nationality===true}:null);setDiscoverable(visibility?.discoverable!==false);setCountry(visibility?.country??'');setNationality(visibility?.nationality??'');setShowNationality(visibility?.show_nationality===true);}
      setLoading(false);
    }
    void load().catch(()=>{if(active){failed(true);setLoading(false)}});return()=>{active=false};
  },[user.id,retry]);
  async function uploadPhoto(file:File){
    if(!supabase)return;
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)){setMessage('Selecciona JPG, PNG o WebP.');return;}
    if(file.size>2*1024*1024){setMessage('La fotografía debe ocupar menos de 2 MB.');return;}
    const year=Number(details.birth_year);
    if(!details.birth_year||!Number.isInteger(year)||new Date().getFullYear()-year<19){setMessage('Por ahora, la fotografía pública solo está disponible para mayores de edad con año de nacimiento indicado.');return;}
    if(!discoverable){setMessage('Para publicar tu foto, activa primero la visibilidad en el buscador y guarda tu perfil.');return;}
    setPhotoBusy(true);setMessage('');
    const extension=file.type==='image/png'?'png':file.type==='image/webp'?'webp':'jpg';
    const path=`${user.id}/avatar.${extension}`;
    const {error:uploadError}=await supabase.storage.from('racketon-player-photos').upload(path,file,{upsert:true,contentType:file.type,cacheControl:'60'});
    if(uploadError){setMessage('Error al subir foto: '+uploadError.message);setPhotoBusy(false);return;}
    const url=supabase.storage.from('racketon-player-photos').getPublicUrl(path).data.publicUrl+'?v='+Date.now();
    const {error:saveError}=await supabase.from('player_details').upsert({user_id:user.id,photo_url:url},{onConflict:'user_id'});
    if(saveError){setMessage('Foto subida, pero no se pudo asociar: '+saveError.message);}
    else{setPhotoUrl(url);setMessage('Fotografía actualizada correctamente.');}
    setPhotoBusy(false);
  }
  async function removePhoto(){
    if(!supabase||!photoUrl)return;
    setPhotoBusy(true);setMessage('');
    const {error}=await supabase.from('player_details').update({photo_url:null}).eq('user_id',user.id);
    if(error){setMessage('No se pudo quitar la foto: '+error.message);setPhotoBusy(false);return;}
    await supabase.storage.from('racketon-player-photos').remove([`${user.id}/avatar.jpg`,`${user.id}/avatar.png`,`${user.id}/avatar.webp`]);
    setPhotoUrl('');setMessage('Fotografía eliminada del perfil.');setPhotoBusy(false);
  }
  function change<K extends Exclude<keyof PlayerDetails,'sports'>>(key:K,value:PlayerDetails[K]){setDetails(old=>({...old,[key]:value}));setMessage('')}
  async function save(e:React.FormEvent){
    e.preventDefault()
    if(!supabase||loading||loadFailed||saving)return
    const year=details.birth_year.trim()?Number(details.birth_year):null
    if(mode==='personal'&&!details.display_name.trim()){setMessage('Indica tu nombre visible.');return}
    if(mode==='personal'&&year!==null&&(!Number.isInteger(year)||year<1900||year>new Date().getFullYear())){setMessage('Introduce un año de nacimiento válido.');return}
    setSaving(true);setMessage('')
    let partial=false
    try{
      if(mode==='personal'){
        const {error}=await supabase.from('player_details').upsert({user_id:user.id,display_name:details.display_name.trim(),city:details.city.trim(),birth_year:year,ranking_sex:rankingSex||null},{onConflict:'user_id'}).select('user_id').single()
        if(error)throw error
        partial=true
      }
      const fields=mode==='privacy'?{discoverable,show_nationality:showNationality}:{country:country.trim(),nationality:nationality.trim()}
      const result=await supabase.from('player_discovery_preferences').upsert({user_id:user.id,...fields},{onConflict:'user_id'}).select('user_id,discoverable,show_nationality').single()
      if(result.error)throw result.error
      if(!result.data||result.data.user_id!==user.id)throw Error()
      const current83={visible:result.data.discoverable===true,flag:result.data.show_nationality===true}
      save83(current83)
      if(mode==='privacy'&&(current83.visible!==discoverable||current83.flag!==showNationality))throw Error()
      setMessage('¡Cambios guardados correctamente!')
    }catch{setMessage(partial?'Ficha guardada. No pudimos confirmar el país y la nacionalidad.':'No se pudo confirmar el guardado. Comprueba tu conexión e inténtalo de nuevo.')}
    finally{setSaving(false)}
  }
  if(loadFailed)return <section className="rkt-personal-card"><p role="alert">No hemos podido leer tu ficha completa. La edición está pausada para proteger tus datos.</p><button className="primary" onClick={()=>reload(v=>v+1)}>Reintentar</button></section>
  return <div className="rkt-personal-wrap">
    <style>{'.hero72{background:linear-gradient(112deg,#111b31 35%,#751333);border-radius:18px;padding:22px;display:flex;align-items:center;gap:14px;flex-wrap:wrap;color:white;overflow-wrap:anywhere}.hero72>div{flex:1;min-width:145px}.hero72 b{display:block;font-size:23px;margin:6px 0}.hero72 small{font-weight:700;letter-spacing:1px;color:#ffbdcb}.hero72 span{padding:9px 13px;background:#ffffff20;border-radius:12px;font-size:14px}.hero72 img,.hero72 i{width:62px;height:62px;border-radius:50%;object-fit:cover;display:grid;place-items:center;background:white;color:#aa1032;font-size:23px;font-weight:800;font-style:normal}.rkt-personal-wrap .rkt-personal-email{overflow-wrap:anywhere}.rkt-personal-wrap .rkt-personal-toggles label:has(input:checked){background:#edf8f4;border-radius:12px}'}</style>
    {!loading&&<header className="hero72">
    {photoUrl?<img src={photoUrl} alt=""/>:<i aria-hidden="true">{details.display_name.trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase()||'R'}</i>}
    <div><small>{mode==='privacy'?'PRIVACIDAD · ESTADO GUARDADO':'MI FICHA'}</small><b>{details.display_name.trim()||'Tu nombre o alias'}</b>{[details.city,country].filter(Boolean).join(' · ')}</div>
    <span role="status">{!saved83?'Visibilidad sin confirmar':!saved83.visible?'Oculto en el buscador':!country.trim()||!details.city.trim()||!details.display_name.trim()?'Ficha por completar':'Búsqueda activada'}</span>
    </header>}
    {loading?<div className="rkt-personal-card" style={{padding:28}}>Cargando información...</div>:<form onSubmit={save} className="rkt-personal-form" onChange={e=>{if(!(e.target instanceof HTMLInputElement && e.target.type==="file"))setMessage("Cambios sin guardar")}}>
      {mode==='personal'?<>
      <div className="rkt-personal-card">
        <div className="rkt-personal-card-title"><div><h2>Fotografía de perfil</h2><p>Personaliza cómo te ven otros jugadores en RACKETON.</p></div></div>
        <div className="rkt-personal-photo-row">
          {photoUrl?<img src={photoUrl} alt="Fotografía de perfil" className="rkt-personal-avatar"/>:<div className="rkt-personal-avatar rkt-personal-avatar-empty"><UserRound size={43}/></div>}
          <div className="rkt-personal-photo-info"><strong>Tu imagen en RACKETON</strong><span>JPG, PNG o WebP · Máximo 2 MB. La fotografía pública requiere mayoría de edad y perfil visible.</span><div className="rkt-personal-actions"><label className="rkt-personal-upload">{photoBusy?'Procesando…':photoUrl?'Cambiar fotografía':'Subir fotografía'}<input type="file" accept="image/jpeg,image/png,image/webp" disabled={photoBusy} style={{display:'none'}} onChange={e=>{const f=e.target.files?.[0];if(f)void uploadPhoto(f);e.target.value='';}}/></label>{photoUrl&&<button className="rkt-personal-secondary" type="button" disabled={photoBusy} onClick={()=>void removePhoto()}>Eliminar</button>}</div></div>
        </div>
      </div>
      <div className="rkt-personal-card"><div className="rkt-personal-card-title"><div><h2>Información personal</h2><p>Estos datos identifican tu cuenta y permiten personalizar tu experiencia.</p></div></div>
        <div className="rkt-personal-fields">
          <label>Nombre visible en RACKETON<input maxLength={80} value={details.display_name} onChange={e=>change('display_name',e.target.value)} placeholder="Nombre y apellidos"/></label>
          <label>Localidad<input maxLength={100} value={details.city} onChange={e=>change('city',e.target.value)} placeholder="Tu ciudad"/></label>
          <label>Año de nacimiento<input type="number" min="1900" max={new Date().getFullYear()} value={details.birth_year} onChange={e=>change('birth_year',e.target.value)} placeholder="Año de nacimiento"/></label>
          <label>Sexo<select value={rankingSex} onChange={e=>setRankingSex(e.target.value)}><option value="">Prefiero no indicarlo</option><option value="male">Masculino</option><option value="female">Femenino</option><option value="other">Otro</option></select></label>
          <label>País de residencia<CountrySelect value={country} onChange={setCountry} style={fieldStyle}/></label>
          <label>Nacionalidad (opcional)<CountrySelect value={nationality} onChange={setNationality} style={fieldStyle}/></label>
        </div>
      </div>
      <div className="rkt-personal-card"><div className="rkt-personal-card-title"><div><h2>Mi cuenta</h2><p>Información de acceso a la aplicación.</p></div></div><div className="rkt-personal-email"><span>Correo electrónico de acceso</span><strong>{user.email}</strong><small>Consulta las opciones de acceso en Configuración.</small></div></div>
      <details className="rkt-personal-card"><summary style={{cursor:'pointer',fontWeight:700}}>Mi identificador para Familia</summary><p>Si necesitas vincular tu ficha, comparte este identificador solo con tu padre, madre o tutor legal. Puedes seleccionarlo y copiarlo.</p><code style={{userSelect:'all',overflowWrap:'anywhere'}}>{user.id}</code></details>
      </>:<div className="rkt-personal-card"><div className="rkt-personal-card-title"><div><h2>Privacidad y visibilidad</h2><p>Elige cómo te encuentran otros jugadores. Pulsa Guardar cambios para aplicar tus preferencias.</p></div></div>
        <div className="rkt-personal-toggles"><label><input type="checkbox" disabled={saving} checked={discoverable} onChange={e=>{setDiscoverable(e.target.checked);setMessage("Cambios sin guardar")}}/><span><strong>Permitir que otros jugadores encuentren mi perfil</strong><small>Al desactivarlo y guardar, tu ficha se oculta en las nuevas búsquedas de los siete deportes. Tus partidos y chats anteriores se conservan.</small></span></label><label><input type="checkbox" disabled={saving} checked={showNationality} onChange={e=>{setShowNationality(e.target.checked);setMessage("Cambios sin guardar")}}/><span><strong>Mostrar mi nacionalidad</strong><small>Permite que otros jugadores vean tu nacionalidad en el perfil público.</small></span></label></div>
        <style>{`.privacy83{padding:16px;border:1px solid #d6e0eb;border-radius:16px;background:#f4f7fb;color:#14233b;line-height:1.55;overflow-wrap:anywhere}.privacy83 p{margin:6px 0}.privacy83 button{min-height:44px;background:white;color:#18253d;border:1px solid #adbed1;border-radius:12px;padding:8px 14px;cursor:pointer}.privacy83 button:focus-visible,.rkt-personal-toggles input:focus-visible{outline:3px solid #b51039;outline-offset:3px}`}</style>
        <section className="privacy83" aria-label="Vista previa del buscador">
         <strong>{discoverable?'Qué puede mostrar el buscador':'Perfil oculto al guardar'}</strong>
         {discoverable&&<><p>{[details.display_name.trim()||'Tu alias',details.city,country].filter(Boolean).join(' · ')}</p><p>Según el deporte, también pueden aparecer tu foto, nivel, modalidad y disponibilidad. Evita poner datos de contacto en tu alias o tus horarios.</p></>}
         <p>Tu correo y año de nacimiento no se muestran en las tarjetas del buscador.</p>
         {(!saved83||saved83.visible!==discoverable||saved83.flag!==showNationality)&&<div role="status"><p>Pulsa «Guardar cambios» para aplicar esta selección.</p>
         {saved83&&<button type="button" disabled={saving} onClick={()=>{setDiscoverable(saved83.visible);setShowNationality(saved83.flag);setMessage('')}}>Deshacer cambios</button>}</div>}
        </section>
        {discoverable&&(!country.trim()||!details.city.trim()||!details.display_name.trim())&&<p className="rkt-personal-warning">Para aparecer en el buscador, completa el nombre, la localidad y el país en Datos personales.</p>}
      </div>}
      <div className="rkt-personal-save"><button className="primary" type="submit" disabled={saving}>{saving?'Guardando...':'Guardar cambios'}</button>{message&&<span role="status" style={{color:message.includes('correctamente')?'#137442':'#b42332',fontWeight:650,fontSize:13}}>{message}</span>}</div>
    </form>}
  </div>;
}

// El RPC my_tennis_rating_history_072 devuelve sets como [[juegos_retador,juegos_desafiado], ...].
function formatTennisSets116(raw:unknown, challengerId:string|undefined, currentUserId:string):string {
 let value:unknown=raw;
 if(typeof value==='string'){try{value=JSON.parse(value)}catch{return ''}}
 if(!Array.isArray(value))return '';
 const myFirst=challengerId===currentUserId;
 return value.map((set:unknown)=>{
  if(!Array.isArray(set)||set.length<2)return '';
  const a=Number(set[myFirst?0:1]);const b=Number(set[myFirst?1:0]);
  return Number.isFinite(a)&&Number.isFinite(b)?`${a}-${b}`:'';
 }).filter(Boolean).join(' / ');
}
type PlayerHomeSport = 'Tenis' | 'Pádel' | 'Pickleball' | 'Bádminton' | 'Tenis de mesa' | 'Tenis playa' | 'Squash';
const playSports:string[]=['Tenis','Pádel','Pickleball','Bádminton','Tenis de mesa','Tenis playa','Squash']
const launchSports=playSports as PlayerHomeSport[]
function preferredPlay(id:string,active:string[]){
 try{const saved=localStorage.getItem('rk-play-'+id);if(saved&&active.includes(saved))return saved}catch{}
 return active[0]||'Tenis'
}
function PlayerHome102({nav53,quick,user,onNavigate,onAgenda,onTest,onWallet,onHistory}:{nav53:Nav53;quick:(city:string,level:number,sport:string)=>void;onWallet:()=>void;onHistory:(sport:PlayerHomeSport)=>void;user:User;onTest:(game:string)=>void;onNavigate:(tab:Tab)=>void;onAgenda:(date?:string)=>void}){
 const [expanded53,X53]=useState(false)
 const [play,setPlay]=useState('Tenis')
 function pickPlay(x:string){
 setPlay(x)
 if(launchSports.includes(x as PlayerHomeSport))setSport(x as PlayerHomeSport)
 try{localStorage.setItem('rk-play-'+user.id,x)}catch{}
 }
 const [sport,setSport]=useState<PlayerHomeSport>('Tenis');
 const [rating,setRating]=useState<{rating:number;status:string;matches_played:number}|null>(null);
 const [otherRatings,setOtherRatings]=useState<Record<string,{rating:number;status:string;matches_played:number}>>({});
 const [name,setName]=useState('');
 const [city,setCity]=useState('');
 const [homePhoto,setHomePhoto]=useState('');
 const [enabled,setEnabled]=useState<Record<string,boolean>>({});
 const [missing,setMissing]=useState(false)
 const [again,setAgain]=useState(0)
 const [weekly,setWeekly]=useState<number|null>(null)
 const [form,setForm]=useState<{before:number;after:number;won:boolean}[]>([])
 const [pending,setPending]=useState<number|null>(null);
 const [recent,setRecent]=useState<{opponent_name:string;won:boolean;rating_delta:number;played_at:string;score:string;venue:string}[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState('');
 useEffect(()=>{
  let active=true;
  async function load(){
   if(!supabase)return;
   setLoading(true);setError('');
   const client=supabase;
   const [profileResult,ratingResult,incomingResult,historyResult,otherResult,extraResult]=await Promise.all([
    client.from('player_details').select('display_name,sports,photo_url,city').eq('user_id',user.id).maybeSingle(),
    client.from('tennis_ratings').select('rating,status,matches_played').eq('user_id',user.id).maybeSingle(),
    client.from('tennis_challenges').select('id',{count:'exact',head:true}).eq('challenged_id',user.id).eq('status','pending'),
    client.rpc('my_tennis_rating_history_072'),
    client.from('racket_sport_ratings').select('sport,rating,status,matches_played').eq('user_id',user.id),client.rpc('rk_levels07')
   ]);
   if(!active)return;
   if(profileResult.error||ratingResult.error||otherResult.error||!profileResult.data?.display_name?.trim()){
    setMissing(true);setLoading(false);return
   }
   setMissing(false)
   const details=profileResult.data;
   setName(typeof details?.display_name==='string'?details.display_name:'');
   setCity(typeof details?.city==='string'?details.city:'');
   const sports=details?.sports as Record<string,{enabled?:boolean}>|null|undefined;
   const activeGames=playSports.filter(x=>sports?.[x]?.enabled)
   const preferred=preferredPlay(user.id,activeGames.length?activeGames:playSports)
   setPlay(preferred)
   setSport(launchSports.find(x=>x===preferred)||launchSports.find(x=>sports?.[x]?.enabled)||'Tenis')
   setEnabled(Object.fromEntries(playSports.map(x=>[x,sports?.[x]?.enabled===true])));
   if(ratingResult.error)setError('No se pudo cargar el rating de tenis.');
   setRating(ratingResult.data?{rating:Number(ratingResult.data.rating),status:String(ratingResult.data.status),matches_played:Number(ratingResult.data.matches_played)}:null);
   if(extraResult.error)setError('No se pudieron leer los cuatro niveles nuevos. Comprueba la instalación de RACKETON 07.')
   if(!otherResult.error)setOtherRatings(Object.fromEntries([...(otherResult.data??[]),...(extraResult.data??[])].map((x:{sport:string;rating:number;status:string;matches_played:number})=>[x.sport,{rating:Number(x.rating),status:x.status,matches_played:Number(x.matches_played)}])));
   if(incomingResult.error)setError('No se pudieron consultar todos los desafíos.');
   setHomePhoto(typeof profileResult.data?.photo_url==='string'?profileResult.data.photo_url:'');
   setPending(incomingResult.error?null:incomingResult.count??0);
   if(historyResult.error)setError('Algunos datos del historial no están disponibles.');
   const rows:Record<string,unknown>[]=Array.isArray(historyResult.data)?historyResult.data.slice():[]
   const stamp=(r:Record<string,unknown>)=>Date.parse(String(r.played_at))
   rows.sort((a,b)=>stamp(b)-stamp(a))
   const monday=new Date();monday.setHours(0,0,0,0);monday.setDate(monday.getDate()-(monday.getDay()+6)%7)
   if(!historyResult.error)setWeekly(rows.filter(x=>stamp(x)>=monday.getTime()&&stamp(x)<=Date.now()).length)
   setForm(rows.slice(0,10).reverse().map(x=>({before:Number(x.rating_before??NaN),after:Number(x.rating_after??NaN),won:x.won===true})))
   const recentRows=rows.slice(0,4)
   // La consulta histórica ya trae el marcador real en `sets`. Consultamos el retador
   // para mostrar los juegos desde la perspectiva del usuario conectado.
   const ids=recentRows.map(x=>String(x.challenge_id??'')).filter(Boolean);
   const challengeLookup=ids.length?await client.from('tennis_challenges').select('id,challenger_id').in('id',ids):null;
   if(!active)return;
   const challengerById=new Map<string,string>((challengeLookup?.data??[]).map((c:{id:string;challenger_id:string})=>[c.id,c.challenger_id]));
   setRecent(recentRows.map(x=>{const firstText=(...values:unknown[])=>values.find(v=>typeof v==='string'&&v.trim().length>0) as string|undefined;
    const challenger=challengerById.get(String(x.challenge_id??''));
    const score=challenger?formatTennisSets116(x.sets,challenger,user.id):'';
    return {opponent_name:String(x.opponent_name??''),won:x.won===true,rating_delta:Number(x.rating_delta??NaN),played_at:String(x.played_at??''),score:score||(!challenger&&Array.isArray(x.sets)?'Marcador disponible en resultados':firstText(x.score,x.match_score,x.final_score,x.result_score,x.sets_score)??''),venue:firstText(x.venue_name,x.club_name,x.facility_name,x.location_name,x.venue,x.club)??''};
   }));
   setLoading(false);
  }
  void load().catch(()=>{if(active){setMissing(true);setLoading(false)}});return()=>{active=false};
 },[user.id,again]);
 const selectedEnabled=enabled[sport]===true;
 const activeRating=sport==='Tenis'?rating:otherRatings[sport]??null;
 const count=form.length, wins=form.filter(x=>x.won).length
 const percent=count?Math.round(100*wins/count):0
 const points=form.length?[form[0].before,...form.map(x=>x.after)].filter(Number.isFinite):[]
 const low=Math.min(...points), span=Math.max(...points)-low
 const curve=points.map((v,i)=>[4+292*i/Math.max(1,points.length-1),span?60-52*(v-low)/span:34].join(',')).join(' ')
 const fmt=(n:number)=>n.toLocaleString('es-ES',{maximumFractionDigits:2,minimumFractionDigits:1})
 const date=(v:string)=>new Date(v).toLocaleDateString('es-ES',{day:'numeric',month:'short'})
 const myGames=playSports.filter(x=>enabled[x])
 const options=myGames.length?myGames:playSports
 const playLevel=play==='Tenis'?rating?.rating:launchSports.includes(play as PlayerHomeSport)?otherRatings[play]?.rating:undefined
 const tennis=sport==='Tenis'
 const actions:[string,LucideIcon,()=>void][]=[
  ['Mis ligas',Trophy,()=>onNavigate('Mis ligas')],['Mis desafíos',Swords,()=>onNavigate('Desafíos')],
  ['Reservar pista',MapPin,()=>onNavigate('Reservas')],['Competiciones',Trophy,()=>onNavigate('Torneos')]]
 if(loading)return <p role="status">Cargando tu panel…</p>
 if(lab40&&!expanded53)return <><Panel53 nav={nav53} name={name} city={city} photo={homePhoto} play={play} pick={pickPlay} quick={(n,x)=>quick(city,n,x)} agenda={<PlayerAgenda121 userId={user.id} compact={onAgenda}/>}/>
 {missing?<button type="button" className="outline" onClick={()=>onNavigate('Perfil')}>Revisar mi ficha deportiva</button>:<button type="button" className="outline" onClick={()=>{X53(true);window.scrollTo(0,0)}}>Ver panel anterior y retos semanales →</button>}</>
 if(missing)return <div className="rkt-personal-card"><h2>Comprueba tu ficha</h2><p role="alert">No se han podido verificar todos tus datos. Si ya tenías nivel, comprueba la cuenta y no repitas el test.</p><button className="primary" onClick={()=>setAgain(v=>v+1)}>Reintentar</button> <button className="outline" onClick={()=>onNavigate('Perfil')}>Consultar mi cuenta</button></div>
 return <section className="r31">
 {lab40&&<button type="button" onClick={()=>X53(false)}>← Volver a Mi panel</button>}
 {error&&<p role="status">{error}</p>}
 {options.length>1&&<div role="group" aria-label="Elige deporte para jugar" style={{display:'flex',flexWrap:'wrap',gap:6}}>{options.map(x=><button type="button" key={x} aria-pressed={x===play} onClick={()=>pickPlay(x)} style={{cursor:'pointer',minHeight:44,borderRadius:24,border:'1px solid #dfe2e9',padding:'8px 15px',background:x===play?'#10192f':'white',color:x===play?'white':'#10192f',fontWeight:700}}>{x==='Tenis de mesa'?'Ping pong':x}</button>)}</div>}
 <button type="button" onClick={()=>quick(city,Number(playLevel)||0,play)} style={{width:'100%',display:'flex',gap:14,alignItems:'center',textAlign:'left',padding:'16px 20px',border:0,borderRadius:16,background:'linear-gradient(115deg,#ab0026,#e3193f)',color:'white',cursor:'pointer'}}>
 <Search size={23}/><span style={{flex:1}}><strong style={{display:'block',fontSize:20}}>Quiero jugar · {play}</strong><span style={{fontSize:13}}>Buscar rivales{city?' en '+city:''}{playLevel?' de mi nivel':''}</span></span><ArrowRight size={22}/></button>
 <div className="r31-top">
 <article className="r31-pass">
 <svg className="r31-court" viewBox="0 0 200 400" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="2" y="2" width="196" height="396"/><path d="M25 2V398M175 2V398M2 200H198M25 95H175M25 305H175M100 95V305"/></svg>
 <div className="r31-line"><small>RACKET<span>ON</span>　/　JUGADOR</small><button onClick={()=>onNavigate('Perfil')} aria-label="Editar mis datos"><UserPen size={17}/> Editar</button></div>
 <div className="r31-id">{homePhoto?<img src={homePhoto} alt="Mi foto"/>:<b>{name.trim().split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase()||<UserRound/>}</b>}<div><h2>{name||'Jugador RACKETON'}</h2><p>{city||'Mi ficha deportiva'}</p></div></div>
 <div className="r31-line"><small>RANKING RACKETON</small><button onClick={()=>onTest('')}>Mis tests y niveles <ArrowRight size={14}/></button></div>
 <div className="r31-sports" style={{gridTemplateColumns:"repeat(auto-fit,minmax(min(120px,100%),1fr))"}}>{launchSports.filter(x=>!myGames.length||enabled[x]||otherRatings[x]||(x==="Tenis"&&rating)).map(x=>{
 const level=x==='Tenis'?rating:otherRatings[x]
 return <button key={x} aria-pressed={x===sport} onClick={()=>{if(!level?.rating){onTest(x);return}if(options.includes(x))pickPlay(x);else setSport(x)}}>{x}<strong>{level?.rating?fmt(level.rating):'—'}</strong><em>{level?.rating?(level.status==='provisional'?'Provisional':'Nivel'):enabled[x]?'Abrir test →':'Activar →'}</em></button>
 })}</div>
 <div className="r31-foot"><button onClick={onWallet}><Wallet size={16}/> Monedero</button><span>Racketitos</span><em>Próximamente</em></div>
 </article>
 <PlayerAgenda121 userId={user.id} compact={onAgenda}/>
 </div>
 <div className="r31-actions">{actions.map(([label,Icon,act])=><button key={label} onClick={act}><Icon size={20}/><span>{label}</span></button>)}</div>
 <div className="r31-grid">
 <article><div className="r31-line"><h3>Mi actividad</h3><small>{sport}</small></div>
 <div className="r31-stats"><div><strong>{activeRating&&Number.isFinite(activeRating.matches_played)?activeRating.matches_played:'—'}</strong>Partidos de ranking</div>
 {tennis&&count>0&&<><div><strong>{wins} / {count-wins}</strong>Victorias / derrotas</div><div><strong>{percent} %</strong>Victorias</div></>}</div>
 {tennis&&points.length>1?<><svg className="r31-plot" viewBox="0 0 300 68" role="img" aria-label={'Evolución del nivel desde '+fmt(points[0])+' hasta '+fmt(points[points.length-1])}><path d="M0 9H300M0 34H300M0 60H300" stroke="#e6e9ef" strokeDasharray="3 4"/><polyline points={curve} stroke="#c81036" strokeWidth="2.8" fill="none" strokeLinejoin="round"/><circle cx={296} cy={curve.split(' ').pop()?.split(',')[1]} r="4" fill="#c81036"/></svg><p>Balance y evolución · últimos {count} partidos del historial</p></>:<p>{tennis?'La evolución aparecerá cuando haya resultados confirmados.':'Consulta los resultados confirmados de este deporte.'}</p>}
 <button className="r31-link" onClick={()=>onHistory(sport)}>Ver historial · {sport} <ArrowRight size={16}/></button> <button className="r31-link" onClick={()=>onTest(sport)}>{activeRating?'Ver mi perfil deportivo':!selectedEnabled?'Activar '+sport+' y hacer el test':'Consultar mi test de '+sport} <ArrowRight size={16}/></button>
 </article>
 <article><div className="r31-line"><h3>Retos de la semana</h3><Trophy size={21}/></div>
 <p>Tenis · Del lunes al domingo</p>
 {[1,3].map(goal=><div className="r31-goal" key={goal}><div className="r31-line"><b>{goal===1?'Jugar un partido':'Jugar tres partidos'}</b><b>{weekly===null?'—':Math.min(goal,weekly)+' / '+goal}</b></div>{weekly!==null&&<progress value={Math.min(goal,weekly)} max={goal}/>}</div>)}
 <p>Partidos de tu historial de tenis. Premios en Racketitos próximamente.</p>
 <button className="r31-link" onClick={()=>onNavigate('Desafíos')}>Desafíos recibidos · {pending??'—'} <ArrowRight size={16}/></button>
 </article>
 </div>
 <article><div className="r31-line"><h3>Últimos resultados · Tenis</h3><button className="r31-link" onClick={()=>onHistory('Tenis')}>Historial <ArrowRight size={15}/></button></div>
 {recent.length?recent.map((r,i)=><div className="r31-result" key={i}><b data-win={r.won}>{r.won?'V':'D'}</b><div><strong>{r.opponent_name||'Rival'}</strong><p>{Number.isFinite(Date.parse(r.played_at))?date(r.played_at):''} {r.venue}</p></div><b>{r.score}</b><strong>{Number.isFinite(r.rating_delta)?(r.rating_delta>0?'+':'')+fmt(r.rating_delta):'—'}</strong></div>):<p>{weekly===null?'Historial no disponible.':'Aquí verás el marcador y el cambio de nivel de cada partido confirmado.'}</p>}
 </article></section>
}

type PlayerArea = 'Inicio'|'Competir'|'Clasificaciones'|'Reservas';
const playerArchitecture: {name:PlayerArea;children:string[]}[] = [
 {name:'Inicio',children:['Mi panel','Mis datos','Mi agenda','Avisos','Mensajes']},
 {name:'Competir',children:['Explorar competiciones','Mis ligas','Mis competiciones',...(lab40?['Partidos abiertos']:[]),'Buscar jugadores','Desafíos']},
 {name:'Clasificaciones',children:['Clasificaciones RACKETON','Mi rating','Historial']},
 {name:'Reservas',children:['Buscar pistas','Mis reservas','Mis clubes']}
];
const navCard:React.CSSProperties={background:'#fff',border:'1px solid #e2e8f0',borderRadius:14,padding:22,marginTop:18};

function PlayerAccountSettings119({user}:{user:User}){
 const [newPassword,setNewPassword]=useState('');
 const [confirmPassword,setConfirmPassword]=useState('');
 const [showPassword,setShowPassword]=useState(false);
 const [newEmail,setNewEmail]=useState('');
 const [busy,setBusy]=useState(false);
 const [notice,setNotice]=useState('');
 const [noticeError,setNoticeError]=useState(false);
 const initialPreferences=(user.user_metadata?.racketon_notifications??{}) as Record<string,unknown>;
 const [challengeNotices,setChallengeNotices]=useState(initialPreferences.challenges!==false);
 const [competitionNotices,setCompetitionNotices]=useState(initialPreferences.competitions!==false);
 const [newsNotices,setNewsNotices]=useState(initialPreferences.news===true);
 async function updatePassword(e:React.FormEvent){
  e.preventDefault();if(!supabase)return;
  if(newPassword.length<8){setNoticeError(true);setNotice('La contraseña debe tener al menos 8 caracteres.');return;}
  if(newPassword!==confirmPassword){setNoticeError(true);setNotice('Las contraseñas no coinciden.');return;}
  setBusy(true);setNotice('');
  const {error}=await supabase.auth.updateUser({password:newPassword});
  setBusy(false);setNoticeError(!!error);
  setNotice(error?'No se pudo cambiar la contraseña: '+error.message:'Contraseña actualizada correctamente.');
  if(!error){setNewPassword('');setConfirmPassword('');}
 }
 async function updateEmail(e:React.FormEvent){
  e.preventDefault();if(!supabase)return;
  const email=newEmail.trim();
  if(!email||email.toLowerCase()===user.email?.toLowerCase()){setNoticeError(true);setNotice('Introduce una dirección de correo diferente.');return;}
  setBusy(true);setNotice('');
  const {error}=await supabase.auth.updateUser({email});
  setBusy(false);setNoticeError(!!error);
  setNotice(error?'No se pudo solicitar el cambio: '+error.message:'Solicitud enviada. Revisa los correos de confirmación necesarios antes de que cambie tu dirección.');
  if(!error)setNewEmail('');
 }
 async function savePreferences(){
  if(!supabase)return;
  setBusy(true);setNotice('');
  const existing=user.user_metadata?.racketon_notifications??{};
  const {error}=await supabase.auth.updateUser({data:{racketon_notifications:{...existing,challenges:challengeNotices,competitions:competitionNotices,news:newsNotices}}});
  setBusy(false);setNoticeError(!!error);
  setNotice(error?'No se pudieron guardar las preferencias: '+error.message:'Preferencias guardadas correctamente.');
 }
 return <div className="rkt-personal-wrap">
  <div className="rkt-personal-account"><div className="rkt-personal-account-icon"><ShieldCheck size={21}/></div><div><strong>Seguridad de tu cuenta</strong><span>{user.email}</span></div><span className="rkt-personal-account-state">Cuenta activa</span></div>
  <div className="rkt-personal-card"><div className="rkt-personal-card-title"><div><h2>Correo electrónico</h2><p>Tu dirección de acceso es privada y nunca aparece en las búsquedas.</p></div></div>
   <form className="rkt-settings-form" onSubmit={updateEmail}><label>Correo actual<input type="email" value={user.email??''} readOnly aria-label="Correo electrónico actual"/></label><label>Nuevo correo electrónico<input type="email" required autoComplete="email" value={newEmail} onChange={e=>setNewEmail(e.target.value)} placeholder="nuevo@correo.com"/></label><button className="primary" type="submit" disabled={busy}>Solicitar cambio de correo</button><p className="rkt-settings-help">Por seguridad, Supabase puede solicitar confirmación por correo antes de aplicar el cambio.</p></form>
  </div>
  <div className="rkt-personal-card"><div className="rkt-personal-card-title"><div><h2>Cambiar contraseña</h2><p>Actualiza la contraseña con la que accedes a RACKETON.</p></div></div>
   <form className="rkt-settings-form" onSubmit={updatePassword}><label>Nueva contraseña<input type={showPassword?'text':'password'} minLength={8} required autoComplete="new-password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} placeholder="Mínimo 8 caracteres"/></label><label>Repetir nueva contraseña<input type={showPassword?'text':'password'} minLength={8} required autoComplete="new-password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} placeholder="Repite tu contraseña"/></label><label className="rkt-settings-checkbox"><input type="checkbox" checked={showPassword} onChange={e=>setShowPassword(e.target.checked)}/> Mostrar contraseñas</label><button className="primary" type="submit" disabled={busy}>Actualizar contraseña</button></form>
  </div>
  <div className="rkt-personal-card"><div className="rkt-personal-card-title"><div><h2>Preferencias de comunicaciones</h2><p>Guarda qué comunicaciones deseas recibir. La entrega automática de avisos se activará cuando esté disponible el sistema de notificaciones.</p></div></div>
   <div className="rkt-personal-toggles"><label><input type="checkbox" checked={challengeNotices} onChange={e=>setChallengeNotices(e.target.checked)}/><span><strong>Desafíos y resultados</strong><small>Solicitudes de partidos, confirmaciones y resultados pendientes.</small></span></label><label><input type="checkbox" checked={competitionNotices} onChange={e=>setCompetitionNotices(e.target.checked)}/><span><strong>Competiciones y reservas</strong><small>Información sobre tus inscripciones y actividades.</small></span></label><label><input type="checkbox" checked={newsNotices} onChange={e=>setNewsNotices(e.target.checked)}/><span><strong>Novedades de RACKETON</strong><small>Noticias y comunicaciones generales, desactivadas por defecto.</small></span></label></div>
   <div className="rkt-settings-footer"><button className="primary" type="button" disabled={busy} onClick={()=>void savePreferences()}>Guardar preferencias</button></div>
  </div>
  {notice&&<div role="status" className={'rkt-settings-notice '+(noticeError?'error':'success')}>{notice}</div>}
 </div>;
}

type TrainingConfig122={sport:string;level:string;days:number;duration:number;goal:string;weekdays:number[];equipment:string[];start_date?:string};
const trainingDefault122:TrainingConfig122={sport:'Tenis',level:'Intermedio',days:3,duration:30,goal:'Preparación general',weekdays:[1,3,5],equipment:['Peso corporal']};
type TrainingExercise122={name:string;sets:number;reps:string;rest:number;tip:string};
type TrainingSession122={name:string;category:string;exercises:TrainingExercise122[]};
function TrainingPlanner122({userId}:{userId:string}){
 const [config,setConfig]=useState<TrainingConfig122>(trainingDefault122);
 const [draft,setDraft]=useState<TrainingConfig122>(trainingDefault122);
 const [ready,setReady]=useState(false);
 const [busy,setBusy]=useState(true);
 const [msg,setMsg]=useState('');
 const [activeDay,setActiveDay]=useState<number|null>(null);
 const [completed,setCompleted]=useState<Record<string,boolean>>({});
 const [doneSets,setDoneSets]=useState<Record<string,boolean>>({});
 const [seconds,setSeconds]=useState(0);
 useEffect(()=>{let alive=true;async function load(){if(!supabase){setMsg('Supabase no está disponible.');setBusy(false);return;}const r=await supabase.from('player_training_settings').select('sport,level,days,duration,goal,weekdays,equipment,start_date').eq('user_id',userId).maybeSingle();if(!alive)return;if(r.error){setMsg('Para guardar tu plan, instala primero el SQL de RACKETON Training: '+r.error.message)}else if(r.data){const c={...trainingDefault122,...r.data,weekdays:Array.isArray(r.data.weekdays)?r.data.weekdays:trainingDefault122.weekdays,equipment:Array.isArray(r.data.equipment)?r.data.equipment:trainingDefault122.equipment} as TrainingConfig122;setConfig(c);setDraft(c);setReady(true)}setBusy(false)}void load();return()=>{alive=false}},[userId]);
 const save=async()=>{if(!supabase)return;if(draft.weekdays.length!==draft.days){setMsg('Selecciona exactamente '+draft.days+' días.');return;}setBusy(true);const savedConfig={...draft,start_date:config.start_date||trainingDate126(trainingMonday126(new Date()))};const r=await supabase.from('player_training_settings').upsert({user_id:userId,...savedConfig,updated_at:new Date().toISOString()},{onConflict:'user_id'});setBusy(false);if(r.error){setMsg('No se pudo guardar: '+r.error.message)}else{setConfig(savedConfig);setReady(true);setMsg('Plan guardado: tus sesiones ya aparecen en el calendario de la temporada.');window.dispatchEvent(new Event('racketon-training-saved'))}};
 const updateDays=(n:number)=>{setDraft(v=>({...v,days:n,weekdays:v.weekdays.slice(0,n)}))};
 const materials=['Peso corporal','Bandas elásticas','Mancuernas','Kettlebell','Esterilla','Banco','Gimnasio completo','Máquinas de cardio'];
 const [yearWeek,setYearWeek]=useState(1);
 const [openedDate,setOpenedDate]=useState<string|null>(null);
 useEffect(()=>{const open=(ev:Event)=>{const detail=(ev as CustomEvent<{week:number;day:number;date:string}>).detail;if(!detail)return;setYearWeek(Math.max(1,Math.min(52,detail.week)));setActiveDay(detail.day);setOpenedDate(detail.date);setDoneSets({});setSeconds(0)};window.addEventListener('racketon-open-training',open);return()=>window.removeEventListener('racketon-open-training',open)},[]);
 const exercisePool124:{category:string;name:string;sets:number;reps:string;rest:number;tip:string;gear:string[]}[]=[
  {category:'Fuerza',name:'Sentadilla controlada',sets:3,reps:'10–12',rest:60,tip:'Rodillas alineadas y tronco estable.',gear:[]},
  {category:'Fuerza',name:'Zancada atrás',sets:3,reps:'8 por pierna',rest:60,tip:'Controla la bajada y el equilibrio.',gear:[]},
  {category:'Fuerza',name:'Puente de glúteos',sets:3,reps:'12–15',rest:45,tip:'Aprieta glúteos sin arquear la espalda.',gear:[]},
  {category:'Fuerza',name:'Sentadilla isométrica en pared',sets:3,reps:'25 segundos',rest:45,tip:'Mantén una postura cómoda y estable.',gear:[]},
  {category:'Fuerza',name:'Elevaciones de gemelos',sets:3,reps:'15',rest:40,tip:'Sube y baja de forma controlada.',gear:[]},
  {category:'Fuerza',name:'Flexiones inclinadas',sets:3,reps:'8–12',rest:60,tip:'Utiliza un apoyo estable y evita arquear la espalda.',gear:[]},
  {category:'Fuerza',name:'Plancha frontal',sets:3,reps:'25–35 segundos',rest:45,tip:'Mantén abdomen firme y respira.',gear:[]},
  {category:'Fuerza',name:'Plancha lateral',sets:2,reps:'20 segundos por lado',rest:45,tip:'Alinea hombros, caderas y pies.',gear:[]},
  {category:'Fuerza',name:'Sentadilla goblet',sets:3,reps:'10',rest:75,tip:'Sujeta la mancuerna cerca del pecho; empieza con poca carga.',gear:['Mancuernas']},
  {category:'Fuerza',name:'Peso muerto rumano con mancuernas',sets:3,reps:'10',rest:75,tip:'Bisagra de cadera, espalda neutra y carga próxima al cuerpo.',gear:['Mancuernas']},
  {category:'Fuerza',name:'Remo con mancuernas',sets:3,reps:'10 por lado',rest:60,tip:'Controla la escápula y evita girar el tronco.',gear:['Mancuernas']},
  {category:'Fuerza',name:'Paseo del granjero',sets:3,reps:'30 segundos',rest:60,tip:'Camina erguido sin inclinarte.',gear:['Mancuernas']},
  {category:'Fuerza',name:'Sentadilla con kettlebell',sets:3,reps:'10',rest:75,tip:'Controla el recorrido y la postura.',gear:['Kettlebell']},
  {category:'Fuerza',name:'Peso muerto con kettlebell',sets:3,reps:'10',rest:75,tip:'Inicia el movimiento desde la cadera.',gear:['Kettlebell']},
  {category:'Fuerza',name:'Remo con banda',sets:3,reps:'12',rest:45,tip:'Ancla la banda de forma segura y controla el retorno.',gear:['Bandas elásticas']},
  {category:'Fuerza',name:'Pallof press con banda',sets:3,reps:'10 por lado',rest:45,tip:'Evita la rotación del tronco.',gear:['Bandas elásticas']},
  {category:'Fuerza',name:'Prensa de piernas',sets:3,reps:'12',rest:75,tip:'Recorrido controlado, sin bloquear rodillas.',gear:['Gimnasio completo']},
  {category:'Fuerza',name:'Jalón al pecho',sets:3,reps:'12',rest:60,tip:'Lleva los codos hacia abajo sin balancearte.',gear:['Gimnasio completo']},
  {category:'Resistencia',name:'Caminata rápida',sets:1,reps:'20 minutos',rest:0,tip:'Ritmo que permita mantener una conversación.',gear:[]},
  {category:'Resistencia',name:'Carrera continua suave',sets:1,reps:'18 minutos',rest:0,tip:'Reduce a caminata si no puedes mantener un ritmo cómodo.',gear:[]},
  {category:'Resistencia',name:'Intervalos caminar y correr',sets:5,reps:'2 minutos suaves',rest:60,tip:'Alterna carrera cómoda y caminata de recuperación.',gear:[]},
  {category:'Resistencia',name:'Bicicleta estática',sets:1,reps:'20 minutos',rest:0,tip:'Pedalea con intensidad cómoda y constante.',gear:['Máquinas de cardio']},
  {category:'Resistencia',name:'Elíptica',sets:1,reps:'20 minutos',rest:0,tip:'Mantén una cadencia suave y estable.',gear:['Máquinas de cardio']},
  {category:'Agilidad',name:'Pasos laterales',sets:3,reps:'20 segundos',rest:50,tip:'Frena con control y evita cruzar los pies.',gear:[]},
  {category:'Agilidad',name:'Desplazamiento en V',sets:3,reps:'20 segundos',rest:60,tip:'Cambia de dirección con pasos cortos.',gear:[]},
  {category:'Agilidad',name:'Arranques de 5 metros',sets:4,reps:'1 salida',rest:60,tip:'Acelera de forma progresiva y frena con espacio.',gear:[]},
  {category:'Agilidad',name:'Split step y desplazamiento',sets:3,reps:'8 por lado',rest:50,tip:'Aterriza suave y sal hacia el lado indicado.',gear:[]},
  {category:'Movilidad',name:'Movilidad de tobillos',sets:2,reps:'10 por lado',rest:20,tip:'Talón apoyado y movimiento sin dolor.',gear:[]},
  {category:'Movilidad',name:'Rotaciones torácicas',sets:2,reps:'8 por lado',rest:20,tip:'Gira desde la espalda alta.',gear:[]},
  {category:'Movilidad',name:'Movilidad de cadera',sets:2,reps:'8 por lado',rest:20,tip:'Movimiento lento y sin forzar.',gear:[]},
  {category:'Movilidad',name:'Equilibrio monopodal',sets:3,reps:'25 segundos por pierna',rest:30,tip:'Apóyate si necesitas estabilidad.',gear:[]},
  {category:'Movilidad',name:'Retracción escapular',sets:2,reps:'12',rest:30,tip:'Acerca las escápulas sin subir hombros.',gear:[]},
  {category:'Movilidad',name:'Rotación externa con banda',sets:2,reps:'12 por brazo',rest:30,tip:'Codo cerca del tronco y resistencia ligera.',gear:['Bandas elásticas']},
  {category:'Recuperación',name:'Caminata de recuperación',sets:1,reps:'15 minutos',rest:0,tip:'Ritmo muy cómodo.',gear:[]},
  {category:'Recuperación',name:'Respiración diafragmática',sets:2,reps:'2 minutos',rest:20,tip:'Respira lento, sin retener el aire.',gear:[]},
  {category:'Recuperación',name:'Movilidad general suave',sets:2,reps:'8 por articulación',rest:20,tip:'Sin rebotes ni dolor.',gear:[]}
 ];
 const available124=(gear:string[])=>gear.length===0||gear.every(g=>config.equipment.includes(g)||config.equipment.includes('Gimnasio completo')&&['Mancuernas','Bandas elásticas','Kettlebell'].includes(g));
 const makeSession124=(_day:number,index:number):TrainingSession122=>{
  const block=Math.floor((yearWeek-1)/4),phase=(yearWeek-1)%4;
  const categories=['Fuerza','Resistencia','Movilidad','Agilidad','Fuerza','Recuperación'];
  const priority=config.goal==='Fuerza'?'Fuerza':config.goal==='Resistencia'?'Resistencia':config.goal==='Movilidad'?'Movilidad':null;
  const category=priority&&index===0?priority:categories[(index+block+(config.sport==='Pádel'?1:0))%categories.length];
  const pool=exercisePool124.filter(e=>e.category===category&&available124(e.gear));
  const desired=category==='Resistencia'||category==='Recuperación'?2:Math.max(3,Math.min(5,Math.round(config.duration/10)+1));
  const chosen=Array.from({length:Math.min(desired,pool.length)},(_,j)=>pool[(block*3+phase+j*2+index)%pool.length]);
  const exercises=chosen.map(ex=>({name:ex.name,sets:phase===3?Math.max(1,ex.sets-1):phase===2&&config.level!=='Iniciación'&&ex.sets>1?ex.sets+1:ex.sets,reps:ex.reps,rest:ex.rest,tip:ex.tip}));
  return {name:category+' · '+(block+1)+'.'+(phase+1),category,exercises};
 };
 const week=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
 const plan=config.weekdays.map((d,i)=>({day:d,session:makeSession124(d,i)})).sort((a,b)=>a.day-b.day);
 const chosen=plan.find(p=>p.day===activeDay);
 const dateFor=(day:number)=>{const base=config.start_date?new Date(config.start_date+'T12:00:00'):trainingMonday126(new Date());base.setDate(base.getDate()+(yearWeek-1)*7+day);return trainingDate126(base)};
 const finish=async()=>{if(!chosen||!supabase)return;const day=openedDate||dateFor(chosen.day);const key=day+':'+chosen.session.name;setBusy(true);const r=await supabase.from('player_training_sessions').upsert({user_id:userId,session_date:day,session_name:chosen.session.name,category:chosen.session.category,completed_at:new Date().toISOString()},{onConflict:'user_id,session_date,session_name'});setBusy(false);if(r.error)setMsg('No se pudo registrar la sesión: '+r.error.message);else{setCompleted(v=>({...v,[key]:true}));setMsg('Entrenamiento registrado en tu historial.');window.dispatchEvent(new Event('racketon-training-saved'))}};
 useEffect(()=>{if(!ready||!supabase)return;let live=true;const start=dateFor(0),end=dateFor(6);void supabase.from('player_training_sessions').select('session_date,session_name').eq('user_id',userId).gte('session_date',start).lte('session_date',end).then(({data})=>{if(live&&data){const next:Record<string,boolean>={};for(const r of data)next[String(r.session_date)+':'+String(r.session_name)]=true;setCompleted(next)}});return()=>{live=false}},[ready,userId,config,yearWeek]);
 useEffect(()=>{if(seconds<=0)return;const timer=window.setInterval(()=>setSeconds(v=>Math.max(0,v-1)),1000);return()=>window.clearInterval(timer)},[seconds]);
 return <div className="rkt-training"><div className="rkt-training-head"><div><span>RACKETON TRAINING</span><h2>Tu preparación física</h2><p>Sesiones complementarias para deportes de raqueta. Configura tus días y sigue un plan guiado.</p></div><Dumbbell size={29}/></div>
 {msg&&<p className="rkt-training-message" role="status">{msg}</p>}
 <details className="rkt-training-config" open={!ready}><summary>{ready?'Modificar mi planificación':'Configurar mi plan semanal'}</summary><div className="rkt-training-form"><label>Deporte<select value={draft.sport} onChange={e=>setDraft(v=>({...v,sport:e.target.value}))}>{playSports.map(x=><option key={x}>{x}</option>)}</select></label><label>Experiencia física<select value={draft.level} onChange={e=>setDraft(v=>({...v,level:e.target.value}))}>{['Iniciación','Intermedio','Avanzado','Competición'].map(x=><option key={x}>{x}</option>)}</select></label><label>Sesiones por semana<select value={draft.days} onChange={e=>updateDays(Number(e.target.value))}>{[1,2,3,4,5,6].map(x=><option key={x} value={x}>{x} días</option>)}</select></label><label>Tiempo por sesión<select value={draft.duration} onChange={e=>setDraft(v=>({...v,duration:Number(e.target.value)}))}>{[20,30,45,60].map(x=><option key={x} value={x}>{x} minutos</option>)}</select></label><label>Objetivo<select value={draft.goal} onChange={e=>setDraft(v=>({...v,goal:e.target.value}))}>{['Preparación general','Fuerza','Resistencia','Movilidad'].map(x=><option key={x}>{x}</option>)}</select></label></div><p className="rkt-training-label">¿Qué material tienes disponible?</p><div className="rkt-training-equipment">{materials.map(m=><button key={m} type="button" className={draft.equipment.includes(m)?'chosen':''} onClick={()=>setDraft(v=>({...v,equipment:v.equipment.includes(m)?v.equipment.filter(x=>x!==m):[...v.equipment,m]}))}><span>{draft.equipment.includes(m)?'✓':'+'}</span>{m}</button>)}</div><p className="rkt-training-hint">Puedes elegir varias opciones. Los ejercicios se adaptarán al material indicado.</p><p className="rkt-training-label">Días de entrenamiento ({draft.weekdays.length}/{draft.days})</p><div className="rkt-training-week">{week.map((d,i)=><button type="button" key={d} className={draft.weekdays.includes(i)?'chosen':''} onClick={()=>setDraft(v=>({...v,weekdays:v.weekdays.includes(i)?v.weekdays.filter(x=>x!==i):v.weekdays.length<v.days?[...v.weekdays,i].sort((a,b)=>a-b):v.weekdays}))}>{d.slice(0,3)}</button>)}</div><button className="rkt-training-primary" disabled={busy||draft.weekdays.length!==draft.days} onClick={()=>void save()}>{busy?'Guardando…':'Guardar mi planificación'}</button></details>
 {ready&&<><div className="rkt-training-plan"><h3>Tu plan · {config.days} sesiones semanales</h3><p className="rkt-training-hint">{plan.filter(p=>completed[dateFor(p.day)+':'+p.session.name]).length} de {plan.length} sesiones completadas esta semana</p><div className="rkt-training-cycle"><button type="button" disabled={yearWeek===1} onClick={()=>{setYearWeek(v=>Math.max(1,v-1));setActiveDay(null);setDoneSets({})}}>‹ Anterior</button><strong>Semana {yearWeek} de 52 · Bloque {Math.ceil(yearWeek/4)} de 13</strong><button type="button" disabled={yearWeek===52} onClick={()=>{setYearWeek(v=>Math.min(52,v+1));setActiveDay(null);setDoneSets({})}}>Siguiente ›</button></div><p className="rkt-training-hint">Programa anual de 13 bloques de cuatro semanas. En cada bloque cambian las sesiones y los ejercicios; la cuarta semana reduce el volumen. La intensidad debe ajustarse a la fatiga y a los partidos.</p><p>{config.sport} · {config.level} · {config.duration} minutos orientativos por sesión</p><div className="rkt-training-days">{plan.map(({day,session})=>{const key=(activeDay===day&&openedDate?openedDate:dateFor(day))+':'+session.name;return <button type="button" key={day} className={activeDay===day?'active':''} onClick={()=>{setActiveDay(day);setOpenedDate(null);setDoneSets({});setSeconds(0)}}><small>{week[day]}</small><strong>{session.name}</strong><span>{completed[key]?'✓ Realizado':session.category}</span></button>})}</div></div>{chosen&&<div className="rkt-training-session"><h3>{chosen.session.name}</h3><p>{week[chosen.day]} · {chosen.session.category} · duración orientativa {config.duration} min</p><div className="rkt-training-exercises">{chosen.session.exercises.map((ex,i)=><div className="rkt-training-exercise" key={ex.name}><strong>{i+1}. {ex.name}</strong><span>{ex.sets} series · {ex.reps} · descanso {ex.rest} s</span><p>{ex.tip}</p><div className="rkt-training-setrow">{Array.from({length:ex.sets},(_,j)=>{const id=chosen.day+':'+i+':'+j;return <button type="button" key={j} className={doneSets[id]?'done':''} onClick={()=>{setDoneSets(v=>({...v,[id]:!v[id]}));if(!doneSets[id]&&ex.rest>0)setSeconds(ex.rest)}}>{doneSets[id]?'✓ ':''}Serie {j+1}</button>})}</div></div>)}</div><div className="rkt-training-bottom"><span>{seconds>0?`Descanso: ${seconds} s`:'Descanso listo'}</span><button type="button" onClick={()=>setSeconds(0)}><RotateCcw size={15}/> Omitir descanso</button></div><button type="button" className="rkt-training-primary" disabled={busy||!chosen.session.exercises.every((ex,i)=>Array.from({length:ex.sets},(_,j)=>doneSets[chosen.day+':'+i+':'+j]).every(Boolean))} onClick={()=>void finish()}><CheckCircle2 size={17}/> Registrar entrenamiento completado</button></div>}</>}
 <p className="rkt-training-safety">Plan orientativo para personas sin contraindicaciones. Reduce o suspende la carga si hay dolor, lesión o fatiga importante. Las sesiones no sustituyen una valoración profesional y aún no se ajustan automáticamente a los partidos. La variedad anual se genera por bloques; la duración sigue siendo orientativa.</p>
 <style>{`.rkt-training{display:grid;gap:16px;margin-top:20px;max-width:1000px}.rkt-training-head,.rkt-training-config,.rkt-training-plan,.rkt-training-session{background:#fff;border:1px solid #e6e9ef;border-radius:17px;padding:22px}.rkt-training-head{display:flex;align-items:center;justify-content:space-between;gap:12px}.rkt-training-head>svg{color:#c8102e}.rkt-training-head span{color:#c8102e;font-size:11px;letter-spacing:1.4px;font-weight:850}.rkt-training-head h2{font-size:22px;margin:7px 0}.rkt-training-head p,.rkt-training-plan p,.rkt-training-session>p{font-size:13px;color:#64748b;margin:5px 0}.rkt-training-config summary{cursor:pointer;font-weight:800;color:#172033}.rkt-training-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:20px}.rkt-training-form label{display:grid;gap:6px;color:#475569;font-size:12px;font-weight:750}.rkt-training-form select{width:100%;min-width:0;border:1px solid #dbe0e7;border-radius:9px;padding:11px;background:#fff;color:#1e293b}.rkt-training-label{font-size:12px;font-weight:750;margin:18px 0 9px}.rkt-training-week{display:flex;gap:6px;flex-wrap:wrap}.rkt-training-week button{border:1px solid #e2e8f0;background:#f8fafc;border-radius:9px;padding:10px 13px;cursor:pointer}.rkt-training-week button.chosen{background:#fff0f3;border-color:#c8102e;color:#b70e2d;font-weight:800}.rkt-training-primary{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:0;border-radius:10px;padding:12px 18px;background:#c8102e;color:white;font-weight:800;cursor:pointer;margin-top:16px}.rkt-training-primary:disabled{opacity:.5;cursor:not-allowed}.rkt-training-message{padding:12px 15px;border-radius:10px;background:#fff8e9;color:#805700;font-size:13px}.rkt-training-plan h3,.rkt-training-session h3{margin:0 0 6px}.rkt-training-days{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:9px;margin-top:15px}.rkt-training-days button{display:grid;gap:6px;text-align:left;border:1px solid #e5e7eb;background:#fafbfc;border-radius:12px;padding:13px;cursor:pointer}.rkt-training-days button.active{border-color:#c8102e;background:#fff3f5}.rkt-training-days small{color:#64748b}.rkt-training-days strong{font-size:13px}.rkt-training-days span{font-size:11px;color:#b80f31}.rkt-training-exercises{display:grid;gap:10px;margin-top:16px}.rkt-training-exercise{border:1px solid #e9edf2;border-radius:12px;padding:15px;display:grid;gap:7px}.rkt-training-exercise>span{font-size:13px;color:#b80f31;font-weight:750}.rkt-training-exercise p{font-size:12px;color:#64748b;margin:0}.rkt-training-setrow{display:flex;gap:7px;flex-wrap:wrap;margin-top:6px}.rkt-training-setrow button{border:1px solid #dbe0e7;border-radius:8px;background:#f8fafc;padding:8px 10px;font-size:12px;cursor:pointer}.rkt-training-setrow button.done{background:#e9f8ef;border-color:#8bcba2;color:#176b39}.rkt-training-bottom{display:flex;gap:10px;justify-content:space-between;align-items:center;margin-top:16px;font-weight:800}.rkt-training-bottom button{display:flex;align-items:center;gap:5px;background:white;border:1px solid #e5e7eb;border-radius:8px;padding:9px;cursor:pointer}.rkt-training-equipment{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;margin-bottom:8px}.rkt-training-equipment button{display:flex;align-items:center;gap:9px;text-align:left;padding:13px 11px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;font-weight:700;color:#334155;cursor:pointer}.rkt-training-equipment button.chosen{background:#fff1f3;border-color:#c8102e;color:#a50d28}.rkt-training-equipment button span{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:white;border:1px solid #e2e8f0}.rkt-training-hint{font-size:12px;color:#64748b;line-height:1.6}.rkt-training-cycle{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0}.rkt-training-cycle button{border:1px solid #e2e8f0;background:#f8fafc;padding:10px 12px;border-radius:10px;cursor:pointer;font-weight:700}.rkt-training-cycle button.active{border-color:#c8102e;background:#fff0f3;color:#c8102e}.rkt-training-safety{font-size:12px;line-height:1.6;color:#64748b;padding:0 4px}.rkt-training{--rt-red:#c8102e;--rt-ink:#182033;--rt-muted:#64748b;gap:20px;max-width:1100px;padding-bottom:24px}.rkt-training-head{position:relative;overflow:hidden;background:linear-gradient(120deg,#161c2c 0%,#292235 58%,#8b1731 100%);color:#fff;border:0;border-radius:22px;padding:30px 32px;box-shadow:0 15px 32px rgba(30,24,42,.14);min-height:145px}.rkt-training-head:before{content:'';position:absolute;width:270px;height:270px;border:1px solid rgba(255,255,255,.12);border-radius:50%;right:-75px;top:-115px;box-shadow:0 0 0 34px rgba(255,255,255,.035),0 0 0 68px rgba(255,255,255,.025)}.rkt-training-head>div{position:relative;z-index:1}.rkt-training-head>svg{color:#fff;position:relative;z-index:1;background:rgba(255,255,255,.13);padding:13px;width:62px;height:62px;border-radius:18px}.rkt-training-head span{color:#ffbac5;letter-spacing:2px;font-size:11px}.rkt-training-head h2{font-size:clamp(25px,3.5vw,35px);letter-spacing:-.8px;margin:8px 0}.rkt-training-head p{color:#e6dfe6;font-size:14px;line-height:1.55;max-width:560px}.rkt-training-config,.rkt-training-plan,.rkt-training-session{border:1px solid #e8ebf1;border-radius:20px;padding:25px;box-shadow:0 5px 22px rgba(18,30,55,.035)}.rkt-training-config summary{list-style:none;display:flex;align-items:center;justify-content:space-between;font-size:16px;padding:3px 0}.rkt-training-config summary::-webkit-details-marker{display:none}.rkt-training-config summary:after{content:'⌄';display:grid;place-items:center;background:#f3f5f8;color:#b90e2b;width:32px;height:32px;border-radius:10px;font-size:22px}.rkt-training-config[open] summary:after{content:'⌃'}.rkt-training-form select{border-radius:12px;padding:13px 12px;transition:border-color .2s,box-shadow .2s}.rkt-training-form select:focus{outline:0;border-color:#c8102e;box-shadow:0 0 0 3px rgba(200,16,46,.12)}.rkt-training-label{font-size:13px;color:#1e293b;margin-top:23px}.rkt-training-equipment{grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:10px}.rkt-training-equipment button{min-height:63px;border-radius:13px;transition:transform .18s,box-shadow .18s,border-color .18s}.rkt-training-equipment button:hover{transform:translateY(-2px);box-shadow:0 5px 14px rgba(20,30,50,.08)}.rkt-training-equipment button.chosen{box-shadow:0 0 0 1px rgba(200,16,46,.12)}.rkt-training-week button{min-width:59px;border-radius:12px;padding:13px 16px;font-weight:700}.rkt-training-plan h3,.rkt-training-session h3{font-size:21px;letter-spacing:-.35px;color:#172033}.rkt-training-cycle{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:9px;margin:19px 0;padding:10px;background:#f5f6f9;border-radius:15px}.rkt-training-cycle strong{text-align:center;font-size:13px;color:#273047}.rkt-training-cycle button{background:#fff;border:1px solid #e7e9ef;box-shadow:0 2px 5px rgba(0,0,0,.025);white-space:nowrap}.rkt-training-cycle button:disabled{opacity:.4;cursor:not-allowed}.rkt-training-days{grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-top:21px}.rkt-training-days button{position:relative;min-height:125px;padding:18px;border-radius:16px;border:1px solid #e7eaf0;background:linear-gradient(145deg,#fff,#f7f8fb);gap:9px;transition:transform .18s,box-shadow .18s,border-color .18s}.rkt-training-days button:hover{transform:translateY(-3px);box-shadow:0 8px 22px rgba(20,30,55,.09)}.rkt-training-days button.active{background:linear-gradient(140deg,#fff5f6,#fff);border:2px solid #c8102e;box-shadow:0 7px 20px rgba(200,16,46,.09)}.rkt-training-days button small{text-transform:uppercase;letter-spacing:1px;font-size:10px;font-weight:850}.rkt-training-days button strong{font-size:15px;line-height:1.35;color:#172033}.rkt-training-days button span{justify-self:start;align-self:end;background:#fff0f2;border-radius:99px;padding:5px 9px;font-weight:750}.rkt-training-session{border-top:4px solid #c8102e}.rkt-training-session>p{line-height:1.7}.rkt-training-exercises{gap:13px;margin-top:20px;counter-reset:exercise}.rkt-training-exercise{position:relative;border-radius:16px;padding:19px 20px;border:1px solid #e7eaf0;background:linear-gradient(120deg,#fff,#fcfcfe);gap:10px}.rkt-training-exercise>strong{font-size:15px;color:#1e293b;line-height:1.4}.rkt-training-exercise>span{display:inline-flex;justify-self:start;background:#fff0f2;color:#b80f31;border-radius:9px;padding:7px 10px;font-size:12px}.rkt-training-exercise p{line-height:1.65;font-size:13px}.rkt-training-setrow button{border-radius:10px;padding:10px 14px;font-weight:750;min-height:39px}.rkt-training-setrow button:hover{border-color:#c8102e}.rkt-training-setrow button.done{background:#e7f7ec;border-color:#75c591}.rkt-training-bottom{background:#f5f6f9;padding:13px 15px;border-radius:13px}.rkt-training-primary{min-height:46px;border-radius:12px;box-shadow:0 5px 12px rgba(200,16,46,.14);transition:transform .15s,background .15s}.rkt-training-primary:hover:not(:disabled){transform:translateY(-1px);background:#a90d27}.rkt-training-message{border-left:4px solid #dba128}.rkt-training-safety{background:#f6f7f9;border-radius:12px;padding:13px 16px;line-height:1.7}@media(max-width:600px){.rkt-training-head{padding:23px 20px;min-height:140px}.rkt-training-head>svg{width:47px;height:47px;padding:10px}.rkt-training-head h2{font-size:25px}.rkt-training-config,.rkt-training-plan,.rkt-training-session{padding:17px}.rkt-training-cycle{grid-template-columns:1fr 1fr}.rkt-training-cycle strong{grid-column:1/-1;grid-row:1}.rkt-training-cycle button{grid-row:2}.rkt-training-days{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.rkt-training-days button{min-height:132px;padding:12px}.rkt-training-days button strong{font-size:13px}.rkt-training-equipment{grid-template-columns:repeat(2,minmax(0,1fr))}.rkt-training-equipment button{font-size:12px;padding:10px}.rkt-training-bottom{flex-wrap:wrap}.rkt-training-setrow button{flex:1}}@media(max-width:600px){.rkt-training-form{grid-template-columns:1fr}.rkt-training-head,.rkt-training-config,.rkt-training-plan,.rkt-training-session{padding:16px}}`}</style>
 </div>
}

type AgendaEvent121={end75?:string;id:string;date:string;title:string;category:'Desafíos'|'Competiciones'|'Reservas'|'Entrenamientos';subtitle:string;status:string;venue:string};
function trainingDate126(date:Date){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`}
function trainingMonday126(date:Date){const d=new Date(date.getFullYear(),date.getMonth(),date.getDate());d.setDate(d.getDate()-(d.getDay()+6)%7);return d}
function PlayerAgenda121({userId,compact,initial55,navigate}:{userId:string;compact?:(date?:string)=>void;initial55?:string;navigate?:(target:string)=>void}){
 const now55=useClock55()
 const start55=initial55?new Date(initial55.slice(0,10)+'T12:00:00'):new Date()
 const [month,setMonth]=useState(()=>{const d=start55;return new Date(d.getFullYear(),d.getMonth(),1)});
 const [selected,setSelected]=useState(()=>start55.getDate());
 const [filter,setFilter]=useState('Todos');
 const [view,setView]=useState<'calendario'|'lista'>('calendario');
 const [events,setEvents]=useState<AgendaEvent121[]>([]);
 const [chatEvents,setChatEvents]=useState<AgendaEvent121[]>([]);
 useEffect(()=>{let live=true;const load=async()=>{if(!supabase)return;try{const r=await supabase.rpc('racketon_chat_agenda_187').abortSignal(AbortSignal.timeout(10000));if(live&&r.error)markPartial(true);if(live&&!r.error)setChatEvents((r.data||[]).map((a:{id:number;starts_at:string;venue:string;name:string})=>{const d=new Date(a.starts_at);return {id:'chat-'+a.id,date:trainingDate126(d)+'T'+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),title:'Encuentro acordado',category:'Desafíos',subtitle:a.name,status:'Aceptado · sin reserva',venue:a.venue}}))}catch{}};void load();const t=setInterval(load,15000);return()=>{live=false;clearInterval(t)}},[userId]);
 const [loading,setLoading]=useState(true);
 const [warning,setWarning]=useState('');
 const [training,setTraining]=useState<TrainingConfig122|null>(null);
 const [trainingCompleted,setTrainingCompleted]=useState<Record<string,boolean>>({});
 const [trainingRevision,setTrainingRevision]=useState(0);
 const [moved,setMoved]=useState<Record<string,string>>({});
 const [moving,setMoving]=useState<string|null>(null);
 const [targetDate,setTargetDate]=useState('');
 const [moveBusy,setMoveBusy]=useState(false);
 const [moveError,setMoveError]=useState('');
 useEffect(()=>{const update=()=>setTrainingRevision(v=>v+1);window.addEventListener('racketon-training-saved',update);return()=>window.removeEventListener('racketon-training-saved',update)},[]);
 useEffect(()=>{let alive=true;if(!supabase)return;void Promise.all([
  supabase.from('player_training_settings').select('sport,level,days,duration,goal,weekdays,equipment,start_date').eq('user_id',userId).maybeSingle(),
  supabase.from('player_training_sessions').select('session_date').eq('user_id',userId).limit(1000),
  supabase.from('player_training_reschedules').select('original_date,new_date').eq('user_id',userId).limit(1000)
 ]).then(([a,b,c])=>{if(!alive)return;if(a.error||b.error||c.error)markPartial(true);if(!a.error&&a.data)setTraining(a.data as TrainingConfig122);else setTraining(null);if(!b.error&&b.data){const map:Record<string,boolean>={};for(const row of b.data)map[String(row.session_date)]=true;setTrainingCompleted(map)}if(!c.error&&c.data){const next:Record<string,string>={};for(const row of c.data)next[String(row.original_date)]=String(row.new_date);setMoved(next)}});return()=>{alive=false}},[userId,trainingRevision]);
 const trainingEvents:AgendaEvent121[]=(()=>{
  if(!training?.start_date||!Array.isArray(training.weekdays))return [];
  const start=new Date(training.start_date+'T12:00:00');if(Number.isNaN(start.getTime()))return [];
  const result:AgendaEvent121[]=[];
  for(let w=0;w<52;w++)for(const day of training.weekdays){
   if(!Number.isInteger(day)||day<0||day>6)continue;
   const date=new Date(start);date.setDate(start.getDate()+w*7+day);
   const original=trainingDate126(date);const dateStr=moved[original]||original;
   const kinds=training.goal==='Movilidad'?['Movilidad','Estabilidad','Recuperación','Fuerza']:training.goal==='Resistencia'?['Resistencia','Fuerza','Movilidad','Agilidad']:['Fuerza','Resistencia','Agilidad','Movilidad'];
   const position=training.weekdays.indexOf(day);
   const category=kinds[(w+position)%kinds.length];
   result.push({id:'training-'+original,date:dateStr,title:'Entrenamiento · '+category,category:'Entrenamientos',subtitle:`${training.sport} · ${training.duration} min · Semana ${w+1}/52`,status:trainingCompleted[dateStr]?'Realizado':dateStr<trainingDate126(new Date())?'No realizado':'Programado',venue:'RACKETON TRAINING'});
  }
  return result;
 })();
 const [tournaments,setTournaments]=useState<AgendaEvent121[]>([])
 const [partial,markPartial]=useState(false)
 useEffect(()=>{
  let active=true
  const db=supabase
  async function fetchEvents(){
   if(!db)return
   const entries=await db.from('racketon_event_entries').select('event_id').or('player_id.eq.'+userId+',partner_id.eq.'+userId).eq('status','confirmed')
   if(entries.error)throw entries.error
   if(!entries.data.length)return
   const tests=await db.from('racketon_competition_events').select('id,competition_id,category,discipline,starts_on,status,is_active').in('id',entries.data.map(x=>x.event_id))
   if(tests.error)throw tests.error
   if(!tests.data.length)return
   const cups=await db.from('racketon_competitions').select('id,title,sport,venue_name,city,starts_on,status').in('id',tests.data.map(x=>x.competition_id))
   if(cups.error)throw cups.error
   const items:AgendaEvent121[]=[]
   for(const event of tests.data){
    const cup=cups.data.find(c=>c.id===event.competition_id)
    if(!cup||event.is_active===false||/cancel/i.test(event.status+' '+cup.status))continue
    const date=event.starts_on||cup.starts_on
    if(date)items.push({id:'cup-'+event.id,date:date.slice(0,10),title:cup.title,category:'Competiciones',subtitle:[cup.sport,event.category,event.discipline].filter(Boolean).join(' · '),status:'Inscripción confirmada',venue:cup.venue_name||cup.city||'Sede pendiente'})
   }
   if(active)setTournaments(items)
  }
  void fetchEvents().catch(()=>{if(active)markPartial(true)})
  return()=>{active=false}
 },[userId])
 const [reserveError75,setReserveError75]=useState(false)
 const [reservations,setReservations]=useState<AgendaEvent121[]>([])
 useEffect(()=>{
 let live=true
 async function sync(){
 if(!supabase)return
 try{
 const r=await supabase.rpc('rk_list16',{p_view:'mine',p_club:null,p_day:null})
 if(!live)return
 if(r.error||!Array.isArray(r.data))throw Error()
 setReserveError75(false)
 setReservations(r.data.filter((x:{status?:string;state?:string;cancelled?:boolean})=>!x.cancelled&&!/cancel|anulad/i.test([x.status,x.state].join(" "))).map((x:{booking:string;starts:string;ends:string;court:string;club:string;sport:string;city:string})=>{
 const d=new Date(x.starts)
 return {end75:x.ends,id:'bk-'+x.booking,date:d.toLocaleDateString('sv-SE')+'T'+d.toTimeString().slice(0,8),title:x.sport+' · '+x.court,category:'Reservas',subtitle:x.club+' · hasta las '+new Date(x.ends).toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'}),status:'Confirmada',venue:[x.club,x.city].filter(Boolean).join(' · ')}
 }))
 }catch{if(live)setReserveError75(true)}
 }
 void sync();window.addEventListener('focus',sync);const timer=setInterval(sync,60000)
 return()=>{live=false;clearInterval(timer);window.removeEventListener('focus',sync)}
 },[userId])
 const {rows:leagueRows31}=useMatches31(userId)
 const leagueEvents31:AgendaEvent121[]=leagueRows31.filter(x=>x.state==='confirmed'&&x.date).map(x=>{
 const d=new Date(x.date!)
 return {id:'league31-'+x.id,date:trainingDate126(d)+'T'+d.toTimeString().slice(0,8),title:x.title,subtitle:x.names,category:'Competiciones',status:'Confirmado · reserva aparte',venue:x.place}
 })
 const extra54=useGames54(userId,lab40)
 const calendarEvents=[...leagueEvents31,...reservations,...events,...chatEvents,...trainingEvents,...tournaments,...extra54.rows].map(e=>lab40?{...e,date:local54(e.date)}:e);
 const trainingStats={planned:trainingEvents.filter(e=>e.date.slice(0,7)===trainingDate126(month).slice(0,7)).length,done:trainingEvents.filter(e=>e.date.slice(0,7)===trainingDate126(month).slice(0,7)&&e.status==='Realizado').length};
 const saveMove=async()=>{if(!supabase||!moving||!targetDate)return;const original=moving.replace('training-','');if(targetDate===original){setMoving(null);return;}if(!training?.start_date||targetDate<training.start_date){setMoveError('Selecciona una fecha dentro de la temporada.');return;}const end=new Date(training.start_date+'T12:00:00');end.setDate(end.getDate()+364);if(targetDate>trainingDate126(end)){setMoveError('La fecha debe estar dentro de las 52 semanas.');return;}if(trainingEvents.some(e=>e.id!==moving&&e.date===targetDate)){setMoveError('Ya tienes otro entrenamiento ese día.');return;}if(events.some(e=>e.date.slice(0,10)===targetDate)){setMoveError('Hay un desafío programado ese día. Selecciona otro.');return;}setMoveBusy(true);const r=await supabase.from('player_training_reschedules').upsert({user_id:userId,original_date:original,new_date:targetDate,updated_at:new Date().toISOString()},{onConflict:'user_id,original_date'});setMoveBusy(false);if(r.error){setMoveError('No se pudo reprogramar: '+r.error.message);return;}setMoved(v=>({...v,[original]:targetDate}));setMoving(null);setMoveError('')};

 useEffect(()=>{let live=true;async function load(){if(!supabase){setLoading(false);setWarning('No se ha configurado la conexión con Supabase.');return;}
  const res=await supabase.from('tennis_challenges').select('*').or(`challenger_id.eq.${userId},challenged_id.eq.${userId}`).limit(200);
  if(!live)return;
  if(res.error){setWarning('No se pudieron consultar los desafíos. Comprueba los permisos de lectura de Supabase.');setEvents([])}else{
   setWarning('');const rows=(res.data||[]) as Record<string,unknown>[];
   const mapped=rows.flatMap((r):AgendaEvent121[]=>{
    const raw=r.scheduled_at??r.match_date??r.played_at??r.scheduled_date??r.proposed_at??r.date;
    if(typeof raw!=='string'||!/^\d{4}-\d{2}-\d{2}/.test(raw))return [];
    const status=String(r.status??'Sin confirmar');
    const venue=String(r.venue_name??r.club_name??r.location_name??r.venue??r.location??'Instalación no indicada');
    const other=String(r.challenger_id===userId?(r.challenged_name??r.opponent_name??'Rival por confirmar'):(r.challenger_name??r.opponent_name??'Rival por confirmar'));
    return [{id:String(r.id??raw),date:raw,title:'Desafío de tenis',category:'Desafíos',subtitle:other,status,venue}];
   });setEvents(mapped.sort((a,b)=>a.date.localeCompare(b.date)));
  }setLoading(false);
 }void load();return()=>{live=false}},[userId]);
 const y=month.getFullYear(),m=month.getMonth(),days=new Date(y,m+1,0).getDate(),offset=(new Date(y,m,1).getDay()+6)%7;
 const dateKey=(d:number)=>`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
 const matches=(e:AgendaEvent121)=>filter==='Todos'||e.category===filter;
 const dayEvents=calendarEvents.filter(e=>e.date.slice(0,10)===dateKey(selected)&&matches(e));
 const monthEvents=calendarEvents.filter(e=>e.date.slice(0,7)===dateKey(1).slice(0,7)&&matches(e));
 const shift=(delta:number)=>{setMonth(new Date(y,m+delta,1));setSelected(1)};
 const displayTime=(date:string)=>date.includes('T')?date.slice(11,16):'Hora pendiente';
 if(compact){
  const next=upcoming55(calendarEvents,now55)[0]
  const when=next?new Date(time55(next)):null
  return <article className="r31-next"><div className="r31-line"><small>PRÓXIMA ACTIVIDAD</small>{next&&time55(next)-now55<=86400000&&<b style={{color:'#ac1331'}}>{label55(next,now55)}</b>}<CalendarDays size={21}/></div>
  {when&&next?<><div className="r31-day">{when.getDate()} <b>{when.toLocaleDateString('es-ES',{month:'short',weekday:'short'})}</b></div>
  <h3>{next.title}</h3><p>{next.subtitle}</p><p>{next.date.length>10?when.toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'}):next.category==='Competiciones'?'Inicio de competición':'Hora pendiente'} · {next.venue}</p></>:<><h3>{loading?'Consultando agenda…':warning||partial||extra54.error?'Agenda incompleta':'Tu agenda está libre'}</h3><p>Consulta tus entrenamientos y encuentros acordados.</p></>}
  <button onClick={()=>compact(next?.date)}>{next?'Ver día en mi agenda':'Abrir mi agenda'} <ArrowRight size={16}/></button></article>
 }
 return <div className="rkt-agenda">
  {lab40?<Agenda54 navigate={navigate} items={calendarEvents} month={month} change={setMonth} day={selected} select={setSelected} loading={loading} warning={[warning,reserveError75?'No se han podido actualizar las reservas. Comprueba Mis reservas.':'',partial?'Faltan datos de la agenda.':'',extra54.error?'No se pudieron cargar todos los desafíos.':''].filter(Boolean).join(' ')} progress={training?trainingStats:undefined} move={e=>{setMoving(e.id);setTargetDate(e.date.slice(0,10));setMoveError('');setTimeout(()=>document.querySelector('.rkt-agenda-move-panel')?.scrollIntoView({block:'center'}),0)}} open={e=>{const original=e.id.replace('training-','');if(!training?.start_date)return;const delta=Math.round((new Date(original+'T12:00:00').getTime()-new Date(training.start_date+'T12:00:00').getTime())/86400000);const week=Math.floor(delta/7)+1;const day=((new Date(original+'T12:00:00').getDay()+6)%7);window.dispatchEvent(new CustomEvent('racketon-open-training',{detail:{week,day,date:e.date}}));document.getElementById('racketon-training-plan')?.scrollIntoView({behavior:'smooth'});}}/>:<>
  <div className="rkt-agenda-intro"><div><span className="rkt-agenda-kicker">TU ACTIVIDAD</span><h2>Calendario personal</h2><p>Tus entrenamientos de la temporada y tus partidos, juntos en un calendario.</p></div><CalendarDays size={29}/></div>
  <div className="rkt-agenda-toolbar"><div className="rkt-agenda-month"><button type="button" onClick={()=>shift(-1)} aria-label="Mes anterior">‹</button><strong>{month.toLocaleDateString('es-ES',{month:'long',year:'numeric'})}</strong><button type="button" onClick={()=>shift(1)} aria-label="Mes siguiente">›</button></div><div className="rkt-agenda-view"><button type="button" className={view==='calendario'?'active':''} onClick={()=>setView('calendario')}>Calendario</button><button type="button" className={view==='lista'?'active':''} onClick={()=>setView('lista')}>Lista</button></div></div>
  {training&&<div className="rkt-agenda-progress"><strong>Entrenamientos del mes</strong><span>{trainingStats.done} de {trainingStats.planned} completados</span><div><i style={{width:(trainingStats.planned?100*trainingStats.done/trainingStats.planned:0)+'%'}}/></div></div>}
  <div className="rkt-agenda-filters">{['Todos','Entrenamientos','Desafíos','Competiciones','Reservas'].map(f=><button type="button" key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}</div>
  {warning&&<div className="rkt-agenda-warning" role="status">{warning}</div>}
  {loading?<div className="rkt-agenda-empty">Cargando tu agenda…</div>:<>
  {view==='calendario'&&<div className="rkt-agenda-calendar"><div className="rkt-agenda-grid">{['L','M','X','J','V','S','D'].map((d,i)=><div className="rkt-agenda-weekday" key={i}>{d}</div>)}{Array.from({length:offset},(_,i)=><div key={'blank'+i} className="rkt-agenda-blank"/>)}{Array.from({length:days},(_,i)=>i+1).map(d=>{const count=calendarEvents.filter(e=>e.date.slice(0,10)===dateKey(d)&&matches(e)).length;return <button type="button" key={d} onClick={()=>setSelected(d)} className={'rkt-agenda-day '+(selected===d?'selected':'')} aria-label={`${d} de ${month.toLocaleDateString('es-ES',{month:'long'})}${count?', '+count+' actividades':''}`}><span>{d}</span>{count>0&&<i aria-hidden="true"/>}</button>})}</div></div>}
  <div className="rkt-agenda-events"><div className="rkt-agenda-events-head"><h3>{view==='lista'?'Actividad del mes':`Actividad del ${selected} de ${month.toLocaleDateString('es-ES',{month:'long'})}`}</h3><span>{(view==='lista'?monthEvents:dayEvents).length} eventos</span></div>{(view==='lista'?monthEvents:dayEvents).length===0?<div className="rkt-agenda-empty"><CalendarDays size={30}/><strong>Sin actividades registradas</strong><span>{filter==='Competiciones'||filter==='Reservas'?'Esta sección se conectará cuando estén disponibles las inscripciones y reservas.':'No hay actividades programadas para esta selección.'}</span></div>:(view==='lista'?monthEvents:dayEvents).map(e=><div className="rkt-agenda-event" key={e.id} onClick={e.category==='Entrenamientos'?()=>{const original=e.id.replace('training-','');if(!training?.start_date)return;const delta=Math.round((new Date(original+'T12:00:00').getTime()-new Date(training.start_date+'T12:00:00').getTime())/86400000);const week=Math.floor(delta/7)+1;const day=((new Date(original+'T12:00:00').getDay()+6)%7);window.dispatchEvent(new CustomEvent('racketon-open-training',{detail:{week,day,date:e.date}}));document.getElementById('racketon-training-plan')?.scrollIntoView({behavior:'smooth'});}:undefined} style={e.category==='Entrenamientos'?{cursor:'pointer',borderLeft:'4px solid #c8102e'}:undefined}><div className="rkt-agenda-event-icon">{e.category==='Entrenamientos'?<Dumbbell size={20}/>:<Swords size={20}/>}</div><div className="rkt-agenda-event-main"><strong>{e.title}</strong><span>{e.category==='Entrenamientos'?e.subtitle:`Rival: ${e.subtitle}`}</span><small><MapPin size={13}/>{e.venue}</small></div><div className="rkt-agenda-event-meta"><strong>{view==='lista'?e.date.slice(0,10).split('-').reverse().join('/'):displayTime(e.date)}</strong><span>{e.status}</span>{view==='lista'&&<small>{displayTime(e.date)}</small>}</div>{e.category==='Entrenamientos'&&<button type="button" className="rkt-agenda-move" onClick={ev=>{ev.stopPropagation();setMoving(e.id);setTargetDate(e.date);setMoveError('')}}>Cambiar día</button>}</div>)}</div>
  </>}
  </>}
  {moving&&<div className="rkt-agenda-move-panel"><strong>Reprogramar entrenamiento</strong><label>Nueva fecha <input type="date" value={targetDate} onChange={e=>{setTargetDate(e.target.value);setMoveError('')}}/></label>{moveError&&<p role="alert">{moveError}</p>}<div><button type="button" onClick={()=>setMoving(null)}>Cancelar</button><button type="button" disabled={moveBusy||!targetDate} onClick={()=>void saveMove()}>{moveBusy?'Guardando…':'Guardar nueva fecha'}</button></div></div>}
  <div id="racketon-training-plan"><TrainingPlanner122 userId={userId}/></div>
  <div className="rkt-agenda-disclaimer"><ShieldCheck size={17}/> Los entrenamientos se programan según tus preferencias guardadas; los desafíos se muestran únicamente si tienen fecha registrada. Las competiciones y reservas se integrarán cuando sus módulos dispongan de fechas confirmadas.</div>
  <style>{`.rkt-agenda-progress{padding:16px 20px;background:#fff;border:1px solid #e6e9ef;border-radius:14px;display:grid;gap:8px}.rkt-agenda-progress span{font-size:12px;color:#64748b}.rkt-agenda-progress>div{height:8px;border-radius:20px;background:#f1f5f9;overflow:hidden}.rkt-agenda-progress>div i{display:block;height:100%;background:#c8102e;border-radius:20px}.rkt-agenda-move{border:1px solid #e2e8f0;background:#fff;border-radius:8px;padding:8px;font-size:11px;cursor:pointer}.rkt-agenda-move-panel{background:#fff;border:1px solid #c8102e;border-radius:14px;padding:20px;display:grid;gap:12px}.rkt-agenda-move-panel label{display:grid;gap:7px}.rkt-agenda-move-panel input{padding:10px;border:1px solid #cbd5e1;border-radius:8px}.rkt-agenda-move-panel>div{display:flex;gap:10px}.rkt-agenda-move-panel button{padding:10px 16px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;cursor:pointer}.rkt-agenda-move-panel button:last-child{background:#c8102e;color:#fff;border-color:#c8102e}.rkt-agenda{max-width:1000px;display:grid;gap:17px}.rkt-agenda-intro,.rkt-agenda-calendar,.rkt-agenda-events{background:#fff;border:1px solid #e6e9ef;border-radius:17px;padding:22px}.rkt-agenda-intro{display:flex;justify-content:space-between;align-items:center;gap:15px}.rkt-agenda-intro svg{color:#c8102e}.rkt-agenda-kicker{font-size:11px;letter-spacing:1.4px;font-weight:850;color:#c8102e}.rkt-agenda-intro h2{font-size:23px;margin:7px 0}.rkt-agenda-intro p{font-size:13px;color:#64748b;margin:0}.rkt-agenda-toolbar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}.rkt-agenda-month,.rkt-agenda-view{display:flex;align-items:center;gap:9px}.rkt-agenda-month strong{text-transform:capitalize;min-width:175px;text-align:center}.rkt-agenda-month button{background:white;border:1px solid #e5e7eb;border-radius:9px;width:37px;height:37px;cursor:pointer;font-size:24px}.rkt-agenda-view{background:#eef0f4;padding:4px;border-radius:10px}.rkt-agenda-view button{border:0;border-radius:8px;padding:9px 12px;background:transparent;color:#64748b;font-weight:750;cursor:pointer}.rkt-agenda-view button.active{background:white;color:#c8102e;box-shadow:0 2px 6px #00000010}.rkt-agenda-filters{display:flex;gap:8px;flex-wrap:wrap}.rkt-agenda-filters button{border:1px solid #e5e7eb;background:white;border-radius:20px;padding:9px 14px;color:#475569;cursor:pointer;font-size:12px;font-weight:750}.rkt-agenda-filters button.active{background:#c8102e;color:white;border-color:#c8102e}.rkt-agenda-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}.rkt-agenda-weekday{text-align:center;color:#94a3b8;font-size:12px;font-weight:800;padding:7px}.rkt-agenda-day,.rkt-agenda-blank{min-height:65px}.rkt-agenda-day{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;background:#f8fafc;border:1px solid transparent;border-radius:10px;cursor:pointer;color:#334155;font-weight:750}.rkt-agenda-day.selected{background:#fff0f3;border-color:#c8102e;color:#c8102e}.rkt-agenda-day i{width:6px;height:6px;background:#c8102e;border-radius:50%}.rkt-agenda-events-head{display:flex;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px solid #eef0f3;padding-bottom:15px;margin-bottom:10px}.rkt-agenda-events-head h3{font-size:17px;margin:0}.rkt-agenda-events-head>span{color:#64748b;font-size:12px}.rkt-agenda-empty{padding:40px 15px;display:flex;align-items:center;flex-direction:column;gap:10px;text-align:center;color:#64748b;font-size:13px}.rkt-agenda-empty strong{color:#334155;font-size:15px}.rkt-agenda-event{display:flex;gap:14px;align-items:center;padding:15px 4px;border-bottom:1px solid #eef0f3}.rkt-agenda-event:last-child{border:0}.rkt-agenda-event-icon{background:#fff0f3;color:#c8102e;border-radius:12px;padding:12px}.rkt-agenda-event-main{display:grid;gap:5px;flex:1;min-width:0}.rkt-agenda-event-main strong{font-size:14px}.rkt-agenda-event-main span,.rkt-agenda-event-main small{font-size:12px;color:#64748b}.rkt-agenda-event-main small{display:flex;gap:5px;align-items:center}.rkt-agenda-event-meta{display:grid;gap:5px;text-align:right;font-size:12px}.rkt-agenda-event-meta span,.rkt-agenda-event-meta small{color:#64748b}.rkt-agenda-warning{background:#fff7ed;border:1px solid #fed7aa;padding:12px;border-radius:10px;font-size:13px;color:#9a3412}.rkt-agenda-disclaimer{display:flex;align-items:flex-start;gap:10px;color:#64748b;font-size:12px;line-height:1.5}.rkt-agenda-disclaimer svg{flex-shrink:0;color:#c8102e}@media(max-width:580px){.rkt-agenda-intro,.rkt-agenda-calendar,.rkt-agenda-events{padding:15px}.rkt-agenda-day,.rkt-agenda-blank{min-height:45px}.rkt-agenda-grid{gap:3px}.rkt-agenda-month strong{min-width:145px}.rkt-agenda-event-icon{padding:9px}}`}</style>
 </div>;
}


type PlayerNotice128={id:string;kind:'challenge'|'training'|'competition';title:string;detail:string;date:string;action:'Desafíos'|'Mi agenda'|'Mis competiciones';urgent:boolean};
function PendingNotices193({onNavigate,userId}:{userId:string;onNavigate:(area:PlayerArea,sub:string)=>void}){
 const [items,setItems]=useState<{id:string;title:string;detail:string;action:string}[]>([]);const [error,setError]=useState('');
 useEffect(()=>{let active=true;let busy=false;const load=async()=>{if(!supabase||busy)return;busy=true;try{const {data,error}=await supabase.rpc('racketon_pending_notices_193').abortSignal(AbortSignal.timeout(15000));if(active){if(error)setError(error.message);else{setItems(data||[]);setError('')}}}catch(e){if(active)setError(String(e))}finally{busy=false}};void load();const timer=setInterval(load,10000);return()=>{active=false;clearInterval(timer)}},[userId]);
 if(!items.length&&!error)return null
 return <section aria-label="Otros avisos" className="more80">
 <style>{`.more80{padding:18px;border:1px solid #dfe5ec;border-radius:16px;background:white;margin-bottom:16px}.more80 article{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-top:1px solid #e6e9ef;padding:14px 0;overflow-wrap:anywhere}.more80 article div{flex:1 1 200px;min-width:0}.more80 p{margin:5px 0;color:#465571}.more80 button{min-height:44px;background:#17243c;color:white;border:0;border-radius:12px;padding:10px 16px;cursor:pointer}.more80 button:focus-visible{outline:3px solid #bc1537;outline-offset:3px}`}</style>
 <h3>Otros avisos</h3>
 {error&&<p role="status">No hemos podido actualizar estos avisos. Volveremos a intentarlo en unos segundos.</p>}
 {items.map(n=>{
 const target=playerArchitecture.find(x=>x.children.includes(n.action))
 return <article key={n.id}><div><strong>{n.title}</strong><p>{n.detail}</p></div>
 {target?<button type="button" onClick={()=>onNavigate(target.name,n.action)}>Abrir {n.action} →</button>:<small>Destino no disponible</small>}</article>})}</section>
}
function PlayerNotices128({userId,onNavigate}:{userId:string;onNavigate:(area:PlayerArea,sub:string,date?:string)=>void}){
 const [notices,setNotices]=useState<PlayerNotice128[]>([]);
 const [seen,setSeen]=useState<string[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState('');
 const [filter,setFilter]=useState<'Todos'|'Pendientes'|'Leídos'>('Todos');
 const [saving,setSaving]=useState<string|null>(null);
 useEffect(()=>{let active=true;async function load(){if(!supabase){setLoading(false);setError('Sin conexión.');return}
  setLoading(true);setError('');
  const [challenges,settings,done,read,competitionNotices,moves]=await Promise.all([
   supabase.from('tennis_challenges').select('id,status,created_at,challenger_id,challenged_id').or(`challenger_id.eq.${userId},challenged_id.eq.${userId}`).order('created_at',{ascending:false}).limit(80),
   supabase.from('player_training_settings').select('start_date,weekdays,sport,duration').eq('user_id',userId).maybeSingle(),
   supabase.from('player_training_sessions').select('session_date').eq('user_id',userId).limit(1000),
   supabase.from('player_notice_reads').select('notice_id').eq('user_id',userId).limit(1000),
   supabase.from('racketon_competition_notices_141').select('id,title,body,created_at').eq('recipient_id',userId).order('created_at',{ascending:false}).limit(100),
   supabase.from('player_training_reschedules').select('original_date,new_date').eq('user_id',userId).limit(1000)
  ]);
  if(!active)return;
  const list:PlayerNotice128[]=[]
  const missing=[challenges.error&&'desafíos',read.error&&'lecturas',competitionNotices.error&&'competiciones',(settings.error||moves.error||done.error)&&'entrenamientos'].filter(Boolean)
  if(missing.length)setError('No se han podido actualizar estos datos de la agenda y avisos ('+missing.join(', ')+').')
  const changed=new Map<string,string>((moves.data||[]).map(r=>[String(r.original_date),String(r.new_date)]))
  for(const n of competitionNotices.data||[])list.push({id:'competition-'+n.id,kind:'competition',title:n.title,detail:n.body,date:n.created_at,action:'Mis competiciones',urgent:true});
  for(const c of challenges.data||[]){
   const status=String(c.status||'').toLowerCase();const incoming=c.challenged_id===userId;
   if(status==='pending'||status==='proposed'||status==='accepted'||status==='confirmed'){
    const isPending=status==='pending'||status==='proposed';
    list.push({id:'challenge-'+c.id,kind:'challenge',title:isPending?(incoming?'Tienes un desafío pendiente':'Desafío enviado pendiente de respuesta'):'Desafío confirmado',detail:isPending?(incoming?'Revisa la invitación y responde desde Competir → Desafíos.':'Puedes consultar el estado de tu propuesta en Desafíos.'):'Consulta los detalles y la fecha del partido en Desafíos.',date:String(c.created_at||''),action:'Desafíos',urgent:isPending&&incoming});
   }
  }
  if(!moves.error&&!done.error&&settings.data?.start_date&&Array.isArray(settings.data.weekdays)){
   const completed=new Set((done.data||[]).map(r=>String(r.session_date)));
   const start=new Date(String(settings.data.start_date)+'T12:00:00');const today=trainingDate126(new Date());
   if(!Number.isNaN(start.getTime())){
    for(let w=0;w<52;w++)for(const day of settings.data.weekdays as number[]){
     if(!Number.isInteger(day)||day<0||day>6)continue;
     const d=new Date(start);d.setDate(start.getDate()+w*7+day);const original=trainingDate126(d);const date=changed.get(original)||original;
     if(date<today||date>trainingDate126(new Date(Date.now()+7*86400000))||completed.has(date))continue;
     list.push({id:'training-'+date+(original===date?'':'-'+original),kind:'training',title:date===today?'Entrenamiento programado para hoy':'Próximo entrenamiento',detail:`${settings.data.sport||'Deporte'} · ${settings.data.duration||30} minutos · Semana ${w+1} de 52`,date,action:'Mi agenda',urgent:date===today});
    }
   }
  }
  setNotices(list.sort((a,b)=>Number(b.urgent)-Number(a.urgent)||(a.kind==='training'&&b.kind==='training'?a.date.localeCompare(b.date):a.kind==='training'?-1:b.kind==='training'?1:b.date.localeCompare(a.date))));
  setSeen((read.data||[]).map(r=>String(r.notice_id)));
  setLoading(false);
 }
 const refresh=()=>{if(!document.hidden)void load().catch(()=>{if(active){setLoading(false);setError('No se han podido cargar los avisos.')}})}
 refresh();document.addEventListener('visibilitychange',refresh)
 return()=>{active=false;document.removeEventListener('visibilitychange',refresh)}},[userId]);
 const mark=async(id:string)=>{if(!supabase||saving)return;setSaving(id);try{const {error:saveError}=await supabase.from('player_notice_reads').upsert({user_id:userId,notice_id:id,read_at:new Date().toISOString()},{onConflict:'user_id,notice_id'});if(saveError)throw saveError;setSeen(v=>v.includes(id)?v:[...v,id]);}catch{setError('No se pudo guardar la lectura. Vuelve a intentarlo.')}finally{setSaving(null)}};
 const unread=notices.filter(n=>!seen.includes(n.id)).length;
 const visible=notices.filter(n=>filter==='Todos'||(filter==='Pendientes'?!seen.includes(n.id):seen.includes(n.id)));
 return <div className="rkt-notices"><style>{`.rkt-notices button{min-height:44px}.rkt-notices button:focus-visible{outline:3px solid #ac1035;outline-offset:3px}.rkt-notices .rkt-notice-main{min-width:0;overflow-wrap:anywhere}.rkt-notices .rkt-notices-toolbar>div{flex-wrap:wrap}`}</style><div className="rkt-notices-hero"><div><span>MI CENTRO DE ACTIVIDAD</span><h2>Recordatorios y novedades</h2><p>Entrenamientos de los próximos siete días, desafíos y competiciones.</p></div><div className="rkt-notices-counter"><strong>{unread}</strong><small>sin leer</small></div></div>
  <div className="rkt-notices-toolbar"><div>{(['Todos','Pendientes','Leídos'] as const).map(f=><button type="button" className={filter===f?'active':''} key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f==='Pendientes'?'Sin leer':f}</button>)}</div><span>{visible.length===1?'1 aviso':visible.length+' avisos'}</span></div>
  {error&&<p className="rkt-notices-error" role="alert">{error}</p>}
  {loading?<div className="rkt-notices-empty">Cargando avisos…</div>:visible.length===0?<div className="rkt-notices-empty"><Bell size={32}/><h3>{filter==='Todos'?'No tienes avisos por ahora':'No hay avisos en este filtro'}</h3><p>Las nuevas invitaciones y los entrenamientos próximos aparecerán aquí.</p></div>:<div className="rkt-notices-list">{visible.map(n=><article key={n.id} className={'rkt-notice '+(!seen.includes(n.id)?'unread':'')}><div className={'rkt-notice-icon '+n.kind}>{n.kind==='training'?<Dumbbell size={21}/>:<Swords size={21}/>}</div><div className="rkt-notice-main"><div className="rkt-notice-tags"><span>{n.kind==='training'?'ENTRENAMIENTO':n.kind==='competition'?'COMPETICIÓN':'DESAFÍO'}</span>{n.urgent&&<em>{n.kind==='training'?'Hoy':n.kind==='challenge'?'Responder':'Novedad'}</em>}{!seen.includes(n.id)&&<b>Nuevo</b>}</div><h3>{n.title}</h3><p>{n.detail}</p><small>{n.date?new Date(n.date.includes('T')?n.date:n.date+'T12:00:00').toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'}):'Fecha pendiente'}</small><div className="rkt-notice-actions"><button type="button" onClick={()=>onNavigate(n.kind==='competition'?'Competir':n.action==='Desafíos'?'Competir':'Inicio',n.action,n.kind==='training'?n.date:undefined)}> {n.kind==='training'?'Ver día en mi agenda':n.kind==='competition'?'Mis competiciones':'Ver desafío'} <ArrowRight size={15}/></button>{!seen.includes(n.id)&&<button type="button" className="secondary" disabled={saving!==null} onClick={()=>void mark(n.id)}>{saving===n.id?'Guardando…':'Marcar como leído'}</button>}</div></div></article>)}</div>}
  <p className="rkt-notices-footnote">Marcar un aviso como leído no confirma un partido ni responde a una invitación.</p>
 </div>
}


type RacketonCompetition130={
 id:string;title:string;sport:string;format:string;city:string;region:string;
 venue_name:string|null;starts_on:string;ends_on:string|null;
 registration_opens_on:string|null;registration_closes_on:string|null;
 capacity:number|null;level_min:string|null;level_max:string|null;
 description:string|null;rules_url:string|null;status:string;poster_url:string|null;categories:string[]|null;events:string[]|null;category_system:string|null;
};
const norm23=(v:string)=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase()
const today23=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Madrid'})
type Mate23={user_id:string;display_name:string;city:string;rating:number|null}
function Partner23({sport,userId,choose}:{sport:string;userId:string;choose:(id:string)=>void}){
 const [q,Q]=useState(''),[city,C]=useState(''),[results,R]=useState<Mate23[]|null>(null),[err,E]=useState(''),[picked,P]=useState<Mate23|null>(null)
 useEffect(()=>{
 let live=true
 if(picked||q.trim().length<2)return
 const timer=setTimeout(async()=>{
 try{
 if(!supabase)throw Error()
 const tennis=sport==='Tenis',legacy=['Pádel','Pickleball'].includes(sport)
 const {data,error}=await supabase.rpc(tennis?'search_tennis_players':legacy?'rk_search_sports_04':'rk_search_levels07',{...(tennis?{}:{p_sport:sport}),p_country:'',p_city:city.trim(),p_availability:'',p_min_rating:tennis?1:0,p_max_rating:20})
 if(!live)return
 if(error)throw error
 R(((data||[]) as Mate23[]).filter(m=>m.user_id!==userId&&norm23(m.display_name||'').includes(norm23(q))).slice(0,8))
 }catch{if(live)E('No se pudo consultar el buscador. Prueba de nuevo o usa el identificador de tu pareja.')}
 },350)
 return ()=>{live=false;clearTimeout(timer)}
 },[q,city,picked,sport,userId])
 const reset=()=>{choose('');P(null);R(null);E('')}
 return <div className="mate23"><style>{`
.comp24 .side241 .mate23{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;width:100%;text-align:left;color:#14243c}
.comp24 .side241 .mate23 label{display:grid;gap:6px;font-size:14px;font-weight:600}
.comp24 .side241 .mate23 :is(input,button){padding:10px 12px;border:1px solid #bcc9da;border-radius:12px;width:100%;min-width:0;min-height:46px;font-size:16px;background:white;color:#17233d;box-sizing:border-box}
.comp24 .side241 .mate23 small{font-size:14px;line-height:1.45;color:#465775}
.comp24 .side241 .mate23 summary{cursor:pointer;padding:12px 0;color:#9e1332;font-weight:600}
.comp24 .side241 .mate23 :focus-visible{outline:3px solid #176ccc;outline-offset:2px}
`}</style><b>Tu pareja de dobles</b>
 {picked?<><span>{picked.display_name} · {picked.city}</span><button type="button" onClick={()=>{reset();Q('')}}>Cambiar pareja</button></>:<>
 <label>Nombre del jugador<input value={q} placeholder="Escribe al menos dos letras" onChange={e=>{reset();Q(e.target.value)}}/></label>
 <label>Localidad opcional<input value={city} placeholder="Filtrar por localidad" onChange={e=>{reset();C(e.target.value)}}/></label>
 <small role="status">{err||(q.trim().length<2?'Busca entre los perfiles visibles de este deporte.':!results?'Buscando…':!results.length?'Sin coincidencias. Prueba con otra localidad.':'Elige a tu compañero para enviarle una invitación.')}</small>
 {results?.map(m=><button type="button" key={m.user_id} onClick={()=>{P(m);choose(m.user_id)}}>{m.display_name} · {m.city||'Sin localidad'} · Nivel {m.rating??'—'}</button>)}
 <details><summary>Usar identificador RACKETON</summary><input aria-label="Identificador de pareja" onChange={e=>choose(e.target.value.trim())}/></details></>}
 </div>
}
function Nav23({current,go}:{current:string;go:(s:string)=>void}){
 return <div className="hub23 rk34"><style>{'.hub23{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:16px}.hub23 button,.mate23 button{cursor:pointer;background:white;color:#192134;border:1px solid #dfe3ec;font-weight:700;font-size:14px;padding:12px 16px;border-radius:22px;min-height:44px}.hub23 button[aria-pressed=true]{background:#161c30;color:white}.mate23{display:grid;gap:9px;padding:14px;background:#f4f6fb;border-radius:14px;color:#15223a;min-width:0}.mate23 input{box-sizing:border-box;width:100%;border:1px solid #ccd4e0;background:white;color:#151c30;border-radius:10px;padding:10px;min-height:44px}.mate23 summary{cursor:pointer;font-size:13px}.mate23 button{white-space:normal;overflow-wrap:anywhere}.hub23 button:hover{border-color:#ba1235}'}</style>
 <style>{'.hub23.rk34{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.rk34.hub23 button{display:flex;align-items:center;justify-content:center;gap:8px;padding:14px 5px;border-radius:14px;min-width:0}.rk34.hub23 button[aria-pressed=true]{background:#bd1035;border-color:#bd1035;color:white}@media(max-width:620px){.rk34.hub23 button{flex-direction:column;text-align:center;font-size:12px;padding:10px 3px;overflow-wrap:anywhere}}'}</style>
 {['Explorar competiciones','Mis ligas','Mis competiciones'].map((v,i)=><button type="button" key={v} aria-pressed={v===current} onClick={()=>go(v)}>{[<Trophy size={18}/>,<Users size={18}/>,<CalendarDays size={18}/>][i]}{['Explorar competiciones','Mis ligas','Mis competiciones'][i]}</button>)}</div>
}
function Cover24({sport,title,start,mode,poster}:{sport:string;title:string;start?:string|null;mode:string;poster?:string|null}){
 const date=start?new Date(start.slice(0,10)+'T12:00:00'):null
 return <div className="cover24">
 <svg className="art24" viewBox="0 0 310 240" aria-hidden="true"><g transform="rotate(-29 155 120)" fill="none" stroke="white" strokeWidth="2"><path opacity=".2" d="M66 -48H244V288H66Z M86 -48V288M224 -48V288M86 34H224M86 206H224M155 34V206"/><path opacity=".8" d="M51 120H259"/><circle cx="185" cy="80" r="8" fill="white"/><path d="M185 94V161" opacity=".35" strokeDasharray="3 5"/></g></svg>
 {poster&&<a href={poster} target="_blank" rel="noopener noreferrer" aria-label="Abrir cartel" className="poster24"><img src={poster} alt="Cartel"/></a>}
 <div className="words24"><span>{sport} · {mode}</span><strong>{title}</strong></div>
 {date&&<div className="date24"><b>{date.getDate()}</b>{date.toLocaleDateString('es-ES',{month:'short'})}</div>}</div>
}
function CompetitionExplorer130({userId}:{userId:string}){
 const [items,setItems]=useState<RacketonCompetition130[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState('');
 const [sport,setSport]=useState('Todos');
 const [region,setRegion]=useState('');
 const [query,setQuery]=useState('');
 const [status,setStatus]=useState('Inscripción abierta');
 const [selected,setSelected]=useState<RacketonCompetition130|null>(null);
 const [categoryFilter,setCategoryFilter]=useState('Todas');
 const [publicEvents,setPublicEvents]=useState<CompetitionEvent133[]>([]);
 const [registrations,setRegistrations]=useState<Array<{id:string;event_id:string;player_id:string;partner_id:string|null;status:string}>>([]);
 const [counts,setCounts]=useState<Record<string,number>>({});
 const [eligibility,setEligibility]=useState<Record<string,{allowed:boolean;reason:string;rating:number|null;age:number|null}>>({});
 const [partner,setPartner]=useState<Record<string,string>>({});
 useEffect(()=>{setPartner({});setFocus116('');setEnrollMessage('')},[selected,categoryFilter]);
 const [enrolling,setEnrolling]=useState<string|null>(null);
 const [enrollMessage,setEnrollMessage]=useState('');
 const [enrollError,setEnrollError]=useState(false);
 const refreshEnrollments=async()=>{
  if(!supabase)return;
  const [mine,totals]=await Promise.all([
   supabase.from('racketon_event_entries').select('id,event_id,player_id,partner_id,status').or(`player_id.eq.${userId},partner_id.eq.${userId}`),
   supabase.from('racketon_event_entry_counts').select('event_id,confirmed_count')
  ]);
  if(mine.error||totals.error){setReady116(false);setEnrollError(true);setEnrollMessage('Error al consultar inscripciones: '+(mine.error?.message||totals.error?.message));return;}
  setReady116(true);setRegistrations((mine.data||[]) as Array<{id:string;event_id:string;player_id:string;partner_id:string|null;status:string}>);
  setCounts(Object.fromEntries((totals.data||[]).map((x:{event_id:string;confirmed_count:number})=>[x.event_id,x.confirmed_count])));
 };
 const [focus116,setFocus116]=useState('')
 const [ready116,setReady116]=useState(false)
 const act116=async(ev:CompetitionEvent133,action:'join'|'accept'|'reject'|'cancel',entry?:string)=>{
  if(!supabase||enrolling||!ready116)return
  const doubles=ev.discipline.toLowerCase().includes('dobles')
  const mate=doubles?(partner[ev.id]||'').trim():null
  setFocus116(ev.id)
  if(action==='join'&&doubles&&(!mate||mate.toLowerCase()===userId.toLowerCase()||!/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(mate))){
   setEnrollError(true);setEnrollMessage('Selecciona a otro jugador como pareja.');return
  }
  const label={join:doubles?'Enviar invitación de pareja':'Inscribirme',accept:'Aceptar la invitación',reject:'Rechazar la invitación',cancel:'Cancelar la inscripción'}[action]
  if(!window.confirm('¿'+label+'?\n'+selected?.title+' · '+ev.category+' · '+ev.discipline+(action==='cancel'&&doubles?'\nLa baja afecta a la pareja completa.':'')))return
  setEnrolling(ev.id);setEnrollMessage('')
  try{
   const {error}=action==='join'?await supabase.rpc('racketon_register_event_139',{p_event_id:ev.id,p_partner_id:mate}):action==='cancel'?await supabase.rpc('racketon_cancel_entry_136',{p_entry_id:entry}):await supabase.rpc('racketon_confirm_partner_135',{p_entry_id:entry,p_accept:action==='accept'})
   if(error)throw error
   setEnrollError(false)
   setEnrollMessage({join:doubles?'Invitación enviada. Tu pareja debe aceptarla.':'Inscripción confirmada.',accept:'Pareja confirmada.',reject:'Invitación rechazada.',cancel:'Inscripción cancelada.'}[action])
   setPartner(v=>({...v,[ev.id]:''}))
   await refreshEnrollments()
  }catch{setEnrollError(true);setEnrollMessage('No se pudo verificar el cambio. Consulta Mis inscripciones antes de repetirlo.')}
  finally{setEnrolling(null)}
 }
 useEffect(()=>{void refreshEnrollments()},[userId]);
 useEffect(()=>{
  let active=true;
  async function load(){
   if(!supabase){setError('Supabase no está configurado.');setLoading(false);return;}
   const {data,error:err}=await supabase.from('racketon_competitions')
    .select('id,title,sport,format,city,region,venue_name,starts_on,ends_on,registration_opens_on,registration_closes_on,capacity,level_min,level_max,description,rules_url,status,poster_url,categories,events,category_system')
    .eq('is_published',true).order('starts_on',{ascending:true}).limit(250);
   if(!active)return;
   if(err)setLoading(false);
   if(err){setError('No se pudieron consultar las competiciones: '+err.message);return;}
   setItems((data||[]) as RacketonCompetition130[]);
   const {data:eventData,error:eventError}=await supabase.from('racketon_competition_events').select('id,competition_id,category,discipline,capacity,status,starts_on,registration_closes_on,notes,is_active,eligibility_mode,rating_min,rating_max,age_min,age_max').eq('is_active',true).order('category');
   if(!active)return;
   setLoading(false);if(eventError){setError('No se pudieron cargar las pruebas: '+eventError.message);return;}
   setPublicEvents((eventData||[]) as CompetitionEvent133[]);
  }
  void load();return()=>{active=false};
 },[]);
 useEffect(()=>{let active=true;const load=async()=>{if(!supabase||!publicEvents.length)return;const ids=publicEvents.map(e=>e.id);const {data,error:e}=await supabase.rpc('racketon_my_event_eligibility_139',{p_event_ids:ids});if(active){if(e){setEnrollError(true);setEnrollMessage('No se pudo comprobar la elegibilidad: '+e.message);}else setEligibility(Object.fromEntries((data||[]).map((x:{event_id:string;allowed:boolean;reason:string;rating:number|null;age:number|null})=>[x.event_id,x])));}};void load();return()=>{active=false};},[publicEvents,userId]);
 const today=today23();
 const norm115=(v:string)=>v.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ')
 const matching115=(x:RacketonCompetition130)=>publicEvents.filter(e=>e.competition_id===x.id&&(categoryFilter==='Todas'||categoryFilter===e.category))
 const open115=(x:RacketonCompetition130,e:CompetitionEvent133)=>e.status==='registration_open'&&x.status!=='cancelled'&&(!x.ends_on||x.ends_on>=today)&&(!x.registration_opens_on||x.registration_opens_on<=today)&&(!x.registration_closes_on||x.registration_closes_on>=today)&&(!e.registration_closes_on||e.registration_closes_on>=today)
 const phase=(x:RacketonCompetition130)=>{
  if(x.status==='cancelled')return 'Cancelada'
  if(x.ends_on&&x.ends_on<today)return 'Finalizada'
  const events=matching115(x)
  if(events.some(e=>open115(x,e)))return 'Inscripción abierta'
  if(x.starts_on&&x.starts_on<=today)return 'En curso'
  if(x.registration_closes_on&&x.registration_closes_on<today)return 'Inscripción cerrada'
  if(x.registration_opens_on&&x.registration_opens_on>today)return 'Próximamente'
  return events.length?'Inscripción cerrada':'Sin pruebas'
 }
 const filtered=items.filter(x=>{
  const events=matching115(x)
  const hay=norm115([x.title,x.sport,x.format,x.description,x.venue_name,x.city,x.region,...events.map(e=>e.category+' '+e.discipline)].join(' '))
  return (sport==='Todos'||norm115(x.sport)===norm115(sport))
   &&norm115([x.city,x.region,x.venue_name].join(' ')).includes(norm115(region))
   &&norm115(query).split(' ').every(word=>hay.includes(word))
   &&(status==='Todas'||phase(x)===status)&&(categoryFilter==='Todas'||events.length>0)
 })
 const reset115=()=>{setStatus('Todas');setQuery('');setRegion('');setSport('Todos');setCategoryFilter('Todas')}
 const summary115=(x:RacketonCompetition130)=>{
  const events=matching115(x)
  const open=events.filter(e=>open115(x,e))
  const deadlines=open.map(e=>[x.registration_closes_on,e.registration_closes_on].filter((v):v is string=>!!v).sort()[0]).filter(Boolean).sort()
  const labels=[...new Set((open.length?open:events).map(e=>e.category+' · '+e.discipline))]
  return <div style={{margin:'0 16px 12px',padding:14,background:'#f3f6fb',color:'#152744',borderRadius:14,overflowWrap:'anywhere'}}>
   <strong>{open.length?open.length===1?'1 prueba abierta':open.length+' pruebas abiertas':events.length?'Pruebas del torneo':'Pruebas por publicar'}</strong>
   {labels.slice(0,2).map(v=><div key={v} style={{marginTop:6}}>{v}</div>)}
   {labels.length>2&&<small>Y {labels.length-2} más</small>}
   {deadlines.length>0&&<div style={{marginTop:10,color:'#a01335',fontWeight:700}}>{deadlines[0]===today?'El plazo termina hoy':(open.length>1?'Primer cierre · ':'Cierre · ')+date(deadlines[0])}</div>}
   {open.length>0&&!deadlines.length&&<div>Cierre por confirmar</div>}
  </div>
 }
 const date=(x:string|null)=>x?new Date(x+'T12:00:00').toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'}):'Por confirmar';
 return <div className="rkt-comp130 comp24">
  <style>{`.rkt-comp130{max-width:1120px;display:grid;gap:19px}.rkt-comp130 *{box-sizing:border-box}.rkt-comp130-hero{background:linear-gradient(115deg,#171b29,#4b1427 72%,#bd1539);color:white;padding:30px;border-radius:20px}.rkt-comp130-hero small{color:#ffb5c4;font-weight:900;letter-spacing:1.6px}.rkt-comp130-hero h2{font-size:clamp(24px,3vw,35px);margin:10px 0}.rkt-comp130-hero p{max-width:630px;color:#e8dce2;font-size:14px;line-height:1.6}.rkt-comp130-filter{background:#fff;border:1px solid #e8eaf0;padding:18px;border-radius:16px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px}.rkt-comp130-filter label{display:grid;gap:7px;font-size:11px;font-weight:850;color:#667085}.rkt-comp130-filter input,.rkt-comp130-filter select{width:100%;padding:12px;border-radius:9px;border:1px solid #dfe3e9;background:white;color:#1b2636;font-size:13px}.rkt-comp130-count{font-size:13px;color:#667085}.rkt-comp130-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}.rkt-comp130-card{background:white;border:1px solid #e7eaf0;border-radius:16px;padding:20px;display:grid;gap:12px}.rkt-comp130-card h3{margin:0;font-size:19px;color:#182032}.rkt-comp130-card p{margin:0;font-size:13px;color:#697487}.rkt-comp130-top{display:flex;align-items:center;justify-content:space-between;gap:9px}.rkt-comp130-tag{border-radius:100px;background:#fff0f3;color:#b81235;padding:7px 11px;font-size:11px;font-weight:850}.rkt-comp130-status{font-size:11px;font-weight:850;color:#667085}.rkt-comp130-details{display:grid;gap:9px;font-size:12px;color:#475467}.rkt-comp130-card button,.rkt-comp130-back{border:0;background:#c8102e;color:white;border-radius:10px;padding:12px 16px;cursor:pointer;font-weight:850;text-align:center}.rkt-comp130-empty{background:white;border:1px dashed #d7dce5;border-radius:16px;padding:40px 20px;text-align:center;color:#667085;line-height:1.6}.rkt-comp130-info{background:#fff7ed;border:1px solid #fed7aa;color:#92400e;padding:13px;border-radius:10px;font-size:12px}.rkt-comp130-detail{background:white;border:1px solid #e8eaf0;padding:24px;border-radius:18px;display:grid;gap:16px}.rkt-comp130-detail h2{margin:0}.rkt-comp130-detail p{line-height:1.7;color:#536075;white-space:pre-wrap}.rkt-comp130-detail dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.rkt-comp130-detail dl div{padding:12px;background:#f8fafc;border-radius:10px}.rkt-comp130-detail dt{font-size:11px;color:#667085}.rkt-comp130-detail dd{margin:5px 0 0;font-weight:800;font-size:13px}.rkt-comp130-detail a{color:#c8102e;font-weight:800;overflow-wrap:anywhere}.rkt135-entry{display:grid;gap:16px}.rkt135-entry h3{margin:6px 0 0}.rkt135-tabs{display:flex;flex-wrap:wrap;gap:8px}.rkt135-tabs button{border:1px solid #e5e7eb;background:#fff;border-radius:100px;padding:9px 13px;color:#475569;font-weight:800;cursor:pointer}.rkt135-tabs button.active{background:#c8102e;color:white;border-color:#c8102e}.rkt135-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.rkt135-card{border:1px solid #e5e7eb;border-radius:14px;padding:17px;display:grid;gap:10px;background:#fff}.rkt135-card-top{display:flex;justify-content:space-between;gap:8px;align-items:center;font-size:11px;font-weight:800}.rkt135-card h4{margin:0;font-size:16px}.rkt135-card p{margin:0;color:#64748b;font-size:12px}.rkt135-card small{color:#64748b}.rkt135-card button,.rkt135-invite button{border:0;background:#c8102e;color:white;padding:12px;border-radius:9px;font-weight:850;cursor:pointer}.rkt135-card button:disabled{background:#e5e7eb;color:#667085;cursor:not-allowed}.rkt135-open{color:#166534}.rkt135-closed{color:#9f1239}.rkt135-partner{font-size:12px;font-weight:800;color:#475569;display:grid;gap:5px}.rkt135-partner input{border:1px solid #dbe1e9;border-radius:8px;padding:10px;width:100%;min-width:0}.rkt135-confirmed{background:#f0fdf4;color:#166534;padding:10px;border-radius:9px;font-weight:800;font-size:12px}.rkt135-feedback,.rkt135-invite{padding:13px;border-radius:10px;background:#f8fafc}.rkt135-invite{display:flex;align-items:center;gap:9px;flex-wrap:wrap}.rkt135-invite span{font-size:12px}.rkt135-invite button{padding:9px}.rkt135-invite button:last-child{background:#64748b}@media(max-width:700px){.rkt135-grid{grid-template-columns:1fr}}@media(max-width:760px){.rkt-comp130-filter{grid-template-columns:repeat(2,minmax(0,1fr))}.rkt-comp130-grid{grid-template-columns:1fr}.rkt-comp130-detail dl{grid-template-columns:1fr}}@media(max-width:420px){.rkt-comp130-filter{grid-template-columns:1fr}}`}</style>
  {!selected&&<div className="title24"><h2>Explora competiciones</h2><span role="status">{loading?'Consultando…':filtered.length===1?'1 competición':filtered.length+' competiciones'}</span></div>}
  {selected?<div className="rkt-comp130-detail"><button className="rkt-comp130-back" type="button" onClick={()=>{setPartner({});setSelected(null)}}>← Volver a competiciones</button><Cover24 sport={selected.sport} mode={selected.format} title={selected.title} start={selected.starts_on} poster={selected.poster_url}/>
 <div className="info241">
 <div><Pin24/><span>Sede<b>{selected.venue_name||'Por confirmar'}</b>{[selected.city,selected.region].filter(Boolean).join(' · ')}</span></div>
 <div><Cal24/><span>Torneo<b>{date(selected.starts_on)}</b>{selected.ends_on&&selected.ends_on!==selected.starts_on?'Hasta el '+date(selected.ends_on):'Inicio'}</span></div>
 <div><Clock24/><span>Inscripciones<b>{phase(selected)}</b>{selected.registration_closes_on?'Cierre · '+date(selected.registration_closes_on):'Consultar cada prueba'}</span></div></div>
 {(selected.level_min||selected.level_max)&&<div>Nivel · {selected.level_min||'Sin mínimo'} – {selected.level_max||'Sin máximo'}</div>}
 {selected.description&&<div className="desc24">{selected.description}</div>}{selected.rules_url&&/^https:\/\//i.test(selected.rules_url)&&<a href={selected.rules_url} target="_blank" rel="noopener noreferrer">Consultar reglamento del organizador ↗</a>}<div className="rkt135-entry"><div className="order24"><Schedule153 key={selected.id} competitionId={selected.id} ids={[userId,...registrations.filter(r=>r.status==="confirmed").map(r=>r.id)]}/></div><h3>Elige tu prueba</h3><div className="rkt135-tabs">{Array.from(new Set(publicEvents.filter(ev=>ev.competition_id===selected.id).map(ev=>ev.category))).map(cat=><button key={cat} type="button" className={categoryFilter===cat?'active':''} onClick={()=>setCategoryFilter(cat)}>{cat}</button>)}<button type="button" className={categoryFilter==='Todas'?'active':''} onClick={()=>setCategoryFilter('Todas')}>Todas</button></div><div className="rkt135-grid">{publicEvents.filter(ev=>ev.competition_id===selected.id&&(categoryFilter==='Todas'||categoryFilter===ev.category)).map(ev=>{const mine=registrations.find(r=>r.event_id===ev.id&&['confirmed','pending_partner'].includes(r.status));const doubles=ev.discipline.toLowerCase().includes('dobles');const used=counts[ev.id]||0;const full=ev.capacity!==null&&used>=ev.capacity;const eligible=eligibility[ev.id];const open=open115(selected,ev);const free=ev.capacity==null?null:Math.max(0,ev.capacity-used)
 const close=[selected.registration_closes_on,ev.registration_closes_on].filter((v):v is string=>!!v).sort()[0]
 return <article key={ev.id} className="rkt135-card entry241">
 <div className="main241"><div className="event241"><div className="type241">{doubles?<Pair241/>:<Single241/>}</div>
 <div><span>{ev.category}</span><h4>{ev.discipline}</h4></div>
 <b className={open&&!full?'available241':'closed241'}>{open?(full?'Completa':'Inscripción abierta'):ev.status==='registration_open'?phase(selected)==='Próximamente'?'Próximamente':'Inscripción cerrada':eventStatuses133.find(([v])=>v===ev.status)?.[1]||'Cerrada'}</b></div>
 <div className="conditions241">
 <div><Cal24 size={16}/><span>Fecha de juego<b>{date(ev.starts_on||selected.starts_on)}</b></span></div>
 <div><Clock24 size={16}/><span>Fin de inscripción<b>{date(close||null)}</b></span></div>
 <div><Shield241 size={16}/><span>Requisitos<b>{ev.eligibility_mode==='rating'?`Rating ${ev.rating_min??'—'} a ${ev.rating_max??'—'}`:ev.eligibility_mode==='age'?`Edad ${ev.age_min??'sin mínimo'} a ${ev.age_max??'sin máximo'} años`:ev.eligibility_mode==='combined'?`Rating ${ev.rating_min??'—'}–${ev.rating_max??'—'} y edad ${ev.age_min??'—'}–${ev.age_max??'—'}`:'Categoría abierta'}</b></span></div>
 </div>{ev.notes&&<small>{ev.notes}</small>}</div>
 <div className="side241">
 {free===null?<b>Plazas por confirmar</b>:<div className="capacity241">
 <div className="ring241" style={{background:'conic-gradient('+(free?'#00846d':'#ba1936')+' '+(100*free/(ev.capacity||1))+'%,#dce4ec 0)'}} aria-hidden="true"><b>{free}</b></div>
 <div><strong>{free} de {ev.capacity}</strong><span>{doubles?'Plazas de pareja libres':'Plazas libres'}</span></div></div>}
 {eligible&&!mine&&<small className={eligible.allowed?'yes241':'no241'}>{eligible.allowed?'✓ Cumples los requisitos':eligible.reason}{eligible.rating!=null?' · Rating '+Number(eligible.rating).toFixed(2).replace('.',','):''}</small>}
 {focus116===ev.id&&enrollMessage&&<div role={enrollError?'alert':'status'} style={{padding:10,color:enrollError?'#931334':'#075749',background:'white',borderRadius:10}}>{enrollMessage}</div>}
 {!ready116?<button type="button" onClick={()=>void refreshEnrollments()}>Actualizar inscripciones</button>:mine?<div style={{display:'grid',gap:10,padding:14,borderRadius:14,background:mine.status==='confirmed'?'#ddf7ef':'#fff3d4',color:'#152744',overflowWrap:'anywhere'}}>
 <strong>{mine.status==='confirmed'?'✓ Inscripción confirmada':mine.partner_id===userId?'Invitación para jugar dobles':'Esperando a tu pareja'}</strong>
 {mine.status==='pending_partner'&&mine.partner_id===userId?<><span>Confirma si quieres jugar esta prueba.</span>
 <button type="button" disabled={!!enrolling} onClick={()=>void act116(ev,'accept',mine.id)}>Aceptar pareja</button>
 <button type="button" style={{background:'white',color:'#981637',minHeight:44}} disabled={!!enrolling} onClick={()=>void act116(ev,'reject',mine.id)}>Rechazar invitación</button></>:mine.player_id===userId&&open&&<button type="button" style={{background:'white',color:'#981637',minHeight:44}} disabled={!!enrolling} onClick={()=>void act116(ev,'cancel',mine.id)}>Cancelar inscripción</button>}
 </div>:<>{doubles&&open&&!full&&<Partner23 key={categoryFilter} sport={selected.sport} userId={userId} choose={id=>setPartner(v=>({...v,[ev.id]:id}))}/>}<button type="button" disabled={!open||full||(doubles&&!partner[ev.id])||!!enrolling||!eligible?.allowed} onClick={()=>void act116(ev,'join')}>{enrolling===ev.id?'Inscribiendo…':!open?'Inscripción cerrada':full?'Plazas agotadas':!eligible?'Verificando requisitos…':!eligible.allowed?'No apto':doubles?'Invitar a mi pareja':'Inscribirme'}{open&&!full&&eligible?.allowed&&<Arrow24 size={18}/>}</button></>}</div>{['draw_published','in_progress','completed'].includes(ev.status)&&<Groups157 eventId={ev.id} mine={mine?.status==="confirmed"?mine.id:undefined}/>}</article>})}</div>{publicEvents.filter(ev=>ev.competition_id===selected.id).length===0&&<p>No hay pruebas activas publicadas.</p>}{!focus116&&enrollMessage&&<div role="status" className="rkt135-feedback" style={{color:enrollError?'#9f1239':'#166534'}}>{enrollMessage}</div>}</div></div>:<>
  <div className="hub23 phases24">{['Inscripción abierta','Próximamente','En curso','Todas'].map(v=><button type="button" key={v} aria-pressed={status===v} onClick={()=>setStatus(v)}>{v}</button>)}</div>
  <div className="rkt-comp130-filter"><label>Deporte<select value={sport} onChange={e=>setSport(e.target.value)}>{['Todos',...playSports].map(x=><option key={x}>{x}</option>)}</select></label><label>Ciudad o región<input value={region} onChange={e=>setRegion(e.target.value)} placeholder="Madrid, Alcalá..."/></label><label>Buscar competición<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Torneo, sede o modalidad"/></label><details className="more24"><summary><Filter24 size={16}/> Filtros{categoryFilter!=='Todas'||!['Inscripción abierta','Próximamente','En curso','Todas'].includes(status)?' · activos':''}</summary><div><label>Estado<select value={status} onChange={e=>setStatus(e.target.value)}>{['Todas','Sin pruebas','Inscripción abierta','Próximamente','Inscripción cerrada','En curso','Finalizada','Cancelada'].map(x=><option key={x}>{x}</option>)}</select></label><label>Categoría<select value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)}><option>Todas</option>{Array.from(new Set(publicEvents.map(e=>e.category))).sort().map(c=><option key={c}>{c}</option>)}</select></label></div></details></div>
  {(sport!=='Todos'||query||region||categoryFilter!=='Todas'||status!=='Todas')&&<div style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap',justifyContent:'space-between',color:'#263451'}}>
  <strong>{[sport==='Todos'?'':sport,categoryFilter==='Todas'?'':categoryFilter,status==='Todas'?'':status].filter(Boolean).join(' · ')}</strong>
  <button type="button" onClick={reset115} style={{minHeight:44,borderRadius:12,padding:'8px 16px',background:'#142039',color:'white'}}>Limpiar filtros</button></div>}
  {error?<div className="rkt-comp130-info">{error}</div>:!loading&&filtered.length===0?<div className="rkt-comp130-empty"><strong>No hay competiciones publicadas con estos filtros.</strong><div><button className="primary" onClick={()=>{setStatus('Todas');setQuery('');setRegion('');setSport('Todos');setCategoryFilter('Todas')}}>Ver todas las competiciones</button></div></div>:<div className="rkt-comp130-grid">{filtered.map(x=><article className="ticket24" key={x.id}><Cover24 title={x.title} sport={x.sport} mode={x.format} start={x.starts_on} poster={x.poster_url}/>
 <div className="facts24"><span><Pin24 size={17}/>{[x.venue_name,x.city,x.region].filter(Boolean).join(' · ')}</span>
 <span><Cal24 size={17}/>{date(x.starts_on)}{x.ends_on&&x.ends_on!==x.starts_on?' – '+date(x.ends_on):''}</span>
 </div>{summary115(x)}
 <div className="foot24"><b className={phase(x)==='Inscripción abierta'?'open24':''}>{phase(x)}</b>
 <button type="button" aria-label={"Ver competición · "+x.title} onClick={()=>{setSelected(x);window.scrollTo(0,0)}}>Ver competición <Arrow24 size={17}/></button></div></article>)}</div>}
  </>}
 </div>;
}


type ClubCompetitionForm131={
 title:string;sport:string;format:string;city:string;region:string;venue_name:string;
 starts_on:string;ends_on:string;registration_opens_on:string;registration_closes_on:string;
 capacity:string;level_min:string;level_max:string;description:string;rules_url:string;
 poster_url:string;category_system:string;categories:string[];events:string[];
};
const emptyCompetition131:ClubCompetitionForm131={
 title:'',sport:'Tenis',format:'Individual',city:'',region:'',venue_name:'',
 starts_on:'',ends_on:'',registration_opens_on:'',registration_closes_on:'',
 capacity:'',level_min:'',level_max:'',description:'',rules_url:'',
 poster_url:'',category_system:'Edad',categories:[],events:[]
};

type CompetitionEvent133={is_active:boolean;id:string;competition_id:string;category:string;discipline:string;capacity:number|null;status:string;starts_on:string|null;registration_closes_on:string|null;notes:string|null;eligibility_mode?:string;rating_min?:number|null;rating_max?:number|null;age_min?:number|null;age_max?:number|null};
const eventStatuses133=[['draft','Borrador'],['registration_open','Inscripción abierta'],['registration_closed','Inscripción cerrada'],['draw_published','Cuadro publicado'],['in_progress','En juego'],['completed','Finalizada'],['cancelled','Cancelada']];
type EventSummary137={event_id:string;confirmed_count:number;pending_count:number};
type DrawSlot150={entry_id:string;name:string;rating:number|null;seed:number|null};
type Side117={id:string;name:string;seed?:number|null}
type Game117={stage:string;a?:Side117;b?:Side117;win?:string;score?:string;bye?:boolean}
function Finder117({games,mine}:{games:Game117[];mine?:string}){
 const [q,Q]=useState(''),[stage,S]=useState(''),[only,O]=useState(false)
 const personal=(g:Game117)=>!!mine&&(g.a?.id===mine||g.b?.id===mine)
 const shown=games.filter(g=>(!only||personal(g))&&(!stage||stage===g.stage)&&norm23([g.a?.name,g.b?.name].join(' ')).includes(norm23(q)))
 if(!games.length)return null
 return <section className="find117" aria-label="Localizador de partidos">
 <style>{`.find117{background:#f1f5fa;min-width:0;border-radius:16px;padding:14px;display:grid;gap:12px;color:#15243b;overflow-wrap:anywhere}
 .find117 .controls117,.find117 .list117{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr))}
 .find117 .controls117>*{width:100%;min-width:0;border-radius:10px;background:white;border:1px solid #bcc9d8;min-height:46px;color:#14243c;padding:9px;font-size:16px}
 .find117 .controls117 button[aria-pressed=true]{background:#aa1033;color:white}
 .find117 :focus-visible{outline:3px solid #176ccc;outline-offset:2px}
 .find117 .list117{max-height:430px;overflow:auto;align-items:start}
 .find117 .game117{padding:14px;display:grid;gap:8px;background:white;border-radius:12px;border-left:4px solid #b9c9dc}
 .find117 .game117.mine117{border-color:#bd153b}
 .find117 .game117 small{font-weight:700;color:#5a6679}
 .find117 .game117 strong{color:#00644d}`}</style>
 <b>Localiza un partido</b>
 <div className="controls117">
 <input type="search" aria-label="Buscar jugador o pareja" placeholder="Jugador o pareja" value={q} onChange={e=>Q(e.target.value)}/>
 <select aria-label="Grupo o ronda" value={stage} onChange={e=>S(e.target.value)}><option value="">Todas las fases</option>{Array.from(new Set(games.map(g=>g.stage))).map(t=><option key={t}>{t}</option>)}</select>
 {mine&&<button type="button" aria-pressed={only} onClick={()=>{O(!only);Q('');S('')}}>{only?'Ver todos los partidos':'Mis partidos'}</button>}</div>
 <span role="status">{shown.length?shown.length===1?'1 partido':shown.length+' partidos':only&&!stage&&!q?'Todavía no tienes cruces publicados en esta fase.':'Sin coincidencias. Revisa los filtros.'}</span>
 <div className="list117" tabIndex={0} role="region" aria-label="Partidos encontrados">{shown.map((g,i)=><div key={i} className={'game117'+(personal(g)?' mine117':'')}>
 <small>{g.stage}{personal(g)?' · Tu partido':''}</small>
 {[g.a,g.b].map((p,j)=><div key={j}>{p?<>{p.seed?'['+p.seed+'] ':''}{p.name}{p.id===mine?' · Tú':''}{p.id===g.win&&<strong> · {g.bye?'Clasificado':'Ganador'}</strong>}</>:g.bye?'Pase directo':'Rival por determinar'}</div>)}
 {!g.bye&&<b>{g.score|| (g.win?'Finalizado':'Pendiente')}</b>}</div>)}</div></section>
}
function bracket117(slots:(DrawSlot150|null)[],results:any[]){
 const games:Game117[]=[]
 const side=(x?:DrawSlot150|null)=>x?{id:x.entry_id,name:x.name,seed:x.seed}:undefined
 for(let r=0;r<Math.log2(slots.length);r++){
 const n=slots.length/2**(r+1)
 for(let i=0;i<n;i++){
 const m=results.find(v=>v.round===r&&v.match===i)
 const a=side(r?m?.a:slots[i*2]),b=side(r?m?.b:slots[i*2+1])
 if(a||b)games.push({a,b,stage:n===1?'Final':n===2?'Semifinales':n===4?'Cuartos de final':n===8?'Octavos de final':'Ronda de '+2*n,win:m?.winner?.entry_id,score:m?.score,bye:r===0&&(!a||!b)})
 }}
 return games
}
function Groups157({eventId,organizer=false,mine}:{eventId:string;organizer?:boolean;mine?:string}){
 const [data,setData]=useState<any>(null),[loaded,setLoaded]=useState(false),[mode,setMode]=useState('draw'),[count,setCount]=useState(2),[method,setMethod]=useState('rating'),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const [mixed,setMixed]=useState(false),[qualifiers,setQualifiers]=useState(2);
 const mixedRun=async(generate=false)=>{if(!supabase)return;setBusy(true);try{const {data,error:e}=await supabase.rpc("racketon_mixed_158_rpc",{p_event:eventId,...(generate?{p_qualifiers:qualifiers}:{})});if(e){setError(e.message);return;}setMixed(Boolean(data));}finally{setBusy(false);}};
 const run=async(action:string,extra:Record<string,unknown>={})=>{if(!supabase)return;setBusy(true);setError('');try{const {data:d,error:e}=await supabase.rpc('racketon_groups_rpc_157',{p_event:eventId,p_action:action,...extra});if(e){setError(e.message);return;}setData(d);setLoaded(true);if(d)setMode('groups');}finally{setBusy(false);}};
 useEffect(()=>{setLoaded(false);setData(null);setMode('draw');void run('read');setMixed(false);void mixedRun();},[eventId]);
 const result=(a:any,b:any)=>data?.results?.[[a.id,b.id].sort().join(':')];
 if(!loaded)return <p>{error||'Cargando formato de competición…'}</p>;
 return <section style={{display:'grid',gap:12,minWidth:0}}>{organizer&&!data&&<div style={{display:'flex',gap:8}}><button onClick={()=>setMode('draw')}>Eliminación directa</button><button onClick={()=>setMode('groups')}>Fase de grupos</button></div>}{mode==='draw'&&!data?<Draw150 eventId={eventId} organizer={organizer} mine={mine}/>:<div style={{border:'1px solid #dbe1e8',borderRadius:12,overflow:'hidden',background:'white',color:'#202733'}}><div style={{background:'#b51230',color:'white',padding:16}}><small>RACKETON COMPETITION</small><h3 style={{margin:0}}>Fase de grupos</h3></div><div style={{padding:14,display:'grid',gap:14}}>{error&&<p role="alert">{error}</p>}{organizer&&!data&&<><label>Número de grupos <input type="number" min={1} max={32} value={count} onChange={e=>setCount(Number(e.target.value))}/></label><label>Método <select value={method} onChange={e=>setMethod(e.target.value)}><option value="rating">Equilibrado por rating</option><option value="random">Aleatorio</option></select></label><button disabled={busy} onClick={()=>{if(window.confirm('¿Generar grupos definitivos en borrador? No se podrán volver a sortear.'))void run('generate',{p_count:count,p_method:method});}}>Generar grupos</button></>}{data&&<><strong>{data.published?'Publicado':'Borrador'}</strong>{organizer&&!data.published&&<button disabled={busy} onClick={()=>{if(window.confirm('¿Publicar grupos?'))void run('publish');}}>Publicar grupos</button>}{!organizer&&data.published&&<Finder117 mine={mine} games={data.groups.flatMap((group:Side117[],i:number)=>group.flatMap((a,j)=>group.slice(j+1).map(b=>({a,b,stage:'Grupo '+(i+1),win:result(a,b)?.winner,score:result(a,b)?.score}))))}/>}
 {data.groups.map((group:any[],i:number)=>{const standings=group.map(a=>{const played=group.filter(b=>b.id!==a.id&&result(a,b));return {...a,pj:played.length,pg:played.filter(b=>result(a,b).winner===a.id).length};}).sort((a,b)=>b.pg-a.pg);return <div key={i} style={{border:'1px solid #dbe1e8',borderRadius:8,overflow:'hidden'}}><div style={{background:'#202733',color:'white',padding:10,fontWeight:700}}>GRUPO {i+1}</div><div style={{overflowX:'auto'}}><table style={{width:'100%',borderCollapse:'collapse',textAlign:'left'}}><thead><tr>{['Participante','PJ','PG','PP'].map(h=><th key={h} style={{padding:8}}>{h}</th>)}</tr></thead><tbody>{standings.map(a=><tr key={a.id} style={{background:mine===a.id?'#ffe9ee':undefined,borderTop:'1px solid #e2e5eb'}}><td style={{padding:8}}>{a.name}</td><td>{a.pj}</td><td style={{color:'#15803d',fontWeight:700}}>{a.pg}</td><td>{a.pj-a.pg}</td></tr>)}</tbody></table></div><small style={{display:'block',padding:8}}>Orden por victorias; empates sin resolver.</small><div style={{padding:10,display:'grid',gap:8}}>{group.flatMap((a,j)=>group.slice(j+1).map(b=>{const r=result(a,b);return <div key={a.id+b.id} style={{borderTop:'1px solid #e2e5eb',paddingTop:8}}><strong>{a.name} — {b.name}</strong><div>{r?`Ganador: ${r.winner===a.id?a.name:b.name} · ${r.score}`:'Pendiente'}</div>{organizer&&data.published&&!mixed&&!r&&[a,b].map(w=><button key={w.id} disabled={busy} onClick={()=>{const score=window.prompt('Marcador desde la perspectiva del ganador');if(score?.trim()&&window.confirm('¿Confirmar resultado?'))void run('result',{p_group:i,p_a:a.id,p_b:b.id,p_winner:w.id,p_score:score});}}>Gana {w.name}</button>)}</div>;}))}</div></div>;})}</>}</div></div>}{data?.published&&organizer&&!mixed&&<div style={{padding:12,border:"1px solid #dbe1e8",borderRadius:10}}><h3>Fase final eliminatoria</h3><label>Clasificados por grupo <select value={qualifiers} onChange={e=>setQualifiers(Number(e.target.value))}><option value={1}>1</option><option value={2}>2</option></select></label><button disabled={busy} onClick={()=>{if(window.confirm("¿Publicar cuadro final definitivo?"))void mixedRun(true);}}>Generar y publicar cuadro final</button>{error&&<p role="alert">{error}</p>}</div>}{mixed&&<><h3>Cuadro final</h3><Draw150 eventId={eventId} organizer={organizer} mine={mine}/></>}</section>;
}

function Draw150({eventId,organizer=false,mine}:{eventId:string;organizer?:boolean;mine?:string}){
 const [draw,setDraw]=useState<{slots:(DrawSlot150|null)[];published:boolean;method?:string;token?:string;hash?:string;generations?:number}|null>(null);const [error,setError]=useState('');const [busy,setBusy]=useState(false);const [seeds,setSeeds]=useState('2');
 const [results,setResults]=useState<any[]>([]);
 const correctScore=async(r:number,i:number,old:string)=>{if(!supabase||busy)return;const score=window.prompt("Nuevo marcador (sin cambiar el ganador)",old);if(!score?.trim())return;const reason=window.prompt("Motivo de rectificación (mínimo 10 caracteres)");if(!reason||reason.trim().length<10)return;setBusy(true);try{const {data,error:e}=await supabase.rpc("racketon_correct_score_156",{p_event:eventId,p_round:r,p_match:i,p_score:score,p_reason:reason});if(e)setError(e.message);else setResults(data||[]);}finally{setBusy(false);}};
 const loadResults=async()=>{if(!supabase)return;const {data,error:e}=await supabase.rpc('racketon_results_154_rpc',{p_event:eventId});if(e)setError(e.message);else setResults(data||[]);};
 const record=async(r:number,i:number,winner:string)=>{if(!supabase||busy)return;const score=window.prompt('Marcador desde la perspectiva del ganador (ej. 6-4 6-3, WO, RET)');if(!score?.trim()||!window.confirm('¿Confirmar resultado definitivo?'))return;setBusy(true);setError('');try{const {data,error:e}=await supabase.rpc('racketon_results_154_rpc',{p_event:eventId,p_round:r,p_match:i,p_winner:winner,p_score:score});if(e)setError(e.message);else setResults(data||[]);}finally{setBusy(false);}};
 useEffect(()=>{if(draw?.published)void loadResults();},[eventId,draw?.published]);
 const [mode,setMode]=useState('automatic');const [positionA,setPositionA]=useState('1');const [positionB,setPositionB]=useState('2');
 const swap=async()=>{if(!supabase||busy||!draw||draw.published)return;setBusy(true);setError('');const {error:e}=await supabase.rpc('racketon_draw_swap_151',{p_event:eventId,p_a:Number(positionA),p_b:Number(positionB),p_expected:draw.slots});if(e)setError(e.message);await load();setBusy(false);};
 const load=async()=>{if(!supabase)return;const {data,error:e}=await supabase.rpc('racketon_draw_read_150',{p_event:eventId});if(e)setError(e.message);else setDraw(data||null);};
 useEffect(()=>{void load()},[eventId]);
 const action=async(publish:boolean)=>{if(!supabase||busy)return;if(!window.confirm(publish?'¿Publicar el cuadro definitivo?':'¿Generar un nuevo sorteo?'))return;const reason=!publish&&draw?window.prompt('Motivo obligatorio de sustitución del cuadro (mínimo 10 caracteres):'):'';if(!publish&&draw&&(!reason||reason.trim().length<10))return;setBusy(true);setError('');const {error:e}=await supabase.rpc('racketon_draw_generate_152',{p_event:eventId,p_seeds:Number(seeds),p_publish:publish,p_mode:publish&&draw?.method==='manual'?'manual':mode,p_reason:reason||''});if(e)setError(e.message);else await load();setBusy(false);};
 return <section style={{minWidth:0,border:'1px solid #e2e5eb',borderRadius:14,padding:16,display:'grid',gap:12,background:'white'}}><div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><strong>Cuadro de competición</strong><small>{draw?.published?'Publicado':draw?'Borrador':'Sin cuadro'}</small></div>{organizer&&!draw?.published&&<div style={{display:'flex',gap:8,flexWrap:'wrap',alignItems:'center'}}><label>Método <select value={mode} onChange={e=>setMode(e.target.value)}><option value="automatic">Sorteo automático bloqueado</option><option value="manual">Cuadro manual editable</option></select></label><label>Cabezas de serie <select value={seeds} onChange={e=>setSeeds(e.target.value)}>{[0,2,4,8,16,32].map(n=><option key={n}>{n}</option>)}</select></label><button disabled={busy} onClick={()=>void action(false)}>{draw?'Sustituir cuadro (con motivo)':'Generar cuadro'}</button>{draw&&<button disabled={busy} onClick={()=>void action(true)}>Publicar cuadro</button>}</div>}{!organizer&&draw?.published&&<Finder117 mine={mine} games={bracket117(draw.slots,results)}/>}
 {draw&&<details style={{background:"#f8fafc",padding:12,borderRadius:10,overflowWrap:"anywhere"}}><summary style={{cursor:"pointer",padding:10}}>Datos del sorteo</summary><strong>{draw.method==='automatic'?'Sorteo automático bloqueado':draw.method==='manual'?'Cuadro elaborado por el organizador':'Cuadro anterior sin acreditación'}</strong><div>Generaciones registradas: {draw.generations||0}</div>{draw.token&&<small>Identificador: {draw.token}<br/>SHA-256 original: {draw.hash}</small>}</details>}{organizer&&draw&&!draw.published&&draw.method!=='automatic'&&<div style={{background:'#f8fafc',padding:14,borderRadius:10,display:'grid',gap:8}}><strong>Editar posiciones del cuadro</strong><small>Selecciona dos posiciones para intercambiarlas. Las cabezas de serie mantienen su posición y no se permiten cruces BYE contra BYE.</small><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{[positionA,positionB].map((v,k)=><label key={k}>Posición {k+1} <select value={v} onChange={e=>(k===0?setPositionA:setPositionB)(e.target.value)}>{draw.slots.map((x,i)=><option key={i} value={i+1} disabled={!!x?.seed}>{i+1} · {x?.name||'BYE'}{x?.seed?' (CS '+x.seed+')':''}</option>)}</select></label>)}<button disabled={busy||positionA===positionB} onClick={()=>void swap()}>Intercambiar y guardar</button></div></div>}{error&&<p style={{color:'#b91c1c'}}>{error}</p>}{draw?<div style={{minWidth:0,maxWidth:'100%',background:'#f5f6f8',borderRadius:12,border:'1px solid #e2e5eb',overflow:'hidden'}}>
 <div style={{background:'#b51230',color:'white',padding:'16px 20px',display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:8}}><div><div style={{fontSize:10,letterSpacing:2,fontWeight:800}}>RACKETON COMPETITION</div><div style={{fontSize:22,fontWeight:800}}>Eliminación directa</div></div><div style={{fontSize:12}}>{draw.slots.filter(Boolean).length} participantes · {draw.slots.length} posiciones</div></div>
 <div style={{padding:'10px 16px',fontSize:12,color:'#475569'}}>Desliza horizontalmente para consultar todas las rondas. · CS: cabeza de serie · Verde: clasificado</div>
 <div tabIndex={0} aria-label="Cuadro de eliminación directa, desplazamiento horizontal" style={{overflowX:'auto',padding:'0 16px 16px'}}>
 <div style={{display:'flex',gap:32,width:'max-content',alignItems:'flex-start'}}>{Array.from({length:Math.log2(draw.slots.length)},(_,r)=>{const count=draw.slots.length/Math.pow(2,r+1);const step=144*Math.pow(2,r);const last=count===1;return <div key={r} style={{width:260,flexShrink:0}}><div style={{padding:'10px 12px',background:'#202733',color:'white',borderRadius:6,fontSize:13,fontWeight:700,display:'flex',justifyContent:'space-between'}}><span>{count===1?'Final':count===2?'Semifinales':count===4?'Cuartos de final':count===8?'Octavos de final':`Ronda de ${count*2}`}</span><span style={{opacity:.75}}>{count}</span></div><div style={{position:'relative',height:draw.slots.length/2*144}}>{Array.from({length:count},(_,i)=>{const m=results.find(v=>v.round===r&&v.match===i);return <div key={i} style={{position:'absolute',top:i*step+(step-120)/2,width:'100%',height:120}}>{!last&&<div aria-hidden="true" style={{position:'absolute',left:'100%',top:60,width:16,height:step/2,borderTop:i%2===0?'2px solid #aab3c0':undefined,borderBottom:i%2===1?'2px solid #aab3c0':undefined,borderRight:'2px solid #aab3c0',transform:i%2===1?'translateY(-100%)':undefined}}/>}{!last&&i%2===0&&<div aria-hidden="true" style={{position:'absolute',left:'calc(100% + 16px)',top:60+step/2,width:16,borderTop:'2px solid #aab3c0'}}/>}<div style={{position:'relative',background:'white',border:'1px solid #d6dce4',borderRadius:8,boxShadow:'0 2px 5px #17203312',overflow:'hidden'}}><div style={{display:'flex',justifyContent:'space-between',padding:'4px 9px',fontSize:10,fontWeight:700,color:'#64748b',background:'#edf0f4'}}><span>PARTIDO {i+1}</span><span>{m?.score?'FINALIZADO':m?.winner?'CLASIFICADO':'PENDIENTE'}</span></div>{[0,1].map(j=>{const x:DrawSlot150|null=r===0?draw.slots[i*2+j]:m?.[j===0?'a':'b']||null;const won=!!x&&m?.winner?.entry_id===x.entry_id;return <div key={j} style={{display:'flex',alignItems:'center',gap:6,height:36,padding:'0 8px',borderBottom:'1px solid #edf0f4',borderLeft:won?'4px solid #15803d':'4px solid transparent',background:won?'#eaf7ef':'white',color:x?'#172033':'#64748b'}}><span style={{fontSize:10,width:22,flexShrink:0}}>{r===0?i*2+j+1:''}</span><span title={x?.name} style={{flex:1,minWidth:0,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',fontSize:12,fontWeight:won?800:600}}>{x?.seed?`[${x.seed}] `:''}{x?.name||(r===0?'BYE':'Por determinar')}</span>{x?.rating!=null&&<span style={{fontSize:10,color:'#64748b'}}>{x.rating}</span>}{won&&<span aria-label="Ganador" style={{color:'#15803d'}}>✓</span>}{organizer&&draw.published&&m?.a&&m?.b&&!m?.winner&&x&&<button type="button" title="Registrar victoria" disabled={busy} style={{fontSize:10,padding:'3px 5px'}} onClick={()=>void record(r,i,x.entry_id)}>Gana</button>}</div>})}<div style={{height:22,padding:'3px 10px',fontSize:11,fontWeight:700,color:'#b51230',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}} title={m?.score||''}>{m?.score||(m?.winner?'Pase automático':'—')}{organizer&&m?.score&&<button type="button" disabled={busy} style={{float:'right',fontSize:10,padding:'0 4px'}} onClick={()=>void correctScore(r,i,m.score)}>Rectificar</button>}</div></div></div>})}</div></div>})}</div></div>
 {results.find(v=>v.round===Math.log2(draw.slots.length)-1&&v.match===0)?.winner&&<div style={{margin:16,padding:16,borderRadius:8,background:'#202733',color:'white'}}><div style={{fontSize:11,letterSpacing:2,color:'#f9c56a'}}>CAMPEÓN</div><strong style={{fontSize:20}}>{results.find(v=>v.round===Math.log2(draw.slots.length)-1&&v.match===0)?.winner?.name}</strong></div>}
 </div>:<small>El cuadro estará disponible cuando el organizador lo publique.</small>}</section>;
}

type Notice119={id:string;title:string;kind:string;body:string}
async function tournaments119(uid:string){
 const db=supabase
 if(!db)throw Error()
 const out:Notice119[]=[]
 const get=(r:any)=>{if(r.error)throw Error();return r.data||[]}
 const entries:EventEntry136[]=get(await db.from('racketon_event_entries').select('id,event_id,player_id,partner_id,status').or('player_id.eq.'+uid+',partner_id.eq.'+uid).eq('status','confirmed'))
 if(!entries.length)return out
 const events:CompetitionEvent133[]=get(await db.from('racketon_competition_events').select('id,category,discipline,competition_id,status').in('id',entries.map(x=>x.event_id)))
 if(!events.length)return out
 const comps:RacketonCompetition130[]=get(await db.from('racketon_competitions').select('id,title,ends_on,status').in('id',Array.from(new Set(events.map(e=>e.competition_id)))))
 const cutoff=new Date(Date.now()-14*86400000).toLocaleDateString('sv-SE',{timeZone:'Europe/Madrid'})
 let partial=false
 for(const c of comps){
 if(c.status==='cancelled'||(c.ends_on&&c.ends_on<cutoff))continue
 const evs=events.filter(e=>e.competition_id===c.id&&['draw_published','in_progress','completed'].includes(e.status))
 if(!evs.length)continue
 const ids=entries.filter(x=>evs.some(e=>e.id===x.event_id)).map(x=>x.id)
 try{
 const s=get(await db.rpc('racketon_schedule_153_rpc',{p_comp:c.id,p_action:'read',p_rows:[],p_settings:{}}))
 const identified=await identify121(s.matches||[],ids)
 for(const row of (s.rows||[]) as Time118[]){
 const m:Match118|undefined=identified.find((v:Match118)=>v.id===row.id)
 if(!m||(!m.own121&&!m.players?.some(p=>p===uid||ids.includes(p))))continue
 const at=clock118(row.start_at)
 if(!at||at.slice(0,10)<today23())continue
 out.push({id:'s:'+c.id+':'+m.id,title:c.title,kind:'Horario',body:at.slice(0,10).split('-').reverse().join('/')+' · '+at.slice(11)+' (Madrid) · '+(row.court||'Pista por confirmar')+' · '+[m.label,m.a,m.b].filter(Boolean).join(' · ')})
 }
 }catch{partial=true}
 for(const e of evs){
 const id=entries.find(x=>x.event_id===e.id)?.id
 if(!id)continue
 const title=[c.title,e.category,e.discipline].join(' · ')
 const add=(key:string,win:string,rival:string,score:string,ref=key)=>{if(win&&score)out.push({id:e.id+':'+ref,title,kind:win===id?'Victoria':'Derrota',body:key+' · Rival: '+rival+' · '+score+' (marcador del ganador)'})}
 try{
 const g=get(await db.rpc('racketon_groups_rpc_157',{p_event:e.id,p_action:'read'}))
 if(g.published)g.groups.forEach((group:Side117[],i:number)=>{
 if(!group.some(p=>p.id===id))return
 for(const b of group.filter(p=>p.id!==id)){
 const r=g.results?.[[id,b.id].sort().join(':')]
 if(r&&[id,b.id].includes(r.winner))add('Grupo '+(i+1),r.winner,b.name,r.score,'g:'+b.id)
 }
 })
 if(g.published){const mixed=await db.rpc('racketon_mixed_158_rpc',{p_event:e.id});if(mixed.error)throw mixed.error;if(!mixed.data)continue}
 }catch{partial=true}
 try{
 const draw=get(await db.rpc('racketon_draw_read_150',{p_event:e.id}))
 if(!draw.published)continue
 const results=get(await db.rpc('racketon_results_154_rpc',{p_event:e.id}))
 for(const game of bracket117(draw.slots,results)){
 if(!game.a||!game.b||!game.win||!game.score||![game.a.id,game.b.id].includes(id))continue
 add(game.stage,game.win,game.a.id===id?game.b.name:game.a.name,game.score)
 }
 }catch{partial=true}
 }
 }
 return {out,partial}
}
function useTour119(uid:string,enabled:boolean,review:boolean){
 const [state,set]=useState<{uid:string;list:Notice119[];failed:boolean;busy:boolean}>({uid:'',list:[],failed:false,busy:false})
 const [version,V]=useState(0)
 const [,paint]=useState(0)
 const [read]=useState(()=>new Map<string,string>())
 const key=(n:Notice119)=>'rk119:'+uid+':'+n.id
 const value=(n:Notice119)=>JSON.stringify([n.kind,n.body])
 const fresh=(n:Notice119)=>{try{return (read.get(key(n))??localStorage.getItem(key(n)))!==value(n)}catch{return read.get(key(n))!==value(n)}}
 const mark=(list:Notice119[])=>{for(const n of list){read.set(key(n),value(n));try{localStorage.setItem(key(n),value(n))}catch{}}paint(v=>v+1)}
 useEffect(()=>{
 if(!enabled)return
 let live=true,busy=false
 const load=async()=>{
 if(busy||document.hidden)return
 busy=true
 set(s=>({...s,busy:true}))
 try{
 const r=await tournaments119(uid)
 if(live)set({uid,list:Array.isArray(r)?r:r.out,failed:!Array.isArray(r)&&r.partial,busy:false})
 }catch{if(live)set(s=>({...s,failed:true,busy:false}))}finally{busy=false}
 }
 void load()
 const t=setInterval(load,180000)
 document.addEventListener('visibilitychange',load)
 return()=>{live=false;clearInterval(t);document.removeEventListener('visibilitychange',load)}
 },[uid,enabled,review,version])
 const list=state.uid===uid&&enabled?state.list:[]
 const unread=list.filter(fresh)
 return {list,unread,mark,fresh,refresh:()=>V(v=>v+1),busy:state.busy,failed:state.failed}
}
function Tour119({t}:{t:ReturnType<typeof useTour119>}){
 return <section className="tour120" aria-label="Avisos de torneos" style={{padding:16,borderRadius:16,background:'#eef3fa',color:'#15243c',marginBottom:16}}>
 <div style={{display:'flex',alignItems:'center',flexWrap:'wrap',gap:12,marginBottom:14}}><style>{`.tour120{font-family:inherit}.tour120 button.rkt-header-chip{background:white;border:1px solid #c2cede;color:#15243c;padding:10px 14px;border-radius:12px;font-weight:600;white-space:normal}.tour120 button:focus-visible{outline:3px solid #176ccc;outline-offset:2px}.tour120 article{line-height:1.45}.tour120 article button{border:0;font-weight:600}`}</style><h3 style={{margin:0}}>Torneos · {t.unread.length} sin leer</h3>
 <button type="button" className="rkt-header-chip" style={{minHeight:44}} disabled={t.busy} onClick={t.refresh}>{t.busy?'Consultando…':'Actualizar'}</button>
 {!!t.unread.length&&<button type="button" className="rkt-header-chip" style={{minHeight:44}} onClick={()=>t.mark(t.unread)}>Marcar todos como leídos</button>}</div>
 {t.failed?<p role="status">No se han podido comprobar todos los torneos. Vuelve a actualizar.</p>:!t.busy&&!t.list.length&&<p>Sin horarios próximos ni resultados recientes.</p>}
 <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,260px),1fr))',gap:12}}>
 {[...t.unread,...t.list.filter(n=>!t.fresh(n))].map(n=><article key={n.id} style={{padding:16,display:'grid',gap:10,background:'white',borderRadius:14,overflowWrap:'anywhere',borderLeft:'4px solid '+(t.fresh(n)?'#b50c35':'#cbd5e1')}}>
 <strong style={{color:n.kind==='Victoria'?'#006950':'#97213b'}}>{n.kind}{t.fresh(n)?' · Nuevo':''}</strong>
 <b>{n.title}</b><span>{n.body}</span>
 {t.fresh(n)&&<button type="button" aria-label={'Marcar como leído · '+n.title+' · '+n.body} style={{minHeight:44,borderRadius:10,background:'#16243c',color:'white'}} onClick={()=>t.mark([n])}>Marcar como leído</button>}</article>)}</div></section>
}
async function identify121(matches:Match118[],ids:string[]){
 const db=supabase
 if(!db||!ids.length)return matches
 const own=new Set<string>()
 const events=new Set(matches.filter(m=>!m.players?.length&&/^[a-f0-9-]{36}:\d+$/i.test(m.id)).map(m=>m.id.split(':')[0]))
 for(const event of events){
 try{
 const {data:d,error}=await db.rpc('racketon_draw_read_150',{p_event:event})
 if(error||!d?.published||!Array.isArray(d.slots))continue
 d.slots.forEach((v:DrawSlot150|null,i:number)=>{if(v&&ids.includes(v.entry_id))own.add(event+':'+Math.floor(i/2))})
 }catch{continue}
 }
 return matches.map(m=>own.has(m.id)?{...m,own121:true}:m)
}
type Match118={own121?:boolean;id:string;label:string;a:string;b:string;players?:string[]}
type Time118={id:string;court:string;start_at:string}
function clock118(raw:string){
 const v=String(raw||'').trim().replace(' ','T')
 if(!/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d/.test(v)||!Number.isFinite(Date.parse(v)))return ''
 if(!/(Z|[+-]\d\d:?\d\d)$/i.test(v))return v.slice(0,16)
 return new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(v)).replace(' ','T')
}
function Order118({matches,rows,ids}:{matches:Match118[];rows:Time118[];ids:string[]}){
 const [query,Q]=useState(''),[date,D]=useState(''),[court,C]=useState(''),[mine,M]=useState(false)
 const byId=new Map(matches.map(m=>[m.id,m]))
 const games=rows.flatMap(r=>{
 const m=byId.get(r.id)
 if(!m)return []
 const at=clock118(r.start_at)
 return [{m,at,date:at.slice(0,10),court:r.court?.trim()||'Pista por confirmar',own:!!m.own121||Array.isArray(m.players)&&m.players.some(p=>ids.includes(p))}]
 }).sort((a,b)=>(a.at||'~').localeCompare(b.at||'~')||a.court.localeCompare(b.court,'es',{numeric:true}))
 const label=(d:string)=>d?new Date(d+'T12:00:00Z').toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}):'Fecha por confirmar'
 const shown=games.filter(g=>(!mine||g.own)&&(!date||date===g.date)&&(!court||court===g.court)&&norm23([g.m.a,g.m.b,g.m.label].join(' ')).includes(norm23(query)))
 function reset(own=false){M(own);D('');C('');Q('')}
 if(!games.length)return <p role="status">Todavía no hay horarios publicados.</p>
 return <div className="agenda118">
 <style>{`.agenda118{display:grid;gap:12px;min-width:0;color:#14243c;overflow-wrap:anywhere}
 .agenda118 .filters118,.agenda118 .day118{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr))}
 .agenda118 .filters118>*{min-width:0;width:100%;font-size:16px;min-height:46px;padding:10px;background:white;color:#14243c;border:1px solid #b6c4d6;border-radius:10px}
 .agenda118 .filters118 button[aria-pressed=true]{background:#b61235;color:white}
 .agenda118 :focus-visible{outline:3px solid #176ccc;outline-offset:2px}
 .agenda118 .match118{border:1px solid #dae2ef;border-radius:14px;overflow:hidden;background:white}
 .agenda118 .match118 header{background:#15243e;color:white;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:12px 14px}
 .agenda118 .match118 header b{font-size:20px;color:white}
 .agenda118 .own118 header{background:#a50f30}
 .agenda118 .pair118{display:grid;gap:8px;padding:14px}
 .agenda118 .pair118 small{color:#51617b;font-weight:600}
 .agenda118 h4{margin:12px 0;text-transform:capitalize}`}</style>
 <div className="filters118">
 <input aria-label="Buscar jugador o pareja" type="search" placeholder="Jugador, pareja o ronda" value={query} onChange={e=>Q(e.target.value)}/>
 <select aria-label="Día de juego" value={date} onChange={e=>D(e.target.value)}><option value="">Todos los días</option>{Array.from(new Set(games.map(g=>g.date).filter(Boolean))).map(d=><option key={d} value={d}>{label(d)}</option>)}</select>
 <select aria-label="Pista de juego" value={court} onChange={e=>C(e.target.value)}><option value="">Todas las pistas</option>{Array.from(new Set(games.map(g=>g.court))).map(c=><option key={c}>{c}</option>)}</select>
 {games.some(g=>g.own)&&<button type="button" aria-pressed={mine} onClick={()=>reset(!mine)}>{mine?'Ver todos':'Mis partidos'}</button>}
 {(query||date||court||mine)&&<button type="button" onClick={()=>reset()}>Limpiar filtros</button>}</div>
 <span role="status">{shown.length?shown.length===1?'1 partido':shown.length+' partidos':'Sin coincidencias. Revisa los filtros.'} · Hora de Madrid</span>
 {Array.from(new Set(shown.map(g=>g.date))).map(d=><section key={d}><h4>{label(d)}</h4><div className="day118">
 {shown.filter(g=>g.date===d).map(g=><article key={g.m.id} className={'match118'+(g.own?' own118':'')}>
 <header><b>{g.at.slice(11)||'Hora por confirmar'}</b><span>{g.court}</span></header>
 <div className="pair118"><small>{g.own?'Tu partido · ':''}{g.m.label}</small>
 <strong>{g.m.a||'Por determinar'}</strong><small>contra</small><strong>{g.m.b||'Por determinar'}</strong></div>
 </article>)}</div></section>)}</div>
}
function Schedule153({competitionId,organizer=false,ids=[]}:{competitionId:string;organizer?:boolean;ids?:string[]}){
 const [open,setOpen]=useState(false),[matches,setMatches]=useState<any[]>([]),[rows,setRows]=useState<any[]>([]),[rest,setRest]=useState(60),[duration,setDuration]=useState(90),[courts,setCourts]=useState('Pista 1, Pista 2'),[day,setDay]=useState(''),[from,setFrom]=useState('09:00'),[until,setUntil]=useState('21:00'),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false);
 const run=async(action:string)=>{if(!supabase){setMsg('Conexión con Supabase no disponible');return;}setBusy(true);setMsg('');try{const {data,error}=await supabase.rpc('racketon_schedule_153_rpc',{p_comp:competitionId,p_action:action,p_rows:rows,p_settings:{rest,duration,courts,day,from,until}});if(error)throw error;setMatches(organizer?data.matches||[]:await identify121(data.matches||[],ids));setRows(data.rows||[]);if(action==='read'&&organizer){const s=data.settings||{};setRest(s.rest??60);setDuration(s.duration??90);setCourts(s.courts??'Pista 1, Pista 2');setDay(s.day??'');setFrom(s.from??'09:00');setUntil(s.until??'21:00');}if(action!=='read')setMsg(action==='publish'?'Orden de juego publicado':'Borrador guardado');}catch(e:any){setMsg(e.message||'Error');}finally{setBusy(false);}};
 const auto=()=>{const cs=Array.from(new Set(courts.split(',').map(x=>x.trim()).filter(Boolean)));const start=new Date(day+'T'+from).getTime(),end=new Date(day+'T'+until).getTime();if(!cs.length||!Number.isFinite(start)||!Number.isFinite(end)||end<=start||duration<10||rest<0){setMsg('Configura fecha, pistas y horario válidos');return;}const out=[...rows];const local=(t:number)=>{const d=new Date(t);return new Date(t-d.getTimezoneOffset()*60000).toISOString().slice(0,16);};for(const m of matches.filter(m=>!out.some(r=>r.id===m.id))){let placed=false;for(let t=start;t+duration*60000<=end&&!placed;t+=5*60000){for(const court of cs){const conflict=out.some(r=>{const rt=new Date(r.start_at).getTime(),other=matches.find(x=>x.id===r.id),same=m.players?.some((p:string)=>other?.players?.includes(p));const gap=same?rest*60000:0;return (same||r.court.toLowerCase()===court.toLowerCase())&&t<rt+r.duration*60000+gap&&rt<t+duration*60000+gap;});if(!conflict){out.push({id:m.id,court,start_at:local(t),duration});placed=true;break;}}}}setRows(out);setMsg(`${out.length} de ${matches.length} partidos programados. Revisa y guarda.`);};
 const edit=(id:string,key:string,value:any)=>setRows(old=>old.map(r=>r.id===id?{...r,[key]:value}:r));
 if(!organizer)return <section style={{display:'grid',minWidth:0,gap:12}}>
 <button type="button" aria-expanded={open} style={{width:'100%',justifyContent:'space-between',background:'#15243e',color:'white',minHeight:50}} onClick={()=>{setOpen(!open);if(!open&&!busy)void run('read')}}>Orden de juego <span aria-hidden="true">{open?'−':'+'}</span></button>
 {open&&<><button type="button" disabled={busy} style={{minHeight:44,justifySelf:'end',borderRadius:12,padding:'10px 14px',border:'1px solid #c2cede',background:'white',color:'#15243c',fontWeight:600}} onClick={()=>void run('read')}>Actualizar horarios</button>
 {busy?<p role="status">Consultando horarios…</p>:msg?<p role="alert">No se pudo consultar el orden de juego. Pulsa Actualizar horarios para volver a intentarlo.</p>:<Order118 matches={matches} rows={rows} ids={ids}/>}</>}</section>
 return <section style={{border:'1px solid #e2e5eb',borderRadius:14,padding:14,margin:'12px 0',display:'grid',gap:10}}><button type="button" onClick={()=>{setOpen(!open);if(!open)void run('read');}}>{open?'Ocultar orden de juego':'Orden de juego'}</button>{open&&<><strong>Programación · Todas las rondas con participantes conocidos</strong>{organizer&&<><div style={{display:'flex',gap:10,flexWrap:'wrap'}}><label>Pistas (separadas por comas)<input value={courts} onChange={e=>setCourts(e.target.value)}/></label><label>Jornada<input type="date" value={day} onChange={e=>setDay(e.target.value)}/></label><label>Desde<input type="time" value={from} onChange={e=>setFrom(e.target.value)}/></label><label>Hasta<input type="time" value={until} onChange={e=>setUntil(e.target.value)}/></label><label>Duración (min)<input type="number" min={10} max={480} value={duration} onChange={e=>setDuration(Number(e.target.value))}/></label><label>Descanso (min)<input type="number" min={0} value={rest} onChange={e=>setRest(Number(e.target.value))}/></label></div><div style={{display:'flex',gap:8,flexWrap:'wrap'}}><button type="button" disabled={busy} onClick={auto}>Programar jornada automáticamente</button><button type="button" disabled={busy} onClick={()=>void run('save')}>Guardar borrador</button><button type="button" disabled={busy} onClick={()=>{if(window.confirm('¿Publicar este orden de juego?'))void run('publish');}}>Publicar</button></div></>}{msg&&<p role="status">{msg}</p>}{(organizer?matches:matches.filter(m=>rows.some(r=>r.id===m.id))).map(m=>{const r=rows.find(x=>x.id===m.id);return <article key={m.id} style={{background:'#f5f6f8',padding:12,borderRadius:9,display:'grid',gap:6}}><small>{m.label}</small><strong>{m.a} — {m.b}</strong>{r?organizer?<div style={{display:'flex',gap:8,flexWrap:'wrap'}}><input aria-label="Pista" value={r.court} onChange={e=>edit(m.id,'court',e.target.value)}/><input aria-label="Fecha y hora" type="datetime-local" value={r.start_at} onChange={e=>edit(m.id,'start_at',e.target.value)}/><input aria-label="Duración" type="number" value={r.duration} onChange={e=>edit(m.id,'duration',Number(e.target.value))}/><button type="button" onClick={()=>setRows(old=>old.filter(x=>x.id!==m.id))}>Quitar horario</button></div>:<span>{r.start_at.replace('T',' · ')} · {r.court}</span>:<button type="button" onClick={()=>setRows(old=>[...old,{id:m.id,court:courts.split(',')[0].trim(),start_at:day+'T'+from,duration}])}>Asignar horario</button>}</article>})}{!busy&&!(organizer?matches.length:rows.length)&&<small>No hay partidos {organizer?'con participantes conocidos y cuadro publicado':'programados y publicados'}.</small>}</>}</section>;
}

function CompetitionEventsManager133({competitionId}:{competitionId:string}){
 const [events,setEvents]=useState<CompetitionEvent133[]>([]);
 const [summary,setSummary]=useState<EventSummary137[]>([]);
 const [error,setError]=useState('');const [loading,setLoading]=useState(true);
 const [saving,setSaving]=useState<string|null>(null);
 const [showInactive,setShowInactive]=useState(false);
 const [category,setCategory]=useState('Todas');
 const [detail,setDetail]=useState<string|null>(null);
 const [editing,setEditing]=useState<string|null>(null);
 const refresh=async()=>{
  if(!supabase)return;
  const [a,b]=await Promise.all([
   supabase.from('racketon_competition_events').select('id,competition_id,category,discipline,capacity,status,starts_on,registration_closes_on,notes,is_active,eligibility_mode,rating_min,rating_max,age_min,age_max').eq('competition_id',competitionId).order('category').order('discipline'),
   supabase.rpc('racketon_organizer_event_summary_137',{p_competition_id:competitionId})
  ]);
  setLoading(false);
  if(a.error){setError(a.error.message);return;}
  setEvents((a.data||[]) as CompetitionEvent133[]);
  if(b.error)setError('No se pudieron consultar los contadores: '+b.error.message+' (ejecuta SQL 0048)');
  else {setSummary((b.data||[]) as EventSummary137[]);setError('');}
 };
 useEffect(()=>{void refresh()},[competitionId]);
 const patch=(id:string,v:Partial<CompetitionEvent133>)=>setEvents(a=>a.map(x=>x.id===id?{...x,...v}:x));
 const save=async(x:CompetitionEvent133)=>{
  if(!supabase)return;setSaving(x.id);
  const {error:e}=await supabase.from('racketon_competition_events').update({capacity:x.capacity,status:x.status,starts_on:x.starts_on,registration_closes_on:x.registration_closes_on,notes:x.notes,eligibility_mode:x.eligibility_mode||'open',rating_min:x.rating_min??null,rating_max:x.rating_max??null,age_min:x.age_min??null,age_max:x.age_max??null}).eq('id',x.id).eq('competition_id',competitionId);
  setSaving(null);if(e)setError(e.message);else{setEditing(null);await refresh();}
 };
 const toggleActive=async(x:CompetitionEvent133)=>{
  if(!supabase)return;
  if(x.is_active&&!window.confirm('¿Retirar esta prueba? No se borrarán sus inscripciones.'))return;
  setSaving(x.id);
  const {error:e}=await supabase.from('racketon_competition_events').update({is_active:!x.is_active}).eq('id',x.id).eq('competition_id',competitionId);
  setSaving(null);if(e)setError(e.message);else await refresh();
 };
 const categories=['Todas',...Array.from(new Set(events.map(x=>x.category)))];
 const visible=events.filter(x=>(x.is_active||showInactive)&&(category==='Todas'||x.category===category));
 const counts=(id:string)=>summary.find(x=>x.event_id===id)||{confirmed_count:0,pending_count:0};
 const active=events.filter(x=>x.is_active);
 const enrolled=active.reduce((n,x)=>n+Number(counts(x.id).confirmed_count),0);
 const pending=active.reduce((n,x)=>n+Number(counts(x.id).pending_count),0);
 const capacity=active.reduce((n,x)=>n+(x.capacity||0),0);
 const statusName=(status:string)=>eventStatuses133.find(([v])=>v===status)?.[1]||status;
 return <div className="rkt137">
 <style>{`.rkt137{display:grid;gap:16px;margin-top:16px}.rkt137 *{box-sizing:border-box}.rkt137-summary{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.rkt137-metric{padding:17px;border:1px solid #e7eaf0;background:#fff;border-radius:13px}.rkt137-metric strong{display:block;font-size:25px;color:#bd1234}.rkt137-metric span{font-size:11px;color:#667085;font-weight:750}.rkt137-toolbar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}.rkt137-tabs{display:flex;gap:6px;flex-wrap:wrap}.rkt137 button{cursor:pointer;border-radius:9px;padding:9px 12px;background:white;border:1px solid #e2e6ed;font-weight:800;font-size:12px;color:#253247}.rkt137 button:disabled{opacity:.5}.rkt137 button.active,.rkt137 button.primary{background:#bd1234;color:#fff;border-color:#bd1234}.rkt137-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.rkt137-card{border:1px solid #e2e7ee;border-radius:15px;padding:18px;background:#fff;display:grid;gap:12px}.rkt137-head{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.rkt137-head h4{margin:0 0 5px;font-size:15px}.rkt137-head small{color:#667085;font-size:11px}.rkt137-pill{font-size:10px;font-weight:850;background:#f1f5f9;padding:6px 9px;border-radius:100px;white-space:nowrap}.rkt137-bar{height:8px;background:#eef0f4;border-radius:50px;overflow:hidden}.rkt137-bar span{display:block;background:#bd1234;height:100%;border-radius:50px}.rkt137-counts{display:flex;justify-content:space-between;gap:10px;font-size:12px;color:#667085}.rkt137-counts strong{color:#182230}.rkt137-actions{display:flex;gap:8px;flex-wrap:wrap}.rkt137-edit{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;padding:12px;background:#f8fafc;border-radius:10px}.rkt137-edit label{font-size:11px;color:#475467;display:grid;gap:4px}.rkt137-edit input,.rkt137-edit select{width:100%;padding:9px;border:1px solid #d6dce5;border-radius:8px;background:white}.rkt137-wide{grid-column:span 2}.rkt137-error{background:#fff1f2;color:#9f1239;padding:12px;border-radius:9px}@media(max-width:850px){.rkt137-summary{grid-template-columns:repeat(2,minmax(0,1fr))}.rkt137-grid{grid-template-columns:1fr}}`}</style>
 <Schedule153 competitionId={competitionId} organizer/><ClubEligibility140 competitionId={competitionId}/><div className="rkt137-summary"><div className="rkt137-metric"><strong>{active.length}</strong><span>Pruebas activas</span></div><div className="rkt137-metric"><strong>{enrolled}</strong><span>Inscripciones confirmadas</span></div><div className="rkt137-metric"><strong>{pending}</strong><span>Parejas pendientes</span></div><div className="rkt137-metric"><strong>{capacity?Math.max(0,capacity-enrolled-pending):'—'}</strong><span>Plazas restantes (total)</span></div></div>
 {error&&<div className="rkt137-error">{error}</div>}
 <div className="rkt137-toolbar"><div className="rkt137-tabs">{categories.map(c=><button key={c} type="button" className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><button type="button" onClick={()=>setShowInactive(x=>!x)}>{showInactive?'Ocultar retiradas':'Mostrar retiradas'}</button></div>
 {loading?<p>Cargando pruebas y participantes…</p>:visible.length===0?<p>No hay pruebas con este filtro.</p>:<div className="rkt137-grid">{visible.map(x=>{
  const c=counts(x.id);const occupied=Number(c.confirmed_count)+Number(c.pending_count);const cap=x.capacity||0;
  return <article className="rkt137-card" key={x.id}><div className="rkt137-head"><div><h4>{x.discipline}</h4><small>{x.category} · {x.starts_on||'Fecha pendiente'}</small><small style={{display:"block",marginTop:5}}>{x.eligibility_mode==='rating'?`Rating ${x.rating_min??'—'}–${x.rating_max??'—'}`:x.eligibility_mode==='age'?`Edad ${x.age_min??'—'}–${x.age_max??'—'}`:x.eligibility_mode==='combined'?'Rating y edad':'Abierta'}</small></div><span className="rkt137-pill">{!x.is_active?'Retirada':statusName(x.status)}</span></div>
  <div className="rkt137-counts"><span><strong>{c.confirmed_count}</strong> inscritos</span><span>{c.pending_count>0?`${c.pending_count} pendientes · `:''}<strong>{cap?Math.max(0,cap-occupied):'—'}</strong> libres de {cap||'sin límite'}</span></div>
  <div className="rkt137-bar"><span style={{width:cap?`${Math.min(100,occupied/cap*100)}%`:'0%'}}/></div>
  <div className="rkt137-actions"><button className="primary" type="button" onClick={()=>setDetail(v=>v===x.id?null:x.id)}>{detail===x.id?'Ocultar participantes':'Ver participantes'}</button><button type="button" onClick={()=>setEditing(v=>v===x.id?null:x.id)}>{editing===x.id?'Cerrar edición':'Configurar'}</button></div>
  {detail===x.id&&<><ClubEntries137 eventId={x.id} onChanged={()=>void refresh()}/><Groups157 eventId={x.id} organizer/></>}
  {editing===x.id&&<div className="rkt137-edit"><label>Estado<select value={x.status} onChange={e=>patch(x.id,{status:e.target.value})}>{eventStatuses133.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label><label>Plazas<input type="number" min={1} value={x.capacity??''} onChange={e=>patch(x.id,{capacity:e.target.value?Number(e.target.value):null})}/></label><label>Fecha de prueba<input type="date" value={x.starts_on||''} onChange={e=>patch(x.id,{starts_on:e.target.value||null})}/></label><label>Cierre de inscripción<input type="date" value={x.registration_closes_on||''} onChange={e=>patch(x.id,{registration_closes_on:e.target.value||null})}/></label><label className="rkt137-wide">Criterio de participación<select value={x.eligibility_mode||'open'} onChange={e=>patch(x.id,{eligibility_mode:e.target.value})}><option value="open">Abierta · sin restricciones</option><option value="rating">Por rating mínimo y máximo</option><option value="age">Por edad</option><option value="combined">Rating y edad simultáneamente</option></select></label>{['rating','combined'].includes(x.eligibility_mode||'')&&<><label>Rating mínimo<input type="number" min="0" step="0.01" value={x.rating_min??''} onChange={e=>patch(x.id,{rating_min:e.target.value===''?null:Number(e.target.value)})}/></label><label>Rating máximo<input type="number" min="0" step="0.01" value={x.rating_max??''} onChange={e=>patch(x.id,{rating_max:e.target.value===''?null:Number(e.target.value)})}/></label></>}{['age','combined'].includes(x.eligibility_mode||'')&&<><label>Edad mínima<input type="number" min="0" value={x.age_min??''} onChange={e=>patch(x.id,{age_min:e.target.value===''?null:Number(e.target.value)})}/></label><label>Edad máxima<input type="number" min="0" value={x.age_max??''} onChange={e=>patch(x.id,{age_max:e.target.value===''?null:Number(e.target.value)})}/></label></>}<label className="rkt137-wide">Observaciones<input value={x.notes||''} onChange={e=>patch(x.id,{notes:e.target.value})}/></label><div className="rkt137-actions rkt137-wide"><button className="primary" disabled={saving===x.id} onClick={()=>void save(x)}>Guardar cambios</button><button disabled={saving===x.id} onClick={()=>void toggleActive(x)}>{x.is_active?'Retirar prueba':'Reactivar'}</button></div></div>}
 </article>})}</div>}
 </div>;
}

function ClubCompetitionManager131({userId}:{userId:string}){
 const [form,setForm]=useState<ClubCompetitionForm131>(emptyCompetition131);
 const [editing,setEditing]=useState<string|null>(null);
 const [posterFile,setPosterFile]=useState<File|null>(null);
 const [items,setItems]=useState<Array<RacketonCompetition130&{is_published:boolean}>>([]);
 const [loading,setLoading]=useState(true);
 const [saving,setSaving]=useState(false);
 const [expandedCompetition,setExpandedCompetition]=useState<string|null>(null);
 const [showCreateForm,setShowCreateForm]=useState(false);
 const [notice,setNotice]=useState('');
 const [isError,setIsError]=useState(false);
 const set=(k:keyof ClubCompetitionForm131,v:string)=>setForm(f=>({...f,[k]:v}));
 const ageCategories=['Sub-8','Benjamín (Sub-10)','Alevín (Sub-12)','Infantil (Sub-14)','Cadete (Sub-16)','Junior (Sub-18)','Absoluto','Veteranos +30','Veteranos +35','Veteranos +40','Veteranos +45','Veteranos +50','Veteranos +55','Veteranos +60','Veteranos +65','Veteranos +70'];
 const ratingCategories=Array.from({length:20},(_,i)=>'RACKETON '+(i+1));
 const eventOptions=['Individual masculino','Individual femenino','Dobles masculino','Dobles femenino','Dobles mixto'];
 const toggle=(key:'categories'|'events',v:string)=>setForm(f=>({...f,[key]:f[key].includes(v)?f[key].filter(x=>x!==v):[...f[key],v]}));
 const refresh=async()=>{
  if(!supabase)return;
  const {data,error}=await supabase.from('racketon_competitions')
   .select('id,title,sport,format,city,region,venue_name,starts_on,ends_on,registration_opens_on,registration_closes_on,capacity,level_min,level_max,description,rules_url,status,is_published')
   .eq('organizer_id',userId).order('created_at',{ascending:false});
  setLoading(false);
  if(error){setNotice('No se han podido consultar las competiciones: '+error.message);setIsError(true);return;}
  setItems((data||[]) as Array<RacketonCompetition130&{is_published:boolean}>);
 };
 useEffect(()=>{void refresh()},[userId]);
 const edit=(x:RacketonCompetition130)=>{
  setShowCreateForm(true);
  setEditing(x.id);setForm({title:x.title,sport:x.sport,format:x.format,city:x.city,region:x.region,
   venue_name:x.venue_name||'',starts_on:x.starts_on,ends_on:x.ends_on||'',
   registration_opens_on:x.registration_opens_on||'',registration_closes_on:x.registration_closes_on||'',
   capacity:x.capacity==null?'':String(x.capacity),level_min:x.level_min||'',level_max:x.level_max||'',
   description:x.description||'',rules_url:x.rules_url||'',poster_url:x.poster_url||'',category_system:x.category_system||'Edad',categories:x.categories||[],events:x.events||[]});setPosterFile(null);
  window.scrollTo({top:0,behavior:'smooth'});
 };
 const save=async(e:React.FormEvent)=>{
  e.preventDefault();if(!supabase||saving)return;
  if(form.ends_on&&form.ends_on<form.starts_on){setNotice('La fecha final debe ser posterior a la inicial.');setIsError(true);return;}
  if(form.registration_opens_on&&form.registration_closes_on&&form.registration_closes_on<form.registration_opens_on){setNotice('Revisa las fechas de inscripción.');setIsError(true);return;}
  if(form.rules_url&&!/^https:\/\//i.test(form.rules_url)){setNotice('El reglamento debe tener una dirección HTTPS válida.');setIsError(true);return;}
  if(!form.categories.length||!form.events.length){setNotice('Selecciona al menos una categoría y una prueba.');setIsError(true);return;}
  setSaving(true);setNotice('');
  let posterUrl=form.poster_url;
  if(posterFile){
   const ext=posterFile.type==='image/png'?'png':posterFile.type==='image/webp'?'webp':'jpg';
   const path=userId+'/'+crypto.randomUUID()+'.'+ext;
   const upload=await supabase.storage.from('competition-posters').upload(path,posterFile,{contentType:posterFile.type,upsert:false});
   if(upload.error){setSaving(false);setNotice('No se pudo subir el cartel: '+upload.error.message);setIsError(true);return;}
   posterUrl=supabase.storage.from('competition-posters').getPublicUrl(path).data.publicUrl;
  }
  const payload={title:form.title.trim(),sport:form.sport,format:form.format,city:form.city.trim(),
   region:form.region.trim(),venue_name:form.venue_name.trim()||null,starts_on:form.starts_on,
   ends_on:form.ends_on||null,registration_opens_on:form.registration_opens_on||null,
   registration_closes_on:form.registration_closes_on||null,
   capacity:form.capacity?Number(form.capacity):null,level_min:form.level_min.trim()||null,
   level_max:form.level_max.trim()||null,description:form.description.trim()||null,
   rules_url:form.rules_url.trim()||null,poster_url:posterUrl||null,category_system:form.category_system,
   categories:form.categories,events:form.events};
  const result=editing
   ?await supabase.from('racketon_competitions').update(payload).eq('id',editing).eq('organizer_id',userId)
   :await supabase.from('racketon_competitions').insert({...payload,organizer_id:userId,is_published:false});
  setSaving(false);
  if(result.error){setNotice('No se pudo guardar: '+result.error.message);setIsError(true);return;}
  setNotice(editing?'Competición actualizada.':'Borrador creado. Publícalo cuando esté listo.');
  setIsError(false);setEditing(null);setForm(emptyCompetition131);setPosterFile(null);setShowCreateForm(false);await refresh();
 };
 const publish=async(x:RacketonCompetition130&{is_published:boolean})=>{
  if(!supabase)return;
  const next=!x.is_published;
  if(next&&!window.confirm('¿Publicar esta competición para todos los jugadores?'))return;
  const {error}=await supabase.from('racketon_competitions')
   .update({is_published:next}).eq('id',x.id).eq('organizer_id',userId);
  if(error){setNotice('No se pudo cambiar la publicación: '+error.message);setIsError(true);return;}
  setNotice(next?'Competición publicada. Ya aparece en Explorar competiciones.':'Competición retirada del catálogo público.');
  setIsError(false);await refresh();
 };
 return <section className="rkt-club131">
  <style>{`.rkt-club131{max-width:1150px;display:grid;gap:18px}.rkt-club131 *{box-sizing:border-box}.rkt-club131-hero{padding:26px;border-radius:18px;background:linear-gradient(115deg,#171b29,#82142f);color:white}.rkt-club131-hero h2{margin:5px 0 10px;font-size:28px}.rkt-club131-hero p{margin:0;color:#f0dbe1;line-height:1.6}.rkt-club131-panel{background:white;border:1px solid #e5e7eb;border-radius:16px;padding:22px}.rkt-club131-panel h3{margin:0 0 18px}.rkt-club131-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.rkt-club131-grid label{display:grid;gap:6px;color:#526074;font-size:12px;font-weight:800}.rkt-club131-grid input,.rkt-club131-grid select,.rkt-club131-grid textarea{border:1px solid #dce1e8;border-radius:9px;padding:12px;color:#172033;background:white;font-size:14px;min-width:0;width:100%}.rkt-club131-grid textarea{min-height:100px;resize:vertical}.rkt-club131-wide{grid-column:span 3}.rkt-club131-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}.rkt-club131 button{border:1px solid #dce1e8;background:white;padding:10px 14px;border-radius:9px;font-weight:800;cursor:pointer}.rkt-club131 button:disabled{opacity:.55;cursor:wait}.rkt-club131 button.rkt-club131-primary{background:#c8102e;color:white;border-color:#c8102e}.rkt-club131-list{display:grid;gap:10px}.rkt-club131-item{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:15px;border:1px solid #e5e7eb;border-radius:12px;flex-wrap:wrap}.rkt-club131-item strong{display:block;font-size:15px}.rkt-club131-item small{color:#667085;display:block;margin-top:5px}.rkt-club131-note{padding:12px;border-radius:9px;background:#f1f5f9;color:#475569;font-size:13px;line-height:1.5}.rkt-club131-alert{padding:12px;border-radius:9px;background:#f0fdf4;color:#166534}.rkt-club131-alert.error{background:#fff1f2;color:#9f1239}@media(max-width:750px){.rkt-club131-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.rkt-club131-wide{grid-column:span 2}}@media(max-width:470px){.rkt-club131-grid{grid-template-columns:1fr}.rkt-club131-wide{grid-column:span 1}}`}</style>
  <header className="rkt-club131-hero"><small>RACKETON · ESPACIO CLUB</small><h2>Gestión de competiciones</h2><p>Crea torneos y ligas, completa sus datos y publícalos en el catálogo de jugadores cuando estén preparados.</p></header>
  <div className="rkt-club131-actions"><button type="button" className="rkt-club131-primary" onClick={()=>{setEditing(null);setForm(emptyCompetition131);setShowCreateForm(v=>!v)}}>{showCreateForm?"Cerrar formulario":"+ Crear competición"}</button></div>
  {showCreateForm&&<div className="rkt-club131-panel"><h3>{editing?'Editar competición':'Crear nueva competición'}</h3><form onSubmit={save}><div className="rkt-club131-grid">
  <label className="rkt-club131-wide">Nombre de la competición<input required minLength={3} value={form.title} onChange={e=>set('title',e.target.value)} placeholder="Nombre oficial"/></label>
  <label>Deporte<select value={form.sport} onChange={e=>set('sport',e.target.value)}>{playSports.map(x=><option key={x}>{x}</option>)}</select></label>
  <label>Modalidad<select value={form.format} onChange={e=>set('format',e.target.value)}>{['Individual','Dobles','Mixto','Equipos','Liga','Round Robin'].map(x=><option key={x}>{x}</option>)}</select></label>
  <label>Plazas máximas<input type="number" min={1} value={form.capacity} onChange={e=>set('capacity',e.target.value)} placeholder="Opcional"/></label>
  <label className="rkt-club131-wide">Cartel del torneo (JPG, PNG o WebP, máximo 5 MB)<input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>{const f=e.target.files?.[0]||null;if(f&&(f.size>5*1024*1024||!['image/jpeg','image/png','image/webp'].includes(f.type))){setNotice('El cartel debe ser JPG, PNG o WebP y ocupar como máximo 5 MB.');setIsError(true);e.target.value='';return;}setPosterFile(f);}}/>{(posterFile||form.poster_url)&&<img src={posterFile?URL.createObjectURL(posterFile):form.poster_url} alt="Vista previa del cartel" style={{maxWidth:230,maxHeight:310,objectFit:'contain',borderRadius:12,marginTop:8}}/>}</label>
  <label className="rkt-club131-wide">Sistema de categorías<select value={form.category_system} onChange={e=>setForm(f=>({...f,category_system:e.target.value,categories:[]}))}><option value="Edad">Categorías por edad (tenis)</option><option value="Rating">Niveles RACKETON Rating (tenis 1–20)</option></select></label>
  <div className="rkt-club131-wide"><strong style={{display:'block',marginBottom:9}}>Categorías convocadas · selecciona una o varias</strong><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{(form.category_system==='Edad'?ageCategories:ratingCategories).map(c=><label key={c} style={{display:'flex',alignItems:'center',gap:6,border:'1px solid #dce1e8',borderRadius:9,padding:'9px 11px',cursor:'pointer',background:form.categories.includes(c)?'#fff1f2':'white'}}><input type="checkbox" checked={form.categories.includes(c)} onChange={()=>toggle('categories',c)} style={{width:'auto'}}/>{c}</label>)}</div></div>
  <div className="rkt-club131-wide"><strong style={{display:'block',marginBottom:9}}>Pruebas convocadas · selecciona una o varias</strong><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{eventOptions.map(v=><label key={v} style={{display:'flex',alignItems:'center',gap:6,border:'1px solid #dce1e8',borderRadius:9,padding:'9px 11px',cursor:'pointer',background:form.events.includes(v)?'#fff1f2':'white'}}><input type="checkbox" checked={form.events.includes(v)} onChange={()=>toggle('events',v)} style={{width:'auto'}}/>{v}</label>)}</div></div>
  <label>Ciudad<input required value={form.city} onChange={e=>set('city',e.target.value)}/></label>
  <label>Provincia o comunidad<input required value={form.region} onChange={e=>set('region',e.target.value)}/></label>
  <label>Sede<input value={form.venue_name} onChange={e=>set('venue_name',e.target.value)}/></label>
  <label>Fecha de inicio<input required type="date" value={form.starts_on} onChange={e=>set('starts_on',e.target.value)}/></label>
  <label>Fecha de finalización<input type="date" value={form.ends_on} onChange={e=>set('ends_on',e.target.value)}/></label>
  <label>Inicio de inscripción<input type="date" value={form.registration_opens_on} onChange={e=>set('registration_opens_on',e.target.value)}/></label>
  <label>Cierre de inscripción<input type="date" value={form.registration_closes_on} onChange={e=>set('registration_closes_on',e.target.value)}/></label>
  <label>Nivel mínimo<input value={form.level_min} onChange={e=>set('level_min',e.target.value)} placeholder="Opcional"/></label>
  <label>Nivel máximo<input value={form.level_max} onChange={e=>set('level_max',e.target.value)} placeholder="Opcional"/></label>
  <label className="rkt-club131-wide">Descripción y condiciones<textarea value={form.description} onChange={e=>set('description',e.target.value)}/></label>
  <label className="rkt-club131-wide">Enlace HTTPS al reglamento<input type="url" value={form.rules_url} onChange={e=>set('rules_url',e.target.value)} placeholder="https://..."/></label>
  </div><div className="rkt-club131-actions"><button className="rkt-club131-primary" type="submit" disabled={saving}>{saving?'Guardando…':editing?'Guardar cambios':'Guardar borrador'}</button>{editing&&<button type="button" onClick={()=>{setEditing(null);setForm(emptyCompetition131);setPosterFile(null)}}>Cancelar edición</button>}</div></form></div>}
  {notice&&<div role="status" className={'rkt-club131-alert'+(isError?' error':'')}>{notice}</div>}
  <div className="rkt-club131-panel"><h3>Mis competiciones</h3><div className="rkt-club131-note">Solo puedes editar las competiciones creadas con tu cuenta autorizada de club. Publicar las hará visibles para todos los jugadores. Las inscripciones se gestionan desde cada prueba.</div><div className="rkt-club131-list" style={{marginTop:14}}>{loading?'Cargando competiciones…':items.length===0?'Todavía no has creado competiciones.':items.map(x=><div className="rkt-club131-item" key={x.id}><div><strong>{x.title}</strong><small>{x.sport} · {x.city} · {x.starts_on} · {x.is_published?'🟢 Publicada':'⚪ Borrador'}</small></div><div className="rkt-club131-actions"><button type="button" onClick={()=>setExpandedCompetition(v=>v===x.id?null:x.id)}>{expandedCompetition===x.id?"Ocultar pruebas":"Gestionar pruebas"}</button><button type="button" onClick={()=>edit(x)}>Editar</button><button type="button" className={x.is_published?'':'rkt-club131-primary'} onClick={()=>void publish(x)}>{x.is_published?'Retirar':'Publicar'}</button></div>{expandedCompetition===x.id&&<div style={{flexBasis:"100%",width:"100%"}}><CompetitionEventsManager133 competitionId={x.id}/></div>}</div>)}</div></div>
 </section>;
}


type EventEntry136={id:string;event_id:string;player_id:string;partner_id:string|null;status:string;created_at:string};
function PlayerCompetitions136({userId}:{userId:string}){
 const [entries,setEntries]=useState<EventEntry136[]>([]);
 const [events,setEvents]=useState<CompetitionEvent133[]>([]);
 const [comps,setComps]=useState<RacketonCompetition130[]>([]);
 const [loading,setLoading]=useState(true);
 const [tab,setTab]=useState('active');
 const [query,setQuery]=useState('');
 const [error,setError]=useState('');
 const [busy,setBusy]=useState<string|null>(null);
 const load=async()=>{
  if(!supabase)return;
  const {data,error:e}=await supabase.from('racketon_event_entries')
   .select('id,event_id,player_id,partner_id,status,created_at')
   .or(`player_id.eq.${userId},partner_id.eq.${userId}`)
   .order('created_at',{ascending:false});
  if(e){setError(e.message);setLoading(false);return;}
  const mine=(data||[]) as EventEntry136[];
  setEntries(mine);
  const ids=Array.from(new Set(mine.map(x=>x.event_id)));
  if(!ids.length){setEvents([]);setComps([]);setLoading(false);return;}
  const {data:ev,error:evErr}=await supabase.from('racketon_competition_events')
   .select('id,competition_id,category,discipline,capacity,status,starts_on,registration_closes_on,notes,is_active,eligibility_mode,rating_min,rating_max,age_min,age_max').in('id',ids);
  if(evErr){setError(evErr.message);setLoading(false);return;}
  const found=(ev||[]) as CompetitionEvent133[];
  setEvents(found);
  const compIds=Array.from(new Set(found.map(x=>x.competition_id)));
  if(compIds.length){
   const {data:cs,error:ce}=await supabase.from('racketon_competitions')
    .select('id,title,sport,format,city,region,venue_name,starts_on,ends_on,registration_opens_on,registration_closes_on,capacity,level_min,level_max,description,rules_url,status')
    .in('id',compIds);
   if(ce)setError(ce.message);else setComps((cs||[]) as RacketonCompetition130[]);
  }
  setLoading(false);
 };
 useEffect(()=>{void load()},[userId]);
 const cancel=async(x:EventEntry136)=>{
  if(!supabase||!window.confirm(x.partner_id?'¿Cancelar la inscripción de la pareja completa?':'¿Cancelar tu inscripción? La plaza quedará libre.'))return;
  setBusy(x.id);setError('');
  const {error:e}=await supabase.rpc('racketon_cancel_entry_136',{p_entry_id:x.id});
  setBusy(null);
  if(e){setError(e.message);return;}await load();
 };
 const reply=async(x:EventEntry136,accept:boolean)=>{
  if(!supabase)return;
  setBusy(x.id);setError('');
  const {error:e}=await supabase.rpc('racketon_confirm_partner_135',{p_entry_id:x.id,p_accept:accept});
  setBusy(null);if(e){setError(e.message);return;}await load();
 };
 const active=entries.filter(x=>x.status==='confirmed');
 const pending=entries.filter(x=>x.status==='pending_partner');
 const history=entries.filter(x=>!['confirmed','pending_partner'].includes(x.status));
 const shown=(tab==='active'?active:tab==='pending'?pending:history).filter(x=>{const ev=events.find(v=>v.id===x.event_id);const c=comps.find(v=>v.id===ev?.competition_id);return [c?.title,c?.sport,ev?.category,ev?.discipline].join(' ').toLocaleLowerCase('es').includes(query.toLocaleLowerCase('es'))});
 const fmt=(d?:string|null)=>d?new Date(d.slice(0,10)+'T12:00:00').toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'}):'Por confirmar';
 return <section className="rkt142 comp24">
 <style>{`.rkt142{display:grid;gap:20px;color:#172033}.rkt142 *{box-sizing:border-box}.rkt142-top{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;background:#fff;border:1px solid #e3e6eb;border-radius:16px;padding:20px 24px}.rkt142-top h3{margin:4px 0;font-size:22px}.rkt142-top p{margin:0;color:#667085;font-size:13px}.rkt142-kicker{font-size:10px;letter-spacing:2px;font-weight:900;color:#c8102e}.rkt142 button{cursor:pointer;font:inherit}.rkt142 button:disabled{opacity:.5;cursor:wait}.rkt142-refresh,.rkt142-action{border:1px solid #dce1e8;background:white;color:#344054;border-radius:9px;padding:9px 13px;font-size:12px!important;font-weight:700!important}.rkt142-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.rkt142-tab{border:1px solid #e3e6eb;background:white;border-radius:13px;padding:15px;text-align:left;color:#475467;display:grid;gap:6px}.rkt142-tab[aria-selected=true]{border-color:#c8102e;box-shadow:inset 0 -3px #c8102e;background:#fff7f8;color:#a30d27}.rkt142-tab strong{font-size:28px;line-height:1}.rkt142-tab span{font-size:12px;font-weight:800}.rkt142-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}.rkt142-toolbar h3{margin:0;font-size:17px}.rkt142-toolbar input{border:1px solid #dce1e8;border-radius:9px;padding:10px 13px;max-width:100%;width:260px;background:white;color:#172033}.rkt142-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px}.rkt142-card{border:1px solid #e3e6eb;border-radius:14px;overflow:hidden;background:white;display:flex;flex-direction:column;min-width:0}.rkt142-cardhead{padding:15px 18px;background:#f8f9fb;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;border-bottom:1px solid #edf0f3}.rkt142-sport{font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:1px;color:#475467}.rkt142-state{font-size:11px;font-weight:800;padding:5px 9px;border-radius:20px;background:#edf0f3;color:#475467}.rkt142-state.confirmed{background:#e7f6ed;color:#17653c}.rkt142-state.pending_partner{background:#fff3dc;color:#915c0a}.rkt142-body{padding:18px;display:grid;gap:12px;flex:1}.rkt142-body h4{margin:0;font-size:19px;line-height:1.25}.rkt142-category{font-weight:800;font-size:14px;color:#b8102b}.rkt142-meta{display:grid;grid-template-columns:1fr 1fr;gap:10px;border-top:1px solid #edf0f3;padding-top:12px}.rkt142-meta div{display:grid;gap:4px;min-width:0;overflow-wrap:anywhere}.rkt142-meta small{font-size:10px;color:#667085;text-transform:uppercase;letter-spacing:.5px}.rkt142-meta strong{font-size:12px}.rkt142-actions{padding:12px 18px;border-top:1px solid #edf0f3;display:flex;gap:8px;flex-wrap:wrap}.rkt142-action.primary{background:#c8102e;color:white;border-color:#c8102e}.rkt142-empty{padding:38px 20px;border:1px dashed #cfd5df;border-radius:14px;background:white;text-align:center}.rkt142-empty h4{margin:0 0 8px;font-size:18px}.rkt142-empty p{margin:0;color:#667085;font-size:13px}.rkt142-error{background:#fff1f2;color:#9f1239;padding:13px;border-radius:10px}@media(max-width:480px){.rkt142-tab{padding:10px}.rkt142-tab span{font-size:10px}.rkt142-top{padding:16px}.rkt142-tab strong{font-size:23px}}`}</style>
 <header className="title24"><h2>Mis inscripciones</h2><button className="rkt142-refresh" onClick={()=>{setError('');setLoading(true);void load()}}>↻ Actualizar</button></header>
 <div className="rkt142-tabs" role="tablist" aria-label="Estado de inscripciones">{[{id:'active',label:'Confirmadas',count:active.length},{id:'pending',label:'Pendientes',count:pending.length},{id:'history',label:'Historial',count:history.length}].map(t=><button key={t.id} type="button" role="tab" aria-selected={tab===t.id} className="rkt142-tab" onClick={()=>{setTab(t.id);setQuery('')}}><strong>{t.count}</strong><span>{t.label}</span></button>)}</div>
 <div className="rkt142-toolbar"><h3>{tab==='active'?'Inscripciones confirmadas':tab==='pending'?'Solicitudes de pareja':'Historial de inscripciones'}</h3><input aria-label="Buscar competición" placeholder="Buscar competición o categoría…" value={query} onChange={e=>setQuery(e.target.value)}/></div>
 {error&&<div role="alert" className="rkt142-error">{error}</div>}
 {loading?<p>Cargando inscripciones…</p>:shown.length===0?<div className="rkt142-empty"><h4>{query?'No hay coincidencias':tab==='active'?'No tienes inscripciones confirmadas':tab==='pending'?'No tienes solicitudes pendientes':'Tu historial está vacío'}</h4><p>{query?'Prueba con otro nombre o categoría.':tab==='active'?'Entra en Explorar competiciones para encontrar tu próximo torneo.':tab==='pending'?'Aquí aparecerán las solicitudes de dobles.':'Aquí podrás consultar las inscripciones canceladas y otros estados.'}</p></div>:<div className="rkt142-grid">{shown.map(x=>{const ev=events.find(v=>v.id===x.event_id);const c=comps.find(v=>v.id===ev?.competition_id);const invite=x.partner_id===userId&&x.status==='pending_partner';const status=x.status==='confirmed'?'Confirmada':x.status==='pending_partner'?'Pendiente de pareja':x.status==='cancelled'?'Cancelada':x.status;return <article key={x.id} className="rkt142-card"><Cover24 title={c?.title||'Competición'} sport={c?.sport||'RACKETON'} mode={ev?.discipline||(x.partner_id?'Dobles':'Individual')} start={ev?.starts_on||c?.starts_on} poster={c?.poster_url}/><div className="rkt142-body"><div className="line24"><b>{ev?.category||'Prueba'}</b><span className={'rkt142-state '+x.status}>{status}</span></div><div className="rkt142-meta"><div><small>Fecha de prueba</small><strong>{fmt(ev?.starts_on||c?.starts_on)}</strong></div><div><small>Inscripción</small><strong>{fmt(x.created_at)}</strong></div><div><small>Instalación</small><strong>{c?.venue_name||'Por confirmar'}</strong></div><div><small>Localidad</small><strong>{c?.city||'Por confirmar'}</strong></div></div></div>{(invite||(['pending_partner','confirmed'].includes(x.status)&&x.player_id===userId))&&<div className="rkt142-actions">{invite&&<><button className="rkt142-action primary" disabled={!!busy} onClick={()=>void reply(x,true)}>Aceptar pareja</button><button className="rkt142-action" disabled={!!busy} onClick={()=>void reply(x,false)}>Rechazar</button></>}{['pending_partner','confirmed'].includes(x.status)&&x.player_id===userId&&<button className="rkt142-action" disabled={!!busy} onClick={()=>void cancel(x)}>Cancelar inscripción</button>}</div>}</article>})}</div>}
 </section>;
}

type EligibilityAlert140={entry_id:string;event_id:string;player_name:string;partner_name:string|null;status:string;reason:string;player_rating:number|null;partner_rating:number|null};
function ClubEligibility140({competitionId}:{competitionId:string}){
 const [alerts,setAlerts]=useState<EligibilityAlert140[]>([]);
 const [events,setEvents]=useState<CompetitionEvent133[]>([]);
 const [error,setError]=useState('');const [loading,setLoading]=useState(true);
 const [busy,setBusy]=useState<string|null>(null);
 const [targets,setTargets]=useState<Record<string,string>>({});
 const [reasons,setReasons]=useState<Record<string,string>>({});
 const refresh=async()=>{
  if(!supabase)return;
  setLoading(true);setError('');
  const [a,e]=await Promise.all([supabase.rpc('racketon_eligibility_alerts_140',{p_competition_id:competitionId}),supabase.from('racketon_competition_events').select('id,competition_id,category,discipline,capacity,status,starts_on,registration_closes_on,notes,is_active,eligibility_mode,rating_min,rating_max,age_min,age_max').eq('competition_id',competitionId).eq('is_active',true)]);
  if(a.error||e.error)setError(a.error?.message||e.error?.message||'Error de consulta');
  else{setAlerts((a.data||[]) as EligibilityAlert140[]);setEvents((e.data||[]) as CompetitionEvent133[]);}
  setLoading(false);
 };
 useEffect(()=>{void refresh()},[competitionId]);
 const action=async(x:EligibilityAlert140,mode:'cancel'|'transfer')=>{
  if(!supabase)return;
  const dest=targets[x.entry_id];
  if(mode==='transfer'&&!dest){setError('Selecciona una prueba de destino');return;}
  if(!window.confirm((mode==='cancel'?'¿Dar de baja esta inscripción?':'¿Trasladar la inscripción a la prueba seleccionada?')+'\nSe notificará a todos los jugadores afectados dentro de RACKETON.'))return;
  setBusy(x.entry_id);setError('');
  const {error:e}=await supabase.rpc('racketon_resolve_eligibility_141',{p_entry_id:x.entry_id,p_action:mode,p_target_event_id:mode==='transfer'?dest:null,p_note:reasons[x.entry_id]?.trim()||null});
  setBusy(null);if(e){setError(e.message);return;}await refresh();
 };
 return <section style={{background:'#fff',border:'1px solid #e6e8ed',borderRadius:17,padding:19,margin:'16px 0',display:'grid',gap:13}}>
 <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:10,flexWrap:'wrap'}}><div><strong style={{fontSize:17}}>Control de elegibilidad</strong><div style={{fontSize:12,color:'#667085',marginTop:4}}>Revisión actual de rating y edad. Ninguna inscripción se cancela automáticamente.</div></div><button type="button" onClick={()=>void refresh()} disabled={loading}>↻ Revisar inscritos</button></div>
 {error&&<div role="alert" style={{background:'#fff1f2',padding:12,borderRadius:9,color:'#9f1239'}}>{error}</div>}
 {loading?<span>Comprobando inscripciones…</span>:alerts.length===0?<div style={{background:'#ecfdf3',color:'#166534',padding:14,borderRadius:10,fontWeight:700}}>✓ No se han detectado incompatibilidades en las inscripciones activas.</div>:<><div style={{background:'#fff5e8',padding:12,borderRadius:10,color:'#92400e',fontWeight:800}}>⚠ {alerts.length} inscripción{alerts.length===1?' requiere':'es requieren'} revisión</div>{alerts.map(x=>{const source=events.find(e=>e.id===x.event_id);const candidates=events.filter(e=>e.id!==x.event_id&&e.discipline===source?.discipline);return <article key={x.entry_id} style={{border:'1px solid #f1d5b4',borderRadius:12,padding:14,display:'grid',gap:9}}><strong>{x.player_name||'Jugador sin nombre público'}{x.partner_name?' + '+x.partner_name:''}</strong><small>{source?.category||'Categoría'} · {source?.discipline||'Prueba'} · {x.status==='confirmed'?'Confirmada':'Pendiente'}</small><div style={{fontSize:12,color:'#9a3412',fontWeight:700}}>{x.reason}</div><small>Rating actual: {x.player_rating==null?'No disponible':Number(x.player_rating).toFixed(2)}{x.partner_name?' · Pareja: '+(x.partner_rating==null?'No disponible':Number(x.partner_rating).toFixed(2)):''}</small><label style={{display:'grid',gap:5,fontSize:12,fontWeight:700}}>Mensaje adicional al jugador (opcional)<textarea rows={2} maxLength={500} placeholder="Explica cualquier detalle relevante…" value={reasons[x.entry_id]||''} onChange={e=>setReasons(v=>({...v,[x.entry_id]:e.target.value}))} style={{border:'1px solid #d1d5db',borderRadius:8,padding:9,fontFamily:'inherit'}}/></label><div style={{display:'flex',gap:8,flexWrap:'wrap'}}><select aria-label="Prueba de destino" value={targets[x.entry_id]||''} onChange={e=>setTargets(v=>({...v,[x.entry_id]:e.target.value}))} style={{minWidth:175,flex:1,padding:9,borderRadius:8,border:'1px solid #d1d5db'}}><option value="">Seleccionar otra prueba…</option>{candidates.map(e=><option key={e.id} value={e.id}>{e.category} · {e.discipline}</option>)}</select><button type="button" disabled={busy===x.entry_id||!targets[x.entry_id]} onClick={()=>void action(x,'transfer')}>Trasladar</button><button type="button" disabled={busy===x.entry_id} onClick={()=>void action(x,'cancel')} style={{color:'#b91c1c'}}>Dar de baja</button></div><small style={{color:'#667085'}}>El traslado vuelve a comprobar los requisitos y las plazas disponibles en el servidor.</small></article>})}</>}
 </section>;
}
type ClubEntry137={id:string;event_id:string;player_id:string;partner_id:string|null;status:string;created_at:string;player_name:string|null;player_photo:string|null;partner_name:string|null;partner_photo:string|null;player_rating:number|null;partner_rating:number|null};
function ClubEntries137({eventId,onChanged}:{eventId:string;onChanged:()=>void}){
 const [entries,setEntries]=useState<ClubEntry137[]>([]);
 const [error,setError]=useState('');const [loading,setLoading]=useState(true);
 const [busy,setBusy]=useState<string|null>(null);
 const [search,setSearch]=useState('');
 const [sort,setSort]=useState('name');
 const load=async()=>{
  if(!supabase)return;
  const {data,error:e}=await supabase.rpc('racketon_organizer_entries_138',{p_event_id:eventId});
  setLoading(false);if(e){setError(e.message);return;}setEntries((data||[]) as ClubEntry137[]);setError('');
 };
 useEffect(()=>{void load()},[eventId]);
 const cancel=async(x:ClubEntry137)=>{
  if(!supabase||!window.confirm('¿Dar de baja esta inscripción?'))return;
  setBusy(x.id);
  const {error:e}=await supabase.rpc('racketon_organizer_cancel_entry_136',{p_entry_id:x.id});
  setBusy(null);if(e){setError(e.message);return;}await load();onChanged();
 };
 const visible=entries.filter(x=>[x.player_name,x.partner_name,x.status].some(v=>String(v||'').toLocaleLowerCase('es').includes(search.toLocaleLowerCase('es')))).sort((a,b)=>sort==='rating'?(Number(b.player_rating??-1)-Number(a.player_rating??-1)):sort==='recent'?b.created_at.localeCompare(a.created_at):(a.player_name||'').localeCompare(b.player_name||'','es'));
 const exportCsv=()=>{
  const cell=(v:unknown)=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const lines=[['Jugador','Rating tenis','Pareja','Rating pareja','Estado','Fecha'].map(cell).join(';'),...visible.map(x=>[x.player_name||'',x.player_rating??'',x.partner_name||'',x.partner_rating??'',x.status,new Date(x.created_at).toLocaleDateString('es-ES')].map(cell).join(';'))];
  const blob=new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'});
  const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='racketon_inscritos_'+eventId.slice(0,8)+'.csv';link.click();URL.revokeObjectURL(url);
 };
 return <div style={{borderTop:'1px solid #e5e7eb',paddingTop:12,display:'grid',gap:11}}>
  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8}}><strong style={{fontSize:13}}>Participantes · {entries.filter(x=>x.status!=='cancelled').length}</strong><button type="button" onClick={()=>void load()}>Actualizar</button></div>
  <div style={{display:'flex',gap:8,flexWrap:'wrap',alignItems:'center'}}>
   <input aria-label="Buscar participante" placeholder="Buscar jugador o pareja…" value={search} onChange={e=>setSearch(e.target.value)} style={{minWidth:165,flex:1,border:'1px solid #dce1e8',borderRadius:8,padding:'10px 11px',fontSize:12}}/>
   <select aria-label="Ordenar participantes" value={sort} onChange={e=>setSort(e.target.value)} style={{border:'1px solid #dce1e8',borderRadius:8,padding:10,fontSize:12}}><option value="name">Nombre A–Z</option><option value="rating">Rating mayor primero</option><option value="recent">Más recientes</option></select>
   <button type="button" onClick={exportCsv} disabled={!visible.length}>Exportar CSV</button>
  </div>
  {error&&<div style={{color:'#b91c1c',fontSize:12}}>{error}. Comprueba SQL 0049.</div>}
  {loading?<small>Cargando participantes…</small>:entries.length===0?<small style={{color:'#667085'}}>Todavía no hay inscritos.</small>:visible.map(x=><div key={x.id} style={{display:'flex',gap:10,alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',padding:'10px 0',borderTop:'1px solid #f0f1f3'}}><div style={{display:'flex',alignItems:'center',gap:9}}>{x.player_photo?<img src={x.player_photo} alt="" style={{width:36,height:36,borderRadius:'50%',objectFit:'cover'}}/>:<div style={{width:36,height:36,borderRadius:'50%',background:'#f2dce3',display:'grid',placeItems:'center',color:'#9f1239',fontWeight:900}}>{(x.player_name||'J')[0]}</div>}<div><strong style={{display:'block',fontSize:12}}>{x.player_name||'Jugador sin nombre público'}{x.player_rating!=null?' · Rating '+Number(x.player_rating).toFixed(2):''}{x.partner_id?' + '+(x.partner_name||'Pareja sin nombre público')+(x.partner_rating!=null?' · Rating '+Number(x.partner_rating).toFixed(2):''):''}</strong><small style={{color:'#667085'}}>{x.status==='confirmed'?'Confirmada':x.status==='pending_partner'?'Pendiente de pareja':'Cancelada'} · {new Date(x.created_at).toLocaleDateString('es-ES')}</small></div></div>{x.status!=='cancelled'&&<button type="button" disabled={!!busy} onClick={()=>void cancel(x)}>Dar de baja</button>}</div>)}
  <small style={{color:'#667085'}}>Los ratings corresponden al deporte de la competición. La exportación contiene solo los participantes visibles según el filtro; no incluye correos ni teléfonos.</small>
 </div>;
}

function PendingPlayerModule({title,description}:{title:string;description:string}){
 if(['Buscar pistas','Mis reservas','Mis clubes'].includes(title))return <section style={{display:"grid",gap:16,maxWidth:1100}}><header style={{background:'linear-gradient(120deg,#d20b24,#a70820)',color:'#fff',borderRadius:20,padding:'22px 24px',boxShadow:'0 8px 22px #a7082020'}}><CalendarDays size={30}/><h2 style={{color:"white",margin:"8px 0"}}>{title}</h2><p style={{color:"#ffe2e7",margin:0}}>{description}</p></header><div style={{...navCard,textAlign:"center",padding:"40px 20px",borderRadius:20,background:"white"}}><CalendarDays size={40} color="#c8102e"/><h3>Servicio aún no disponible</h3><p style={{color:"#667085"}}>La conexión con instalaciones y reservas se habilitará en una próxima fase.</p></div></section>;
 return <div className="rk236-pending" style={navCard}><CalendarDays aria-hidden="true" size={24}/><h2 style={{marginTop:0}}>{title}</h2><p style={{color:'#64748b'}}>{description}</p><span style={{fontSize:12,color:'#9a3412',fontWeight:700}}>PENDIENTE DE DESARROLLO · No disponible todavía</span></div>;
}
function PlayerNavigation112({user,opponent,onClearOpponent,onChallenge}:{user:User;opponent:{id:string;name:string}|null;onClearOpponent:()=>void;onChallenge:(p:{id:string;name:string})=>void}){
 const [historySport,setHistorySport]=useState<PlayerHomeSport>('Tenis')
 const [area,setArea]=useState<PlayerArea>('Inicio');
 const [sub,setSub]=useState('Mi panel');
 const [targetGame,setTargetGame]=useState('')
 function openTest(game=''){
  setTargetGame(game)
  setDataTab('Perfil deportivo')
  go('Inicio','Mis datos')
 }
 const [dataTab,setDataTab]=useState('Datos personales');
 const [actions37,setActions37]=useState(0)
 const tour119=useTour119(user.id,lab40,sub==='Avisos')
 const social51=useFriends51(user.id,lab40,sub==='Avisos')
 const pending59=useCount59(user.id,lab40)
 const [review59,setReview59]=useState(false)
 const prep60=usePrep60(user.id,lab40),n60=Object.values(prep60).filter(t=>!t.guest).length
 const dob88=useResults88(user.id,lab40)
 const [target88,targetSet88]=useState('')
 useEffect(()=>{if(sub!=='Desafíos')targetSet88('')},[sub,user.id])
 const actions51=dob88.rows.length+n60+pending59+actions37+social51.incoming.length
 const counts58=useCounts58(user.id,lab40)
 const total58=Object.values(counts58).reduce((a,b)=>a+b,0)
 const counts37=useLeague37(user.id)
 const [direct78,setDirect78]=useState(false)
 useEffect(()=>{if(sub!=='Mensajes')setDirect78(false)},[sub])
 const [chatPeer,setChatPeer]=useState('');const [direct37,setUnread]=useState(0);
 const league37=Object.values(counts37.rooms).reduce((a,b)=>a+b,0)
 const [directError76,error76]=useState(false)
 useEffect(()=>setUnread(0),[user.id])
 const unread=direct37+league37,total37=unread+actions51+total58+tour119.unread.length

 useEffect(()=>{const open=(e:Event)=>{const id=(e as CustomEvent).detail;if(typeof id==='string'){setChatPeer(id);setArea('Inicio');setSub('Mensajes')}};window.addEventListener('racketon-chat-open',open);return()=>window.removeEventListener('racketon-chat-open',open)},[]);
 useEffect(()=>{
 let live=true,running=false
 error76(false)
 async function load(){
 if(!supabase||running||document.hidden)return
 running=true
 try{
 const r=await supabase.rpc('racketon_chat_unread_187').abortSignal(AbortSignal.timeout(10000))
 if(r.error||!Number.isSafeInteger(Number(r.data))||Number(r.data)<0||r.data==null)throw Error()
 if(live){setUnread(Number(r.data));error76(false)}
 }catch{if(live)error76(true)}finally{running=false}
 }
 void load()
 const t=setInterval(load,5000)
 window.addEventListener('read79',load)
 window.addEventListener('focus',load);document.addEventListener('visibilitychange',load)
 return()=>{live=false;clearInterval(t);window.removeEventListener('read79',load);window.removeEventListener('focus',load);document.removeEventListener('visibilitychange',load)}
 },[user.id,sub])


 const [seed,setSeed]=useState<{city:string;level:number;sport:string}|undefined>()
 const [mine57,setMine57]=useState(false)
 const [agenda55,setAgenda55]=useState<string>()
 const go=(next:PlayerArea,child?:string)=>{setReview59(false);setMine57(false);setAgenda55(undefined);setSeed(undefined);setArea(next);setSub(child||playerArchitecture.find(x=>x.name===next)!.children[0]);window.scrollTo?.({top:0,behavior:'smooth'});};

 const planned:Record<string,string>={
 'Mi agenda':'Calendario unificado de partidos, competiciones, reservas y actividades. Vistas calendario/lista y filtros.',
 'Avisos':'Notificaciones, invitaciones y resultados pendientes de confirmar, separados de los avisos informativos.',
 'Mis competiciones':'Consulta tus inscripciones y accede a tus ligas desde Competir → Mis ligas.',
 'Explorar competiciones':'Buscar torneos, ligas, rankings de club y ligas privadas públicas; filtrar por deporte, territorio y estado de inscripción.',
 'Buscar pistas':'Búsqueda de instalaciones, disponibilidad y reserva online. Aún no está conectada a los clubes.',
 'Mis reservas':'Próximas reservas, historial, pagos y cancelaciones. No se han habilitado reservas reales.',
 'Mis clubes':'Clubes vinculados, favoritos, escuelas, actividades e inscripciones.',
 'Mi monedero':'Saldo, recargas, pagos y movimientos. Requiere integración con un proveedor de pagos autorizado antes de operar con dinero real.',
 'Privacidad':'Configuración específica de visibilidad y permisos. Controla quién puede encontrarte en el buscador.',
 'Configuración':'Preferencias de cuenta, seguridad y notificaciones.'
 };
 return <section className="rkt-player-shell">
  <style>{`


  .rkt-notices{max-width:1050px}.rkt-notices-hero{display:flex;justify-content:space-between;align-items:center;gap:24px;background:linear-gradient(120deg,#161c2c,#421525 75%,#b70e31);border-radius:20px;color:#fff;padding:30px;margin-bottom:19px}.rkt-notices-hero span{font-size:11px;letter-spacing:1.5px;font-weight:850;color:#ffbdc9}.rkt-notices-hero h2{font-size:clamp(23px,3vw,32px);margin:9px 0;letter-spacing:-.7px}.rkt-notices-hero p{color:#f1dce1;font-size:13px;max-width:580px;line-height:1.6;margin:0}.rkt-notices-counter{background:#ffffff20;border:1px solid #ffffff30;min-width:105px;border-radius:16px;padding:14px;text-align:center;display:flex;flex-direction:column}.rkt-notices-counter strong{font-size:35px}.rkt-notices-counter small{font-size:11px}.rkt-notices-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:15px 0}.rkt-notices-toolbar>div{display:flex;gap:7px;flex-wrap:wrap}.rkt-notices-toolbar button{background:#fff;border:1px solid #e3e7ee;border-radius:30px;padding:9px 14px;color:#667085;font-size:12px;font-weight:800;cursor:pointer}.rkt-notices-toolbar button.active{background:#c8102e;border-color:#c8102e;color:#fff}.rkt-notices-toolbar>span{font-size:12px;color:#667085}.rkt-notices-list{display:grid;gap:12px}.rkt-notice{display:flex;gap:17px;padding:21px;background:#fff;border:1px solid #e8eaf0;border-radius:16px}.rkt-notice.unread{border-color:#e7a2b1;box-shadow:0 5px 22px #c8102e0b}.rkt-notice-icon{display:grid;place-items:center;width:48px;height:48px;flex-shrink:0;border-radius:13px;background:#fff0f3;color:#c8102e}.rkt-notice-icon.training{background:#edf5ff;color:#2365b2}.rkt-notice-main{flex:1;min-width:0}.rkt-notice-tags{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.rkt-notice-tags span{font-size:10px;letter-spacing:.6px;font-weight:850;color:#7b8595}.rkt-notice-tags em,.rkt-notice-tags b{font-size:10px;font-style:normal;border-radius:20px;padding:4px 7px;background:#fff2df;color:#9b4c0b}.rkt-notice-tags b{background:#fff0f3;color:#bc1034}.rkt-notice h3{font-size:16px;color:#1e293b;margin:9px 0 5px}.rkt-notice p{font-size:13px;color:#667085;margin:0 0 8px;line-height:1.5}.rkt-notice small{font-size:11px;color:#8993a3}.rkt-notice-actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:14px}.rkt-notice-actions button{border:0;background:#c8102e;color:#fff;border-radius:9px;padding:10px 13px;display:inline-flex;align-items:center;gap:8px;font-weight:800;font-size:12px;cursor:pointer}.rkt-notice-actions button.secondary{background:#f3f5f8;color:#475467}.rkt-notice-actions button:disabled{opacity:.6;cursor:wait}.rkt-notices-empty{display:flex;align-items:center;flex-direction:column;gap:7px;background:#fff;border:1px dashed #dce1e9;border-radius:17px;padding:50px 20px;text-align:center;color:#8791a0}.rkt-notices-empty h3{margin:8px 0 0;color:#344054}.rkt-notices-empty p{margin:0;font-size:13px}.rkt-notices-error{color:#b42332;background:#fff0f3;border:1px solid #f1c4ca;padding:12px;border-radius:10px;font-size:12px}.rkt-notices-footnote{font-size:11px;color:#8b95a5;line-height:1.5;margin-top:18px}@media(max-width:580px){.rkt-notices-hero{padding:22px 18px;gap:10px}.rkt-notices-counter{min-width:65px;padding:10px}.rkt-notices-counter strong{font-size:25px}.rkt-notice{padding:15px;gap:10px}.rkt-notice-icon{width:36px;height:36px}}
  .rkt-personal-section{max-width:980px}.rkt-personal-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 20px}.rkt-personal-tabs button{display:flex;align-items:center;gap:9px;border:1px solid #e4e7ed;background:white;border-radius:11px;padding:12px 15px;font-size:13px;font-weight:750;color:#536075;cursor:pointer}.rkt-personal-tabs button.active{background:#fff0f3;border-color:#e6a4b1;color:#b90d31}.rkt-personal-wrap{display:grid;gap:16px}.rkt-personal-account{display:flex;align-items:center;gap:13px;padding:16px 20px;background:#fff;border:1px solid #e6e9ef;border-radius:15px}.rkt-personal-account-icon{display:grid;place-items:center;background:#fff0f3;color:#c8102e;border-radius:12px;width:43px;height:43px}.rkt-personal-account>div:nth-child(2){display:flex;flex-direction:column;gap:3px;min-width:0}.rkt-personal-account strong{font-size:14px}.rkt-personal-account span{font-size:12px;color:#6b7585;overflow-wrap:anywhere}.rkt-personal-account-state{margin-left:auto;background:#edf9f1;color:#137442!important;padding:6px 10px;border-radius:30px;white-space:nowrap;font-weight:750}.rkt-personal-form{display:grid;gap:16px}.rkt-personal-card{background:#fff;border:1px solid #e6e9ef;border-radius:16px;padding:clamp(18px,2.6vw,28px)}.rkt-personal-card-title{border-bottom:1px solid #eff0f4;padding-bottom:17px;margin-bottom:20px}.rkt-personal-card-title h2{margin:0 0 5px;font-size:19px;letter-spacing:-.45px}.rkt-personal-card-title p{margin:0;color:#778294;font-size:13px}.rkt-personal-photo-row{display:flex;gap:22px;align-items:center;flex-wrap:wrap}.rkt-personal-avatar{width:104px;height:104px;object-fit:cover;border-radius:50%;border:3px solid #f3d9de;flex-shrink:0}.rkt-personal-avatar-empty{display:grid;place-items:center;background:#f3f4f7;color:#9aa4b2}.rkt-personal-photo-info{display:flex;flex-direction:column;gap:9px;flex:1;min-width:200px}.rkt-personal-photo-info strong{font-size:14px}.rkt-personal-photo-info>span{font-size:12px;color:#778294;line-height:1.6}.rkt-personal-actions{display:flex;gap:8px;flex-wrap:wrap}.rkt-personal-upload,.rkt-personal-secondary{border:1px solid #c8102e;background:#c8102e;color:white;border-radius:9px;padding:10px 13px;font-size:12px;font-weight:800;cursor:pointer}.rkt-personal-secondary{background:#fff;border-color:#e0e4ea;color:#475467}.rkt-personal-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.rkt-personal-fields label{display:flex;flex-direction:column;gap:8px;font-size:12px;font-weight:800;color:#344054}.rkt-personal-fields input,.rkt-personal-fields select{box-sizing:border-box;width:100%;border:1px solid #dce1e9;border-radius:10px;background:#fff;padding:12px 13px;font:inherit;font-size:14px;font-weight:500;color:#172033;min-height:46px}.rkt-personal-fields input:focus,.rkt-personal-fields select:focus{outline:2px solid #e8a5b2;border-color:#c8102e}.rkt-personal-email{display:flex;flex-direction:column;gap:7px}.rkt-personal-email span{font-size:12px;color:#6b7585}.rkt-personal-email strong{font-size:14px;overflow-wrap:anywhere}.rkt-personal-email small{font-size:12px;color:#8b95a5}.rkt-personal-toggles{display:grid;gap:18px}.rkt-personal-toggles label{display:flex;align-items:flex-start;gap:12px;cursor:pointer}.rkt-personal-toggles input{width:18px;height:18px;accent-color:#c8102e;flex-shrink:0}.rkt-personal-toggles label span{display:flex;flex-direction:column;gap:5px}.rkt-personal-toggles strong{font-size:14px}.rkt-personal-toggles small{font-size:12px;color:#778294;line-height:1.5}.rkt-personal-warning{color:#a43d18;font-size:13px}.rkt-personal-save{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:4px 0 14px}.rkt-personal-save .primary{display:inline-flex;align-items:center;justify-content:center;min-width:170px}.rkt-personal-section .rkt-personal-fields .country-select{max-width:100%}@media(max-width:580px){.rkt-personal-fields{grid-template-columns:1fr}.rkt-personal-tabs button{flex:1 1 42%;justify-content:center}.rkt-personal-account-state{display:none}}
  .rkt-settings-form{display:grid;gap:15px;max-width:580px}.rkt-settings-form>label:not(.rkt-settings-checkbox){display:grid;gap:7px;color:#344054;font-size:12px;font-weight:800}.rkt-settings-form input:not([type=checkbox]){width:100%;box-sizing:border-box;border:1px solid #dce1e9;border-radius:10px;padding:12px 13px;font-size:14px;color:#172033;background:#fff;min-height:46px}.rkt-settings-form input[readonly]{background:#f5f6f9;color:#667085}.rkt-settings-form .primary,.rkt-settings-footer .primary{justify-self:start;width:fit-content;min-height:42px}.rkt-settings-checkbox{display:flex;align-items:center;gap:9px;font-size:12px;color:#475467}.rkt-settings-checkbox input{accent-color:#c8102e}.rkt-settings-help{font-size:12px;line-height:1.5;color:#778294;margin:0}.rkt-settings-footer{margin-top:20px}.rkt-settings-notice{border:1px solid #b6e4c5;border-radius:11px;background:#f0fbf3;color:#137442;padding:13px 16px;font-size:13px;font-weight:700}.rkt-settings-notice.error{border-color:#f1c4ca;background:#fff2f4;color:#b42332}
  .rkt-player-shell{--rk-red:#cc1237;--rk-ink:#172033;--rk-muted:#667085;display:grid;grid-template-columns:256px minmax(0,1fr);min-height:calc(100vh - 160px);width:100%;max-width:1600px;margin:0 auto;background:#f5f6f9;color:var(--rk-ink);font-family:inherit}
  .rkt-sidebar{background:#fff;border-right:1px solid #e9ebf0;padding:28px 15px 30px;display:flex;flex-direction:column;gap:7px}
  .rkt-sidebar-title{font-size:10px;letter-spacing:2px;color:#9299a6;font-weight:900;padding:0 14px;margin:6px 0 13px}
  .rkt-nav-btn{width:100%;border:0;border-radius:12px;padding:13px 14px;display:flex;align-items:center;gap:13px;background:transparent;color:#475467;text-align:left;font-size:14px;font-weight:750;cursor:pointer;transition:background .15s}
  .rkt-nav-btn:hover{background:#f5f6f9}.rkt-nav-btn.active{background:#fff0f3;color:#b90d31}.rkt-nav-btn.active:before{content:'';width:3px;height:20px;border-radius:6px;background:#c8102e;margin-left:-9px;margin-right:6px}
  .rkt-nav-sub{margin:2px 0 12px 39px;border-left:1px solid #e8eaf0;display:flex;flex-direction:column;gap:2px}
  .rkt-nav-sub button{border:0;background:transparent;text-align:left;padding:10px 12px;color:#667085;font-size:12px;font-weight:650;cursor:pointer;border-radius:0 9px 9px 0}.rkt-nav-sub button:hover{background:#f5f6f9}.rkt-nav-sub button.active{color:#bd1235;background:#fff1f4;border-left:3px solid #c8102e;margin-left:-2px;font-weight:850}
  .rkt-workspace{min-width:0;padding:29px clamp(18px,3vw,52px) 70px}.rkt-topline{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:28px}.rkt-breadcrumb{font-size:12px;font-weight:800;letter-spacing:.3px;color:#88909e}.rkt-breadcrumb strong{color:#c8102e}.rkt-header-actions{display:flex;align-items:center;gap:9px}.rkt-header-chip{border:1px solid #e7e9ef;background:white;border-radius:11px;padding:10px 13px;display:flex;align-items:center;gap:7px;color:#344054;font-size:12px;font-weight:800}.rkt-header-chip svg{color:#c8102e}.rkt-section-heading{margin:0 0 24px}.rkt-section-heading h1{font-size:clamp(25px,2.6vw,34px);letter-spacing:-1px;margin:0 0 5px;color:#182230}.rkt-section-heading p{color:#667085;margin:0;font-size:14px}.rkt-mobile-trigger{display:none}
  .rkt-player-shell .rkt-quick-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px}
  .rkt-player-shell .rkt-quick-action{display:flex;align-items:center;text-align:left;gap:13px;min-height:76px;padding:13px 14px;background:#fff;border:1px solid #e6e9ef;border-radius:14px;cursor:pointer;color:#172033;transition:border-color .18s ease,box-shadow .18s ease,transform .18s ease}
  .rkt-player-shell .rkt-quick-action:hover{border-color:#e6a4b1;box-shadow:0 8px 22px rgba(23,32,51,.07);transform:translateY(-2px)}
  .rkt-player-shell .rkt-quick-action:focus-visible,.rkt-player-shell .rkt-inline-action:focus-visible{outline:3px solid #d34a68;outline-offset:3px}
  .rkt-player-shell .rkt-quick-icon{display:grid;place-items:center;width:43px;height:43px;flex:none;border-radius:12px;background:#fff0f3;color:#c8102e}
  .rkt-player-shell .rkt-quick-copy{display:flex;flex-direction:column;gap:4px;min-width:0}
  .rkt-player-shell .rkt-quick-copy strong{font-size:13px;line-height:1.2;font-weight:800}
  .rkt-player-shell .rkt-quick-copy small{font-size:11px;line-height:1.35;color:#758092}
  .rkt-player-shell .rkt-inline-action{display:inline-flex;align-items:center;gap:7px;padding:8px 0;border:0;background:transparent;color:#bc1233;font-weight:800;font-size:13px;cursor:pointer}
  .rkt-player-shell .rkt-inline-action:hover{text-decoration:underline;text-underline-offset:3px}
  @media(max-width:580px){.rkt-player-shell .rkt-quick-grid{grid-template-columns:1fr 1fr;gap:8px}.rkt-player-shell .rkt-quick-action{min-height:74px;padding:10px;gap:8px}.rkt-player-shell .rkt-quick-icon{width:34px;height:34px}.rkt-player-shell .rkt-quick-copy strong{font-size:12px}.rkt-player-shell .rkt-quick-copy small{font-size:10px}}
  .rkt-workspace .content.interior{max-width:100%!important;margin:0!important;padding:0!important}.rkt-workspace .content{max-width:100%!important}.rkt-workspace .eyebrow.red{display:none}.rkt-workspace section{max-width:100%}.rkt-workspace .page-title{margin-top:0}.rkt-workspace>div>section{max-width:100%}
  @media(max-width:900px){.rkt-player-shell{grid-template-columns:1fr}.rkt-sidebar{display:none}.rkt-workspace{padding:20px 16px 105px}.rkt-mobile-trigger{display:flex;border:1px solid #e5e7eb;border-radius:10px;background:white;padding:10px 12px;align-items:center;gap:8px;font-weight:800}.rkt-mobile-sub{display:flex;gap:7px;overflow-x:auto;padding:0 0 14px;margin-bottom:15px}.rkt-mobile-sub button{white-space:nowrap;border:1px solid #e6e8ed;border-radius:100px;padding:9px 12px;background:#fff;font-size:12px;font-weight:750;color:#667085}.rkt-mobile-sub button.active{border-color:#c8102e;background:#fff0f3;color:#b80f31}.rkt-bottom-nav{position:fixed;bottom:0;left:0;right:0;z-index:80;display:grid;grid-template-columns:repeat(4,1fr);background:white;border-top:1px solid #e6e8ed;box-shadow:0 -8px 30px #1118270d;padding:8px 2px max(8px,env(safe-area-inset-bottom))}.rkt-bottom-nav button{border:0;background:none;display:flex;align-items:center;flex-direction:column;gap:4px;color:#667085;font-size:10px;font-weight:750;padding:5px 0}.rkt-bottom-nav button.active{color:#c8102e}.rkt-header-actions{margin-left:auto}.rkt-section-heading{margin-bottom:16px}}
  @media(min-width:901px){.rkt-bottom-nav,.rkt-mobile-sub{display:none}}
  .rkt-player-shell{--rk-red:#c8102e;background:#f5f5f6;font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.rkt-player-shell .rk233-profile{background:linear-gradient(125deg,#d20b24,#a70820);color:white;padding:26px;border-radius:22px;box-shadow:0 10px 25px #a7082020}.rk233-profile h1{color:white!important}.rk233-profile img,.rk233-profile>div:first-child{border:3px solid white;flex-shrink:0;color:#c8102e}.rk233-home .rk233-rating{border:1px solid #e9b5bd!important;box-shadow:0 8px 25px #a7082010!important}.rk233-rating>div:nth-child(2){font-size:48px!important;letter-spacing:-2px}.rk233-shortcuts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:16px}.rk233-shortcuts button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;min-height:88px;background:white;border:1px solid #e8e8ea;border-radius:15px;color:#c8102e;box-shadow:0 4px 12px #00000008;cursor:pointer;padding:10px 4px}.rk233-shortcuts strong{color:#202020;font-size:12px}.rk233-shortcuts button:hover{border-color:#c8102e}.rkt-player-shell button:focus-visible{outline:3px solid #e78b99;outline-offset:2px}.rkt-player-shell .rkt-bottom-nav button.active{color:#c8102e;background:#fff0f2;border-radius:12px}.rkt-player-shell .rkt-bottom-nav button{min-height:49px}.rkt-player-shell .rkt-section-heading h1{color:#171717}.rkt-player-shell .rkt-quick-icon{color:#c8102e;background:#fff0f2}
  @media(max-width:580px){.rkt-player-shell .rkt-workspace{padding:14px 12px 105px;min-width:0}.rk233-profile{padding:18px!important;border-radius:17px!important}.rk233-profile h1{font-size:23px!important}.rk233-metrics{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important}.rk233-metrics>div{padding:15px!important;min-width:0}.rk233-metrics .rk233-rating{grid-column:1/-1}.rk233-shortcuts{gap:6px}.rk233-shortcuts strong{font-size:10px;overflow-wrap:anywhere}.rk233-shortcuts button{min-height:76px}.rkt-player-shell .rkt-header-chip{padding:8px;font-size:10px}.rkt-player-shell .rkt-breadcrumb{font-size:10px}.rkt-player-shell .rkt-topline{flex-wrap:wrap}.rk233-home .rk233-sports button{flex:1;padding:10px!important}.rkt-player-shell .rkt-bottom-nav button{font-size:10px}}


  /* RACKETON 234: responsive player workspace; no data or authorization changes. */
  .rkt-player-shell{--rk-red:#c90824;--rk-ink:#191b20;max-width:1600px;background:#f4f5f7;grid-template-columns:248px minmax(0,1fr);border-radius:20px;overflow:clip}
  .rkt-player-shell .rkt-sidebar{background:#18191e;color:white;padding:28px 16px;gap:12px;border:0}
  .rkt-sidebar-title{display:grid;gap:8px;padding:0 12px 24px!important;color:#b8bac4!important}.rkt-sidebar-title strong{font-size:25px;font-weight:950;font-style:italic;letter-spacing:-1.4px;color:white}.rkt-sidebar-title strong span{color:#ff5265}.rkt-sidebar-title small{font-size:10px;letter-spacing:2px}
  .rkt-sidebar .rkt-nav-btn{color:#e5e5eb;background:transparent;border-radius:12px;padding:15px 12px}.rkt-sidebar .rkt-nav-btn.active{background:#c90824;color:white;box-shadow:0 5px 16px #0003}.rkt-sidebar .rkt-nav-btn:hover:not(.active){background:#303139}.rkt-sidebar .rkt-nav-sub button{color:#c8cad2}.rkt-sidebar .rkt-nav-sub button.active{color:white;background:#ffffff18;border-radius:8px}.rkt-sidebar .rkt-nav-sub button:hover{background:#ffffff12;color:white}
  .rkt-player-shell .rkt-workspace{padding:26px clamp(20px,3vw,44px) 70px}.rkt-topline{margin-bottom:20px}.rkt-section-heading h1{font-weight:900;letter-spacing:-1.4px}.rkt-player-shell .rk233-profile{position:relative;overflow:hidden;padding:30px!important;margin:0 0 12px!important;border-radius:22px;background:linear-gradient(115deg,#c90824 10%,#9e0018 80%);min-height:128px}.rk233-profile:after{content:'';position:absolute;right:-50px;top:-100px;width:290px;height:290px;border:35px solid #ffffff12;border-radius:50%;pointer-events:none}.rk233-profile>div,.rk233-profile>img{position:relative;z-index:1}.rk233-profile h1{font-weight:900;letter-spacing:-1px}.rk234-edit{display:flex;justify-content:flex-end;margin-bottom:12px!important}.rk233-sports{gap:8px!important;margin-bottom:14px!important}.rk233-sports button{border-radius:11px!important;min-height:44px}.rk233-metrics{grid-template-columns:minmax(0,1.5fr) repeat(2,minmax(0,1fr))!important;gap:12px!important}.rk233-metrics>div{min-width:0;border:0!important;box-shadow:0 4px 18px #1b1c2610!important}.rk233-rating{position:relative;overflow:hidden;background:linear-gradient(125deg,#fff 60%,#fff0f2)!important}.rk233-rating>div:nth-child(2){font-size:58px!important;line-height:1.05;font-weight:950!important}.rk234-rating-icon{position:absolute;right:18px;bottom:22px;color:#c90824;opacity:.25;pointer-events:none}.rk233-shortcuts button{min-height:100px;border:0;box-shadow:0 4px 16px #191b2010}.rk233-shortcuts button:hover{background:#fff0f2}.rk234-detail-grid{grid-template-columns:minmax(0,1fr) minmax(0,1.35fr)!important}.rk234-detail-grid>div{min-width:0}.rkt-screen-body{min-width:0}.rkt-player-shell .rkt-header-chip{border-radius:10px}.rkt-player-shell .rkt-bottom-nav button.active{background:#fff0f2;color:#c90824}
  @media(max-width:1100px){.rk233-metrics{grid-template-columns:repeat(2,minmax(0,1fr))!important}.rk233-rating{grid-column:1/-1}.rk234-detail-grid{grid-template-columns:1fr!important}}
  @media(max-width:900px){.rkt-player-shell{grid-template-columns:1fr;border-radius:0;overflow:visible}.rkt-player-shell .rkt-sidebar{display:none}.rkt-player-shell .rkt-workspace{padding:16px 14px 110px}.rkt-player-shell .rkt-section-heading{margin-bottom:12px}.rkt-player-shell .rkt-section-heading h1{font-size:26px}.rkt-player-shell .rkt-bottom-nav{z-index:100}.rkt-player-shell .rkt-bottom-nav button{font-size:10px}.rk233-profile{min-height:105px!important;padding:18px!important}.rk233-rating>div:nth-child(2){font-size:52px!important}.rk233-shortcuts button{min-height:80px}.rkt-player-shell .rkt-mobile-sub{scrollbar-width:thin}.rk233-home .rk233-sports button{flex:1;white-space:nowrap;padding:9px!important}}
  @media(max-width:380px){.rk233-sports button{flex:0 0 auto!important}.rk233-shortcuts{grid-template-columns:repeat(2,minmax(0,1fr))}.rkt-player-shell .rkt-bottom-nav button{font-size:9px}}

  /* 236: interior player pages only; home and navigation unchanged. */
  .rk236-interior{--rk-accent:#c90824;--rk-border:#e5e7eb;--rk-shadow:0 5px 20px #191b200b;min-width:0;display:grid;gap:16px;color:#191b20}
  .rk236-hero{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:space-between;gap:20px;padding:26px 30px;background:linear-gradient(115deg,#c90824,#970018);border-radius:20px;color:white;min-height:112px;box-shadow:0 8px 24px #97001820}
  .rk236-hero:after{content:'';position:absolute;right:-55px;top:-105px;width:270px;height:270px;border:32px solid #ffffff12;border-radius:50%;pointer-events:none}.rk236-hero>div,.rk236-hero>svg{position:relative;z-index:1}.rk236-hero small{font-size:10px;letter-spacing:2px;font-weight:850;color:#ffe2e6}.rk236-hero h2{font-size:clamp(22px,3vw,32px);margin:5px 0;letter-spacing:-.7px;color:white}.rk236-hero p{margin:0;color:#fff1f3;font-size:13px;line-height:1.5}.rk236-hero>svg{flex-shrink:0;background:#ffffff18;padding:12px;border-radius:15px;width:54px;height:54px}
  .rk236-interior :is(.rkt-personal-section,.rkt-notices,.rkt-agenda,.rkt-comp130){max-width:none;width:100%}.rk236-interior :is(.rkt-personal-card,.rkt-personal-account,.rkt-agenda-calendar,.rkt-agenda-events,.rkt142-card,.rkt-comp130-card,.rkt-notice,.rkt142-top,.rkt-comp130-filter,.rk236-pending){border:1px solid var(--rk-border);border-radius:17px;box-shadow:var(--rk-shadow);background:white}.rk236-interior :is(.rkt-personal-tabs,.rkt-agenda-filters,.rkt-agenda-view,.rkt-notices-toolbar>div){gap:8px}.rk236-interior :is(.rkt-personal-tabs,.rkt-agenda-filters,.rkt-agenda-view) button.active{background:#c90824;color:white;border-color:#c90824}.rk236-interior .rkt-personal-tabs button{min-height:46px;box-shadow:0 2px 8px #191b2008}.rk236-interior :is(.rkt-agenda-intro,.rkt-notices-hero,.rkt-comp130-hero,.rkt-training-head){background:#fff;color:#191b20;border:1px solid var(--rk-border);border-radius:17px;box-shadow:var(--rk-shadow);padding:22px}.rk236-interior :is(.rkt-agenda-intro,.rkt-notices-hero,.rkt-comp130-hero,.rkt-training-head) h2{color:#191b20}.rk236-interior :is(.rkt-agenda-intro,.rkt-notices-hero,.rkt-comp130-hero,.rkt-training-head) p{color:#64748b}.rk236-interior :is(.rkt-agenda-kicker,.rkt-notices-hero span,.rkt-training-head span){color:#c90824}.rk236-interior .rkt-notices-counter{background:#fff0f2;color:#c90824;border-color:#f5d5dc}.rk236-interior .rkt-training-head>svg{color:#c90824;background:#fff0f2}.rk236-interior .rkt142-tabs{gap:12px}.rk236-interior .rkt142-tab{padding:20px;border-radius:16px;box-shadow:var(--rk-shadow)}.rk236-interior .rkt142-tab[aria-selected=true]{background:#fff0f2;border-color:#c90824;color:#a5001b}.rk236-interior :is(input:not([type=checkbox]):not([type=radio]),select,textarea){max-width:100%;border-radius:10px}.rk236-interior :is(input,select,textarea,button):focus-visible{outline:2px solid #c90824;outline-offset:2px}.rk236-interior table{width:100%;border-collapse:separate;border-spacing:0;font-size:13px}.rk236-interior th{background:#f3f4f6;text-align:left;color:#475569;padding:12px}.rk236-interior td{padding:12px;border-bottom:1px solid #edf0f3}.rk236-interior .rk236-module{min-width:0;overflow-x:auto}.rk236-interior .rk236-pending{padding:26px;display:grid;gap:12px;justify-items:start}.rk236-pending svg{color:#c90824;background:#fff0f2;border-radius:12px;padding:10px;width:44px;height:44px}.rk236-pending h2,.rk236-pending p{margin:0}.rk236-pending p{color:#64748b;line-height:1.6}.rk236-pending span{font-size:12px;color:#854d0e;font-weight:750}.rk236-interior .rkt-agenda-grid{gap:5px}.rk236-interior .rkt-agenda-calendar{padding:14px}.rk236-interior .rkt142-empty{background:white;border-radius:16px}.rk236-interior .rkt-comp130-grid{gap:16px}
  @media(max-width:600px){.rk236-hero{padding:20px 16px;min-height:100px;gap:10px}.rk236-hero>svg{width:42px;height:42px;padding:9px}.rk236-interior{gap:12px}.rk236-interior .rkt142-tab{padding:10px}.rk236-interior .rkt-agenda-calendar{padding:7px}.rk236-interior .rkt-personal-tabs button{font-size:12px;padding:10px}.rk236-interior td,.rk236-interior th{padding:8px}.rk236-interior .rkt-notices-hero{padding:16px}}
  `}</style>
  <aside className="rkt-sidebar" aria-label="Navegación del jugador"><div className="rkt-sidebar-title"><strong>RACKET<span>ON</span></strong><small>ESPACIO JUGADOR</small></div>{playerArchitecture.map((x,i)=>{const NavIcon=[Home,Trophy,ChartNoAxesColumnIncreasing,CalendarDays][i];return <div key={x.name}><button type="button" className={'rkt-nav-btn '+(area===x.name?'active':'')} onClick={()=>go(x.name)}><NavIcon size={19}/><span>{x.name}</span></button>{area===x.name&&<div className="rkt-nav-sub">{x.children.map(child=><button key={child} type="button" className={sub===child?'active':''} onClick={()=>setSub(child)}>{child}{child==='Mensajes'?<Badge37 n={unread}/>:child==='Avisos'?<Badge37 n={total37}/>:null}</button>)}</div>}</div>})}</aside>
  <div className="rkt-workspace"><div className="rkt-topline"><div className="rkt-breadcrumb">RACKETON / {area.toUpperCase()} / <strong>{sub.toUpperCase()}</strong></div><div className="rkt-header-actions"><button type="button" className="rkt-header-chip" onClick={()=>{setDataTab('Mi monedero');go('Inicio','Mis datos')}}><Wallet size={15}/> Mi monedero</button><button type="button" className="rkt-header-chip" onClick={()=>go('Inicio','Avisos')} aria-label={total37?'Avisos, '+total37+' pendientes':"Avisos"}><Bell size={15}/> Avisos<Badge37 n={total37}/></button></div></div>
  {sub==='Avisos'&&<section aria-label="Resumen de avisos" className="notice76">
 <style>{`.notice76{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px;align-items:center;color:#14203b}
 .notice76 .stats76{width:100%;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,165px),1fr));gap:10px}
 .notice76 .stats76>div,.notice76 .stats76>button{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;text-align:left;gap:6px;border:1px solid #dce1ea;border-radius:16px;background:white;color:#192540;padding:16px;font-family:inherit;font-weight:600;font-size:14px;line-height:1.35;min-width:0}
 .notice76 .stats76>div{background:#121f38;color:white}
 .notice76 .stats76 strong{font-size:26px;line-height:1.15}
 .notice76 .stats76 button strong{color:#b41036}
 .notice76 .stats76 button:hover{border-color:#b41036;cursor:pointer}
 .notice76 button:focus-visible{outline:3px solid #ba1035;outline-offset:3px}
 .notice76 .stats76 small{font-size:13px;font-weight:500}
 .notice76 .rkt-header-chip{min-height:44px}`}</style>
 <div className="stats76">
 <div role="status" aria-atomic="true"><span>Acciones pendientes</span><strong>{actions51+total58}</strong><small>{actions51+total58?'Elige qué quieres revisar':'Sin acciones en el resumen'}</small></div>
 <button type="button" onClick={()=>{setChatPeer('');go('Inicio','Mensajes');setDirect78(true)}}><span>Mensajes directos</span><strong>{directError76?'—':direct37}</strong><small>{directError76?'Sin actualizar':'Sin leer'} · Abrir chats →</small></button>
 <button type="button" onClick={()=>{const el=document.getElementById('rooms37');if(el){el.tabIndex=-1;el.focus();el.scrollIntoView({block:'center'});window.dispatchEvent(new Event('league-inbox78'))}else{setChatPeer('');go('Inicio','Mensajes')}}}><span>Chats de liga</span><strong>{counts37.failed?'—':league37}</strong><small>{counts37.failed?'Sin actualizar':'Sin leer'} · Ver chats →</small></button>
 </div>
 {!!social51.incoming.length&&<button type="button" className="rkt-header-chip" onClick={()=>{const el=document.getElementById('friend80');el?.focus();el?.scrollIntoView({block:'center'})}}>Solicitudes de amistad <Badge37 n={social51.incoming.length}/> ↓</button>}
 {!!actions37&&<button type="button" className="rkt-header-chip" onClick={()=>{const el=document.querySelector<HTMLButtonElement>('.alerts35 .pill35');if(el?.getAttribute('aria-expanded')==='false')el.click();el?.focus();el?.scrollIntoView({block:'start'})}}>Revisar acciones <Badge37 n={actions37}/> ↓</button>}
 {!!n60&&<button className="rkt-header-chip" onClick={()=>{go('Competir','Partidos abiertos');setMine57(true)}}>Preparar partidos <Badge37 n={n60}/> →</button>}
 {!!pending59&&<button className="rkt-header-chip" onClick={()=>{go('Competir','Partidos abiertos');setReview59(true)}}>Revisar resultados <Badge37 n={pending59}/> →</button>}
 {!!total58&&<button className="rkt-header-chip" onClick={()=>{go('Competir','Partidos abiertos');setMine57(true)}}>Partidos abiertos <Badge37 n={total58}/> →</button>}
 {(directError76||counts37.failed)&&<small role="status">El total de avisos puede estar desactualizado. Volveremos a comprobarlo automáticamente.</small>}</section>}
  {lab40&&sub==='Avisos'&&<Tour119 t={tour119}/>}
  {lab40&&sub==='Avisos'&&<FriendAlerts51 state={social51} open={()=>go('Clasificaciones','Clasificaciones RACKETON')}/>}
 {(sub==='Avisos'||sub==='Mi panel')&&(dob88.rows.length>0||dob88.failed)&&<section aria-label="Resultados de dobles pendientes" style={{borderRadius:18,background:'#101e36',padding:16,marginBottom:16,color:'white',display:'grid',gap:10,minWidth:0}}>
 <strong role="status">Dobles · {dob88.failed?'Sin actualizar':dob88.rows.length===1?'1 acción pendiente':dob88.rows.length+' acciones pendientes'}</strong>
 {dob88.failed&&<button type="button" className="outline" style={{background:'white',color:'#101e36',minHeight:44}} onClick={dob88.retry}>Reintentar actualización</button>}
 {dob88.rows.slice(0,sub==='Avisos'?undefined:1).map(a=><button type="button" key={a.id} onClick={()=>{targetSet88(a.id);go('Competir','Desafíos')}} style={{display:'grid',gap:6,textAlign:'left',padding:14,background:'white',color:'#152340',borderRadius:12,border:0,cursor:'pointer',overflowWrap:'anywhere',minWidth:0,font:'inherit'}}>
 <b style={{color:'#ac1035'}}>{a.action} →</b><span style={{fontSize:14}}>{a.detail}</span></button>)}
 {sub==='Mi panel'&&dob88.rows.length>1&&<button className="primary" type="button" onClick={()=>go('Inicio','Avisos')}>Ver todos los avisos</button>}
 </section>}
 <Pending35Alert key={user.id} onCount={setActions37} reviewing={sub==='Avisos'}/>
  <div className="rkt-section-heading" style={sub==='Mi panel'?undefined:{display:'none'}}><h1>{sub==='Mi panel'?'Mi RACKETON':sub}</h1><p>{sub==='Mi panel'?'Tu actividad deportiva, tus rivales y tu evolución en un solo lugar.':area+' · '+sub}</p></div>
  <div className="rkt-mobile-sub">{playerArchitecture.find(x=>x.name===area)!.children.map(child=><button key={child} className={sub===child?'active':''} onClick={()=>setSub(child)}>{child}{child==='Mensajes'?<Badge37 n={unread}/>:child==='Avisos'?<Badge37 n={total37}/>:null}</button>)}</div>
  <div className={'rkt-screen-body'+(sub==='Mi panel'?'':' rk236-interior')}>
  {!(lab40&&sub==='Mi rating')&&!['Mi panel','Mis ligas','Mis competiciones','Explorar competiciones','Mensajes','Partidos abiertos'].includes(sub)&&(()=>{const I=area==='Competir'?Trophy:area==='Clasificaciones'?ChartNoAxesColumnIncreasing:area==='Reservas'?MapPin:sub==='Mi agenda'?CalendarDays:sub==='Avisos'?Bell:sub==='Mensajes'?Users:UserRound;const descriptions:Record<string,string>={'Mis datos':'Gestiona tu cuenta y tus preferencias.','Mi agenda':'Organiza tu actividad deportiva.','Avisos':'Consulta las novedades y acciones pendientes.','Mensajes':'Conecta con otros jugadores.','Mis competiciones':'Consulta tu actividad competitiva.','Explorar competiciones':'Encuentra nuevas oportunidades para competir.','Desafíos':'Encuentra rivales y organiza tus partidos.','Clasificaciones RACKETON':'Consulta la clasificación por deporte.','Mi rating':'Conoce tu nivel competitivo.','Historial':'Consulta tu evolución deportiva.','Mis ligas':'Consulta tus ligas y rankings.'};return <header className="rk236-hero"><div><small>RACKETON / {area.toUpperCase()}</small><h2>{sub}</h2><p>{descriptions[sub]|| (area==='Reservas'?'Espacio de pistas, reservas y clubes.':'Tu espacio deportivo.')}</p></div><I aria-hidden="true" size={28}/></header>})()}
  <div className={sub==='Mi panel'?undefined:'rk236-module'} style={sub==='Mi panel'?{display:'contents'}:undefined}>
  {['Mis competiciones','Explorar competiciones','Mis ligas'].includes(sub)&&<Nav23 current={sub} go={v=>go('Competir',v)}/>}
  {area==='Inicio'&&sub==='Mi panel'?<PlayerStart key={user.id} id={user.id}><PlayerHome102 nav53={{actions:actions51+total58,messages:unread,open:k=>{
 if(k==='agenda')go('Inicio','Mi agenda')
 if(k==='reservations')go('Reservas','Mis reservas')
 if(k==='matches')go('Competir','Partidos abiertos')
 if(k==='events')go('Competir','Explorar competiciones')
 if(k.startsWith('test:'))openTest(k.slice(5))
 if(k==='messages'){setChatPeer('');go('Inicio','Mensajes')}
 if(k==='alerts')go('Inicio','Avisos')
 if(k==='friends')go('Clasificaciones','Clasificaciones RACKETON')
 if(k==='rating')go('Clasificaciones','Mi rating')
 if(k==='leagues')go('Competir','Mis ligas')
 if(k==='challenge')go('Competir','Desafíos')
 if(k==='book')go('Reservas','Buscar pistas')
 if(k==='profile'){setDataTab('Datos personales');go('Inicio','Mis datos')}
 }}} quick={(city,level,sport)=>{go("Competir","Buscar jugadores");setSeed({city,level,sport})}} onWallet={()=>{setDataTab('Mi monedero');go('Inicio','Mis datos')}} onHistory={x=>{setHistorySport(x);go('Clasificaciones','Historial')}} onTest={openTest} user={user} onAgenda={date=>{go('Inicio','Mi agenda');setAgenda55(date)}} onNavigate={(old:Tab)=>{if(old==='Jugadores')go('Competir','Buscar jugadores');else if(old==='Desafíos')go('Competir','Desafíos');else if(old==='Rankings')go('Clasificaciones','Clasificaciones RACKETON');else if(old==='Mis ligas')go('Competir','Mis ligas');else if(old==='Perfil'){setDataTab('Datos personales');go('Inicio','Mis datos')}else if(old==='Reservas')go('Reservas');else if(old==='Torneos')go('Competir','Explorar competiciones');}}/></PlayerStart>:
  area==='Competir'&&sub==='Mis competiciones'?<PlayerCompetitions136 userId={user.id}/>:
  area==='Competir'&&sub==='Explorar competiciones'?<CompetitionExplorer130 userId={user.id}/>:
  lab40&&area==='Competir'&&sub==='Partidos abiertos'?<Open57 reservas={()=>go('Reservas','Mis reservas')} prep={prep60} review={review59} counts={counts58} mine={mine57} key={user.id}/>: 
  area==='Competir'&&sub==='Buscar jugadores'?<div style={navCard}><PlayerSearch key={seed?"quick":"manual"} seed={seed} userId={user.id} onChallenge={p=>{onChallenge(p);go('Competir','Desafíos')}}/></div>:
  area==='Competir'&&sub==='Desafíos'?<>{!opponent&&<Invites08 key={user.id} user={user.id}/>}<div style={navCard}>{!opponent&&<button type="button" className="primary" onClick={()=>go('Competir','Buscar jugadores')}>Buscar jugadores</button>}<TennisChallenges userId={user.id} opponent={opponent} onClose={onClearOpponent}/></div><div style={navCard}><h2>Resultados y confirmaciones</h2><TennisResults userId={user.id}/></div><div style={navCard}><h2>Desafíos de dobles</h2><RacketonDoubles107 key={user.id} target88={target88} userId={user.id}/></div></>:
  area==='Clasificaciones'&&sub==='Clasificaciones RACKETON'?<RacketonNationalRanking108 userId={user.id} onChallenge={(p:{id:string;name:string})=>{onChallenge(p);go('Competir','Desafíos')}}/>:
  area==='Competir'&&sub==='Mis ligas'?<Context31.Provider value={{user:user.id,book:()=>go('Reservas','Buscar pistas')}}><PlayerLeagues userId={user.id}/></Context31.Provider>:
  area==='Clasificaciones'&&sub==='Mi rating'?lab40?<Rating40 user={user.id} key={user.id}/>:<><div style={navCard}><h2>Mi rating y perfil competitivo</h2><TennisCompetitiveProfile userId={user.id}/></div><div style={navCard}><h2>Simulador de rating · Tenis</h2><TennisRatingSimulation1091 userId={user.id}/></div></>:
  area==='Clasificaciones'&&sub==='Historial'?<div style={navCard}><History11 key={user.id} user={user.id} initial={historySport}><TennisRatingHistory userId={user.id}/></History11></div>:
  area==='Inicio'&&sub==='Mi agenda'?<PlayerAgenda121 userId={user.id} initial55={agenda55} navigate={target=>{if(target==='Mensajes')setChatPeer('');go(target==='Mensajes'?'Inicio':target==='Mis reservas'?'Reservas':'Competir',target);if(target==='Partidos abiertos')setMine57(true)}}/>: 
  area==='Inicio'&&sub==='Mensajes'?<Messages38 preferDirect={direct78} key={user.id+chatPeer} initialPeer={chatPeer} user={user.id} book={()=>go('Reservas','Buscar pistas')} counts={counts37.rooms} direct={direct37}/>: 
  area==='Inicio'&&sub==='Avisos'?<><Inbox31 counts={counts37.rooms} key={user.id} user={user.id} book={()=>go('Reservas','Buscar pistas')}/><PendingNotices193 userId={user.id} onNavigate={go}/><PlayerNotices128 userId={user.id} onNavigate={(area,sub,date)=>{go(area,sub);if(date)setAgenda55(date)}}/></>: 
  area==='Inicio'&&sub==='Mis datos'?<div className="rkt-personal-section">
    <div className="rkt-personal-tabs">{([{name:'Datos personales',icon:UserRound},{name:'Perfil deportivo',icon:Trophy},{name:'Privacidad',icon:ShieldCheck},{name:'Configuración',icon:UserPen},{name:'Mi monedero',icon:Wallet},{name:'Familia',icon:Users}] as {name:string;icon:LucideIcon}[]).map(item=>{const I=item.icon;return <button key={item.name} className={dataTab===item.name?'active':''} type="button" onClick={()=>{setTargetGame('');setDataTab(item.name)}}><I size={17}/>{item.name}</button>})}</div>
    {dataTab==='Perfil deportivo'?<PlayerStart id={user.id} target={targetGame} onExit={()=>{setTargetGame('');setDataTab('Datos personales')}}/>:dataTab==='Datos personales'?<>
    <div className="rkw-profile-link"><div><small>RANKING RACKETON</small><h3>Descubre tu nivel</h3><span>Activa tus deportes, continúa el test o consulta tus niveles.</span></div><button type="button" onClick={()=>openTest()}>Mi test de nivel →</button></div>
    <PlayerProfile user={user} mode="personal"/></>:dataTab==='Privacidad'?<PlayerProfile user={user} mode="privacy"/>:dataTab==='Configuración'?<PlayerAccountSettings119 user={user}/>:dataTab==='Familia'?<Family202 key={user.id} userId={user.id}/>:dataTab==='Mi monedero'?<Wallet17 key={user.id}/>:<PendingPlayerModule title={dataTab} description={planned[dataTab]||'Esta sección se desarrollará próximamente.'}/>}
  </div>:
  area==='Reservas'?<Bookings16 open63={lab40?()=>{go('Competir','Partidos abiertos');setMine57(true)}:undefined} key={user.id+sub} tab={sub}/>:
  <PendingPlayerModule title={sub} description={planned[sub]||'Este módulo se implementará de forma independiente, manteniendo la navegación aprobada.'}/>}
  </div></div></div>
  <nav className="rkt-bottom-nav" aria-label="Menú principal del jugador">{playerArchitecture.map((x,i)=>{const NavIcon=[Home,Trophy,ChartNoAxesColumnIncreasing,CalendarDays][i];return <button key={x.name} type="button" className={area===x.name?'active':''} onClick={()=>go(x.name)}><NavIcon size={20}/><span>{x.name}</span></button>})}</nav>
 </section>;
}
function recoveryCallback(){
 const hash=new URLSearchParams(location.hash.slice(1))
 const query=new URLSearchParams(location.search)
 if(hash.get('type')!=='recovery'&&!query.has('recuperar')&&hash.get('error_code')!=='otp_expired'&&query.get('error_code')!=='otp_expired')return null
 const token=hash.get('access_token')
 const client=supabase
 if(!client||!token||hash.get('type')!=='recovery'||hash.has('error'))return Promise.resolve(null)
 return client.auth.getSession().then(({data:{session}})=>session?.access_token===token?session.user.id:null).catch(()=>null)
}
const resetCheck=recoveryCallback()
function PasswordHelp({initial='',confirmEmail=false,back}:{initial?:string;confirmEmail?:boolean;back:()=>void}){
 const [confirming,confirm]=useState(confirmEmail)
 const [seconds,count]=useState(0)
 useEffect(()=>{
 if(seconds<=0)return
 const timer=setTimeout(()=>count(n=>Math.max(0,n-1)),1000)
 return()=>clearTimeout(timer)
 },[seconds])
 function request71(isConfirmation:boolean){
 confirm(isConfirmation);warn('');setFirst('');setSecond('');toggle(false);setStep('request')
 }
 const [step,setStep]=useState(resetCheck?'checking':'request')
 const [id,setId]=useState('')
 const [address,setAddress]=useState(initial)
 const [first,setFirst]=useState(''),[second,setSecond]=useState('')
 const [visible,toggle]=useState(false),[waiting,wait]=useState(false),[error,warn]=useState('')
 useEffect(()=>{
  if(!resetCheck)return
  let active=true
  void resetCheck.then(uid=>{
   if(!active)return
   history.replaceState(null,'',location.pathname)
   setId(uid||'');setStep(uid?'reset':'expired')
  })
  return()=>{active=false}
 },[])
 async function submit(event:React.FormEvent){
  event.preventDefault()
  const client=supabase
  if(waiting||!client)return
  warn('');wait(true)
  try{
   if(step==='request'){
    if(seconds>0)return
    const {error}=confirming?await client.auth.resend({type:'signup',email:address.trim(),options:{emailRedirectTo:location.origin+'/'}}):await client.auth.resetPasswordForEmail(address.trim(),{redirectTo:location.origin+'/?recuperar=1'})
    if(error){warn(error.status===429?'Espera unos minutos antes de volver a solicitar el enlace.':'No se pudo enviar el enlace. Revisa el correo e inténtalo de nuevo.');return}
    count(60);setStep('sent')
   }else if(step==='reset'){
    if(first!==second){warn('Las contraseñas no coinciden.');return}
    const {data}=await client.auth.getUser()
    if(!id||data.user?.id!==id){setStep('expired');return}
    const {error}=await client.auth.updateUser({password:first})
    if(error){warn('No se pudo cambiar la contraseña. Prueba otra más larga y diferente de la anterior o solicita otro enlace.');return}
    setFirst('');setSecond('');setStep('done')
   }
  }catch{warn('No se pudo completar la operación. Comprueba tu conexión.')}finally{wait(false)}
 }
 return <main style={{minHeight:'100dvh',display:'grid',placeItems:'center',padding:16,background:'linear-gradient(145deg,#0e1223 40%,#750e2e)'}}>
 <section style={{width:'min(440px,100%)',background:'white',color:'#12162a',borderRadius:24,padding:'clamp(20px,5vw,36px)',boxShadow:'0 20px 70px #0004'}}>
 <strong>RACKET<span style={{color:'#ce1234'}}>ON</span></strong>
 <h1 style={{fontSize:28,lineHeight:1.12,margin:'24px 0 16px'}} aria-live="polite">{step==='checking'?'Comprobando enlace…':step==='expired'?'El enlace ya no es válido':step==='sent'?'Revisa tu correo':step==='done'?'Contraseña actualizada':step==='reset'?'Elige tu nueva contraseña':confirming?'Confirma tu correo':'Recupera tu acceso'}</h1>
 {step==='sent'&&<p>Si corresponde, recibirás un enlace para {confirming?'confirmar el alta':'cambiar tu contraseña'} en <b style={{overflowWrap:'anywhere'}}>{address.trim()}</b>. Abre el mensaje más reciente y revisa también la carpeta de spam.</p>}
 {step==='expired'&&<p>Elige qué necesitas hacer y solicita un enlace nuevo.</p>}
 {step==='request'&&<p>{confirming?'Escribe el correo que utilizaste al registrarte.':'Te enviaremos un enlace para elegir una contraseña nueva.'}</p>}
 {step==='done'&&<p>Ya puedes continuar con tu cuenta de RACKETON.</p>}
 {(step==='request'||step==='reset')&&<form onSubmit={submit} style={{display:'grid',gap:16}}>
 {step==='request'?<label>Correo de tu cuenta<input autoFocus required autoComplete="email" type="email" value={address} onChange={e=>setAddress(e.target.value)}/></label>:<>
 <label>Nueva contraseña · mínimo 8 caracteres<input required autoFocus minLength={8} type={visible?'text':'password'} autoComplete="new-password" value={first} onChange={e=>setFirst(e.target.value)}/></label>
 <label>Repite la contraseña<input required minLength={8} type={visible?'text':'password'} autoComplete="new-password" value={second} onChange={e=>setSecond(e.target.value)}/></label>
 <button type="button" className="outline" aria-pressed={visible} onClick={()=>toggle(!visible)}>{visible?'Ocultar':'Mostrar'} contraseñas</button></>}
 {error&&<p role="alert">{error}</p>}
 <button type="submit" className="primary" disabled={waiting||!supabase||(step==='request'&&seconds>0)}>{waiting?'Procesando…':step==='request'?(seconds>0?'Reintentar en '+seconds+' s':confirming?'Reenviar confirmación':'Enviar enlace'):'Guardar contraseña'}</button></form>}
 {step!=='checking'&&<div style={{display:'grid',gap:12,marginTop:16}}>
 {step==='expired'&&<><button className="primary" onClick={()=>request71(true)}>Confirmar mi correo</button><button className="outline" onClick={()=>request71(false)}>Recuperar contraseña</button></>}
 {(step==='sent'||(step==='reset'&&error))&&<button disabled={waiting} className="outline" onClick={()=>request71(confirming)}>Revisar correo o solicitar otro enlace</button>}
 <button className={step==='done'?'primary':'outline'} disabled={waiting} onClick={back}>{step==='done'?'Continuar':resetCheck?'Volver a RACKETON':'Volver a iniciar sesión'}</button></div>}
 </section></main>
}

function PublicApp(){
 const [help,setHelp]=useState(false)
 const [confirm71,setConfirm71]=useState(false)
 const [rankingLink,setRankingLink]=useState(()=>{const id=new URLSearchParams(window.location.search).get('ranking')||sessionStorage.getItem('racketon_pending_ranking')||'';return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)?id:''});
 useEffect(()=>{if(rankingLink)sessionStorage.setItem('racketon_pending_ranking',rankingLink)},[rankingLink]);
 function closeRankingLink(){sessionStorage.removeItem('racketon_pending_ranking');const url=new URL(window.location.href);url.searchParams.delete('ranking');window.history.replaceState(null,'',url);setRankingLink('')}

 const [tab,setTab]=useState<Tab>('Inicio');const [challengeOpponent,setChallengeOpponent]=useState<{id:string;name:string}|null>(null);const [user,setUser]=useState<User|null>(null);const [menu,setMenu]=useState(false);const [authOpen,setAuthOpen]=useState(false);const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [authMode,setAuthMode]=useState<'login'|'signup'>('signup');const [notice,setNotice]=useState('');const [busy,setBusy]=useState(false);const [requestedRole,setRequestedRole]=useState<'player'|'club'|'referee'|'federation'>('player');const [authStep,setAuthStep]=useState<'roles'|'credentials'>('roles');
 useEffect(()=>{if(!supabase)return;supabase.auth.getUser().then(({data})=>setUser(data.user));const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,session)=>setUser(session?.user??null));return()=>subscription.unsubscribe()},[]);
 const [showPassword,setShowPassword]=useState(false)
 const [repeat70,repeat]=useState('')
 useEffect(()=>{repeat('');setPassword('');setShowPassword(false)},[authOpen,authMode,requestedRole])
 async function submitAuth(e:React.FormEvent){e.preventDefault();if(busy)return;if(authMode==='signup'&&requestedRole==='player'&&password!==repeat70){setNotice('Las contraseñas no coinciden.');return}if(!supabase){setNotice('Configura Supabase para activar el registro.');return;}setBusy(true);setNotice('');try{const res=authMode==='signup'?await supabase.auth.signUp({email:email.trim(),password,options:{emailRedirectTo:window.location.origin+(rankingLink?"/?ranking="+encodeURIComponent(rankingLink):"/")}}):await supabase.auth.signInWithPassword({email:email.trim(),password});if(res.error)throw res.error;setPassword('');setShowPassword(false);if(res.data.session){setAuthOpen(false);setMode(requestedRole==='player'?'player':'choose');}else{setPassword('');setAuthMode('login');setAuthStep('credentials');setNotice('Revisa tu correo para confirmar el alta. Después inicia sesión para completar tu ficha y conocer tu nivel.')}}catch(err){setNotice(err instanceof Error?(/invalid login/i.test(err.message)?'Comprueba el correo y la contraseña. Si acabas de registrarte, revisa tu correo de confirmación.':/email not confirmed/i.test(err.message)?'Confirma tu cuenta desde el correo que te hemos enviado. Revisa también la carpeta de spam.':/already registered/i.test(err.message)?'Ya tienes cuenta. Pulsa Iniciar sesión.':'No se pudo completar el acceso. Comprueba los datos y la conexión e inténtalo de nuevo.'):'Inténtalo de nuevo.')}finally{setBusy(false)}}
 async function logout(){await supabase?.auth.signOut();setTab('Inicio')}
 function navigate(next:Tab){setTab(next);setMenu(false);setNotice('')}
 const [clubAccess,setClubAccess]=useState(false);
 const isGlobal=false;
 const [accessChecked,setAccessChecked]=useState(false);
 const [mode,setMode]=useState<'choose'|'player'|'club'|'global'>('player');
 useEffect(()=>{
  let active=true;
  setClubAccess(false);setAccessChecked(false);setMode('player');
  if(!user||!supabase)return;
  const client=supabase;
  void (async()=>{
   const {data,error}=await client.from('racketon_club_staff').select('club_id').eq('user_id',user.id).limit(1);
   if(!active)return;
   const allowed=!error&&(data?.length??0)>0;
   setClubAccess(allowed);setAccessChecked(true);setMode(requestedRole==='club'&&allowed?'club':requestedRole==='club'?'choose':'player');setTab(requestedRole==='club'&&allowed?'Escuelas':'Inicio');if(requestedRole==='club'&&!allowed)setNotice('Tu cuenta no tiene acceso autorizado a un club. Puedes acceder como jugador.');
  })();
  return()=>{active=false};
 },[user?.id]);
 function chooseMode(next:'player'|'club'|'global'){
  if(next==='global'&&!isGlobal){setNotice('Acceso global no autorizado.');return;}
  if(next==='club'&&!clubAccess){setNotice('Esta cuenta no tiene autorización para gestionar un club.');return;}
  setMode(next);setTab(next==='club'?'Escuelas':'Inicio');setMenu(false);setNotice('');
 }
 function openAccess(kind:'login'|'signup'='login'){setRequestedRole('player');setAuthMode(kind);setShowPassword(false);setAuthStep('credentials');setNotice('');setAuthOpen(true)}
 const showLanding = !user && !rankingLink;
 function bindPublicAccess(frame: HTMLIFrameElement) {
   const doc = frame.contentDocument;
   if (!doc) return;
   doc.querySelectorAll<HTMLButtonElement>('button[data-auth]').forEach(button => {
     button.onclick = () => {
       const role = button.dataset.roleAccess;
       setPassword('');
       openAccess(button.dataset.auth === 'Entrar' ? 'login' : 'signup');
       if(button.textContent?.includes('perfiles'))setAuthStep('roles');
       if (role === 'player' || role === 'club') {
         setRequestedRole(role);
         setAuthStep('credentials');
       }
     };
   });
 }
 useEffect(() => {
   if (!authOpen) return;
   const closeOnEscape = (event: KeyboardEvent) => {
     if(event.key === 'Escape' && !busy) setAuthOpen(false);
   };
   window.addEventListener('keydown',closeOnEscape);
   return () => window.removeEventListener('keydown',closeOnEscape);
 },[authOpen,busy]);
 useEffect(() => {
   if(user){setAuthOpen(false);setPassword('')}
 },[user?.id]);
 const current=sections[tab];const Icon=current.icon;const visibleTabs=mode==='club'?clubTabs:playerTabs;
 if(help&&!user)return <PasswordHelp initial={email} confirmEmail={confirm71} back={()=>setHelp(false)}/>
 return <div className={user?"shell":"shell rk240-public"}>
 <style>{`
.rk240-public .hero{background:linear-gradient(120deg,#15171d 0%,#24232a 52%,#a30b29 100%);border-radius:0;min-height:520px}.rk240-public .hero-copy h1{font-size:clamp(48px,7vw,92px);letter-spacing:-.055em;line-height:.99}.rk240-public .hero-copy em{color:#ff526b}.rk240-public .hero-copy p{max-width:470px}.rk240-public .hero-art{min-height:300px}.rk240-public .hero-card{border-radius:20px}.rk240-public .feature{border-radius:20px;box-shadow:0 8px 28px #15171d0b}.rk240-access.modal{width:min(1050px,calc(100vw - 28px));max-width:1050px!important;padding:0!important;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);overflow:hidden!important;border-radius:24px;background:white;position:relative;color:#17171c;box-shadow:0 24px 90px #0005}.rk240-art{position:relative;overflow:hidden;min-height:540px;padding:36px;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(145deg,#15171d,#3a1825 65%,#c8102e);color:white}.rk240-art svg{position:absolute;inset:18% -20% auto;width:140%;height:65%;opacity:.25;transform:rotate(-18deg);pointer-events:none}.rk240-art>div{position:relative;z-index:1}.rk240-word{font-size:30px;font-weight:950;letter-spacing:-1.5px}.rk240-word b{color:#ff526b}.rk240-art h2{color:white!important;font-size:clamp(36px,4vw,58px);line-height:1;letter-spacing:-2px;margin:0 0 18px}.rk240-art p{color:#f4dce1!important;line-height:1.6}.rk240-art small{font-weight:800;letter-spacing:1.5px}.rk240-form{padding:40px 34px;overflow:auto;max-height:90vh;min-width:0}.rk240-form h2{font-size:clamp(25px,3vw,34px);letter-spacing:-1px;margin:10px 0}.rk240-form p{color:#64748b;line-height:1.5}.rk240-form form{display:grid;gap:16px}.rk240-form input{border:1px solid #dce0e6;border-radius:12px;padding:14px;width:100%;box-sizing:border-box}.rk240-form .primary{min-height:48px;border-radius:12px;justify-content:center}.rk240-form button:focus-visible{outline:3px solid #f38b9b;outline-offset:2px}.rk240-form .rk240-roles button:hover{border-color:#c8102e!important;background:#fff6f7!important}.rk240-access .modal-close{z-index:3;top:12px;right:12px}.rk240-form .notice{background:#fff1f3;padding:12px;border-radius:10px;color:#9f1239}.rk240-form .rk240-roles button:disabled{opacity:.6;cursor:not-allowed!important}
@media(max-width:700px){.rk240-access.modal{grid-template-columns:1fr;max-height:94dvh!important;overflow:auto!important}.rk240-art{min-height:0;padding:20px 24px;gap:18px}.rk240-art h2{font-size:30px;margin:0}.rk240-art p,.rk240-art small{display:none}.rk240-art svg{height:160%;inset:-20% -20% auto}.rk240-word{font-size:23px}.rk240-form{padding:24px 18px;max-height:none;overflow:visible}.rk240-access .modal-close{background:white;color:#17171c}.rk240-form .rk240-roles button{padding:12px!important;min-height:105px!important}.rk240-public .hero{min-height:0}.rk240-public .hero-copy h1{font-size:52px}}

.rk240-access .rk240-form{padding:30px 34px!important;background:#fff!important;min-width:0}.rk240-access .rk240-form h2{font-size:clamp(25px,3vw,36px);letter-spacing:-1px;margin:10px 0}.rk240-access .rk240-roles{gap:12px!important;margin:14px 0!important}.rk240-access .rk240-roles .rk242-role{display:flex!important;flex-direction:column;align-items:flex-start;gap:7px;padding:15px!important;min-height:0!important;height:auto!important;border:1px solid #e1e4e9!important;border-radius:16px!important;background:#fff!important;text-align:left;box-shadow:0 3px 12px #1720330a;cursor:pointer;color:#171923!important;transition:background .15s,border-color .15s}.rk240-access .rk242-role:not(:disabled):hover{border-color:#c8102e!important;background:#fff5f7!important}.rk240-access .rk242-role-icon{display:grid;place-items:center;width:43px;height:43px;border-radius:12px;background:#c8102e;color:white}.rk240-access .rk242-role strong{font-size:19px;color:#171923}.rk240-access .rk242-role small{font-size:12px;line-height:1.4;color:#596273}.rk240-access .rk242-role-action{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:800;color:#c8102e;margin-top:auto;padding-top:7px}.rk240-access .rk242-role:disabled{opacity:1!important;cursor:default;background:#f5f6f8!important;box-shadow:none}.rk240-access .rk242-role:disabled .rk242-role-icon{background:#e4e7ec;color:#697386}.rk240-access .rk242-role:disabled .rk242-role-action{color:#697386}.rk240-access .rk240-art{background:linear-gradient(145deg,#171923 30%,#810b24 100%)!important}.rk240-access .rk240-form>div:first-of-type>button{flex:1 1 110px;min-height:42px}.rk240-access .rk240-form>div:first-of-type>button[style*="2px solid"]{background:#c8102e!important;color:#fff!important}.rk240-access .rk240-form>p{font-size:13px;line-height:1.5}.rk240-access .rk240-roles button:focus-visible{outline:3px solid #c8102e;outline-offset:2px}@media(max-width:700px){.rk240-access .rk240-form{padding:20px 16px!important}.rk240-access .rk240-roles .rk242-role{padding:12px!important}.rk240-access .rk242-role strong{font-size:16px}.rk240-access .rk242-role-icon{width:36px;height:36px}}
`}</style>
 {user&&mode!=='choose'&&<div className="r31-switch" style={{display:'flex',justifyContent:'center',alignItems:'center',gap:12,padding:'10px 16px',background:'#171717',color:'#fff',flexWrap:'wrap'}}>
 <strong style={{fontSize:13}}>Espacio activo: {mode==='global'?'Gestor de RACKETON':mode==='club'?'Club':'Jugador'}</strong>
 <button type="button" onClick={()=>{setMode('choose');setTab('Inicio');setNotice('')}} style={{padding:'7px 14px',borderRadius:8,border:'1px solid #aaa',background:'transparent',color:'#fff',cursor:'pointer'}}>Cambiar de espacio</button>
 </div>}
 {showLanding ? <iframe
   title="RACKETON · Página de inicio"
   src="/racketon-inicio.html"
   onLoad={event=>bindPublicAccess(event.currentTarget)}
   style={{position:'fixed',inset:0,width:'100%',height:'100%',border:0,background:'white',zIndex:1}}
 /> : <>
 <header className="header"><button className="brand" onClick={()=>{if(user){setMode('choose')}else{setMode('player')}navigate('Inicio')}} aria-label="Inicio RACKETON"><span className="brand-mark">R<span className="brand-dot">●</span></span><span>RACKET<span>ON</span></span></button><nav className="desktop-nav">{(((mode==='player'||mode==='club')&&user)||mode==='global'||mode==='choose'?[]:tabs.filter(t=>visibleTabs.includes(t.name))).map(({name})=><button key={name} className={tab===name?'active':''} onClick={()=>navigate(name)}>{name}</button>)}</nav><div className="header-actions">{user?<button className="outline small" onClick={logout}><LogOut size={16}/> Salir</button>:<><button className="outline small" onClick={()=>openAccess('login')}><LogIn size={16}/> Iniciar sesión</button><button className="outline small" onClick={()=>openAccess('signup')}>Registrarse</button></>}<button className="menu-button" onClick={()=>setMenu(!menu)} aria-label="Menú">{menu?<X/>:<Menu/>}</button></div></header>
 {menu&&<nav className="mobile-menu">{(((mode==='player'||mode==='club')&&user)||mode==='global'||mode==='choose'?[]:tabs.filter(t=>visibleTabs.includes(t.name))).map(({name,icon:NavIcon})=><button key={name} onClick={()=>navigate(name)}><NavIcon size={18}/>{name}</button>)}</nav>}
 <main>{mode==='global'&&user?<section className="content interior"><h1>Gestor de RACKETON</h1>{isGlobal?<AdminMfa207 key={user.id} userId={user.id}/>:<p>Acceso global no autorizado.</p>}</section>:rankingLink?<section className="content interior"><button className="outline" onClick={closeRankingLink}>Volver a RACKETON</button><h1>Inscripción al ranking</h1>{user?<PlayerEnrollments084 userId={user.id} rankingId={rankingLink}/>:<><p>Accede o crea tu cuenta para solicitar participar.</p><button className="primary" onClick={()=>openAccess('signup')}>Crear cuenta</button> <button className="outline" onClick={()=>openAccess('login')}>Iniciar sesión</button></>}</section>:mode==='club'&&user?<ClubNavigation key={user.id} club={<ClubPortal userId={user.id}/>} schools={<SchoolManager090 userId={user.id}/>} tournaments={<ClubCompetitionManager131 userId={user.id}/>} rankings={<ClubRankingsAdmin084 userId={user.id}/>}/>:mode==='player'&&user?<PlayerNavigation112 user={user} opponent={challengeOpponent} onClearOpponent={()=>setChallengeOpponent(null)} onChallenge={p=>setChallengeOpponent(p)}/>:mode==='choose'?<section className="content interior" style={{maxWidth:1180,margin:'30px auto 70px'}}><span className="eyebrow red">RACKETON · ACCESO POR PERFIL</span><h1 style={{fontSize:'clamp(30px,5vw,48px)',margin:'12px 0'}}>¿Cómo quieres entrar?</h1><p style={{color:'#64748b',marginBottom:28}}>Cada perfil tiene su propio espacio de trabajo y menú. Selecciona tu función para continuar.</p><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:18}}>{roleCards.map(r=><button key={r.id} type="button" onClick={()=>{if(r.id==='player'){if(user){chooseMode('player')}else{openAccess('login')}}else if(r.id==='club'){if(!user){openAccess('login')}else if(!accessChecked){setNotice('Comprobando autorización del club. Inténtalo de nuevo en unos segundos.')}else if(clubAccess){chooseMode('club')}else{setNotice('Esta cuenta no tiene acceso autorizado a un club. Solicita autorización desde el área Clubes como jugador.')}}else{setNotice('El espacio de '+r.title.toLowerCase()+' estará disponible en una próxima fase.')}}} style={{textAlign:'left',padding:24,border:'1px solid #e3e5e9',borderRadius:18,background:'#fff',cursor:'pointer',minHeight:205,display:'flex',flexDirection:'column',gap:13,boxShadow:'0 5px 24px #0f172a0a'}}><span style={{fontSize:38}}>{r.icon}</span><strong style={{fontSize:23,color:'#172033'}}>{r.title}</strong><span style={{fontSize:14,color:'#64748b',lineHeight:1.5}}>{r.subtitle}</span><span style={{marginTop:'auto',color:'#c8102e',fontSize:13,fontWeight:800}}>{r.id==='player'||r.id==='club'?'Acceder →':'Próximamente'}</span></button>)}</div>{notice&&<p role="status" style={{padding:14,background:'#fff1f2',borderRadius:10,color:'#9f1239',marginTop:20}}>{notice}</p>}</section>:tab==='Inicio'?<><section className="hero"><div className="hero-copy"><span className="eyebrow">TU COMUNIDAD DE DEPORTES DE RAQUETA</span><h1>Juega.<br/>Compite.<br/><em>Evoluciona.</em></h1><p>Encuentra rivales, mejora tu nivel, participa en torneos y reserva pistas. Todo en una sola plataforma.</p><div className="hero-actions"><button className="primary" onClick={()=>user?navigate('Perfil'):openAccess('signup')}>{user?'Mi perfil':'Únete a RACKETON'} <ArrowRight size={18}/></button><button className="outline light" onClick={()=>navigate('Torneos')}>Explorar torneos</button></div></div><div className="hero-art"><div className="court"><span className="court-net"/><span className="ball"/></div><div className="hero-card"><span>RACKETON</span><strong>Tu próximo partido empieza aquí</strong><small>TODOS LOS DEPORTES DE RAQUETA</small></div></div></section><section className="content"><div className="section-head"><div><span className="eyebrow red">TODO EN UNA PLATAFORMA</span><h2>El deporte de raqueta, conectado.</h2></div></div><div className="features">{[{icon:Users,title:'Encuentra rivales',body:'Conecta con jugadores de nivel similar.',tab:'Jugadores' as Tab},{icon:ChartNoAxesColumnIncreasing,title:'Mejora tu ranking',body:'Sigue tu evolución deportiva.',tab:'Rankings' as Tab},{icon:Trophy,title:'Compite en torneos',body:'Inscríbete en competiciones por nivel.',tab:'Torneos' as Tab},{icon:CalendarDays,title:'Reserva pistas',body:'Encuentra instalaciones colaboradoras.',tab:'Reservas' as Tab}].map(({icon:FeatureIcon,title,body,tab:dest})=><button className="feature" key={title} onClick={()=>navigate(dest)}><span className="feature-icon"><FeatureIcon size={26}/></span><strong>{title}</strong><p>{body}</p><span className="feature-link">Explorar <ArrowRight size={15}/></span></button>)}</div><div className="sports"><strong>Una plataforma para todos tus deportes</strong><div>{['TENIS','PÁDEL','PICKLEBALL','SQUASH','BÁDMINTON','TENIS DE MESA','TENIS PLAYA'].map(s=><span key={s}>{s}</span>)}</div></div></section></>:<section className="content interior"><span className="eyebrow red">RACKETON / {tab.toUpperCase()}</span><div className="page-title"><span className="page-icon"><Icon size={30}/></span><div><h1>{current.title}</h1><p>{current.subtitle}</p></div></div>{tab==='Perfil'&&user?<><PlayerProfile user={user}/><TennisCompetitiveProfile userId={user.id}/></>:tab==='Jugadores'&&user?<><TennisLeaderboard userId={user.id} onChallenge={p=>{setChallengeOpponent(p);navigate('Desafíos');}}/><PlayerSearch userId={user.id} onChallenge={p=>{setChallengeOpponent(p);navigate('Desafíos');}}/></>:tab==='Rankings'&&user?(mode==='club'?<ClubRankingsAdmin084 userId={user.id}/>:<><RacketonNationalRanking108 userId={user.id} onChallenge={(p:{id:string;name:string})=>{setChallengeOpponent(p);navigate('Desafíos');}}/><PlayerEnrollments084 userId={user.id}/></>):tab==='Torneos'&&user&&mode==='club'?<ClubCompetitionManager131 userId={user.id}/>: tab==='Escuelas'&&user&&mode==='club'?<SchoolManager090 userId={user.id}/>:tab==='Clubes'?user?<ClubPortal userId={user.id}/>:<div className="placeholder"><h2>Acceso profesional</h2><p>Inicia sesión para solicitar o utilizar tu acceso autorizado al club.</p><button className="primary" onClick={()=>setAuthOpen(true)}>Acceder <ArrowRight size={16}/></button></div>:tab==='Mis ligas'?user?<PlayerLeagues userId={user.id}/>:<div className="placeholder"><h2>Mis ligas privadas</h2><p>Inicia sesión para crear una liga con amigos.</p><button className="primary" onClick={()=>setAuthOpen(true)}>Acceder <ArrowRight size={16}/></button></div>:tab==='Desafíos'&&user?<><TennisChallenges userId={user.id} opponent={challengeOpponent} onClose={()=>setChallengeOpponent(null)}/><TennisResults userId={user.id}/><RacketonDoubles107 userId={user.id}/><TennisRatingHistory userId={user.id}/><TennisRatingSimulation1091 userId={user.id}/></>:<div className="placeholder"><div className="placeholder-icon"><Icon size={38}/></div><h2>{tab==='Perfil'&&!user?'Crea tu perfil deportivo':'Módulo en preparación'}</h2><p>{tab==='Perfil'&&!user?'Regístrate para empezar a construir tu historial deportivo.':'Esta pantalla está prevista para próximas versiones.'}</p><div className="planned">{current.items.map(item=><div key={item}><span className="tick">✓</span>{item}</div>)}</div>{tab==='Perfil'&&!user?<button className="primary" onClick={()=>setAuthOpen(true)}>Crear cuenta <ArrowRight size={16}/></button>:null}</div>}</section>}</main>
 <footer><span className="footer-brand">RACKET<span>ON</span></span><span>Juega · Compite · Evoluciona</span><span>RACKETON · Espacios por perfil</span><span><MapPin size={14}/> España</span></footer>
 {mode!=='choose'&&<nav className="bottom-nav">{(((mode==='player'||mode==='club')&&user)||mode==='global'?[]:tabs.filter(t=>visibleTabs.includes(t.name))).map(({name,icon:NavIcon})=><button key={name} className={tab===name?'active':''} onClick={()=>navigate(name)}><NavIcon size={21}/><span>{name}</span></button>)}</nav>}
 </>}
 {authOpen&&<div className="modal-backdrop" style={{zIndex:1000}} onMouseDown={e=>{if(e.target===e.currentTarget)setAuthOpen(false)}}><div className="modal rk240-access" role="dialog" aria-modal="true" aria-label="Acceso RACKETON" style={{maxHeight:'92vh'}}><button autoFocus className="modal-close" onClick={()=>setAuthOpen(false)} aria-label="Cerrar"><X/></button><aside className="rk240-art" aria-hidden="true"><svg viewBox="0 0 300 460" fill="none" stroke="white" strokeWidth="3"><rect x="25" y="20" width="250" height="420" rx="3"/><path d="M55 20V440M245 20V440M25 230H275M55 125H245M55 335H245M150 125V335"/><circle cx="225" cy="105" r="17" fill="#e7ff71" stroke="none"/></svg><div className="rk240-word">RACKET<b>ON</b></div><div><h2>Compite.<br/>Reserva.<br/>Juega.</h2><p>Tu deporte. Tu nivel. Tu comunidad.</p></div><div><small>TODOS LOS DEPORTES DE RAQUETA</small></div></aside><div className="rk240-form"><span className="eyebrow red">RACKETON · {authMode==='signup'?'NUEVO REGISTRO':'USUARIOS REGISTRADOS'}</span><h2>{authStep==='roles'?'Elige tu perfil':authMode==='signup'?'Crear una cuenta':'Iniciar sesión'}</h2><div style={{display:'flex',gap:8,margin:'14px 0 20px',flexWrap:'wrap'}}><button type="button" onClick={()=>{setAuthMode('login');setShowPassword(false);setNotice('')}} style={{padding:'11px 16px',borderRadius:10,border:authMode==='login'?'2px solid #c8102e':'1px solid #ddd',background:authMode==='login'?'#fff1f3':'white',fontWeight:700,cursor:'pointer'}}>Iniciar sesión</button><button type="button" onClick={()=>{setAuthMode('signup');setShowPassword(false);setNotice('')}} style={{padding:'11px 16px',borderRadius:10,border:authMode==='signup'?'2px solid #c8102e':'1px solid #ddd',background:authMode==='signup'?'#fff1f3':'white',fontWeight:700,cursor:'pointer'}}>Crear cuenta</button></div>{authStep==='roles'?<><p>Elige tu perfil. Cada uno tendrá su propio menú y funcionalidades. Una cuenta puede tener varios perfiles autorizados.</p><div className="rk240-roles" style={{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:12,margin:'18px 0 10px'}}>{roleCards.map(r=><button key={r.id} type="button" disabled={r.id==='referee'||r.id==='federation'} onClick={()=>{setRequestedRole(r.id);setNotice('');if(r.id==='player'||r.id==='club')setAuthStep('credentials')}} className={'rk242-role '+r.id}><span className="rk242-role-icon">{r.id==='player'?<UserRound size={27}/>:r.id==='club'?<Users size={27}/>:r.id==='referee'?<ListChecks size={27}/>:<ShieldCheck size={27}/>}</span><strong>{r.title}</strong><small>{r.id==='referee'?'Gestión arbitral':r.id==='federation'?'Gestión federativa':r.id==='club'?'Gestiona tu club y competiciones':'Compite, mejora tu rating y reserva'}</small><span className="rk242-role-action">{r.id==='referee'||r.id==='federation'?'Próximamente':<>Acceder <ArrowRight size={16}/></>}</span></button>)}</div>{notice&&<p className="notice" role="status">{notice}</p>}</>:<><button type="button" onClick={()=>{setAuthStep('roles');setNotice('')}} style={{border:0,background:'transparent',padding:'4px 0 14px',cursor:'pointer',color:'#c8102e',fontWeight:700}}>Cambiar de perfil</button><p><strong>{requestedRole==='club'?'🏟️ Club':'🎾 Jugador'}</strong> · {authMode==='signup'?'Nuevo registro':'Acceso de usuario registrado'}</p>{requestedRole==='club'&&<p style={{fontSize:13,color:'#64748b'}}>Para gestionar un club necesitas autorización previa. Registrarte no concede permisos administrativos.</p>} {requestedRole==='player'&&authMode==='signup'&&<p style={{fontSize:14}}>Crea tu cuenta, elige tus deportes y decide con qué test de nivel empezar.</p>}<form onSubmit={submitAuth}><label>Correo electrónico<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="tu@correo.com"/></label><label>Contraseña<input required minLength={6} type={showPassword?'text':'password'} autoComplete={authMode==='signup'?'new-password':'current-password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder={authMode==='signup'?'Mínimo 6 caracteres':'Tu contraseña'}/></label>{authMode==='signup'&&requestedRole==='player'&&<label>Repite la contraseña<input required type={showPassword?'text':'password'} autoComplete="new-password" value={repeat70} onChange={e=>{repeat(e.target.value);setNotice('')}} aria-invalid={!!repeat70&&password!==repeat70}/>{repeat70&&password!==repeat70&&<small role="status" style={{color:'#ac1333'}}>Las contraseñas no coinciden</small>}</label>}<button type="button" aria-pressed={showPassword} onClick={()=>setShowPassword(v=>!v)} style={{alignSelf:'start',background:'transparent',color:'#a00e29',border:0,padding:8,cursor:'pointer'}}>{showPassword?'Ocultar':'Mostrar'} contraseña</button><button type="submit" className="primary"  disabled={busy||!configured||(authMode==='signup'&&requestedRole==='player'&&password!==repeat70)}>{busy?'Procesando...':authMode==='signup'?'Crear cuenta':'Entrar como '+(requestedRole==='club'?'club':'jugador')} <ArrowRight size={16}/></button></form>{authMode==='login'&&<button type="button" style={{color:'#a00e29',fontWeight:700,padding:'14px 0',border:0,background:'transparent',cursor:'pointer'}} onClick={()=>{setPassword('');setShowPassword(false);setNotice('');setConfirm71(false);setHelp(true)}}>¿Has olvidado tu contraseña?</button>}
 {authMode==='login'&&requestedRole==='player'&&<button type="button" disabled={busy} style={{display:'block',textAlign:'left',color:'#182942',border:0,background:'transparent',padding:'8px 0',fontWeight:700,cursor:'pointer'}} onClick={()=>{setPassword('');setShowPassword(false);setNotice('');setConfirm71(true);setHelp(true)}}>¿No recibiste el correo de confirmación?</button>}{notice&&<p className="notice" role="status">{notice}</p>}</>}</div></div></div>}
 </div>
}

function AdminRecovery214(){
 const [count,setCount]=useState<number|null>(null);
 const [codes,setCodes]=useState<string[]>([]);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const [notice,setNotice]=useState('');
 async function request(action:'status'|'generate'){
  const client=supabase;if(!client)return;
  setBusy(true);setError('');setNotice('');
  if(action==='generate'){setCodes([]);setCount(null);}
  try{
   const {data,error}=await client.functions.invoke('admin-mfa-recovery',{body:{action}});
   if(error||data?.success!==true)throw new Error('Solicitud fallida');
   if(action==='status'){
    if(!Number.isInteger(data.available_codes)||data.available_codes<0||data.available_codes>10)throw new Error('Respuesta incorrecta');
    setCount(data.available_codes);
   }else{
    if(!Array.isArray(data.codes)||data.codes.length!==10||!data.codes.every((c:unknown)=>typeof c==='string'&&/^[A-F0-9]{8}(?:-[A-F0-9]{8}){3}$/.test(c)))throw new Error('Respuesta incorrecta');
    setCodes(data.codes);setCount(10);
   }
  }catch{setError(action==='generate'?'No se pudo confirmar la generación. Consulta el estado antes de volver a generar.':'No se pudo consultar el estado. Comprueba tu sesión y vuelve a intentarlo.');}finally{setBusy(false)}
 }
 useEffect(()=>{void request('status');},[]);
 function download(){const url=URL.createObjectURL(new Blob(['RACKETON CONTROL - Códigos de recuperación\n'+codes.join('\n')+'\n'],{type:'text/plain'}));const a=document.createElement('a');a.href=url;a.download='racketon-codigos-recuperacion.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 return <details style={{border:'1px solid #ddd',borderRadius:14,padding:18,margin:'16px 0 24px'}}><summary style={{cursor:'pointer',fontWeight:800}}>Seguridad de la cuenta · Códigos de recuperación</summary><p>Autenticación en dos pasos verificada.</p><p>La generación está habilitada. El uso de códigos para recuperar el acceso todavía está pendiente de implementación.</p><p><strong>Códigos disponibles: {count===null?'Sin confirmar':count+' / 10'}</strong></p><div style={{display:'flex',gap:10,flexWrap:'wrap'}}><button className="outline" disabled={busy} onClick={()=>void request('status')}>Consultar estado</button><button className="primary" disabled={busy} onClick={()=>{if(window.confirm('Generar 10 códigos nuevos invalidará todos los anteriores. ¿Continuar?'))void request('generate')}}>{busy?'Procesando…':'Generar nuevos códigos'}</button></div>{error&&<p role="alert">{error}</p>}{codes.length>0&&<div style={{marginTop:16}}><p>Guárdalos en un lugar seguro. Solo se muestran ahora. No los compartas.</p><pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere',userSelect:'all'}}>{codes.join('\n')}</pre><div style={{display:'flex',gap:10,flexWrap:'wrap'}}><button className="outline" disabled={busy} onClick={download}>Descargar códigos</button><button className="outline" disabled={busy} onClick={async()=>{try{await navigator.clipboard.writeText(codes.join('\n'));setNotice('Códigos copiados.');}catch{setNotice('No se pudieron copiar. Utiliza la descarga.')}}}>Copiar códigos</button><button className="outline" onClick={()=>{setCodes([]);setNotice('')}}>Ocultar definitivamente</button></div>{notice&&<p role="status">{notice}</p>}</div>}</details>;
}

function AdminRecoveryManagement229(){
 const [rows,setRows]=useState<Record<string,unknown>[]>([]);
 const [busy,setBusy]=useState(false);const [message,setMessage]=useState('');
 async function request(action:string,userId?:string){
  if(!supabase||busy)return;setBusy(true);setMessage('');
  try{const {data,error}=await supabase.functions.invoke('admin-mfa-recovery',{body:{action,...(userId?{user_id:userId}:{})}});
   if(error||data?.success!==true)throw new Error('Solicitud fallida');
   if(action==='recovery_requests'){if(!Array.isArray(data.requests))throw new Error('Respuesta incorrecta');setRows(data.requests);setMessage(data.requests.length?'Solicitudes actualizadas.':'No hay solicitudes pendientes.');}
   else{setRows([]);setMessage('Operación realizada. Actualiza las solicitudes.');}
  }catch{setMessage('No se pudo completar la operación. Comprueba tu sesión administrativa.');}finally{setBusy(false)}
 }
 return <details style={{border:'1px solid #ddd',borderRadius:14,padding:18,margin:'16px 0 24px'}}><summary style={{cursor:'pointer',fontWeight:800}}>Seguridad · Gestión de recuperaciones</summary><p>Consulta las solicitudes de otros administradores. La sustitución automática del autenticador permanece deshabilitada.</p><button className="outline" disabled={busy} onClick={()=>void request('recovery_requests')}>{busy?'Consultando…':'Consultar solicitudes'}</button>{message&&<p role="status">{message}</p>}{rows.map((r,i)=>{const id=typeof r.user_id==='string'&&/^[0-9a-f-]{36}$/i.test(r.user_id)?r.user_id:null;return <div key={id??i} style={{borderTop:'1px solid #ddd',padding:'12px 0'}}><strong>{String(r.email??r.user_email??id??'Solicitud')}</strong><p>Inicio: {String(r.recovery_started_at??'No disponible')}</p><p>Estado: {r.recovery_approved_at?'Aprobada':'Pendiente de aprobación'}</p>{id&&<div style={{display:'flex',gap:8,flexWrap:'wrap'}}><button className="outline" disabled={busy||!!r.recovery_approved_at} onClick={()=>{if(window.confirm('Aprueba únicamente una solicitud cuya identidad hayas comprobado por un canal independiente. ¿Continuar?'))void request('recovery_approve',id)}}>Aprobar</button><button className="outline" disabled={busy} onClick={()=>{if(window.confirm('¿Cancelar esta solicitud de recuperación?'))void request('recovery_cancel',id)}}>Cancelar</button></div>}</div>})}</details>;
}

function AdminMfa207({userId}:{userId:string}){
 const [phase,setPhase]=useState<'loading'|'setup'|'verify'|'ready'|'error'>('loading');
 const [secret,setSecret]=useState('');const [copied,setCopied]=useState(false);const [factor,setFactor]=useState('');const [qr,setQr]=useState('');const [code,setCode]=useState('');const [busy,setBusy]=useState(false);const [error,setError]=useState('');
 async function load(){const client=supabase;if(!client)return;setPhase('loading');setError('');setQr('');setSecret('');setCopied(false);setCode('');try{const assurance=await client.auth.mfa.getAuthenticatorAssuranceLevel();if(assurance.error)throw assurance.error;if(assurance.data.currentLevel==='aal2'){const check=await client.rpc('racketon_require_mfa_208');if(check.error){setError('La sesión no está autorizada para la administración. Cierra sesión o contacta con el administrador responsable.');setPhase('error');return;}setPhase('ready');return;}const factors=await client.auth.mfa.listFactors();if(factors.error)throw factors.error;const verified=factors.data.totp.find(f=>f.status==='verified');if(verified){setFactor(verified.id);setPhase('verify');return;}setPhase('setup');}catch{setError('No se pudo comprobar el doble factor.');setPhase('error')}}
 useEffect(()=>{void load();},[userId]);
 async function enroll(){const client=supabase;if(!client||busy)return;setBusy(true);setError('');try{const factors=await client.auth.mfa.listFactors();if(factors.error)throw factors.error;for(const f of factors.data.all){if(f.factor_type==='totp'&&f.status==='unverified'){const removed=await client.auth.mfa.unenroll({factorId:f.id});if(removed.error)throw removed.error;}}const result=await client.auth.mfa.enroll({factorType:'totp',issuer:'RACKETON CONTROL',friendlyName:'RACKETON '+Date.now()});if(result.error)throw result.error;setFactor(result.data.id);setQr(result.data.totp.qr_code);setSecret(result.data.totp.secret);setCopied(false);setPhase('verify');}catch{setError('No se pudo configurar el autenticador. Inténtalo de nuevo.')}finally{setBusy(false)}}
 async function verify(e:React.FormEvent){e.preventDefault();const client=supabase;if(!client||busy||!/^\d{6}$/.test(code))return;setBusy(true);setError('');try{const result=await client.auth.mfa.challengeAndVerify({factorId:factor,code});if(result.error)throw result.error;await load();}catch{setError('Código no válido o caducado. Prueba con el siguiente código.')}finally{setBusy(false);setCode('')}}
 if(phase==='ready')return <><AdminRecovery214 key={'recovery-'+userId}/><AdminRecoveryManagement229 key={'management-'+userId}/><GlobalModeration195 key={userId} userId={userId}/></>;
 return <div style={{maxWidth:440,margin:'30px auto',display:'grid',gap:16}}><h2>Verificación en dos pasos</h2>{error&&<p role="alert">{error}</p>}{phase==='loading'?<p>Comprobando seguridad…</p>:phase==='error'?<button className="outline" onClick={()=>void load()}>Reintentar</button>:phase==='setup'?<><p>Vincula Google Authenticator para proteger tu cuenta administrativa.</p><button className="primary" disabled={busy} onClick={()=>void enroll()}>Configurar autenticador</button></>:<>{qr?<><p>Si utilizas otro dispositivo, escanea este QR con tu aplicación de autenticación. No lo compartas.</p><img src={qr} alt="Código QR de configuración del autenticador" style={{width:220,maxWidth:'100%',margin:'auto'}}/>{secret&&<div style={{display:'grid',gap:8}}><strong>¿Estás utilizando el mismo móvil?</strong><p>Copia la clave, abre Google Authenticator, añade una cuenta mediante clave de configuración y selecciona la opción basada en tiempo. Vuelve aquí e introduce el código de seis cifras.</p><input aria-label="Clave de configuración" readOnly value={secret} onFocus={e=>e.target.select()}/><button type="button" className="outline" onClick={async()=>{try{await navigator.clipboard.writeText(secret);setCopied(true);}catch{setError('Selecciona y copia la clave manualmente.')}}}>{copied?'Clave copiada':'Copiar clave de configuración'}</button><small>No compartas esta clave ni la guardes en lugares inseguros.</small></div>}</>:<p>Introduce el código actual de Google Authenticator.</p>}<form onSubmit={verify} style={{display:'grid',gap:12}}><label>Código de seis cifras<input inputMode="numeric" autoComplete="one-time-code" value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,'').slice(0,6))} required pattern="[0-9]{6}"/></label><button className="primary" disabled={busy||code.length!==6}>{busy?'Verificando…':'Verificar código'}</button></form>{qr&&<button className="outline" disabled={busy} onClick={()=>void load()}>Reiniciar configuración</button>}</>}</div>;
}

function PrivateControl206(){
 const [user,setUser]=useState<User|null>(null);const [ready,setReady]=useState(false);const [allowed,setAllowed]=useState<{id:string;ok:boolean}|null>(null);const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [busy,setBusy]=useState(false);const [error,setError]=useState('');
 useEffect(()=>{const client=supabase;if(!client){setReady(true);return;}let live=true;const {data:{subscription}}=client.auth.onAuthStateChange((_event,session)=>{if(live){setUser(session?.user??null);setReady(true)}});return()=>{live=false;subscription.unsubscribe()}},[]);
 useEffect(()=>{let live=true;setAllowed(null);const client=supabase;if(!client||!user)return;const id=user.id;void(async()=>{try{const {data,error}=await client.rpc('racketon_is_global_admin_195').abortSignal(AbortSignal.timeout(15000));if(live)setAllowed({id,ok:!error&&data===true});}catch{if(live)setAllowed({id,ok:false})}})();return()=>{live=false}},[user?.id]);
 async function login(e:React.FormEvent){e.preventDefault();const client=supabase;if(!client)return;setBusy(true);setError('');try{const {error}=await client.auth.signInWithPassword({email:email.trim(),password});if(error)setError('No se pudo iniciar sesión. Comprueba tus credenciales.');}catch{setError('Error de conexión. Inténtalo de nuevo.')}finally{setBusy(false);setPassword('')}}
 async function exit(){const client=supabase;if(!client)return;setError('');try{const {error}=await client.auth.signOut();if(error)setError('No se pudo cerrar sesión.');}catch{setError('No se pudo cerrar sesión.')}}
 return <div className="shell"><header className="header"><strong>RACKETON CONTROL</strong>{user&&<button className="outline" onClick={exit}>Cerrar sesión</button>}</header><main><section className="content interior"><h1>Administración global</h1>{error&&<p role="alert">{error}</p>}{!supabase?<p>Conexión no configurada.</p>:!ready?<p>Comprobando sesión…</p>:!user?<form onSubmit={login} style={{maxWidth:420,margin:'30px auto',display:'grid',gap:14}}><label>Correo electrónico<input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Contraseña<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="primary" disabled={busy}>{busy?'Accediendo…':'Acceder'}</button></form>:allowed?.id!==user.id?<p>Comprobando permisos…</p>:allowed.ok?<AdminMfa207 key={user.id} userId={user.id}/>:<p>Acceso no autorizado. Cierra sesión para utilizar otra cuenta.</p>}</section></main></div>
}
export default function App(){if(resetCheck&&!location.pathname.startsWith("/control"))return <PasswordHelp back={()=>location.replace(location.pathname)}/>;return /^\/control\/?$/.test(window.location.pathname)?<PrivateControl206/>:<PublicApp/>}
