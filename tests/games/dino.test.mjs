import {test} from 'node:test'
import assert from 'node:assert/strict'
import {startRun,step,jump,score} from '../../src/games/dino/runner.ts'

test('waits for input and allows exactly two jumps before landing',()=>{
  let s=startRun()
  assert.equal(step(s),s)
  s=jump(s)
  for(let i=0;i<40;i++)s=step(s)
  s=jump(s)
  assert.equal(jump(s),s)
  assert.ok(s.velocity>0)
  for(let i=0;i<150;i++)s=step(s)
  assert.equal(s.jumps,0)
  assert.equal(s.height,0)
})
test('collision stops the run and retry resets the score',()=>{
  let s=jump(startRun())
  for(let i=0;i<240;i++)s=step(s)
  assert.equal(s.phase,'over')
  assert.equal(step(s),s)
  assert.equal(score(jump(s)),0)
})
test('a crystal is scored once and pause freezes motion',()=>{
  let s={...jump(startRun()),height:125,rocks:[{x:130,size:55,gem:true}]}
  s=step(step(s))
  assert.equal(s.gems,1)
  assert.equal(score(s),50)
  const paused={...s,phase:'paused'}
  assert.equal(step(paused),paused)
  assert.equal(jump(paused),paused)
})
