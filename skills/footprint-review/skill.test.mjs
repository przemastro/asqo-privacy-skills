import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const execute=data=>vm.runInNewContext(read('run.js')+';run(data)',{data},{timeout:1000,codeGeneration:{strings:false,wasm:false}})
test('footprint-review · example and contract',async()=>{
 const manifest=JSON.parse(read('runtime.json'))
 assert.equal(manifest.id,'footprint-review')
 assert.deepEqual(manifest.capabilities,[])
 const out=await execute(sample)
 assert.ok(out.includes("limiting visibility"),out)
 assert.equal(await execute(sample),out)
})
test('footprint-review · missing or inconsistent data',async()=>{
 for(const bad of [null,{},[],{"own":false,"fields":[{"profile":"Forum","field":"email","visibility":"public"}]}])await assert.rejects(execute(bad))
})

test('profile labels and field contents stay out of the report',async()=>{
 const out=await execute({own:true,fields:[{profile:'aliasA',field:'aliasB',visibility:'private'}]})
 assert.doesNotMatch(out,/aliasA|aliasB/)
})
