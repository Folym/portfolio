import {grounded,move,start,type Move} from './blocks.ts'

export class Controller {
  game=start()
  piece=0
  private held=new Map<string,Move>()
  private horizontal=0
  private fall=0
  private lock=0

  private direction(){
    return [...this.held.values()].reverse().find(a=>a==='left'||a==='right')
  }
  clear(){
    this.held.clear()
    this.horizontal=this.fall=this.lock=0
  }
  press(source:string,action:Move){
    if(this.held.has(source)||this.game.over)return
    if(action==='left'||action==='right'){
      this.held.set(source,action)
      this.horizontal=135
    }
    if(action==='down'){
      this.held.set(source,action)
      this.fall=0
      if(grounded(this.game))return
    }
    this.apply(action)
  }
  release(source:string){
    const previous=this.direction()
    this.held.delete(source)
    if(this.direction()!==previous)this.horizontal=0
  }
  private apply(action:Move){
    const before=this.game
    this.game=move(before,action)
    if(before.board!==this.game.board){
      this.piece++
      this.fall=this.lock=0
    }else if(!grounded(this.game))this.lock=0
  }
  advance(ms:number){
    if(this.game.over)return
    const direction=this.direction()
    if(direction){
      this.horizontal-=ms
      while(this.horizontal<=0){
        this.apply(direction)
        this.horizontal+=42
      }
    }
    // Allow a final adjustment on contact, even while holding down.
    if(grounded(this.game)){
      this.lock+=ms
      if(this.lock>=350)this.apply('drop')
      return
    }
    const soft=[...this.held.values()].includes('down')
    const interval=soft?35:Math.max(160,850-70*Math.floor(this.game.lines/5))
    this.fall+=ms
    while(this.fall>=interval&&!grounded(this.game)){
      this.fall-=interval
      this.apply('down')
    }
  }
}
