import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const execute=data=>vm.runInNewContext(read('run.js')+';run(data)',{data},{timeout:1000,codeGeneration:{strings:false,wasm:false}})
test('privacy-report · output, authorization and date validation',async()=>{
  const result=await execute(sample)
  assert.equal(typeof result,'string')
  assert.ok(result.includes(sample.checkedAt))
  assert.equal(await execute(sample),result)
  for(const bad of [null,{},[],{...sample,own:false},{...sample,checkedAt:'2026-02-29'}])await assert.rejects(execute(bad))
})
test('Only new, urgent, high-confidence matches qualify for alerts',async()=>{
  const [a,b]=sample.findings
  const out=await execute({...sample,findings:[a,b,{...b,source:'example.org'}]})
  assert.equal(out.match(/URGENT/g).length,1)
  assert.ok(out.indexOf('URGENT')<out.indexOf('public information'))
  assert.match(out,/https:\/\/example.net\//)
  assert.doesNotMatch(out,/r1|r2/)
  for(const delta of [{isNew:false},{urgent:false},{confidence:'low'}]){
    assert.doesNotMatch(await execute({...sample,findings:[{...b,...delta}]}),/URGENT/)
  }
})
test('Masking and conflicting records',async()=>{
  const [a]=sample.findings
  await assert.rejects(execute({...sample,findings:[{...a,source:'example.org/private'}]}))
  await assert.rejects(execute({...sample,findings:[a,{...a,confidence:'low'}]}))
  assert.match(await execute({...sample,findings:[]}),/No findings supplied/)
})
