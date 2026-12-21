import {memo,useEffect,useRef,useState} from 'react'
import {ArrowLeft,ArrowRight,ArrowDown,RotateCw,ChevronsDown,X} from 'lucide-react'
import {landing,width,type Move,type Piece} from './blocks'
import {Controller} from './controller'
import './motion.css'

const Board=memo(function Board({board}:{board:number[][]}){
  return <>{board.flat().map((value,i)=><div key={i} data-tone={value||'blank'}/>)}</>
})

function Layer({piece,ghost=false}:{piece:Piece,ghost?:boolean}){
  const {x,y,cells,id}=piece
  return <div className={ghost?'guidePiece':'fallingPiece'}
    style={{transform:`translate3d(${x*100}%,${y*100}%,0)`}}>
    {cells.map((line,r)=>[...line].map((bit,c)=>bit==='1'&&
      <div key={r*4+c} data-tone={ghost?'ghost':id+1}
        style={{position:'absolute',left:c*100+'%',top:r*100+'%'}}/>))}
  </div>
}

const keys:Record<string,Move>={ArrowLeft:'left',ArrowRight:'right',ArrowDown:'down',ArrowUp:'rotate',' ':'drop'}
const buttons=[
  ['left',ArrowLeft,'Move left','Esquerda'],['rotate',RotateCw,'Rotate','Girar'],
  ['down',ArrowDown,'Move down','Descer'],['right',ArrowRight,'Move right','Direita'],
  ['drop',ChevronsDown,'Hard drop','Soltar']
] as const
export default function BlocksDialog({en,close}:{en:boolean,close:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null)
  const [engine,reset]=useState(()=>new Controller())
  const [game,setGame]=useState(engine.game)
  const [paused,pause]=useState(false)
  const level=1+Math.floor(game.lines/5)
  const stopped=paused||game.over
  const label=game.over?(en?'Restart':'Reiniciar'):paused?(en?'Resume':'Continuar'):(en?'Pause':'Pausar')
  function toggle(){
    engine.clear()
    if(game.over){
      const next=new Controller()
      reset(next)
      setGame(next.game)
      pause(false)
    }else pause(v=>!v)
  }
  function press(source:string,action:Move){
    if(stopped)return
    engine.press(source,action)
    setGame(engine.game)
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
    let last=performance.now(),id=0
    const frame=(now:number)=>{
      const previous=engine.game
      engine.advance(Math.max(0,Math.min(80,now-last)))
      last=now
      if(engine.game!==previous)setGame(engine.game)
      id=requestAnimationFrame(frame)
    }
    id=requestAnimationFrame(frame)
    return ()=>{cancelAnimationFrame(id);engine.clear()}
  },[stopped,engine])
  return <dialog className="arcade blocks" ref={dialog} aria-label="Stack Shift" onCancel={close}
    onKeyUp={e=>engine.release(e.key)}
    onKeyDown={e=>{
      if(e.altKey||e.ctrlKey||e.metaKey)return
      if(e.key.toLowerCase()==='p'){
        e.preventDefault()
        if(!e.repeat)toggle()
      }else if(Object.hasOwn(keys,e.key)&&!stopped){
        e.preventDefault()
        if(!e.repeat)press(e.key,keys[e.key])
      }
    }}>
    <div className="gameTitle"><strong>❯ STACK SHIFT</strong><button onClick={close} aria-label={en?'Close':'Fechar'}><X size={19}/></button></div>
    <div className="play">
      <div className="matrix" style={{gridTemplateColumns:`repeat(${width},var(--unit))`}} aria-hidden="true">        <Board board={game.board}/>
        {!game.over&&<>
          <Layer ghost piece={landing(game)}/>
          <Layer key={engine.piece} piece={game.active}/>
        </>}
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
    <div className="pad">{buttons.map(([action,Icon,english,pt])=><button key={action} disabled={stopped} aria-label={en?english:pt} onPointerDown={e=>{
        if(e.button!==0)return
        e.currentTarget.setPointerCapture(e.pointerId)
        press(String(e.pointerId),action)
      }}
      onLostPointerCapture={e=>engine.release(String(e.pointerId))}
      onClick={e=>{
        if(e.detail!==0)return
        press('keyboard',action)
        engine.release('keyboard')
      }}><Icon size={20}/></button>)}</div>
    <div className="hints">{en?'Fill rows to score. Clear on consecutive turns for a bonus.':'Complete linhas para pontuar. Limpe em jogadas seguidas para ganhar bônus.'}<br/>↑ {en?'Rotate':'Girar'} · {en?'Space':'Espaço'} ↓↓ · P · Esc</div>
  </dialog>
}
