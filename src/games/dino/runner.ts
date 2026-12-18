export type Run={
  phase:'ready'|'running'|'paused'|'over'
  distance:number
  height:number
  velocity:number
  jumps:number
  gems:number
  rocks:{x:number,size:number,gem:boolean}[]
}
export function startRun():Run{
  return {phase:'ready',distance:0,height:0,velocity:0,jumps:0,gems:0,
    rocks:[{x:570,size:40,gem:true},{x:1020,size:65,gem:true}]}
}
export function jump(s:Run):Run{
  if(s.phase==='paused'||s.jumps===2&&s.phase!=='over')return s
  const run=s.phase==='over'?startRun():s
  return {...run,phase:'running',velocity:run.jumps?415:545,jumps:run.jumps+1}
}
export const score=(s:Run)=>Math.floor(s.distance/10)+s.gems*50

// Fixed 1/120 s steps keep collisions independent of the display refresh rate.
export function step(s:Run,random=Math.random):Run{
  if(s.phase!=='running')return s
  const dx=Math.min(530,280+s.distance/110)/120
  const height=Math.max(0,s.height+(s.velocity-6)/120)
  const next:Run={...s,distance:s.distance+dx,height,velocity:height?s.velocity-12:0,
    jumps:height?s.jumps:0,rocks:[]}
  for(const rock of s.rocks){
    const x=rock.x-dx
    if(x < -60)continue
    const pickup=rock.gem&&Math.abs(x-130)<34&&Math.abs(height+30-155)<37
    if(pickup)next.gems++
    if(Math.abs(x-130)<32&&height+5<rock.size)next.phase='over'
    next.rocks.push({...rock,x,gem:rock.gem&&!pickup})
  }
  const last=next.rocks.at(-1)
  if(!last||last.x<800){
    next.rocks.push({x:(last?.x??800)+430+random()*185,size:36+Math.floor(random()*38),gem:true})
  }
  return next
}
