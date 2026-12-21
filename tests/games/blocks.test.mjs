import {test} from 'node:test'
import assert from 'node:assert/strict'
import {start,move,display,shapes,width,height} from '../../src/games/blocks/blocks.ts'

const bar={cells:shapes[0],id:0,x:0,y:0}
test('walls, rotation and landing preview',()=>{
  let g={...start(),active:bar}
  assert.equal(move(g,'left'),g)
  assert.deepEqual(display(g).at(-1).slice(0,4),[-1,-1,-1,-1])
  g=move(g,'rotate')
  assert.deepEqual(g.active.cells,['1','1','1','1'])
  for(let i=0;i<width;i++)g=move(g,'right')
  assert.equal(g.active.x,width-1)
  assert.equal(move(g,'rotate').active.x,width-4)
})
test('two consecutive clears score 100 + 200',()=>{
  let g={...start(),active:bar,next:bar}
  for(const line of g.board.slice(-2))line.fill(1,4)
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
test('seven unique tetrominoes rotate through four turns',()=>{
  assert.equal(shapes.length,7)
  const seen=new Set()
  for(const [id,cells] of shapes.entries()){
    assert.equal(cells.join('').replaceAll('0','').length,4)
    assert.ok(!seen.has(cells.join('/')))
    let g={...start(),active:{cells,id,x:3,y:3}}
    for(let i=0;i<4;i++){
      seen.add(g.active.cells.join('/'))
      g=move(g,'rotate')
    }
    assert.deepEqual(g.active.cells,cells)
  }
  assert.equal(seen.size,19)
})
test('10 by 20 board preserves each piece color after landing',()=>{
  for(const [id,cells] of shapes.entries()){
    const g={...start(),active:{cells,id,x:3,y:0}}
    assert.equal(g.board.length,20)
    assert.ok(g.board.every(row=>row.length===10))
    assert.equal(display(g).flat().filter(v=>v===id+1).length,4)
    assert.equal(move(g,'drop').board.flat().filter(v=>v===id+1).length,4)
  }
})
test('each bag contains all seven pieces and previews survive refills',()=>{
  let game=start()
  const empty=game.board
  for(let round=0;round<100;round++){
    const ids=[]
    for(let i=0;i<7;i++){
      ids.push(game.active.id)
      const preview=game.next
      game=move({...game,board:empty},'drop')
      assert.equal(game.active,preview)
    }
    assert.deepEqual(ids.sort(),[0,1,2,3,4,5,6])
  }
})
