async function run(input){
  function check(ok){if(!ok)throw Error('Check the authorization scope and the input format in example.json.')}
  function list(v){check(Array.isArray(v)&&v.length<=200);return v}
  function alias(v){check(typeof v==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(v));return v}
  function day(v){
    check(typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v)
    return v
  }
  function domain(v){
    check(typeof v==='string'&&/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.[a-z]{2,24}$/.test(v))
    return 'https://'+v+'/'
  }
  function state(v){check(['ok','partial','error'].includes(v));return v}
  check(input?.own===true&&JSON.stringify(input).length<=60000)
  const date=day(input.checkedAt)
  const approved=new Set(list(input.approved).map(alias))
  check(approved.size>0)
  const categories={email:'email',phone:'phone',name:'full name',address:'address',password:'credentials',other:'other'}
  const checked=new Map()
  for(const item of list(input.checks)){
    check(approved.has(alias(item?.subject)))
    const url=domain(item.source),key=JSON.stringify([item.subject,url])
    const prior=checked.get(key)
    const status=state(item.status)
    if(prior)check(status===prior.status)
    const events=prior?.events||new Map()
    for(const event of list(item.breaches)){
      check(status!=='error')
      const id=alias(event?.id)
      const when=event.date==null?null:day(event.date)
      check(!when||when<=date)
      const seen=events.get(id)
      check(!seen?.when||!when||seen.when===when)
      const types=seen?.types||new Set()
      for(const category of list(event.categories)){
        check(typeof category==='string'&&Object.hasOwn(categories,category))
        types.add(categories[category])
      }
      events.set(id,{when:when||seen?.when,types})
    }
    checked.set(key,{url,status,events,subject:item.subject})
  }
  const lines=[date+' · Coverage is limited to the listed sources.']
  const accounts=[...approved]
  for(const {url,status,events,subject} of checked.values()){
    const source='Account #'+(accounts.indexOf(subject)+1)+' · '+url
    if(status==='error')lines.push(source+' · source error, no data')
    if(status==='partial')lines.push(source+' · partial results')
    if(status==='ok'&&!events.size)lines.push(source+' · no matches in this source')
    for(const {when,types} of events.values()){
      lines.push(source+' · notification · '+(when||'date unknown')+' · '+([...types].join(', ')||'categories unknown'))
    }
  }
  if(new Set([...checked.values()].map(item=>item.subject)).size<accounts.length)lines.push('Some accounts have no check results.')
  const result=lines.join('\n')
  check(result.length<=60000)
  return result
}
