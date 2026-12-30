import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const execute=data=>vm.runInNewContext(read('run.js')+';run(data)',{data},{timeout:1000,codeGeneration:{strings:false,wasm:false}})
test('public-footprint-monitor · output, authorization and date validation',async()=>{
  const result=await execute(sample)
  assert.equal(typeof result,'string')
  assert.ok(result.includes(sample.checkedAt))
  assert.equal(await execute(sample),result)
  for(const bad of [null,{},[],{...sample,own:false},{...sample,checkedAt:'2026-02-29'}])await assert.rejects(execute(bad))
})
test('Visibility change, ambiguous names, masking and duplicates',async()=>{
  const text=await execute({...sample,results:[...sample.results,...sample.results]})
  assert.match(text,/visibility changed from “private”/)
  assert.match(text,/new result .+ verify identity/)
  assert.doesNotMatch(text,/p1|r1|#3|intentionally public/)
  await assert.rejects(execute({...sample,approved:['p2']}))
})
test('Source failure leaves visibility unknown',async()=>{
  assert.match(await execute({...sample,status:'error',results:[]}),/Source error/)
  assert.match(await execute({...sample,status:'partial',results:[]}),/Partial results/)
})
