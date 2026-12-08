import ClubMethodology from './ClubMethodology';
import ClubSchoolAttendance from './ClubSchoolAttendance';
import ClubSchoolEnrollments from './ClubSchoolEnrollments';
import ClubSchoolGroups from './ClubSchoolGroups';
import ClubSchoolCoaches from './ClubSchoolCoaches';
import ClubSchoolStudents from './ClubSchoolStudents';
import ClubSchoolDashboard from './ClubSchoolDashboard';
import ClubPermissions from './ClubPermissions';
import ClubDocuments from './ClubDocuments';
import ClubPersonnel from './ClubPersonnel';
import ClubPeople from './ClubPeople';
import ClubFacilities from './ClubFacilities';
import ClubProfile from './ClubProfile';
import ClubStatistics from './ClubStatistics';
import ClubCommunications from './ClubCommunications';
import ClubAgenda from './ClubAgenda';
import ClubDashboard from './ClubDashboard';
import {useState, type ReactNode} from 'react';
import './ClubNavigation.css';
const menus = [
 ['Inicio','Mi panel','Agenda','Comunicaciones','Estadísticas'],
 ['Club','Mi club','Instalaciones','Usuarios y socios','Personal','Documentación','Permisos'],
 ['Escuelas','Panel de escuelas','Alumnos','Entrenadores','Grupos y horarios','Inscripciones','Asistencias','Metodología','Programaciones','Biblioteca','Preparación física','Evaluaciones','Informes'],
 ['Reservas','Calendario de reservas','Gestionar reservas','Tarifas y bonos','Configuración','Estadísticas'],
 ['Competición','Panel de competición','Torneos','Rankings','Ligas','Equipos','Eventos'],
 ['Economía','Panel económico','Cuotas y tarifas','Facturación','Cobros','Gastos','Remesas bancarias','Presupuestos','Informes y rentabilidad']
];
export default function ClubNavigation({club,schools,tournaments,rankings}:{club:ReactNode;schools:ReactNode;tournaments:ReactNode;rankings:ReactNode}){
 const [menu,setMenu]=useState(0); const [sub,setSub]=useState(1);
 const go=(m:number,s=1)=>{setMenu(m);setSub(s)};
 const title=menus[menu][sub];
 const existing=menu===1&&sub===1?<ClubProfile legacy={club}/>:menu===1&&sub===2?<ClubFacilities/>:menu===1&&sub===3?<ClubPeople/>:menu===1&&sub===4?<ClubPersonnel/>:menu===1&&sub===5?<ClubDocuments/>:menu===1&&sub===6?<ClubPermissions/>:menu===2&&sub===1?<ClubSchoolDashboard legacy={schools}/>:menu===2&&sub===2?<ClubSchoolStudents/>:menu===2&&sub===3?<ClubSchoolCoaches/>:menu===2&&sub===4?<ClubSchoolGroups legacy={schools}/>:menu===2&&sub===5?<ClubSchoolEnrollments/>:menu===2&&sub===6?<ClubSchoolAttendance/>:menu===2&&sub===7?<ClubMethodology/>:menu===4&&sub===2?tournaments:menu===4&&sub===3?rankings:null;
 return <div className="rkclub"><aside className="rkclub-side"><div className="rkclub-brand">RACKETON <small>CLUB MANAGER</small></div><nav aria-label="Menús de club">{menus.map((m,i)=><button key={m[0]} type="button" aria-pressed={menu===i} onClick={()=>go(i)}><span>{String(i+1).padStart(2,'0')}</span>{m[0]}</button>)}</nav></aside><div className="rkclub-body"><nav className="rkclub-sub" aria-label="Submenús">{menus[menu].slice(1).map((s,i)=><button key={s} type="button" aria-pressed={sub===i+1} onClick={()=>setSub(i+1)}>{s}</button>)}</nav><div className="rkclub-heading"><small>CLUB / {menus[menu][0].toUpperCase()}</small><h1>{title}</h1></div>{menu===0&&sub===1?<><ClubDashboard/><h2>Accesos directos</h2><div className="rkclub-grid">{[[1,1,'Mi club'],[2,1,'Panel de escuelas'],[4,2,'Torneos'],[4,3,'Rankings']].map(([m,s,label])=><button type="button" key={String(label)} onClick={()=>go(Number(m),Number(s))}><strong>{label}</strong><small>Abrir gestor existente →</small></button>)}</div></>:menu===0&&sub===2?<ClubAgenda/>:menu===0&&sub===3?<ClubCommunications/>:menu===0&&sub===4?<ClubStatistics/>:existing??<div className="rkclub-note"><strong>Área en preparación</strong><p>Este apartado todavía no dispone de una pantalla independiente. Los gestores existentes conservan sus funciones.</p>{menu===2&&<button type="button" onClick={()=>go(2)}>Abrir gestor de escuelas</button>}{menu===1&&<button type="button" onClick={()=>go(1)}>Abrir gestor de clubes</button>}</div>}</div></div>
}
