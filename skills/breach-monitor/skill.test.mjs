import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const execute=data=>vm.runInNewContext(read('run.js')+';run(data)',{data},{timeout:1000,codeGeneration:{strings:false,wasm:false}})
test('breach-monitor · output, authorization and date validation',async()=>{
  const result=await execute(sample)
  assert.equal(typeof result,'string')
  assert.ok(result.includes(sample.checkedAt))
  assert.equal(await execute(sample),result)
  for(const bad of [null,{},[],{...sample,own:false},{...sample,checkedAt:'2026-02-29'}])await assert.rejects(execute(bad))
})
test('Duplicate notifications, unknown date and source failure',async()=>{
  const check=sample.checks[0]
  const out=await execute({...sample,checks:[...sample.checks,check]})
  assert.equal(out.match(/notification ·/g).length,1)
  assert.match(out,/2026-10-12 · email, phone/)
  assert.match(out,/source error, no data/)
  assert.doesNotMatch(out,/no matches|p1|b1/)
  const unknown=await execute({...sample,checks:[{...check,breaches:[{id:'b2',categories:[]}]}]})
  assert.match(unknown,/date unknown/)
})
test('No-match messages require a successful check',async()=>{
  const c={...sample.checks[0],breaches:[]}
  assert.match(await execute({...sample,checks:[c]}),/no matches in this source/)
  assert.doesNotMatch(await execute({...sample,checks:[]}),/no matches/)
  await assert.rejects(execute({...sample,approved:['p2']}))
  await assert.rejects(execute({...sample,checks:[{...c,source:'example.org/path'}]}))
})
