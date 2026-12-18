import {test} from 'node:test'
import assert from 'node:assert/strict'
import {commands,pages,resolveCommand} from '../../src/terminal/commands.ts'

test('Portuguese and English commands open the same pages',()=>{
  for(const page of commands){
    assert.equal(resolveCommand(page),page)
    assert.equal(resolveCommand(pages[page][0]),page)
  }
})

test('terminal supports aliases and rejects unknown commands',()=>{
  assert.equal(resolveCommand('whoami'),'inicio')
  assert.equal(resolveCommand('ajuda'),'help')
  assert.equal(resolveCommand('unknown'),undefined)
})

test('game commands stay outside the visible navigation',()=>{
  for(const key of ['snake','tetris','dino']) assert.equal(resolveCommand(key),undefined)
})
