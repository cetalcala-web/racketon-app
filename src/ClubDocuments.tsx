import {useState} from 'react';
import './ClubDocuments.css';
const categories = [
 ['Documentación institucional','Estatutos','Escrituras','Registro de entidades deportivas','Licencias administrativas'],
 ['Documentación laboral','Contratos','Registro de jornada','Prevención de riesgos laborales'],
 ['Documentación deportiva','Certificado negativo de delitos de naturaleza sexual','Acreditación de habilitación profesional deportiva (CAM, cuando proceda)','Titulación deportiva habilitante','Licencia federativa','Primeros auxilios'],
 ['Seguros','Responsabilidad civil','Accidentes deportivos','Pólizas de instalaciones'],
 ['Protocolos','Protección de menores','Actuación ante accidentes','Emergencias y evacuación'],
 ['Normativas','Reglamento interno','Condiciones generales y particulares','Normas de uso de instalaciones'],
 ['Formularios y autorizaciones','Inscripción','Autorizaciones de menores','Consentimientos y protección de datos']
];
const tabs=['Panel documental',...categories.map(c=>c[0]),'Vencimientos','Archivo histórico'];
export default function ClubDocuments(){
 const [tab,setTab]=useState(0);const [query,setQuery]=useState('');
 const items=categories.flatMap((c,i)=>c.slice(1).map(name=>({name,category:c[0],index:i+1}))).filter(d=>(tab===0||d.index===tab)&&`${d.name} ${d.category}`.toLocaleLowerCase('es').includes(query.trim().toLocaleLowerCase('es')));
 return <section className="rkdocs"><nav aria-label="Documentación" className="rkdocs-tabs">{tabs.map((t,i)=><button type="button" key={t} aria-pressed={tab===i} onClick={()=>{setTab(i);setQuery('')}}>{t}</button>)}</nav><p className="rkdocs-note">Catálogo orientativo de tipos documentales. No representa documentos aportados ni acredita cumplimiento. El archivo privado y la verificación están pendientes de integración.</p>{tab===0&&<div className="rkdocs-grid"><article><small>Categorías del catálogo</small><strong>{categories.length}</strong></article><article><small>Tipos documentales previstos</small><strong>{categories.reduce((n,c)=>n+c.length-1,0)}</strong></article><article><small>Documentos registrados y alertas</small><p>No disponible</p></article></div>}{tab<=categories.length?<><label>Buscar tipo documental<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Nombre o categoría"/></label><div className="rkdocs-scroll"><table><thead><tr><th>Tipo documental</th><th>Categoría</th><th>Estado del sistema</th></tr></thead><tbody>{items.map(d=><tr key={`${d.index}-${d.name}`}><td>{d.name}</td><td>{d.category}</td><td>Registro no habilitado</td></tr>)}</tbody></table>{!items.length&&<p>No hay coincidencias.</p>}</div></>:<article><h3>{tabs[tab]}</h3><p>{tab===8?'Pendiente: fechas de vencimiento, avisos y responsables de renovación.':'Pendiente: versiones, trazabilidad y conservación autorizada.'}</p></article>}</section>
}
