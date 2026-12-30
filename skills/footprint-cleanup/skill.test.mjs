import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const execute=data=>vm.runInNewContext(read('run.js')+';run(data)',{data},{timeout:1000,codeGeneration:{strings:false,wasm:false}})
test('footprint-cleanup · output, authorization and date validation',async()=>{
  const result=await execute(sample)
  assert.equal(typeof result,'string')
  assert.ok(result.includes(sample.checkedAt))
  assert.equal(await execute(sample),result)
  for(const bad of [null,{},[],{...sample,own:false},{...sample,checkedAt:'2026-02-29'}])await assert.rejects(execute(bad))
})
test('Only high-confidence unintended disclosures get drafts',async()=>{
  const [a]=sample.findings
  const out=await execute({...sample,findings:[a,a]})
  assert.equal(out.match(/Draft/g).length,1)
  assert.doesNotMatch(out,/r1/)
  for(const delta of [{kind:'breach'},{intended:true},{confidence:'low'},{recheck:'hidden'},{recheck:'error'}]){
    assert.doesNotMatch(await execute({...sample,findings:[{...a,...delta}]}),/Draft/)
  }
})
test('Follow-up distinguishes public, hidden and unavailable results',async()=>{
  for(const [recheck,expected] of [['visible',/Still visible/],['hidden',/no longer public/],['error',/unavailable/]]){
    assert.match(await execute({...sample,findings:[{...sample.findings[0],recheck}]}),expected)
  }
})
