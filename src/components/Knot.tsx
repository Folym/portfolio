import { memo } from 'react'

// Sweep a circular section along a trefoil and draw the far faces first.
function mesh() {
  const {sin, cos, hypot, PI} = Math
  function ring(i:number) {
    const t = i*2*PI/150
    const x = sin(t)+2*sin(2*t), y = cos(t)-2*cos(2*t), z = -sin(3*t)
    const dx = cos(t)+4*cos(2*t), dy = -sin(t)+4*sin(2*t), dz = -3*cos(3*t)
    const h = hypot(dx,dy), l = hypot(h,dz)
    return Array.from({length:32}, (_,j)=>{
      const a = j*PI/16, u = .67*cos(a), v = .67*sin(a)
      const X = x-u*dy/h-v*dx*dz/h/l
      const Y = y+u*dx/h-v*dy*dz/h/l
      return {pos: (210+55*X-20*Y).toFixed(2)+','+(190+20*X+55*Y).toFixed(2), depth:z+v*h/l}
    })
  }
  const rings = Array.from({length:150},(_,i)=>ring(i))
  return rings.flatMap((row,i)=>row.map((p,j)=>{
    const next=rings[(i+1)%150], k=(j+1)%32
    const face=[p,row[k],next[k],next[j]]
    return {points:face.map(q=>q.pos).join(' '),z:face.reduce((s,q)=>s+q.depth,0)/4}
  })).sort((a,b)=>a.z-b.z)
}

export default memo(function Knot(){
  return <div className="art" aria-hidden="true">
    <svg viewBox="0 0 420 420" fill="#140b06" strokeWidth=".85" strokeLinejoin="round">
      {mesh().map(({points,z},i)=><polygon key={i} points={points} stroke={`hsl(${19+z*3} 100% ${48+z*10}%)`}/>)}
    </svg>
    <i>+</i><i>+</i><i>+</i><i>+</i>
  </div>
})
