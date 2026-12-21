import {useEffect,useRef,useState} from 'react'
import {ArrowLeft,ArrowRight,ArrowDown,RotateCw,ChevronsDown,X} from 'lucide-react'
import {start,move,display,width,type Move} from './blocks'


const keys:Record<string,Move>={ArrowLeft:'left',ArrowRight:'right',ArrowDown:'down',ArrowUp:'rotate',' ':'drop'}
const buttons=[
  ['left',ArrowLeft,'Move left','Esquerda'],['rotate',RotateCw,'Rotate','Girar'],
  ['down',ArrowDown,'Move down','Descer'],['right',ArrowRight,'Move right','Direita'],
  ['drop',ChevronsDown,'Hard drop','Soltar']
] as const
export default function BlocksDialog({en,close}:{en:boolean,close:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null)
  const [game,setGame]=useState(start)
  const [paused,pause]=useState(false)
  const level=1+Math.floor(game.lines/5)
  const stopped=paused||game.over
  const label=game.over?(en?'Restart':'Reiniciar'):paused?(en?'Resume':'Continuar'):(en?'Pause':'Pausar')
  function toggle(){
    if(game.over){setGame(start());pause(false)}
    else pause(v=>!v)
  }
  useEffect(()=>{
    const el=dialog.current!
    el.showModal()
    el.focus()
    const blur=()=>pause(true)
    window.addEventListener('blur',blur)
    return ()=>{window.removeEventListener('blur',blur);el.close()}
  },[])
  useEffect(()=>{
    if(stopped)return
    const timer=setInterval(()=>setGame(g=>move(g,'down')),Math.max(160,850-70*(level-1)))
    return ()=>clearInterval(timer)
  },[stopped,level,game.next])
  return <dialog className="arcade" ref={dialog} aria-label="Stack Shift" onCancel={close}
    onKeyDown={e=>{
      if(e.altKey||e.ctrlKey||e.metaKey)return
      if(e.key.toLowerCase()==='p'){
        e.preventDefault()
        if(!e.repeat)toggle()
      }else if(Object.hasOwn(keys,e.key)){
        if(stopped)return
        e.preventDefault()
        if(!e.repeat||![' ','ArrowUp'].includes(e.key))setGame(g=>move(g,keys[e.key]))
      }
    }}>
    <div className="gameTitle"><strong>❯ STACK SHIFT</strong><button onClick={close} aria-label={en?'Close':'Fechar'}><X size={19}/></button></div>
    <div className="play">
      <div className="matrix" style={{gridTemplateColumns:`repeat(${width},var(--unit))`}} aria-hidden="true">{display(game).flat().map((n,i)=><div key={i} data-tone={n>0?n:n===0?'blank':'ghost'}/>)}
        {stopped&&<div className="shade">{game.over?(en?'Game over':'Fim de jogo'):(en?'Paused':'Pausado')}</div>}
      </div>
      <div className="stats">
        {en?'NEXT':'PRÓXIMA'}
        <div className="preview">{game.next.cells.map((line,y)=><div key={y}>{[...line].map((bit,x)=><div key={x} data-tone={bit==='1'?game.next.id+1:'blank'}/>)}</div>)}</div>
        {en?'SCORE':'PONTOS'}<output>{game.score}</output>
        {en?'LINES':'LINHAS'}<output>{game.lines}</output>
        {en?'LEVEL':'NÍVEL'}<output>{level}</output>
        {game.combo>1&&<strong>×{game.combo} COMBO</strong>}
        <button onClick={toggle}>{label}</button>
      </div>
    </div>
    <div className="pad">{buttons.map(([action,Icon,english,pt])=><button key={action} disabled={stopped} aria-label={en?english:pt} onClick={()=>setGame(g=>move(g,action))}><Icon size={20}/></button>)}</div>
    <div className="hints">{en?'Fill rows to score. Clear on consecutive turns for a bonus.':'Complete linhas para pontuar. Limpe em jogadas seguidas para ganhar bônus.'}<br/>↑ {en?'Rotate':'Girar'} · {en?'Space':'Espaço'} ↓↓ · P · Esc</div>
  </dialog>
}
