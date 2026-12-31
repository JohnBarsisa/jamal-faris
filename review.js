// Design controls stay in place while the portfolio changes.
const arrows = {
 left:'<path d="m10 5-7 7 7 7M3 12h18"/>', right:'<path d="m14 5 7 7-7 7M3 12h18"/>',
 share:'<path d="m7 8 5-5 5 5M12 3v13M4 11v10h16V11"/>',
 palette:'<path d="M12 2a10 10 0 0 0 0 20c4 0-1-5 3-6h2c8 0 6-14-5-14Z"/><circle cx="6.8" cy="12.3" r=".85"/><circle cx="9.5" cy="7.5" r=".85"/><circle cx="15" cy="7.5" r=".85"/><circle cx="17.7" cy="11.5" r=".85"/>',
 diagonal:'<path d="M5 19 19 5M5 5h14v14"/>',
 check:'<path d="m5 12 5 5 9-10"/>'
}
const two=n=>String(n).padStart(2,'0')
const editions=['House Edit','Wedding Album','The Index','In Motion','Fitting Room']
function currentIndex(){return menu.findIndex(([id])=>id===mode)}
function movePortfolio(d){
 const idx=(currentIndex()+d+menu.length)%menu.length
 location.hash=menu[idx][0]
}
function initBar(){
 Object.assign(glyphs,arrows)
 const bar=$('#review')
 bar.innerHTML=`<button class="all" data-act="choose" aria-label="All 5 designs">${icon('grid')}<span>All 5</span></button>
 <div class="change" role="group" aria-label="Switch designs" title="Use the arrows, swipe or scroll here to switch designs">
 <button data-design="-1" aria-label="Previous design">${icon('left')}</button>
 <button class="designName" aria-live="polite" aria-atomic="true" data-act="choose"></button>
 <button data-design="1" aria-label="Next design">${icon('right')}</button></div>
 <div class="reviewTools"><button class="customise" data-act="personalise" aria-label="Personalise design">${icon('palette')}<span>Personalise</span><small>Style</small></button><button class="share" data-act="share" aria-label="Share portfolio">${icon('share')}<span>Share</span><small>Share</small></button></div>`
 const change=$('.change')
 let wait=0,amount=0,last=0
 change.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey)return
  e.preventDefault()
  const now=performance.now()
  const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY
  if(now-last>175||amount*delta<0)amount=0
  last=now
  if(now<wait)return
  amount+=delta*(e.deltaMode?32:1)
  if(Math.abs(amount)>=42){wait=now+580;movePortfolio(Math.sign(amount));amount=0}
 },{passive:false})
 let start,swiped=false
 change.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY];swiped=false})
 change.addEventListener('pointerup',e=>{
  if(!start)return
  const dx=start[0]-e.clientX
  if(Math.abs(dx)>36&&Math.abs(start[1]-e.clientY)<45){swiped=true;movePortfolio(Math.sign(dx))}
  start=null
 })
 change.addEventListener('pointercancel',()=>start=null)
 change.addEventListener('click',e=>{if(swiped&&e.detail){e.stopPropagation();e.preventDefault()}swiped=false},true)
}
function syncBar(idx){
 if(!$('.change'))initBar()
 $('.designName').innerHTML=`<span>${two(idx+1)} <i>/</i> 05</span><b>${editions[idx]}</b>`
}
// Each palette pairs ink with an accent and a paper colour.
const colours={
 original:['House','#121622','#edc389','#fff9ef'],
 indigo:['Indigo','#111938','#efbf7a','#f6f3ee'],
 rose:['Rose','#3c1726','#ffb4ba','#fff1f2'],
 pine:['Forest','#0a302a','#d1dfa1','#f2f5ec'],
 sand:['Sienna','#482411','#f1bd80','#faf0df'],
 mono:['Graphite','#171717','#e3e0da','#f7f7f6'],
 iris:['Iris','#2b194a','#d3adff','#f5eeff'],
 lagos:['Cobalt','#0a2470','#9ec3ff','#eef2ff'],
 rust:['Copper','#431e17','#ff986b','#fff2ea'],
 ocean:['Lagoon','#073743','#72e3eb','#e9faf9'],
 berry:['Bordeaux','#500d24','#efb1c1','#fff1ef'],
 moss:['Olive','#28341a','#e2eaa3','#f5f5e9'],
 plum:['Plum','#351034','#ffa7e7','#fff1fb'],
 pearl:['Pearl','#373137','#d9c9cf','#f8f2f4'],
 spice:['Saffron','#3e2908','#ffd142','#fff5d9'],
 cherry:['Ruby','#4c0c11','#ff8a80','#fff4f1']
}
const fonts={original:'Original',serif:'Instrument Serif',classic:'Cormorant Garamond',modern:'DM Sans',moda:'Bodoni Moda',narrow:'Barlow Condensed'}
const reading={original:'DM Sans',georgia:'Georgia',system:'System',book:'Cormorant Garamond'}
const schemes={original:'Original',light:'Light',dark:'Dark',system:'System'}
const sizes={compact:'Small',original:'Regular',large:'Large'}
const edges={original:'Square',soft:'Soft',pill:'Round'}
const motions={original:'Standard',calm:'Reduced'}
const nativeStyle={tone:'original',type:'original',scheme:'original',body:'original',size:'original',edge:'original',motion:'original',accent:'original'}
const choicesByKey={tone:colours,type:fonts,scheme:schemes,body:reading,size:sizes,edge:edges,motion:motions}
let designStyle,sharedStyle=null,wasAutoPlaying=false
const localPrefs={}
const systemDark=matchMedia('(prefers-color-scheme: dark)')
const reduceMotion=()=>reduced.matches||designStyle?.motion==='calm'
systemDark.addEventListener('change',()=>{if(designStyle?.scheme==='system')paint()})
function cleanStyle(input){
 const next={...nativeStyle}
 for(const [key,options] of Object.entries(choicesByKey)){
  if(Object.hasOwn(options,input?.[key]))next[key]=input[key]
 }
 if(/^[0-9a-f]{6}$/i.test(input?.accent))next.accent=input.accent.toLowerCase()
 return next
}
function loadStyle(){
 let pref=localPrefs[mode]
 if(!pref)try{pref=JSON.parse(localStorage.getItem('jf-style-'+mode))}catch{}
 const params=new URLSearchParams(location.search)
 if(params.get('design')==='all')sharedStyle=cleanStyle(Object.fromEntries(params))
 if(params.get('design')===mode)pref=Object.fromEntries(params)
 designStyle=cleanStyle(sharedStyle||pref)
 paint()
}
function storePrefs(id,settings){
 localPrefs[id]={...settings}
 try{localStorage.setItem('jf-style-'+id,JSON.stringify(settings))}catch{}
}
function styleUrl(){
 const p=new URLSearchParams()
 if(sharedStyle||Object.values(designStyle).some(v=>v!=='original')){
  p.set('design',sharedStyle?'all':mode)
  for(const [k,v] of Object.entries(designStyle))if(v!=='original')p.set(k,v)
 }
 if(mode==='salon'&&outfitIndex>0)p.set('look',outfits[outfitIndex].id)
 return location.origin+location.pathname+(p.size?'?'+p:'')+'#'+mode
}
function mixHex(a,b,amount){
 const rgb=s=>s.slice(1).match(/../g).map(t=>parseInt(t,16))
 const vals=rgb(b)
 return '#'+rgb(a).map((v,i)=>Math.round(v*(1-amount)+vals[i]*amount).toString(16).padStart(2,'0')).join('')
}
function luminance(hex){
 return hex.slice(1).match(/../g).reduce((sum,c,i)=>{
  const v=parseInt(c,16)/255
  return sum+[.2126,.7152,.0722][i]*(v<.04045?v/12.92:((v+.055)/1.055)**2.4)
 },0)
}
function accessibleAccent(color,bg,isDark){
 const bgLum=luminance(bg)
 for(let i=0;i<=20;i++){
  const ink=mixHex(color,isDark?'#ffffff':'#000000',i/20)
  const lum=luminance(ink)
  if((Math.max(bgLum,lum)+.05)/(Math.min(bgLum,lum)+.05)>=4.55)return ink
 }
 return isDark?'#ffffff':'#000000'
}
function paint(){
 const body=document.body,{tone,scheme,type,accent,edge,motion,size}=designStyle
 const palette=tone==='original'?({couture:'mono',album:'sand',archive:'lagos',motion:'pine',salon:'indigo'}[mode]):tone
 const [,dark,highlight,pale]=colours[palette]
 const darkPage=scheme==='original'?['motion','salon','couture'].includes(mode):scheme==='system'?systemDark.matches:scheme==='dark'
 const surface=darkPage?dark:pale
 const pick=accent==='original'?highlight:'#'+accent
 const pop=accessibleAccent(accent==='original'&&!darkPage?dark:pick,surface,darkPage)
 body.classList.toggle('tinted',tone!=='original'||scheme!=='original'||accent!=='original')
 Object.assign(body.dataset,{font:type,contrast:darkPage?'dark':'light',edge,motion,size,body:designStyle.body})
 const txtFont={original:"'DM Sans', sans-serif",georgia:'Georgia, serif',system:'system-ui, sans-serif',book:"'Cormorant Garamond', Georgia, serif"}[designStyle.body]
 const values={'--personal-font':"'"+fonts[type]+"', serif",'--reading':txtFont,'--surface':surface,'--foreground':darkPage?pale:dark,'--pop':pop,'--base':dark,'--bright':accessibleAccent(pick,dark,true),'--mist':pale,'--reading-size':({compact:'.93rem',original:'1rem',large:'1.16rem'})[size]}
 for(const [key,value] of Object.entries(values))body.style.setProperty(key,value)
 $('meta[name=theme-color]').content=getComputedStyle($('#review')).backgroundColor
 if($('.preferences'))refreshStudio()
}
function opts(k,list,renderLabel=v=>v){
 return Object.entries(list).map(([v,label])=>`<button data-pref="${k}" data-val="${v}" aria-pressed="${designStyle[k]===v}">${renderLabel(label,v)}</button>`).join('')
}
function paletteCard([name,dark,highlight,pale]){
 return `<i style="--a:${dark};--b:${highlight};--c:${pale}"></i><span>${name}</span>`
}
function fontCard(label,key){
 const font=key==='original'&&label==='Original'?'inherit':key==='system'?'system-ui':"'"+label+"', serif"
 return `<span style="font-family:${font}">${label}</span>`
}
function personalise(){
 const [slug,title,photo]=menu[currentIndex()]
 show('Personalise design',`<div class="studio">
 <div class="studioHead"><div class="kicker">Design ${two(currentIndex()+1)} · ${editions[currentIndex()]}</div>
 <h2>Personalise</h2></div>
 <div class="studioSample">${pic(photo)}<div><strong>${title}</strong><span>Jamal Faris · Abuja</span><b>View collection</b></div></div>
 <div class="studioTabs" role="group" aria-label="Styling options">${['Colours','Typography','Details'].map((label,i)=>`<button data-pane="${i}" aria-pressed="${i===0}">${label}</button>`).join('')}</div>
 <div class="studioBody">
 <section data-section="0">
 <h4>Appearance</h4><div class="prefGrid">${opts('scheme',schemes)}</div>
 <h4>Colour palette</h4><div class="prefGrid palettes">${opts('tone',colours,paletteCard)}</div>
 <div class="customRow"><label for="accentPicker"><input type="color" id="accentPicker">Custom accent</label><output id="code" for="accentPicker"></output><button class="under" data-pref="accent" data-val="original">Clear</button></div>
 </section>
 <section data-section="1" hidden>
 <h4>Heading font</h4><div class="prefGrid typefaces">${opts('type',fonts,fontCard)}</div>
 <h4>Body font</h4><div class="prefGrid typefaces">${opts('body',reading,fontCard)}</div>
 <h4>Reading size</h4><div class="prefGrid threeWays">${opts('size',sizes)}</div>
 </section>
 <section data-section="2" hidden>
 <h4>Button shape</h4><div class="prefGrid threeWays edgeChoices">${opts('edge',edges)}</div>
 <h4>Motion</h4><div class="prefGrid twoWays">${opts('motion',motions)}</div>
 <p class="studioHint">Reduced motion removes transitions and stops the campaign film from playing automatically.</p>
 <button data-act="share" class="sharePref">${icon('share')} Share this design</button>
 </section>
 <button data-act="applyAll" class="applyAll">Apply to all five designs</button>
 <span role="status" class="studioStatus"></span>
 </div>
 <div class="studioFoot"><button data-act="resetStyle">Reset</button><button data-act="share" aria-label="Share design">${icon('share')} Share</button><button class="btn" data-act="close">Done</button></div>
 </div>`,'drawer preferences')
 $('#accentPicker').oninput=e=>updateStyle('accent',e.target.value.slice(1))
 refreshStudio()
}
function refreshStudio(){
 $$('[data-pref]').forEach(b=>b.setAttribute('aria-pressed',designStyle[b.dataset.pref]===b.dataset.val))
 const custom=designStyle.accent!=='original'
 const picker=$('#accentPicker')
 const accent=custom?'#'+designStyle.accent:colours[designStyle.tone][2]
 if(picker.value!==accent)picker.value=accent
 $('#code').textContent=custom?accent.toUpperCase():'Auto'
 $('[data-pref=accent]').disabled=!custom
 $('.applyAll').textContent=sharedStyle?'✓ Applied to all five designs':'Apply to all five designs'
}
function studioPane(pane){
 $$('[data-pane]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pane===pane))
 $$('[data-section]').forEach(b=>b.hidden=b.dataset.section!==pane)
 $('.studioBody').scrollTop=0
}
function applyAll(){
 sharedStyle={...designStyle}
 for(const [id] of menu)storePrefs(id,designStyle)
 history.replaceState(null,'',styleUrl())
 refreshStudio()
 $('.studioStatus').textContent='All five designs updated'
}
function updateStyle(key,val){
 if(!key){designStyle={...nativeStyle};studioPane('0')}
 else{
  designStyle[key]=val
  if(key==='tone')designStyle.accent='original'
 }
 sharedStyle=null
 storePrefs(mode,designStyle)
 paint()
 history.replaceState(null,'',styleUrl())
 $('.studioStatus').textContent=key?'':'Original style restored'
}

function sharePortfolio(){
 const name=menu[currentIndex()][1]
 show('Share portfolio',`<div class="pad"><div class="kicker">Jamal Faris</div><h2>Share portfolio</h2>
 <p>Each link opens all five designs. Choose where your guest starts.</p>
 <div class="shareList">${[[name,styleUrl(),'Current design and styling'],['All five designs',location.origin+location.pathname,'Start with The House Edit']].map(([label,link,sub],i)=>`<section><h3>${label}</h3><small>${sub}</small>
 <input aria-label="${label} link" readonly id="url${i}" value="${link}">
 <div class="row"><button class="btn" data-copy="${i}">Copy link</button>${external('https://wa.me/?text='+encodeURIComponent('Jamal Faris — '+label+'\n'+link),'WhatsApp ↗')}</div></section>`).join('')}</div>
 <div role="status" id="copied"></div></div>`,'small')
}
async function copyLink(i){
 const input=$('#url'+i),status=$('#copied')
 try{await navigator.clipboard.writeText(input.value);status.textContent='Link copied'}
 catch{input.focus();input.select();status.textContent=document.execCommand('copy')?'Link copied':'Select and copy the link above'}
}

