import {test} from 'node:test'
import assert from 'node:assert/strict'
import {start,move,display,width,height} from './blocks.ts'

const bar={cells:['111'],id:0,x:0,y:0}
test('walls, rotation and landing preview',()=>{
  let g={...start(),active:bar}
  assert.equal(move(g,'left'),g)
  assert.deepEqual(display(g).at(-1).slice(0,3),[-1,-1,-1])
  g=move(g,'rotate')
  assert.deepEqual(g.active.cells,['1','1','1'])
  for(let i=0;i<width;i++)g=move(g,'right')
  assert.equal(g.active.x,width-1)
  assert.equal(move(g,'rotate').active.x,width-3)
})
test('two consecutive clears score 100 + 200',()=>{
  let g={...start(),active:bar,next:bar}
  for(const line of g.board.slice(-2))line.fill(1,3)
  g=move(g,'drop')
  assert.equal(g.score,100)
  g=move(g,'drop')
  assert.equal(g.lines,2)
  assert.equal(g.score,300)
  assert.equal(g.board.length,height)
  assert.ok(g.board.flat().every(n=>!n))
})
test('stacking ends the game and stops input',()=>{
  let g={...start(),active:bar,next:bar}
  for(let i=0;i<height;i++)g=move({...g,next:bar},'drop')
  assert.equal(g.over,true)
  assert.equal(move(g,'left'),g)
})
