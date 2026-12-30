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
  check(input?.own===true&&JSON.stringify(input).length<=60000)
  const date=day(input.checkedAt)
  const events=new Map()
  for(const item of list(input.findings)){
    const id=alias(item?.id),url=domain(item.source)
    check(['public','breach'].includes(item.kind)&&['low','medium','high'].includes(item.confidence))
    check([item.isNew,item.urgent,item.intended].every(v=>typeof v==='boolean'))
    check(item.kind==='public'||!item.intended)
    const prior=events.get(id)
    if(prior)check(['kind','confidence','intended','urgent','isNew','recheck'].every(k=>prior.item[k]===item[k]))
    const urls=prior?.urls||new Set()
    urls.add(url)
    events.set(id,{item,urls,index:prior?.index||events.size+1})
  }

  const lines=[date+' · Proposals for approval. Nothing has been sent or deleted.']
  if(!events.size)lines.push('No results to review.')
  for(const {item,urls,index} of events.values()){
    const state=item.recheck??'pending'
    check(['pending','hidden','visible','error'].includes(state))
    const header='#'+index+' · '+[...urls].join(' · ')
    if(item.kind==='breach'){lines.push(header+' · Refer the notification to Security.');continue}
    if(item.confidence!=='high'){lines.push(header+' · First confirm the result belongs to you.');continue}
    if(item.intended){lines.push(header+' · Keep your chosen visibility.');continue}
    if(state==='hidden'){lines.push(header+' · The latest snapshot indicates the content is no longer public.');continue}
    if(state==='error'){lines.push(header+' · Follow-up unavailable. Repeat the check.');continue}
    const note=state==='visible'?'Still visible. Contact the administrator.':'Restrict visibility in settings if you have access.'
    lines.push(header+' · '+note,
      'Draft for review. Please restrict public access to my information at [location] and confirm the change.',
      'After the change, check the public view and submit the result for comparison.')
  }
  return lines.join('\n')
}
