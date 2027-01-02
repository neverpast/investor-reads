// Offline checks. Run with node check.cjs alongside index.html.
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const entries={},memory=new Map()
function element(){return {querySelector(){return null},style:{setProperty(){}},value:'',children:[],add(){},setAttribute(){},append(x){this.children.push(x)},replaceChildren(){this.children=[]},showModal(){this.open=true}}}
const document={querySelector:s=>entries[s]??=element(),createElement:element}
const Option=class{},localStorage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)}
entries['#catalog']={textContent:html.split('id="catalog">')[1].split('</script>')[0]}
const script=html.split('<script>')[1].split('</script>')[0]
require('node:vm').runInNewContext(script+`
assert.equal(new Set(data.map(d=>d.key)).size,data.length)
assert.equal(new Set(data.map(d=>d.id)).size,data.length)
assert.equal(new Set(data.filter(d=>d.url).map(d=>d.url)).size,data.filter(d=>d.url).length)
for(const d of data){
 assert(Number.isFinite(d.minutes)&&d.minutes>0)
 assert(d.why&&d.title&&d.en&&d.people.length)
 assert(d.score>=3&&d.score<=5)
 if(d.url){assert((d.year>1970&&d.year<2100)||(d.p===32&&d.year===0));assert.equal(new URL(d.url).protocol,'https:')}
 for(const [p,name,url] of d.extra){assert(persons[p]&&name);assert.equal(new URL(url).protocol,'https:')}
 show(d)
 assert(!$('#detail').innerHTML.includes('undefined'))
 const picks=related(d)
 assert(picks.length===4&&!picks.some(x=>x.x===d))
 assert.equal(new Set(picks.map(x=>x.x.id)).size,4)
}
for(const i of ids){assert(collected(i).length);assert.equal(new URL(persons[i][2]).protocol,'https:')}
console.log('Articles, books, people, direct, multi, selected',data.filter(d=>!d.book).length,data.filter(d=>d.book).length,ids.length,data.filter(d=>d.proof==='direct').length,data.filter(d=>d.book&&d.people.length>=3).length,data.filter(d=>d.proof==='choice').length)
assert(visible.every(d=>d.type!==3))
tab=3;change();assert.equal(visible.length,letters.length)
era=1990;change();assert(visible.every(d=>d.year>=1990&&d.year<=1999))
clearAll();$('#order').value='quick';change()
assert(visible.every((d,i)=>!i||d.minutes>=visible[i-1].minutes))
clearAll()
for(const o of ['desc','asc']){$('#order').value=o;change();assert(visible.every((d,i)=>!i||(o==='asc'?1:-1)*(d.score-visible[i-1].score)>=0))}
compare(0,1);assert(visible.length&&visible.every(d=>d.people.includes(0)&&d.people.includes(1)));console.log('Buffett / Munger',visible.map(d=>d.title))
clearAll();$('#multi').onclick();assert(visible.every(d=>d.people.length>=3))
clearAll();$('input').value='The Psychology of Money';change();assert.equal(visible.length,2)
const one=visible[0];toggle(one,read);toggle(one,saved);$('#status').value='unread';change();assert.equal(visible.length,1);assert.notEqual(one.key,visible[0].key)
assert(getSet('investor.read.v1').has(one.key));assert(getSet('investor.reads.v1').has(one.key))
clearAll();$('#more').onclick();assert.equal($('#grid').children.length,48)
assert.equal(questions.length,8)
assert.equal(new Set(collections[0][3]).size,30)
assert.equal(new Set(collections[1][3]).size,100)
assert.equal(new Set(collections[2][3]).size,50)
assert(collections[2][3].every(k=>byId(k).book))
assert(picks.every(byId))
assert(matchesText(byId('b14'),'congmingdetouzizhe'))
assert(matchesText(byId('nduan'),'大道'))
assert.equal(byId('nduan').grade,'B')
assert.equal(byId('nbogle').grade,'A')
const backup=snapshot()
assert.throws(()=>mergeBackup({...backup,folders:[{name:'bad',ids:['bogus']}]}))
assert.equal(mergeBackup(backup)[0].length,read.size)
assert.throws(()=>mergeBackup({...backup,journal:{b14:{stars:6}}}))
for(const row of collections){focusKey=row[0];assert(collectionPage().includes(row[1]))}
assert(questions.every(q=>q.list.every(byId)&&q.near.every(k=>questions.some(v=>v.key===k))))
assert(ids.every(p=>lens[p]&&collected(p).length))
assert.equal(breakdown(byId('b14')),'直接记录 1 人 · 二手书单 2 人')
for(const id of [...priority,...extended])assert(byId(id),id)
for(const q of questions){focusKey=q.key;assert(ideaPage().includes(q.q))}
for(const p of ids){focusKey=String(p);assert(peoplePage().includes(personName(p)))}
const newItems=data.filter(x=>x.id.startsWith('v4'))
assert(newItems.length>=690)
for(const a of newItems){
 assert(a.words>=100&&a.why.length>=7)
 assert.equal(new URL(a.url).hostname,({3:'collabfund.com',4:'www.paulgraham.com',31:'www.dimensional.com',32:'www.investor.gov'})[a.p])
}
assert.equal(courses.length,10)
for(const c of courses){assert.equal(new Set(c.steps).size,5);assert(c.steps.every(byId))}
for(const d of data){
 assert(['A','B','C'].includes(d.grade))
 for(const n of [5,15,30,60])assert.equal(fitsTime(d,String(n)),!d.book&&d.minutes<=n)
 assert.equal(new Set(d.people).size,d.people.length)
}
assert(data.some(d=>d.score===3&&d.grade==='A'))
switchMode('rank')
assert(visible.length&&visible.every((d,i)=>d.book&&d.people.length>=2&&(!i||visible[i-1].people.length>=d.people.length)))
console.log('Consensus books',visible.length)
switchMode('paths');pathIndex=0;render()
saveEntry(one,{note:'my note',stars:4})
switchMode('mine','notes');assert(visible.includes(one))
assert.equal(JSON.parse(localStorage.getItem(storeKey))[one.id].stars,4)
saveEntry(one,{note:'',stars:0});render();assert(!visible.includes(one))
`,{document,localStorage,Option,assert,URL,console})
