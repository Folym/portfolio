import {useEffect,useRef,useState} from 'react'
import {ArrowLeft,ArrowRight,ArrowUp,ArrowDown,X} from 'lucide-react'
import {grid,newSnake,side,steer,tick} from './snake'

const keys:Record<string,number>={arrowleft:-1,arrowright:1,arrowup:-side,arrowdown:side,a:-1,d:1,w:-side,s:side}
const controls=[[-1,ArrowLeft,'Left','Esquerda'],[-side,ArrowUp,'Up','Cima'],[side,ArrowDown,'Down','Baixo'],[1,ArrowRight,'Right','Direita']] as const

export default function SnakeDialog({en,close}:{en:boolean,close:()=>void}){
  const ref=useRef<HTMLDialogElement>(null)
  const [game,set]=useState(newSnake)
  const {body,phase,food}=game
  const [best,save]=useState(()=>{
    try{return Number(localStorage.getItem('snake.best'))||0}catch{return 0}
  })
  const score=(body.length-4)*10
  const delay=Math.max(80,205-5*(body.length-4))
  const lost=phase==='lost'||phase==='won'
  const action=lost?(en?'Restart':'Reiniciar'):phase==='ready'?(en?'Start':'Iniciar'):phase==='paused'?(en?'Resume':'Continuar'):(en?'Pause':'Pausar')
  function toggle(){
    set(s=>s.phase==='lost'||s.phase==='won'?{...newSnake(),phase:'playing'}:
      {...s,phase:s.phase==='playing'?'paused':'playing'})
  }
  useEffect(()=>{
    const dialog=ref.current!
    dialog.showModal()
    dialog.focus()
    const blur=()=>set(s=>s.phase==='playing'?{...s,phase:'paused'}:s)
    window.addEventListener('blur',blur)
    return ()=>{window.removeEventListener('blur',blur);dialog.close()}
  },[])
  useEffect(()=>{
    if(phase!=='playing')return
    const timer=setInterval(()=>{
      const n=Math.random()
      set(s=>tick(s,n))
    },delay)
    return ()=>clearInterval(timer)
  },[phase,delay])
  useEffect(()=>{
    if(score<=best)return
    save(score)
    try{localStorage.setItem('snake.best',String(score))}catch{/* Session only */}
  },[score,best])
  const segments=new Set(body)
  return <dialog ref={ref} className="arcade snake" aria-label="Snake" onCancel={close}
    onKeyDown={e=>{
      if(e.ctrlKey||e.metaKey||e.altKey)return
      const key=e.key.toLowerCase()
      if(Object.hasOwn(keys,key)){
        e.preventDefault()
        if(!e.repeat)set(s=>steer(s,keys[key]))
      }else if(key==='p'||key===' '){
        e.preventDefault()
        if(!e.repeat)toggle()
      }
    }}>
    <div className="gameTitle"><strong>❯ SNAKE</strong><button onClick={close} aria-label={en?'Close':'Fechar'}><X size={19}/></button></div>
    <div className="snakeScore">
      <div>{en?'Score':'Pontos'} <span>{score}</span></div>
      <div>{en?'Best':'Recorde'} <span>{best}</span></div>
      <button onClick={toggle}>{action}</button>
    </div>
    <div className="snakeBoard" style={{gridTemplateColumns:`repeat(${side},1fr)`}}>
      {grid.map(n=><div key={n} className={n===body[0]?'head':n===food?'food':segments.has(n)?'segment':''}/>)}
      {phase==='ready'&&<div className="ready">{en?'Use the arrows to start':'Use as setas para começar'}</div>}
      {(lost||phase==='paused')&&<div className="shade" role="status">
        {phase==='paused'?(en?'Paused':'Pausado'):phase==='won'?(en?'You win!':'Você venceu!'):(en?'Game over':'Fim de jogo')}
      </div>}
    </div>
    <div className="pad">{controls.map(([d,Icon,english,pt])=><button key={d} disabled={lost||phase==='paused'} aria-label={en?english:pt} onClick={()=>set(s=>steer(s,d))}><Icon size={22}/></button>)}</div>
    <div className="hints">{en?'Eat the glowing dots. Avoid the walls and your tail.':'Coma os pontos luminosos. Evite as paredes e a própria cauda.'}<br/>WASD · P {en?'Pause':'Pausar'} · Esc {en?'Exit':'Sair'}</div>
  </dialog>
}
