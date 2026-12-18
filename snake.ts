export const side=17
export const grid=Array.from({length:side*side},(_,i)=>i)
export type Snake={
  body:number[], food:number, direction:number, turns:number[],
  phase:'ready'|'playing'|'paused'|'lost'|'won'
}
export function newSnake():Snake{
  const center=Math.floor(grid.length/2)
  return {body:[center,center-1,center-2,center-3],food:center+5,direction:1,turns:[],phase:'ready'}
}
export function steer(s:Snake,d:number):Snake{
  if(s.phase!=='ready'&&s.phase!=='playing')return s
  const last=s.turns.at(-1)??s.direction
  if(d===-last||s.turns.length>=2)return s
  return {...s,phase:'playing',turns:last===d?s.turns:[...s.turns,d]}
}
export function tick(s:Snake,random=Math.random()):Snake{
  if(s.phase!=='playing')return s
  const direction=s.turns[0]??s.direction
  const head=s.body[0]
  const next=head+direction
  const eaten=next===s.food
  const rest=eaten?s.body:s.body.slice(0,-1)
  const hitEdge=next<0||next>=grid.length||Math.abs(head%side-next%side)>1
  if(hitEdge||rest.includes(next))return {...s,phase:'lost'}
  const body=[next,...rest]
  let food=s.food
  if(eaten){
    const occupied=new Set(body)
    const free=grid.filter(n=>!occupied.has(n))
    food=free[Math.floor(random*free.length)]??-1
  }
  return {body,food,direction,turns:s.turns.slice(1),phase:food===-1?'won':'playing'}
}
