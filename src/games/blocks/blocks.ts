export const width=10, height=20
export const shapes=[
  ['1111'],       // I
  ['11','11'],    // O
  ['010','111'],  // T
  ['011','110'],  // S
  ['110','011'],  // Z
  ['100','111'],  // J
  ['001','111']   // L
]
export type Piece={cells:string[],x:number,y:number,id:number}
export type Game={board:number[][],active:Piece,next:Piece,bag:readonly number[],score:number,lines:number,combo:number,over:boolean}
export type Move='left'|'right'|'rotate'|'down'|'drop'
function shuffleBag(){
  const bag=shapes.map((_,id)=>id)
  for(let i=bag.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    const temp=bag[i]
    bag[i]=bag[j]
    bag[j]=temp
  }
  return bag
}
function spawn(id:number):Piece {
  const cells=shapes[id]
  return {cells,id,x:Math.floor((width-cells[0].length)/2),y:0}
}
const row=()=>Array<number>(width).fill(0)
export function start():Game{
  const [first,second,...bag]=shuffleBag()
  return {board:Array.from({length:height},row),active:spawn(first),next:spawn(second),bag,score:0,lines:0,combo:0,over:false}
}
function points(piece:Piece){
  return piece.cells.flatMap((line,y)=>[...line].flatMap((bit,x)=>bit==='1'?[[piece.x+x,piece.y+y]]:[]))
}
function fits(board:number[][],piece:Piece){
  return points(piece).every(([x,y])=>board[y]?.[x]===0)
}
export function grounded(g:Game){return !fits(g.board,{...g.active,y:g.active.y+1})}
function paint(board:number[][],piece:Piece,value:number){
  for(const [x,y] of points(piece)) board[y][x]=value
}
export function landing(game:Game){
  const p={...game.active}
  while(fits(game.board,{...p,y:p.y+1})) p.y++
  return p
}
export function display(game:Game){
  const board=game.board.map(line=>line.slice())
  if(!game.over){
    paint(board,landing(game),-1)
    paint(board,game.active,game.active.id+1)
  }
  return board
}
export function move(game:Game,action:Move):Game{
  if(game.over) return game
  const {active:p,board,next}=game
  if(action==='rotate'){
    const cells=[...p.cells[0]].map((_,x)=>p.cells.map(line=>line[x]).reverse().join(''))
    for(const dx of [0,-1,1,-2,2,-3]){
      const active={...p,cells,x:p.x+dx}
      if(fits(board,active)) return {...game,active}
    }
    return game
  }
  if(action==='left'||action==='right'){
    const active={...p,x:p.x+(action==='left'?-1:1)}
    return fits(board,active)?{...game,active}:game
  }
  const lower={...p,y:p.y+1}
  if(action==='down'&&fits(board,lower)) return {...game,active:lower}
  const settled=board.map(line=>line.slice())
  paint(settled,landing(game),p.id+1)
  const remaining=settled.filter(line=>line.includes(0))
  const cleared=height-remaining.length
  const combo=cleared?game.combo+1:0
  const updated=[...Array.from({length:cleared},row),...remaining]
  const [id,...bag]=game.bag.length?game.bag:shuffleBag()
  return {board:updated,active:next,next:spawn(id),bag,combo,over:!fits(updated,next),
    score:game.score+100*cleared*cleared*combo,lines:game.lines+cleared}
}
