import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Controller} from '../../src/games/blocks/controller.ts'
import {height} from '../../src/games/blocks/blocks.ts'

function setup(){
  const c=new Controller()
  c.game.active={x:4,y:0,id:1,cells:['11','11']}
  return c
}
test('immediate press, delayed repeat, rapid reversal and release',()=>{
  const c=setup()
  c.press('key','left')
  assert.equal(c.game.active.x,3)
  c.advance(134)
  assert.equal(c.game.active.x,3)
  c.advance(1)
  assert.equal(c.game.active.x,2)
  c.advance(42)
  assert.equal(c.game.active.x,1)
  c.press('touch','right')
  assert.equal(c.game.active.x,2)
  c.release('touch')
  c.advance(10)
  assert.equal(c.game.active.x,1)
  c.release('key')
  c.advance(200)
  assert.equal(c.game.active.x,1)
})
test('held controls travel the same distance at 30, 60 and 120 fps',()=>{
  for(const fps of [30,60,120]){
    const c=setup()
    c.press('1','right')
    c.press('2','down')
    for(let i=0;i<fps/5;i++)c.advance(1000/fps)
    assert.equal(c.game.active.x,7)
    assert.equal(c.game.active.y,6)
    c.clear()
    c.advance(200)
    assert.equal(c.game.active.y,6)
  }
})
test('ground adjustment is possible before locking and hard drop is instant',()=>{
  const c=setup()
  c.game.active.y=height-2
  c.press('down','down')
  c.advance(349)
  c.press('left','left')
  assert.equal(c.piece,0)
  c.advance(1)
  assert.equal(c.piece,1)
  assert.equal(c.game.board[height-1][3],2)
  c.press('space','drop')
  assert.equal(c.piece,2)
})
