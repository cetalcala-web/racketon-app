import {createClient} from '@supabase/supabase-js'
import {createHmac,timingSafeEqual} from 'node:crypto'
export const config={api:{bodyParser:false}}
const env=process.env
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 const key=env.STRIPE_SECRET_KEY,club=env.RK_STRIPE_CLUB_ID,origin=env.RK_APP_ORIGIN
 const live=key?.startsWith('sk_live_')&&env.RK_ENABLE_LIVE==='yes'
 const ready=!!(club&&origin?.startsWith('https://')&&env.STRIPE_WEBHOOK_SECRET&&env.SUPABASE_SERVICE_ROLE_KEY&&env.VITE_SUPABASE_URL&&(live||key?.startsWith('sk_test_')))
 if(req.method==='GET')return res.json({club:ready?club:null,live:!!live})
 if(!ready||req.method!=='POST')return res.status(403).end()
 let stage='CONFIG'
 try{
 const db=createClient(env.VITE_SUPABASE_URL,env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false,autoRefreshToken:false}})
 async function stripe(path,fields){
 stage='STRIPE'
 const r=await fetch('https://api.stripe.com/v1/checkout/sessions'+path,{method:fields?'POST':'GET',headers:{Authorization:'Bearer '+key},body:fields?new URLSearchParams(fields):undefined})
 if(!r.ok){
 const detail=await r.json().catch(()=>null)
 const field=detail?.error?.param
 stage='STRIPE_'+r.status+(['success_url','cancel_url','expires_at','mode','currency'].includes(field)?'_'+field:'')
 throw Error()
 }
 return r.json()
 }
 async function apply(b,u,action,id=null,amount=null){
 stage='BD_'+action
 const {data,error}=await db.rpc('rk_gateway17',{p_id:b,p_uid:u,p_action:action,p_session:id,p_amount:amount,p_club:club})
 if(error){
 if(['42501','PGRST202','P0001','P0002','22P02','PGRST301'].includes(error.code))stage+='_'+error.code
 throw Error()
 }
 return data
 }
 async function settle(s){
 if(s.metadata?.rk_club!==club||s.currency!=='eur'||s.livemode!==!!live)throw Error()
 const state=s.payment_status==='paid'?(live?'paid':'test'):s.status==='expired'?'expired':null
 if(state)await apply(s.metadata.booking,s.metadata.uid,state,s.id,s.amount_total)
 return state
 }
 stage='SOLICITUD'
 const signature=req.headers['stripe-signature']
 let body
 if(!signature && req.body !== undefined && req.body !== null){
   body=Buffer.isBuffer(req.body)?req.body:Buffer.from(typeof req.body==='string'?req.body:JSON.stringify(req.body))
 }else{
   const parts=[]
   let size=0
   for await(const part of req){
     const chunk=Buffer.from(part)
     size+=chunk.length
     if(size>500000)return res.status(413).end()
     parts.push(chunk)
   }
   body=Buffer.concat(parts)
 }
 if(body.length>500000)return res.status(413).end()
 if(signature){
 const parts=signature.split(','),t=parts.find(x=>x.startsWith('t='))?.slice(2)
 const expected=createHmac('sha256',env.STRIPE_WEBHOOK_SECRET).update(t+'.').update(body).digest()
 if(!Number.isFinite(+t)||Math.abs(Date.now()/1000-Number(t))>300||!parts.some(x=>/^v1=[a-f0-9]{64}$/.test(x)&&timingSafeEqual(expected,Buffer.from(x.slice(3),'hex'))))return res.status(400).end()
 const e=JSON.parse(body.toString()),s=e.data.object
 if(['checkout.session.completed','checkout.session.expired'].includes(e.type)&&s.metadata?.rk_club===club)await settle(s)
 return res.json({received:true})
 }
 const {booking}=JSON.parse(body.toString())
 if(typeof booking!=='string'||!booking)return res.status(400).json({code:'SOLICITUD'})
 stage='SESION'
 const {data:{user}}=await db.auth.getUser((req.headers.authorization||'').replace(/^Bearer /,''))
 if(!user)return res.status(401).json({code:'SESION'})
 const info=await apply(booking,user.id,'read')
 if(info.session){
 const s=await stripe('/'+encodeURIComponent(info.session))
 return res.json({state:await settle(s),url:s.url})
 }
 stage="TURNO"
 if(info.amount<50||Date.parse(info.starts)<=Date.now())throw Error()
 const s=await stripe('',{mode:'payment','allowed_payment_method_types[0]':'card','line_items[0][price_data][currency]':'eur','line_items[0][price_data][unit_amount]':info.amount,'line_items[0][price_data][product_data][name]':'RACKETON · Reserva '+booking.slice(0,8),'line_items[0][quantity]':'1','metadata[booking]':booking,'metadata[uid]':user.id,'metadata[rk_club]':club,success_url:origin+'/?pago=volver',cancel_url:origin+'/?pago=volver',expires_at:Math.floor(Date.now()/1000)+1860})
 await apply(booking,user.id,'bind',s.id,s.amount_total)
 return res.json({url:s.url})
 }catch{return res.status(409).json({code:stage})}
}
