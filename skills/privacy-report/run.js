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

  const confidence={low:'low',medium:'medium',high:'high'}
  const lines=[date+' · Privacy report']
  if(!events.size)lines.push('No findings supplied. Review coverage is unknown.')
  const rows=[]
  for(const {item,urls,index} of events.values()){
    const confirmed=item.confidence==='high'
    const alert=item.isNew&&confirmed&&item.urgent&&!item.intended
    const rank=alert?0:item.intended?3:confirmed?1:2
    const priority=['URGENT · alert candidate','high','verify identity','informational'][rank]
    const next=!confirmed?'Confirm the match with the source.':
      item.kind==='breach'?'Ask Security to review account protection.':
      item.intended?'Visibility matches your preference.':'Check whether you can restrict visibility.'
    rows.push({rank,line:['#'+index,priority,item.isNew?'new':'known',item.kind==='breach'?'reported breach':'public information','confidence '+confidence[item.confidence],next,...urls].join(' · ')})
  }
  return lines.concat(rows.sort((a,b)=>a.rank-b.rank).map(r=>r.line)).join('\n')
}
