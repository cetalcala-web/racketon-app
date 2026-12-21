export type Match={challenge_id:string;played_at:string;opponent_name:string;match_kind:string;event_verified?:boolean;sets:number[][];won:boolean;rating_before:number;rating_after:number;opponent_rating_before:number}
// Only a verified event flag supplied by the history service raises the weight.
export const sourceWeight=(verified:boolean)=>verified===true?1.5:1
export const clamp=(n:number)=>Math.max(1,Math.min(20,n))
export const valid=(n:number)=>Number.isFinite(n)&&n>=1&&n<=20
// Tiebreak sets only. A deciding match tiebreak is counted as a single game.
export function score(sets:number[][]){
 if(!Array.isArray(sets)||sets.length<2||sets.length>3)return null
 let a=0,b=0,w=0,l=0
 for(const pair of sets){
  if(w===2||l===2||!Array.isArray(pair)||pair.length!==2||!pair.every(v=>Number.isSafeInteger(v)&&v>=0))return null
  const [x,y]=pair,hi=Math.max(x,y),lo=Math.min(x,y)
  if(hi===6&&lo<=4||hi===7&&(lo===5||lo===6)){a+=x;b+=y}
  else if(w===1&&l===1&&((hi===10&&lo<=8)||(hi>10&&hi-lo===2))){if(x>y)a++;else b++}
  else return null
  if(x>y)w++;else l++
 }
 return w===2||l===2?{a,b,won:w===2}:null
}
export function estimate(me:number,rival:number,sets:number[][]){
 const result=score(sets)
 if(!result||!valid(me)||!valid(rival))return null
 const {a,b,won}=result
 const observed=a/(a+b),expected=1/(1+10**((rival-me)/6))
 const oldExpected=1/(1+10**((rival-me)/4))
 const oldDelta=(won?1:-1)*Math.round(24*(won?1-oldExpected:oldExpected))/100
 const performance=clamp(me+3*(observed-expected))
 const weight=Math.min(1,(a+b)/20)/(1+Math.abs(me-rival)/3)
 return {observed,expected,performance,weight,old:clamp(me+oldDelta),won}
}
export function simulate(rows:Match[],now=new Date()){
 const cutoff=new Date(now)
 cutoff.setUTCFullYear(now.getUTCFullYear()-1)
 if(cutoff.getUTCMonth()!==now.getUTCMonth())cutoff.setUTCDate(0)
 const seen=new Set<string>()
 const eligible=rows.slice().sort((a,b)=>Date.parse(b.played_at)-Date.parse(a.played_at)||b.challenge_id.localeCompare(a.challenge_id)).flatMap(r=>{
  const time=Date.parse(r.played_at)
  if(!r.challenge_id||seen.has(r.challenge_id)||!Number.isFinite(time)||time<+cutoff||time>+now||typeof r.won!=='boolean')return []
  const raw=score(r.sets)
  if(!raw)return []
  // The RPC returns challenger-first scores. Resolve the player's side by confirmed winner.
  const sets=raw.won===r.won?r.sets:r.sets.map(([x,y])=>[y,x])
  const info=estimate(+r.rating_before,+r.opponent_rating_before,sets)
  if(!info)return []
  seen.add(r.challenge_id)
  const weight=info.weight*sourceWeight(r.event_verified===true)*2**(-(+now-time)/86400000/180)
  return [{...info,weight,sets,row:r}]
 }).slice(0,30)
 if(!eligible.length)return null
 const base=+eligible[eligible.length-1].row.rating_before
 const total=eligible.reduce((t,m)=>t+m.weight,0)
 const rating=(base*3+eligible.reduce((t,m)=>t+m.performance*m.weight,0))/(3+total)
 return {rating,eligible,base,total}
}
