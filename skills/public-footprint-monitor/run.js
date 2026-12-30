async function run(input){
  function check(ok){if(!ok)throw Error('Check the authorization scope and the input format in example.json.')}
  function list(v){check(Array.isArray(v)&&v.length<=200);return v}
  function alias(v){check(typeof v==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(v));return v}
  function day(v){
    check(typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v)
    return v
  }
  function state(v){check(['ok','partial','error'].includes(v));return v}
  check(input?.own===true&&JSON.stringify(input).length<=60000)
  const date=day(input.checkedAt)
  const approved=new Set(list(input.approved).map(alias))
  check(approved.size>0)
  const stateNow=state(input.status)
  function snapshot(rows,now){
    const found=new Map()
    for(const item of list(rows)){
      check(approved.has(alias(item?.subject))&&['private','contacts','public','unknown'].includes(item.visibility))
      if(now)check(['name','identifier'].includes(item.match)&&typeof item.intended==='boolean')
      const key=JSON.stringify([item.subject,alias(item.id)])
      const prior=found.get(key)
      if(prior)check(prior.visibility===item.visibility&&(!now||prior.match===item.match&&prior.intended===item.intended))
      else found.set(key,item)
    }
    return found
  }
  const previous=snapshot(input.previous,false)
  const now=snapshot(input.results,true)
  if(stateNow==='error')return date+' · Source error. Visibility is unknown.'
  const labels={private:'private',contacts:'contacts',public:'public',unknown:'unknown'}
  const lines=[date+' · Unique results '+now.size]
  if(stateNow==='partial')lines.push('Partial results. A missing result does not confirm removal.')
  let i=0
  for(const [key,item] of now){
    const before=previous.get(key)?.visibility
    const change=!before?'new result':before===item.visibility?'unchanged':'visibility changed from “'+labels[before]+'”'
    const note=item.match==='name'?'name match, verify identity':
      item.visibility==='unknown'?'confirm visibility':
      item.visibility==='public'?(item.intended?'intentionally public':'review visibility restrictions'):'approved identifier match'
    lines.push('#'+(++i)+' · '+change+' · '+labels[item.visibility]+' · '+note)
  }
  if([...previous.keys()].some(k=>!now.has(k)))lines.push('Some earlier results are missing. Check the original source.')
  return lines.join('\n')
}
