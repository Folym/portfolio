import {test} from 'node:test'
import assert from 'node:assert/strict'
import {side,newSnake,steer,tick,grid} from '../../src/games/snake/snake.ts'

test('wait for input, block reversals and queue turns',()=>{
  const s=newSnake()
  assert.equal(tick(s),s)
  assert.equal(steer(s,-1),s)
  const turned=steer(steer(s,-side),-1)
  assert.equal(tick(tick(turned)).body[0],s.body[0]-side-1)
})
test('grow on food and respawn only on a free cell',()=>{
  let s=steer(newSnake(),1)
  for(let i=0;i<5;i++)s=tick(s,0.5)
  assert.equal(s.body.length,5)
  assert.ok(!s.body.includes(s.food))
  const paused={...s,phase:'paused'}
  assert.equal(tick(paused),paused)
  assert.equal(steer(paused,side),paused)
})
test('walls and body stop play, moving onto a vacated tail is legal',()=>{
  const s=steer(newSnake(),1)
  assert.equal(tick({...s,body:[side-1,side-2]}).phase,'lost')
  const loop=[0,side,side+1,1]
  assert.equal(tick({...s,body:loop}).phase,'playing')
  assert.equal(tick({...s,body:[...loop,2]}).phase,'lost')
})
test('filling the last cell wins',()=>{
  const path=grid.map(i=>Math.floor(i/side)%2?i+side-1-2*(i%side):i)
  const s={...steer(newSnake(),1),body:path.slice(1),direction:-1,food:0}
  assert.equal(tick(s).phase,'won')
})
