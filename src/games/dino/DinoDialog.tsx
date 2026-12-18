import {useEffect,useRef,useState} from 'react'
import {X} from 'lucide-react'
import {jump,score,startRun,step,type Run} from './runner'
import './dino.css'

function Canyon({run}:{run:Run}){
  const stride=run.height?6:Math.sin(run.distance/12)*9
  return <svg viewBox="0 0 800 320" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stopColor="#100f1c"/><stop offset="1" stopColor="#9c381c"/>
      </linearGradient>
      <linearGradient id="sun" x2="0" y2="1">
        <stop stopColor="#ffe697"/><stop offset="1" stopColor="#ff5314"/>
      </linearGradient>
      <pattern id="trail" width="64" height="64" patternUnits="userSpaceOnUse" x={-run.distance}>
        <path d="M0 13h18m18 14h28M14 45h12" stroke="#653325" strokeWidth="3"/>
      </pattern>
    </defs>
    <rect width="800" height="320" fill="url(#sky)"/>
    {Array.from({length:42},(_,i)=><circle key={i} cx={i*173%800} cy={i*i*17%135} r={i%3===0?1.6:.8} fill="#ffd7aa"/>)}
    <circle cx="601" cy="147" r="84" fill="url(#sun)"/>
    {[0,1,2,3,4].map(i=><path key={i} d={`M516 ${137+i*14}h170`} stroke="#592329" strokeWidth={i+1}/>)}
    {[0,1].map(layer=><g key={layer} transform={`translate(${-(run.distance*(layer?.28:.1))%800} ${layer*56})`} fill={layer?'#21141e':'#46202a'}>
      {[0,800].map(x=><path key={x} transform={`translate(${x})`} d="M0 190L80 132L123 160L217 88L255 113L280 109L404 203L491 149L576 213L707 110L800 190V270H0Z"/>)}
    </g>)}
    <path fill="#140f15" d="M0 258H800V320H0Z"/>
    <path fill="url(#trail)" d="M0 258H800V320H0Z"/>
    <path stroke="#ff8535" strokeWidth="4" d="M0 258H800"/>
    {run.rocks.map(({x,size,gem},i)=><g key={i} transform={`translate(${x} 256)`}>
      <path fill="#ff5921" d={`M-27 0l5 -29 12 9 8 ${20-size} 13 ${size-28} 13 -10 2 38Z`}/>
      <path fill="#ffb240" d={`M-10 -20L-2 ${-size} 4 0Z`}/>
      {gem&&<path fill="#77fff1" stroke="#eaffff" strokeWidth="2" d="M0 -170L11 -155 0 -140 -11 -155Z"/>}
    </g>)}
    <g transform={`translate(130 ${256-run.height})`}>
      {[-19,12].map((x,i)=><g key={x} transform={`translate(${x+(i?stride:-stride)} ${i?Math.min(0,stride):Math.min(0,-stride)})`}>
        <path d="M-8 -22H6V-7L12 -5V0H-8Z" fill="#df5b18"/>
      </g>)}
      <path fill="#ff952e" d="M-70 -42Q-52 -22 -33 -40Q-9 -62 22 -39L24 -14Q-9 -5 -36 -21Q-60 -22 -70 -42"/>
      <path fill="#b83b21" stroke="#ff8140" strokeWidth="3" d="M25 -18L2 -39L7 -59L18 -55L28 -68L39 -55L40 -33Z"/>
      <path fill="#ffab37" d="M19 -44Q34 -61 49 -39L60 -30L53 -19H26L16 -32Z"/>
      <path fill="#ffedb5" d="M29 -48L55 -67L40 -44ZM48 -36L63 -45L56 -29Z"/>
      <circle cx="37" cy="-35" r="4" fill="#170f19"/>
      <path stroke="#67371a" strokeWidth="2" d="M45 -25h11"/>
      <path fill="#8f3618" d="M-30 -42l6 13 4 -18M-12 -49l5 15 5 -15"/>
    </g>
  </svg>
}
export default function DinoDialog({en,close}:{en:boolean,close:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null)
  const [run,set]=useState(startRun)
  const phase=run.phase
  const [best,save]=useState(()=>{try{return Number(localStorage.getItem('dino.best'))||0}catch{return 0}})
  const points=score(run)
  function pause(){
    set(s=>s.phase==='running'?{...s,phase:'paused'}:s.phase==='paused'?{...s,phase:'running'}:s)
  }
  function act(){if(phase==='paused')pause();else set(jump)}
  useEffect(()=>{
    const el=dialog.current!
    el.showModal()
    el.focus()
    const blur=()=>set(s=>s.phase==='running'?{...s,phase:'paused'}:s)
    window.addEventListener('blur',blur)
    return ()=>{window.removeEventListener('blur',blur);el.close()}
  },[])
  useEffect(()=>{
    if(phase!=='running')return
    let last=performance.now(),pending=0,id=0
    const frame=(now:number)=>{
      pending+=Math.min(100,now-last)*.12
      last=now
      const steps=Math.floor(pending)
      pending-=steps
      if(steps)set(prev=>{
        let current=prev
        for(let i=0;i<steps;i++)current=step(current)
        return current
      })
      id=requestAnimationFrame(frame)
    }
    id=requestAnimationFrame(frame)
    return ()=>cancelAnimationFrame(id)
  },[phase])
  useEffect(()=>{
    if(phase!=='over'||points<=best)return
    save(points)
    try{localStorage.setItem('dino.best',String(points))}catch{/* Session only */}
  },[phase,points,best])
  const action=phase==='paused'?(en?'Resume':'Continuar'):phase==='over'?(en?'Retry':'Reiniciar'):(en?'Jump':'Pular')
  return <dialog ref={dialog} className="arcade dino" aria-label="Ember Run" onCancel={close} onKeyDown={e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return
    const key=e.key.toLowerCase()
    if([' ','arrowup','w','p'].includes(key)){
      e.preventDefault()
      if(!e.repeat){if(key==='p')pause();else act()}
    }
  }}>
    <div className="gameTitle"><strong>❯ EMBER RUN</strong><button aria-label={en?'Close':'Fechar'} onClick={close}><X/></button></div>
    <div className="dinoScore"><div>{en?'Score':'Pontos'} <span>{points}</span></div><div>◆ {run.gems}</div><div>{en?'Best':'Recorde'} {Math.max(best,points)}</div></div>
    <button className="canyon" aria-label={action} onClick={act}>
      <Canyon run={run}/>
      {phase!=='running'&&<span>{phase==='ready'?(en?'Jump to start':'Pule para começar'):phase==='paused'?(en?'Paused':'Pausado'):(en?'Game over':'Fim de jogo')}</span>}
    </button>
    <div className="pad">
      <button onClick={act}>↑ {action}</button>
      {phase==='running'&&<button onClick={pause}>P · {en?'Pause':'Pausar'}</button>}
    </div>
    <div className="hints">{en?'Tap or press Space twice to double jump. Collect crystals for 50 points each.':'Toque na tela ou pressione Espaço duas vezes para o salto duplo. Cada cristal vale 50 pontos.'} · Esc</div>
  </dialog>
}
