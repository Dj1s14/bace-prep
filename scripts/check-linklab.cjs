const fs=require("fs")
const code=fs.readFileSync('public/linklab/index.html','utf8').split('<script>')[1].split('</script>')[0]
const assert=require('node:assert/strict'),el={},node=()=>({children:[],classList:{toggle(){}},setAttribute(){},append(x){this.children.push(x)},replaceChildren(){this.children=[]},showModal(){},close(){}})
const document={getElementById:id=>el[id]??=node(),createElement:node},localStorage={getItem(k){return this[k]},setItem(k,v){this[k]=v}}
const window={addEventListener(){}},location={hash:''},history={replaceState(a,b,x){location.hash=x}}
eval(code+`
let keys=new Set(),bank=[],catalog=[]
for(let i=0;i<boards.length;i++){
 start(i)
 let all=run.order.map(w=>w.toLowerCase()).sort()
 assert.equal(new Set(all).size,16,i+' '+all)
 assert.equal(groups.length,4)
 assert(!keys.has(all.join('|')),i+' duplicate')
 keys.add(all.join('|'))
 picks=[...groups[0].words.slice(0,3),groups[1].words[0]];submit();submit();assert.equal(run.wrong.length,1)
 $('hint').onclick();$('hint').onclick();assert.equal(run.hints,meta[i].level===2?0:1)
 $('shuffle').onclick();$('clear').onclick()
 for(let g of groups){g.words.forEach(toggle);submit()}
 assert.equal(run.order.length,0);assert.equal(db.best[i],meta[i].level===2?95:85)
 let nums=masks();assert.equal(nums.length,5)
 bank.push([i+1,meta[i].level,...nums.slice(0,4)])
 catalog.push([short[meta[i].course],meta[i].label,levels[meta[i].level],meta[i].type])
 $('replay').onclick();assert.equal(run.order.length,16)
 for(let g of groups){g.words.forEach(toggle);submit()}
 assert.equal(db.best[i],100)
}
for(let n=0;n<55;n++){
 $('browse').onclick();$('course').value=-1;$('course').onchange();$('topic').value=n;$('topic').onchange()
 let btns=$('choices').children.filter(x=>x.onclick);assert(btns.length)
 btns[0].onclick();assert.equal(meta[index].topic,n);nextBoard();assert.equal(meta[index].topic,n)
}
console.log(keys.size,bank[0],bank.at(-1))
assert.equal(bank.length,1048)
assert.deepEqual(catalog,JSON.parse(fs.readFileSync('public/linklab/catalog.json','utf8')))
`)
