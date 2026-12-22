// Skip unsuitable entries and abbreviations seen in generated routes.
for (const term of 'dat wast gook chink titty boobs cocks sexes sexts pee poop poo hell puss teats glans jct fld twp tsp jun mig cen diag cont herm puls dup coom suck snot'.split(' ')) words.delete(term)

// Append puzzles only. Their positions identify saved games.
for (const word of "aching acting alight baffle baking balling basket batter battle beasts beating besting better billing bitten bitter blacks blanks blight blocks boating booked bottle bottom braces brains brands breads breaks bricks bright bundle butter caking calling candle castle cattle chants charms charts cheats checks cheeks cheers chests chicks chucks chunks cleans clears clicks clocks coating cooked cooled costing cracks cranes crates creams dating deeper dinner donut donuts drains dreams drinks drunks eating facing failing faking falling feasts fights filing filler filling filter finger fitted fitter flights foamed forked formed freaks fright gamer gamers gasket giving gleams gleans glides gloves grapes grates gripes groves guests guides guises handle hating heating hooked hunger hunter jacket jingle jungle keeper kicked killer kitten letter lights living locked locker looked losing loving mailing making marked market mating mingle mitten moving nailing nesting nights pacing packed packet paddle parked paving pens picked piling places planes planet planks plants plates plight pocket pooled posing posting prices prides prizes pulled racing raking rating rattle resting rights roamed rocker rocket rolled saddle sailing saving scares scores scream seating selfie setter shades shapes shares sharks shears sheets shells shifts shirts shocks shorts sights singer single sitter skates skills skirts skulls slants slates sleeper sleeps slices slicks slides slight smalls smells smiling snacks snakes socket spaces spades spares sparks speaks spears spells spices spills sports stacks stages stakes stalls stamps stands stares starts states steaks steeps sticks stills stocks stones stores stoves streak stream streets stripes sweeps sweets taking talked talking testing ticked ticket tights tingle traces tracks trails trains trials tricks trucks trunks waffle wailing waiting waking walked walker walking waving wicked wicket wifi winner winter worked worker".split(" ")) words.add(word)
const pairs = `
cold-warm cat-dog lead-gold head-tail love-hate sun-sky hand-foot milk-cake
moon-star ship-boat east-west book-page fish-bird slow-fast star-dust frog-pond
blue-pink sleep-dream train-plane heart-brain smile-frown beach-water grass-green cloud-storm
bat-owl ant-bee fox-hen pig-cow pup-dog eel-cod fly-bug pet-zoo
hot-ice day-sun red-tan wet-dry big-wee old-new sad-joy yes-nay
pen-ink map-key cup-mug bed-nap car-bus jet-van run-jog sit-lay
dig-mud pie-tea ham-egg pea-nut toe-leg ear-eye arm-hip lip-jaw
boy-man one-two six-ten fire-rain snow-heat wind-rain sand-wave tide-moon
lake-pond tree-leaf seed-root bark-wood dirt-rock hill-peak dawn-dusk noon-dark
land-seas lion-bear duck-swan wolf-deer goat-lamb mice-cats bird-nest fish-reef
seal-fish frog-toad bees-hive worm-soil pony-mule crow-hawk salt-lime rice-bean
meat-fish soup-stew pear-plum corn-peas bread-toast beef-pork food-dish chef-cook
soda-milk mint-lime king-duke rich-poor soft-hard tall-tiny wide-thin near-away
open-shut push-pull give-take lost-find true-fake safe-risk calm-wild cool-heat
jump-walk stop-move play-work hide-seek drop-lift ball-goal team-game golf-club
kick-ball swim-pool surf-wave road-trip ship-sail cars-road home-yard door-gate
roof-wall room-hall desk-book note-song band-drum bell-ring gold-coin cash-bank
lock-safe hair-head eyes-face knee-foot shoe-sock coat-vest silk-wool blue-gold
jade-pink black-white green-brown storm-sunny water-flame stone-brick plant-bloom trees-grass
cloud-clear coast-beach frost-steam rocks-sands woods-trail horse-sheep shark-whale snake-mouse
goose-ducks puppy-kitty peach-cream bread-flour toast-jelly spoon-plate sweet-salty laugh-smile
sharp-blunt great-small quick-speed fresh-stale awake-sleep music-dance paint-brush paper-books
write-story class-study learn-teach clock-watch floor-walls wheel-drive truck-train score-point
games-plays beach-shore heart-pulse blood-bones sound-voice shirt-pants socks-shoes dress-skirt
planet-spaces stones-sticks sports-skirts snakes-stocks plants-sharks castle-bottle butter-kitten jacket-rocket
`.trim().split(/\s+/).map(pair => pair.split('-'))

pairs.push(...expansion)
const vocab=new Set(vocabulary)
for(const word of vocab) words.add(word)
for(const term of 'bong bongs butt fart tit kill'.split(' ')) words.delete(term)
// Index words by their unchanged letters. Each bucket is a set of legal hops.
const buckets = new Map()
function patterns(word) {
 return Array.from(word, (_, i) => word.slice(0,i) + '_' + word.slice(i+1))
}
for (const word of words) {
 for (const pattern of patterns(word)) {
  if (!buckets.has(pattern)) buckets.set(pattern, [])
  buckets.get(pattern).push(word)
 }
}
const preferred = new Set('cord card ward warm cot dot bat bit bet bed bad bag big bog dog dig fig fog log leg let lay day dry way win wet hat hot pot pop top too toy ton ten tin pin pan can man mat sat fat fan fun run rug mug tug tag tap nap map cap cup cut cat cow how now low bow bun sun son key hen men pen den net not nod rod red rid rip zip tip sit fit hit hut hop hip lip lid kid did hid had has hay pay say may bay boy buy bug bus bar car jar far war wag rag rat ran van vet vat yet yes eat tea bee see eye ice pie tie lie die dip mud dad pig wig fig bag beg gig got get gas gap lap clap trap trip cook book look hook took good wood food foot fool cool heat heal head held hold told toll tall tail fall ball hall hill fill bill bell belt sell well wall walk talk work worm form foam'.split(' '))
const neighbors = new Map()
function nextWords(word) {
 if (!neighbors.has(word)) {
  const choices = patterns(word).flatMap(pattern => buckets.get(pattern))
  choices.sort((x,y)=>Number(preferred.has(y))-Number(preferred.has(x)))
  neighbors.set(word,choices)
 }
 return neighbors.get(word)
}
for(const word of vocab)if(word!=='word')preferred.add(word)
function route(start, goal) {
 if (!words.has(start) || !words.has(goal) || start.length !== goal.length) return
 const queue = [start], previous = new Map([[start, null]])
 for (const word of queue) {
  if (word === goal) {
   const result = []
   for (let step = goal; step; step = previous.get(step)) result.unshift(step)
   return result
  }
  // Prefer familiar alternatives when several next hops are available.
  for (const next of nextWords(word)) {
    if (previous.has(next)) continue
    previous.set(next, word)
    queue.push(next)
   }
 }
}
const $=id=>document.getElementById(id),icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'
const icons={help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4 3q-1 0-1 2 M12 17h.01',stats:'M3 20V10h5v10z M10 20V4h5v16z M17 20v-7h4v7z',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',undo:'M9 5l-6 6 6 6 M4 11h10q7 0 7 8',reset:'M4 10a8 8 0 1 1 1 7 M4 4v6h6',hint:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4'}
for(let [id,d] of Object.entries(icons))$(id).innerHTML=icon(d)+(['undo','reset','hint'].includes(id)?id[0].toUpperCase()+id.slice(1):'')
const levels=['Beginner','Easy','Medium','Hard','Expert','Master']
const levelName=n=>levels[n-3]+' · '+n+' letters'
const byLength=levels.map((_,j)=>pairs.flatMap(([word],i)=>word.length===j+3?[i]:[]))
const today=()=>{
 const d=new Date()
 return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
}
let profile={daily:{},endless:{},wins:0,days:0,streak:0,skin:0,sound:false}
try {Object.assign(profile,JSON.parse(localStorage.pond2))} catch {}
let mode='classic',day,level=0
function storeProfile(){try{localStorage.pond2=JSON.stringify(profile)}catch{}}
function currentStreak(){return profile.last>=today()-1?profile.streak:0}
const total=()=>Object.keys(save.best).length+profile.days+profile.wins
function daily(){
 const date=today()
 if(profile.daily.date!==date){
  const pool=byLength[date%3]
  const id=pool[Math.floor(date/3)%pool.length]
  profile.daily={date,pair:pairs[id]}
 }
 day=date
 special('daily')
}
function unlimited(size=4,resume=false){
 if(!resume || !profile.endless.pair){
  // Sample from a connected component, using only reachable endpoints.
  const pool=byLength[size-3]
  const pick=items=>items[Math.floor(Math.random()*items.length)]
  const start=pairs[pick(pool)][0]
  const queue=[start],seen=new Set(queue),goals=[]
  for(const word of queue){
   if([...word].filter((ch,i)=>ch!==start[i]).length>=3) goals.push(word)
   for(const next of nextWords(word)){
    if(vocab.has(next)&&!seen.has(next)){seen.add(next);queue.push(next)}
   }
  }
  const goal=pick(goals.filter(w=>w!==profile.endless.pair?.[1]))||pick(goals)
  profile.endless={pair:goal?[start,goal]:pairs[pick(pool)]}
 }
 special('endless')
}
function special(kind){
 const state=profile[kind]
 if(!Array.isArray(state.pair)||state.pair.length!==2||!state.pair.every(w=>words.has(w))||!route(...state.pair)){
  profile[kind]={};return load(save.index)
 }
 mode=kind
 profile.mode=mode
 ;[a,b]=state.pair
 solution=route(a,b);par=solution.length-1
 path=validPath(state.run,a,b)?state.run:[a]
 input=''
 $('num').textContent=kind==='daily'?'Daily challenge':'Unlimited · '+a.length
 $('start').textContent=a;$('goal').textContent=b
 draw();persist()
}
function validPath(run,start,goal){
 return Array.isArray(run)&&run[0]===start&&run.every((w,j)=>words.has(w)&&w.length===start.length&&
 (!j||run[j-1]!==goal&&[...w].filter((c,k)=>c!==run[j-1][k]).length===1))
}
function advance(step=1){
 if(mode==='daily')return home()
 if(mode==='endless')return step===1?unlimited(a.length):home()
 if(!level)return load(index+step)
 const pool=byLength[level-3]
 load(pool[(pool.indexOf(index)+step+pool.length)%pool.length])
}
function bestScore(){return mode==='classic'?save.best[index]:profile[mode].best}
function record(n){
 if(mode==='classic')save.best[index]=Math.min(bestScore()||Infinity,n)
 else{
  if(!bestScore()){
   if(mode==='endless')profile.wins++
   else if(profile.last!==day){
    profile.streak=profile.last===day-1?profile.streak+1:1
    profile.last=day;profile.days++
   }
  }
  profile[mode].best=Math.min(bestScore()||Infinity,n)
 }
}
let audio
function chime(success=false){
 if(!profile.sound)return
 try{
  audio??=new AudioContext()
  audio.resume()
  ;(success?[523,659,784,1047]:[440]).forEach((hz,i)=>{
   const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+i*.09
   osc.frequency.value=hz;gain.gain.setValueAtTime(.06,t)
   gain.gain.exponentialRampToValueAtTime(.0001,t+.22)
   osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+.23)
  })
 }catch{}
}
function hop(){
 if(typeof matchMedia==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
  $('mascot').animate?.([{translate:'0 0'},{translate:'0 -12px'},{translate:'0 0'}],{duration:320})
 chime(won())
}
const skins=['Sprout','Bluebell','Mango','Berry']
const thresholds=[0,1,10,50]
function paintFriend(canvas,i){
 if(!canvas?.getContext)return
 const ctx=canvas.getContext('2d')
 if(typeof frog==='undefined')return
 ctx.clearRect(0,0,16,14)
 frog.forEach((row,y)=>[...row].forEach((pixel,x)=>{
  if(pixel!==' '){ctx.fillStyle=palette[pixel];ctx.fillRect(x,y,1,1)}
 }))
 ctx.fillStyle='#17344a'
 if(i===1){
  ctx.fillRect(2,3,12,1)
  ctx.fillRect(3,4,3,1);ctx.fillRect(10,4,3,1)
 }else if(i===2){
  ctx.fillStyle='#ff6491'
  ctx.fillRect(9,0,2,3);ctx.fillRect(12,0,2,3);ctx.fillRect(11,1,1,1)
 }else if(i===3){
  ctx.fillStyle='#ffd248'
  ctx.fillRect(5,2,6,1)
  for(const x of [5,7,8,10])ctx.fillRect(x,1,1,1)
 }
}
function dress(){
 paintFriend($('mascot'),profile.skin)
 const filter='hue-rotate('+[0,110,-65,205][profile.skin]+'deg)'
 for(const id of ['mascot','portrait'])if($(id))$(id).style.filter=filter
}
function home(){
 const count=total(),classic=Object.keys(save.best).length
 const active=profile.endless.pair&&!profile.endless.best
 const done=profile.last===today()
 modal('Wordhop',`
  <div class="welcome"><canvas width="16" height="14" id="portrait" aria-hidden="true"></canvas>
  <div><strong>${classic.toLocaleString('en-US')} / 2,000</strong> puzzles solved<br>${currentStreak()} day streak · ${profile.wins} unlimited wins</div></div>
  <div class="modes">
   <button id="play">Classic <small>${save.runs[save.index]?.at(-1)===pairs[save.index][1]?'Next unsolved':'Puzzle '+(save.index+1)} →</small></button>
   <button id="daily">Daily challenge <small>${done?'Solved ✓':'Play today →'}</small></button>
   <button id="endless">Unlimited <small>${active?'Resume · '+profile.endless.pair[0].length:'New ladder'} →</small></button>
  </div>
  <label class="pick">Difficulty <select id="level">${levels.map((_,i)=>'<option value="'+(i+3)+'">'+levelName(i+3)+'</option>').join('')}</select></label>
  <div class="links"><button id="browse">Puzzle list</button><button id="awards">My frogs</button><button id="sound"></button></div>
  <p class="tip">Change one letter per move. Make a real word each time.</p>`,'Back to board')
 const exit=()=>$('popup').close()
 dress()
 paintFriend($('portrait'),profile.skin)
 const select=$('level')
 select.value=String(level||pairs[save.index][0].length)
 let changed=false
 select.onchange=()=>{
  changed=true
  $('play').innerHTML='Classic <small>'+levels[select.value-3]+' →</small>'
  $('endless').innerHTML='Unlimited <small>New ladder →</small>'
 }
 $('play').onclick=()=>{
  exit()
  level=changed?Number(select.value):level
  const pool=level?byLength[level-3]:pairs.map((_,i)=>i)
  const id=!changed&&!save.best[save.index]?save.index:pool.find(i=>i>save.index&&!save.best[i]&&!changed)??pool.find(i=>!save.best[i])??pool[0]
  load(id)
 }
 $('daily').onclick=()=>{exit();daily()}
 $('endless').onclick=()=>{exit();unlimited(Number(select.value),active&&!changed)}
 $('browse').onclick=()=>{exit();browse(changed?Number(select.value):0)}
 $('awards').onclick=()=>{
  exit()
  modal('My frogs',`<p>${count} wins · ${profile.days} daily challenges solved</p>
  <div class="frogs">${skins.map((name,i)=>`<button id="skin${i}" ${thresholds[i]>count?'disabled':''}><canvas id="frog${i}" width="16" height="14"></canvas>${name}<small>${thresholds[i]>count?thresholds[i]+' wins':i===profile.skin?'Selected':'Choose'}</small></button>`).join('')}</div>
  <p>Achievement badges</p>
  ${[[1,'First hop'],[10,'Pond explorer'],[50,'Lily champion'],[100,'Leap legend']].map(([n,label])=>'<span class="badge '+(count>=n?'earned':'')+'">'+(count>=n?'★ ':'')+label+' · '+n+'</span>').join('')}`,'Home',home)
  skins.forEach((_,i)=>{
   paintFriend($('frog'+i),i)
   $('frog'+i).style.filter='hue-rotate('+[0,110,-65,205][i]+'deg)'
   $('skin'+i).onclick=()=>{profile.skin=i;storeProfile();exit();home()}
  })
 }
 const soundLabel=()=>$('sound').textContent='Sound '+(profile.sound?'on':'off')
 soundLabel()
 $('sound').onclick=()=>{profile.sound=!profile.sound;storeProfile();soundLabel();chime()}
}

let save={index:0,best:{},runs:{}}
try {
 const data = JSON.parse(localStorage.wordhop1)
 if (Number.isInteger(data?.index) && pairs[data.index]) save.index = data.index
 pairs.forEach(([start,goal],i)=>{
  const best = data?.best?.[i]
  if (Number.isSafeInteger(best) && best > 0) save.best[i]=best
  const run = data?.runs?.[i]
  if(validPath(run,start,goal)) save.runs[i]=run
 })
} catch {}
function persist(){storeProfile();try{localStorage.wordhop1=JSON.stringify(save)}catch{}}
let index,a,b,path,par,input='',solution
const won=()=>path.at(-1)===b
function load(i){
 mode='classic'
 profile.mode=mode
 index=save.index=(i+pairs.length)%pairs.length
 ;[a,b]=pairs[index];solution=route(a,b);par=solution.length-1
 path=save.runs[index]??[a];input=''
 $('num').textContent='Puzzle '+String(index+1).padStart(2,'0')+' / '+pairs.length
 $('start').textContent=a;$('goal').textContent=b
 draw();persist()
}
function draw(message='',error=false){
 $('moves').textContent=path.length-1
 $('shortest').textContent=par
 $('best').textContent=bestScore() || '—'
 $('chain').innerHTML=path.length>1?path.map((w,i)=>i===path.length-1?'<mark>'+w+'</mark>':w).join(' › '):''
 $('chain').scrollTop=$('chain').scrollHeight
 $('tiles').innerHTML=Array.from(a,(_,i)=>'<div class="tile '+(i===input.length&&!won()?'active':'')+'">'+((won()?b:input)[i]||'')+'</div>').join('')
 $('msg').style.color=error?'#a32b22':''
 $('msg').textContent=message||(won()?(mode==='daily'?'Daily complete! Press Enter for home.':'Solved! Press Enter for the next puzzle.'):'Change one letter in '+path.at(-1).toUpperCase()+'. Type your word and press Enter.')
 $('hint').innerHTML=won()?(mode==='daily'?'Home':'Next puzzle'):icon(icons.hint)+'Hint'
 if(mode==='classic')save.runs[index]=path
 else profile[mode].run=path
}
function modal(title,content,action='Close',cb=null){
 $('popup').innerHTML='<h2>'+title+'</h2>'+content+'<button id="close">'+action+'</button>'
 $('close').onclick=()=>{$('popup').close();cb?.()}
 $('popup').showModal()
}
function key(k){
 if(mode==='daily' && day!==today()){
  daily()
  draw('A new daily challenge has started.')
  return
 }
 
 if(won()){if(k==='Enter')advance();return}
 if(k==='Backspace'){input=input.slice(0,-1);draw();return}
 if(k==='Enter'){
 let last=path.at(-1)
 if(input.length!==a.length)return draw('Enter a '+a.length+'-letter word.',true)
 let problem=[...last].filter((c,i)=>input[i]!==c).length!==1?'Change exactly one letter in '+last.toUpperCase()+'.':!words.has(input)?input.toUpperCase()+' isn’t in the word list.':''
 if(problem){input='';return draw(problem,true)}
 path.push(input);input='';hop()
 if(won()){
 let n=path.length-1
 record(n)
 modal(n===par?'Perfect hop!':'Puzzle solved!','<p>'+path.join(' → ').toUpperCase()+'</p><p>'+n+' moves · Shortest '+par+'</p>',mode==='daily'?'Home':'Next puzzle',()=>advance())
 }
 draw();persist();return
 }
 if(/^[a-z]$/i.test(k)&&input.length<a.length){input+=k.toLowerCase();draw()}
}
for(let row of ['QWERTYUIOP','ASDFGHJKL','ZXCVBNM']){
 let div=document.createElement('div');div.className='keys'
 for(let k of (row[0]=='Z'?['Backspace',...row,'Enter']:[...row])){
 let btn=document.createElement('button');btn.innerHTML=k==='Backspace'?icon('M9 5h13v14H9l-7-7z M12 9l6 6m0-6-6 6'):k.toUpperCase()
 btn.setAttribute('aria-label',k)
 if(k.length>1)btn.className='special '+k.toLowerCase()
 btn.onclick=()=>key(k);div.append(btn)
 }
 $('keyboard').append(div)
}
document.addEventListener('keydown',e=>{
 if($('popup').open||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='Enter'&&e.target.matches('button:focus-visible')&&!input)return
 if(['Enter','Backspace'].includes(e.key)||/^[a-z]$/i.test(e.key)){e.preventDefault();key(e.key)}
})
$('hint').onclick=()=>{
 if(won())return advance()
 let w=path.at(-1),i=solution.indexOf(w)
 input=i>=0?solution[i+1]:route(w,b)[1]
 draw('Try '+input.toUpperCase()+'. Press Enter to play it.')
}
$('reset').onclick=()=>{path=[a];input='';draw();persist()}
$('undo').onclick=()=>{if(input)input='';else if(path.length>1)path.pop();draw();persist()}
$('prev').onclick=()=>advance(-1)
$('next').onclick=()=>advance()
$('help').onclick=()=>modal('How to play','<p>Reach the goal by changing one letter at a time. Keep the letters in order and type the entire new word. Press Enter to submit.</p><p><b>CAT → COT → DOT → DOG</b></p><p>Every word must be in the game’s English word list. Try to match the shortest route. Select the puzzle number to filter puzzles or pick one at random. Hint fills in a possible next word. Undo clears your entry or takes back a move.</p><a href="credits.txt" target="_blank">Word list credits</a><p></p>')
$('home').onclick=home
$('num').onclick = $('stats').onclick = () => browse()
function browse(initial=0){
 modal('Choose a puzzle', `
  <p>${Object.keys(save.best).length} of ${pairs.length} solved on this browser</p>
  <div id="filters">
   <select id="lengthFilter" aria-label="Word length">
    <option value="">All lengths</option>
    ${[3,4,5,6,7,8].map(n=>`<option value="${n}">${levelName(n)}</option>`).join('')}
   </select>
   <label><input type="checkbox" id="unfinished"> Unsolved only</label>
  </div>
  <button id="random">Surprise me</button>
  <div><button id="backPage" aria-label="Previous page">‹</button> <span id="pages"></span> <button id="morePage" aria-label="Next page">›</button></div><div id="list"></div>`)
 $('lengthFilter').value=String(initial||'')
 const choose = i => { level=Number($('lengthFilter').value);$('popup').close();load(i) }
 function refresh() {
  const list = $('list'), options = []
  list.replaceChildren()
  const size = Number($('lengthFilter').value)
  pairs.forEach(([start,goal], i) => {
   if ((size && start.length !== size) || ($('unfinished').checked && save.best[i])) return
   options.push(i)
  })
  let offset=0
  function page(){
   list.replaceChildren()
   for(const i of options.slice(offset,offset+40)){
   const [start,goal]=pairs[i]
   const button = document.createElement('button')
   button.textContent = (i+1) + ' · ' + start + ' → ' + goal
   if (save.best[i]) {
    button.textContent += ' ✓'
    button.className = 'solved'
   }
   if (i===index) button.setAttribute('aria-current','true')
   button.onclick = () => choose(i)
   list.append(button)
   }
   $('pages').textContent=options.length?(offset+1)+'–'+Math.min(offset+40,options.length)+' of '+options.length:''
   $('backPage').disabled=!offset
   $('morePage').disabled=offset+40>=options.length
   list.scrollTop=0
  }
  $('backPage').onclick=()=>{offset-=40;page()}
  $('morePage').onclick=()=>{offset+=40;page()}
  page()
  list.scrollTop = 0
  if (!options.length) list.textContent = 'All solved! Try another length.'
  $('random').disabled = !options.length
  $('random').onclick = () => {
   const pool = options.length>1 ? options.filter(i=>i!==index) : options
   choose(pool[Math.floor(Math.random()*pool.length)])
  }
 }
 $('lengthFilter').onchange = $('unfinished').onchange = refresh
 refresh()
}
if(profile.mode==='daily')daily()
else if(profile.mode==='endless'&&profile.endless.pair)special('endless')
else load(save.index)
dress()
home()
