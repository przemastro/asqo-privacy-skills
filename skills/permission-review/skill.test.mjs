import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const execute=data=>vm.runInNewContext(read('run.js')+';run(data)',{data},{timeout:1000,codeGeneration:{strings:false,wasm:false}})
test('permission-review · example and contract',async()=>{
 const manifest=JSON.parse(read('runtime.json'))
 assert.equal(manifest.id,'permission-review')
 assert.deepEqual(manifest.capabilities,[])
 const out=await execute(sample)
 assert.ok(out.includes("review location"),out)
 assert.equal(await execute(sample),out)
})
test('permission-review · missing or inconsistent data',async()=>{
 for(const bad of [null,{},[],{"apps":[{"name":"Demo"}]}])await assert.rejects(execute(bad))
})

test('unknown permission labels stay private',async()=>{
 const out=await execute({apps:[{name:'aliasA',feature:'aliasB',granted:['aliasC'],required:[]}]})
 assert.doesNotMatch(out,/aliasA|aliasB|aliasC/)
 assert.match(out,/permission #1/)
})
