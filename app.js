const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const url='https://jamalfaris.com',ig='https://www.instagram.com/jamalfarisofficial/',press='https://thenationonlineng.net/jamal-faris-fashion-business-brunch-champions-womens-achievements/'
const menu=[
 ['couture','The House Edit',31,'Collection stories'],
 ['album','The Wedding Album',19,'Wedding portraits & pairings'],
 ['archive','The Index',51,'Searchable lookbook'],
 ['motion','In Motion',79,'Campaign cinema'],
 ['salon','The Fitting Room',7,'Shop the look & tailoring studies']
]
const pieces={
 31:['Firdausi','Womenswear','The aqua and bronze print runs from the bodice into the full sleeves. Deep gathers pull the volume back in at the cuff.',32],
 33:['Inaya','Womenswear','Wide sleeves repeat the flare of the trouser leg. Small flashes of amber break up the deep green print.',34],
 35:['Liana','Womenswear','A geometric print changes direction across the cape, giving the shoulder a crisp outline.',36],
 37:['Malika','Womenswear','A fitted waist releases into a long mint skirt. The light catches each fold as the skirt moves.',38],
 39:['Tima Piece','Womenswear','A flared peplum sits over a long, straight skirt. The soft pink keeps the eye on the shape of the waist.',40],
 41:['Amal','Womenswear','A gathered white blouse with a soft, high neck sits above a dark teal waistline.',42],
 43:['Ayman Kaftan','Menswear','A close round collar and a single line down the front give the ivory kaftan its long, unbroken shape.',44],
 45:['Bilal Babanriga','Menswear','A long panel of tonal embroidery draws the eye down the centre. Broad folds fall away from the shoulder.',46],
 47:['Boaz Babanriga','Menswear','Pale embroidery catches the light against a white ground. A broad outer layer frames the central panel.',48],
 49:['Jafar Kaftan','Menswear','A small dark pin punctuates a white tunic, worn with narrow trousers and dark shoes.',50],
 51:['Leyla','Womenswear','A long blazer in midnight floral print meets matching shorts. The lapel cuts a clean line through the pattern.',52],
 53:['Maaz Babanriga','Menswear','The folded sleeves form a broad horizontal line against the fine vertical embroidery of the chest.',54],
 55:['Omar Kaftan','Menswear','A slim placket and a discreet pocket keep this all-black kaftan spare. Look closely at the detailing on the sleeve.',56],
 57:['Elroy Kaftan','Menswear','A bright red short-sleeved tunic and matching trousers put the focus on a single colour.',58],
 59:['Blaiiz Suit','Menswear','A single-breasted navy jacket, white collar and striped tie make a study in proportion.',60],
 61:['Carlo Suit','Menswear','Narrow pinstripes turn diagonally across the peaked lapels of a double-breasted jacket.',62],
 63:['Nael Suit','Menswear','A burgundy tie sets off the dark cloth of a slim suit. The trousers fall straight to the shoe.',64],
 65:['TTT Suit','Menswear','The blue jacket opens to reveal matching braces over a patterned white shirt.',66],
 7:['Nubia','Womenswear','A pale cropped jacket breaks at the waist above a dark pencil skirt.',8],
 11:['Shirls','Womenswear','A dark teal top picks up the ground colour of a floral skirt. A white jacket brightens the pairing.',12],
 69:['Varna','Womenswear','Soft white sleeves sit above a patterned skirt. The fine detailing at the waist ties the two pieces together.',70],
 71:['Opal','Womenswear','A sleeveless high neckline and a slit at the knee give this deep green dress its distinctive silhouette.'],
 72:['Vendela','Womenswear','The light plays across the folds at the waist of a long-sleeved pink dress.',73],
 74:['Zoya','Womenswear','A sheer upper panel meets a white fitted bodice, finished with a neat row of gold buttons.',75],
 67:['Zafar Kaftan','Menswear','A black kaftan with a close collar, worn with a patterned cap and dark glasses.',68],
 76:['Ballard & Lio','Menswear','The white Ballard shirt leaves room for the tartan of the Lio trousers to take centre stage.',77],
 78:['Classy Burhan','Menswear','A warm checked shirt worn over pale trousers with the ankle left clear.'],
 79:['Nash & Drew','Menswear','The open collar of the Nash silk shirt and the drape of Drew wool trousers set the pace for a slow afternoon.'],
 80:['Oak & Barden','Menswear','A short-sleeved white Oak shirt meets the broad plaid of Barden trousers.'],
 81:['Zaki & Odel','Menswear','A white Zaki shirt offsets the fine stripes running down the Odel trousers.'],
 82:['Tate & Noor','Menswear','Two pale looks share a frame. Small changes in pattern and proportion distinguish the silhouettes.'],
 19:['The wedding portrait','Ceremony','Against a warm ochre ground, a sheer train spreads across the floor beside the soft folds of an ivory babanriga.',17],
 16:['Veil in gold','Ceremony','Gold borders trace the edge of a long veil. The same warm tones reappear in the sleeves.'],
 18:['The groom','Ceremony','Coral beads sit over the embroidered front of a pale gold ensemble.'],
 15:['After dark','Ceremony','A black dinner jacket and a softly shimmering gown share the evening light.'],
 21:['Ivory on ochre','Ceremony','A seated portrait reveals the volume in the sleeves and the generous fall of a white robe.'],
 13:['A silver accent','Ceremony','Layers of white and silver frame the embroidery at the neckline.'],
 14:['Garden portrait','Ceremony','A wide, off-the-shoulder neckline tops a floor-length black gown.']
}
const edits=[
 ['Fatima × Jamal Faris',[31,33,35,37,39]],
 ['JFSS22',[45,51,43,41,47,49,53,55,57,7,11]],
 ['Formalwear',[61,72,59,69,65,71,63,74]],
 ['Ceremony',[19,16,18,15,21,13,14]],
 ['Casualwear',[79,80,76,78,81,82]],['Kaftans',[67,43,49,55,57]]
]
const ids=[31,61,19,51,45,37,79,69,16,43,33,72,...new Set(edits.flatMap(e=>e[1]))].filter((n,i,a)=>a.indexOf(n)==i)
const editName=id=>edits.find(g=>g[1].includes(id))[0]
let saved=[]
try{saved=JSON.parse(localStorage.getItem('jf-looks')||'[]').filter(n=>pieces[n])}catch{}
const modal=$('#modal'), app=$('#app'), reduced=matchMedia('(prefers-reduced-motion: reduce)')
const glyphs={
 heart:'<path d="M12 21 3.5 12.5C-2 6.5 6 0 12 6.4 18 0 26 6.5 20.5 12.5Z"/>',
 grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
 menu:'<path d="M1 8H23M1 16H23"/>', close:'<path d="M4 4L20 20M4 20L20 4"/>',
 play:'<path fill="currentColor" d="m8 5 11 7-11 7Z"/>',pause:'<path stroke-width="4" d="M8 5v14M16 5v14"/>',
 mute:'<path d="M3 9H7L13 4V20L7 15H3ZM17 10l5 5M17 15l5-5"/>',sound:'<path d="M3 9H7L13 4V20L7 15H3ZM16 8q4 4 0 8M19 5q7 7 0 14"/>',
 zoom:'<circle cx="10" cy="10" r="7"/><path d="M15 15L22 22M6 10H14M10 6V14"/>',
 expand:'<path d="M3 9V3H9M15 3H21V9M3 15V21H9M15 21H21V15"/>'
}
const icon=n=>`<svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.5" aria-hidden="true">${glyphs[n]}</svg>`
const pic=(i,alt='',lazy=false)=>`<img src="media/${i}.webp" alt="${alt}" ${lazy?'loading="lazy"':''} draggable="false">`
const external=(u,t,c='under')=>`<a class="${c}" href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`
const mark='<img class="brand" src="media/wordmark.png" alt="Jamal Faris">'
const heart=n=>`<button class="heart" data-save="${n}" aria-label="Save ${pieces[n][0]}" aria-pressed="${saved.includes(n)}">${icon('heart')}</button>`
const tile=(i,sub=pieces[i][1],lazy=true)=>`<article class="tile"><button data-look="${i}" class="openLook"><span class="crop">${pic(i,pieces[i][0],lazy)}${pieces[i][3]?pic(pieces[i][3],'',true):''}</span><strong>${pieces[i][0]}</strong><small>${sub}</small></button>${heart(i)}</article>`
const group=(arr,cls='')=>`<div class="tiles ${cls}">${arr.map(i=>tile(i)).join('')}</div>`
let mode,navs,slide,album,selection,tailor,viewing,context=[],timer,returnTo,wasPlaying=false
const savedBtn=()=>`<button class="savedLink" aria-label="Saved looks" data-act="saved">${icon('heart')}<span>${saved.length||''}</span></button>`
const switcher=`<button data-act="choose" class="switch" aria-label="Switch concepts">${icon('grid')}<span>Concepts</span></button>`
const consult=`<button class="under" data-act="consult">Book a consultation</button>`
const navLink=([label,target])=>`<button data-act="${target}">${label}</button>`
function header(){
 return `<header><button aria-label="Home" data-act="top">${mode==='album'?'<img class="seal" alt="Jamal Faris" src="media/seal.png">':mark}</button>
 <nav>${navs.map(navLink).join('')}</nav><div class="actions">${consult}${savedBtn()}<button data-act="mobile" aria-label="Menu" class="burger">${icon('menu')}</button></div></header>`
}
function footer(){
 return `<footer><div>${mark}<p>5 Richard Clapperton Street<br>Asokoro, Abuja, Nigeria</p></div><div><button data-act="house">The house</button>${external(ig,'Instagram','')}${external(url,'Official store','')}</div><div><a href="mailto:info@jamalfaris.com">info@jamalfaris.com</a><a href="tel:+2347068017038">+234 706 801 7038</a>${consult}</div><div>${switcher}<button data-act="top">Back to top</button></div><small>Independent portfolio concepts · Photography and film courtesy of the Jamal Faris website</small></footer>`
}
function story(){
 return `<section class="story reveal">${pic(30,'Jamal Faris campaign group portrait',true)}<div><span class="kicker">Asokoro, Abuja · Est. 2018</span><h2>The house</h2><p>From the broad folds of a babanriga to the narrow lapel of a suit, Jamal Faris explores the many shapes of Nigerian formal dress.</p><button class="under" data-act="house">Read the story</button></div></section>`
}
function show(title,content,klass=''){
 if(!modal.open){wasPlaying=$('#campaign')&&!$('#campaign').paused;if(wasPlaying)$('#campaign').pause()}
 modal.className=klass
 modal.innerHTML=`<h2 class="sr" id="modal-title">${title}</h2><button class="close" data-act="close" aria-label="Close">${icon('close')}</button>${content}`
 if(!modal.open)modal.showModal()
 document.body.classList.add('locked')
 modal.scrollTop=0;$('.close').focus({preventScroll:true})
}
function close(){
 modal.close();modal.innerHTML='';modal.className='';document.body.classList.remove('locked')
 if(wasPlaying&&$('#campaign')&&!reduceMotion())$('#campaign').play().catch(()=>{})
 wasPlaying=false
}
modal.oncancel=e=>{e.preventDefault();close()}
modal.addEventListener('click',e=>{if(e.target===modal&&(e.clientX<modal.getBoundingClientRect().left||e.clientX>modal.getBoundingClientRect().right||e.clientY<modal.getBoundingClientRect().top||e.clientY>modal.getBoundingClientRect().bottom))close()})
function notify(t){clearTimeout(timer);$('#notice').textContent=t;$('#notice').classList.add('on');timer=setTimeout(()=>$('#notice').classList.remove('on'),2100)}
function save(n){
 let added=!saved.includes(n)
 saved=added?[...saved,n]:saved.filter(i=>i!==n)
 try{localStorage.setItem('jf-looks',JSON.stringify(saved))}catch{}
 $$(`[data-save="${n}"]`).forEach(b=>b.setAttribute('aria-pressed',added))
 $$('.savedLink span').forEach(b=>b.textContent=saved.length||'')
 if(modal.matches('.saved'))savedList()
 else if(!modal.open)notify(added?'Look saved':'Look removed')
}
function savedList(){
 show('Saved looks',`<div class="pad"><div class="kicker">Your selection</div><h2>Saved looks (${saved.length})</h2>${saved.length?`<p>These looks will be included in your consultation draft.</p>${consult}${group(saved,'three')}`:`<p>Tap the heart on a look to keep it here across all five portfolios.</p><button class="btn" data-act="collections">Browse collections</button>`}</div>`,'saved')
}
function look(n,arr,back){
 viewing=n;context=arr?.includes(n)?arr:ids;returnTo=back
 const [name,cat,copy,second]=pieces[n],isIg=links[n].startsWith('https')
 show(name,`<div class="detail"><button data-act="zoom" aria-label="Zoom photograph" class="zoom">${pic(n,name)}<i>${icon('zoom')}</i></button>
 <div class="details">${back?`<button class="under" data-act="${back}">Back to ${back==='saved'?'saved looks':'collection'}</button>`:''}<div class="kicker">${editName(n)}</div><h2>${name}</h2><p>${copy}</p>
 ${second?`<div class="angles">${[n,second].map((i,j)=>`<button data-angle="${i}" aria-pressed="${!j}" aria-label="View photo ${j+1}">${pic(i)}</button>`).join('')}</div>`:''}
 <div class="row">${heart(n)}<button data-act="consult" class="btn">Enquire about this look</button></div>
 ${external(isIg?links[n]:url+links[n],isIg?'Original Instagram post':'View on Jamal Faris')}
 ${context.length>1?`<div class="row pager"><button data-step="-1">Previous</button><span>${context.indexOf(n)+1} / ${context.length}</span><button data-step="1">Next</button></div>`:''}</div></div>`,'detailModal')
}
let currentEdit=0
function collection(i=0){
 currentEdit=i
 show('Collections',`<div class="pad"><div class="kicker">Collections</div><h2>${edits[i][0]}</h2><div class="filters">${edits.map(([name],j)=>`<button data-edit="${j}" aria-pressed="${i===j}">${name}</button>`).join('')}</div>${group(edits[i][1],'three')}</div>`,'collection')
}
function house(){
 show('The house',`<div class="detail"><div class="portrait">${pic(30,'Jamal Faris campaign')}</div><div class="details"><div class="kicker">Abuja, Nigeria</div><h2>The house</h2><p>Jamal Faris opened in 2018. Based in Asokoro, the fashion house brings Nigerian dress traditions into conversation with contemporary tailoring and works with production partners in Italy.</p><p>The JFSS22 collection places the floral Leyla suit alongside embroidered babanrigas and kaftans. Fatima × Jamal Faris takes a different approach, building five womenswear looks around pattern and volume.</p><p>In 2024 the house hosted a business brunch for women. Head designer Ojoma Abu described the gathering as a place for women to meet and share their achievements.</p><div class="row">${external(url+'/pages/about-us','About Jamal Faris')}${external(press,'The Nation, June 2024')}</div>${consult}</div></div>`)
}
function consultation(pair=false,reference=null){
 const fav=[...new Set([...(reference?[reference.id]:pair?selection:modal.matches('.detailModal')?[viewing]:[]),...saved])]
 const ref=n=>pieces[n][0]+(n===reference?.id?' — '+reference.label:'')
 let wedding=mode==='album'||pair||fav.some(i=>pieces[i][1]==='Ceremony')
 show('Consultation',`<div class="pad"><div class="kicker">Jamal Faris · Asokoro</div><h2>Consultation</h2><p>Choose a visit to the Abuja studio or a virtual meeting. Prepare an email with your references or use the house’s booking page.</p>
 <form id="enquiry"><div class="row"><label>Occasion<select name="occasion"><option ${wedding?'selected':''}>Wedding</option><option ${!wedding?'selected':''}>Regular</option></select></label><label>Meeting<select name="meeting"><option>In person</option><option>Virtual</option></select></label></div>
 ${fav.length?`<p>Reference looks</p><div class="checks">${fav.map(n=>`<label><input type="checkbox" checked name="looks" value="${ref(n)}">${ref(n)}</label>`).join('')}</div>`:''}
 <label>Notes for the studio<textarea placeholder="Event date, colours or questions…" name="notes" maxlength="700"></textarea></label>
 <a id="draft" class="btn">Open email draft</a>${external(url+'/pages/consultation_page','Official booking page')}</form><p class="fine">Availability and fees are confirmed by Jamal Faris. No request is sent from this preview.</p><a href="tel:+2347068017038">+234 706 801 7038</a></div>`,'small')
 const form=$('#enquiry')
 function draft(){const d=new FormData(form),looks=d.getAll('looks').join(', ')
 $('#draft').href='mailto:info@jamalfaris.com?subject='+encodeURIComponent(d.get('occasion')+' consultation enquiry')+'&body='+encodeURIComponent(`Hello Jamal Faris,\n\nI would like to arrange a ${d.get('occasion').toLowerCase()} consultation. My preferred format is ${d.get('meeting').toLowerCase()}.\n${looks?'Reference looks: '+looks+'\n':''}${d.get('notes')}\n\nPlease let me know your availability and fees.\nThank you.`)}
 form.oninput=draft;draft()
}
const slides=[
 ['The collaboration','<em>Fatima</em> <span>×</span><br>Jamal Faris',31,0,'Five expressions of print and proportion.'],
 ['The signature collection','<em>JFSS22</em>',45,1,'Babanrigas, kaftans and a floral suit.'],
 ['The wedding edit','<em>In</em> <span>good</span><br>company',19,3,'Wedding portraits from the house.'],
 ['The tailoring edit','<em>Formal</em><br>dress',61,2,'Sharp shoulders and clean lines.']
]
function slideTo(i){
 slide=i
 const [k,title,p,e,subtitle]=slides[i]
 $('#cover').innerHTML=`<div class="coverPic">${pic(p,pieces[p][0])}</div><div class="headline"><div class="kicker gold">${k}</div><h1>${title}</h1><div class="row"><button data-edit="${e}" class="btn light">Explore collection</button><button data-act="film" class="filmBtn"><b>${icon('play')}</b>Play film</button></div></div>`
 $$('.thumbs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===slide))
 $('#number').textContent='0'+(i+1);$('#track').style.width=(i+1)*25+'%'
 $('#caption').textContent=pieces[p][0]
}
function couture(){
 navs=[['Collections','collections'],['Shop the look','shopLook'],['The house','house'],['Journal','journal']]
 app.innerHTML=`<div class="landing">${header()}<div id="cover" aria-live="polite"></div>
 <div class="lower"><button class="progress" data-act="nextSlide" aria-label="Next collection"><span id="number"></span><i><b id="track"></b></i>04</button>
 <div class="thumbs"><span id="caption"></span>${slides.map((s,i)=>`<button data-slide="${i}" aria-label="${edits[s[3]][0]}">${pic(s[2])}</button>`).join('')}</div></div></div>
 <section class="pad featured reveal"><div class="kicker">From the archive</div><div class="row heading"><h2>House signatures</h2><button data-act="collections" class="under">All collections</button></div>
 <div class="tiles three">${[45,51,37].map(n=>tile(n,editName(n))).join('')}</div></section>
 ${story()}<section class="pad journal reveal" id="journal"><div class="kicker">Journal</div><h2>In the frame</h2>
 <div class="tiles three">${[[19,'Wedding portraits','weddings'],[29,'The casualwear film','film'],[28,'Inside JFSS22','jfss']].map(([n,t,a])=>`<button data-act="${a}"><div class="crop">${pic(n,t,true)}</div><h3>${t}</h3></button>`).join('')}</div></section>${footer()}`
 slideTo(0);swipe($('.landing'),d=>slideTo((slide+d+4)%4))
}
const albumIds=[19,16,18,15,17,21]
const memories=[['The wedding portrait','Two silhouettes drawn together in ivory.'],['Under the veil','A gold border frames the face.'],['The groom','A strand of coral against pale embroidery.'],['Evening light','A dinner jacket meets a shimmering gown.'],['In the garden','Walking side by side in white.'],['A quiet moment','An ivory robe settles into soft folds.']]
function turn(i){
 album=(i+albumIds.length)%albumIds.length
 const [title,copy]=memories[album]
 $('#albumPhoto').innerHTML=`<button class="print" data-look="${albumIds[album]===17?19:albumIds[album]}" aria-label="Open portrait">${pic(albumIds[album],title)}<em>${title}</em></button>`
 $('#page').textContent=`${album+1} / ${albumIds.length}`
 $('#albumCopy').textContent=copy
}
const options=[[16,14,31,69,37,72],[18,21,13,61,45,59]]
function pair(side){
 let i=selection[side]
 $('#pair'+side).innerHTML=`<button class="crop" data-look="${i}">${pic(i,pieces[i][0])}</button><h3>${pieces[i][0]}</h3><div class="pairThumbs">${options[side].map(n=>`<button data-pair="${side}-${n}" aria-pressed="${n===i}">${pic(n,pieces[n][0],true)}</button>`).join('')}</div>`
}
function albumPage(){
 navs=[['Portraits','portraits'],['Pair looks','pairings'],['The house','house']]
 app.innerHTML=`${header()}<section class="albumCover" id="portraits"><div class="albumIntro"><div class="kicker">Jamal Faris · Ceremony</div><h1>The Wedding<br><em>Album</em></h1><p id="albumCopy" aria-live="polite"></p><div class="row pager"><button data-turn="-1">Previous</button><span id="page"></span><button data-turn="1">Next portrait</button></div></div><div id="albumPhoto"></div></section>
 <section id="pairings" class="pad reveal"><div class="kicker">Occasionwear</div><h2>Side by <em>side</em></h2><p>Choose a portrait on each side to compose a pairing for the studio.</p><div class="duo"><div id="pair0"></div><div id="pair1"></div></div><button class="btn" data-act="pairConsult">Enquire about this pairing</button></section>${story()}${footer()}`
 selection=[16,18];pair(0);pair(1);turn(0);swipe($('#albumPhoto'),d=>turn(album+d))
}
let filter,query,layout
function results(){
 let list=ids.filter(n=>(filter==='All'||filter===pieces[n][1]||filter===editName(n))&&[pieces[n][0],pieces[n][1],editName(n),pieces[n][2]].join(' ').toLowerCase().includes(query))
 $('#total').textContent=`${list.length} ${list.length===1?'look':'looks'}`
 $$('#tools button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter||b.dataset.layout===layout))
 $('#results').className='tiles '+layout
 $('#results').innerHTML=list.length?list.map(n=>tile(n,editName(n))).join(''):'<div class="empty"><h3>No matching looks</h3><button data-act="clear" class="under">Clear search and filters</button></div>'
}
function archive(){
 filter='All';query='';layout='grid'
 navs=[['Collections','collections'],['The house','house']]
 app.innerHTML=`${header()}<section class="index"><div class="indexTitle"><h1>The Index</h1><div><div class="kicker">Jamal Faris / Abuja</div><h3 id="total" aria-live="polite"></h3></div></div>
 <div id="tools"><div class="filters">${['All','Womenswear','Menswear','Ceremony','JFSS22'].map(s=>`<button data-filter="${s}">${s}</button>`).join('')}</div><div class="row"><input type="search" placeholder="Search looks" aria-label="Search looks" id="search"><button data-layout="grid">Grid</button><button data-layout="list">List</button></div></div>
 <div id="results"></div></section>${footer()}`
 results();$('#search').oninput=e=>{query=e.target.value.trim().toLowerCase();results()}
}
const videoSrc='media/jamal-faris.mp4'
function motion(){
 navs=[['Film','cinema'],['The looks','cast'],['The house','house']]
 app.innerHTML=`<section class="cinema" id="cinema"><video muted playsinline loop preload="metadata" id="campaign" poster="media/79.webp" src="${videoSrc}#t=5"></video>${header()}
 <div class="cinCopy"><div class="kicker">Jamal Faris presents</div><h1>In Motion</h1><button data-act="cast" class="under">Explore casualwear</button></div>
 <div class="transport"><button data-act="play" aria-label="Play film">${icon('play')}</button><span id="time">0:00</span><input aria-label="Seek film" type="range" value="0" min="0" max="30" step=".05" id="seek"><span>0:30</span><button data-act="sound" aria-label="Unmute">${icon('mute')}</button><button data-act="expand" aria-label="Fullscreen">${icon('expand')}</button></div></section>
 <section class="pad strip" id="cast"><div class="kicker">The casualwear edit</div><div class="row heading"><h2>Off duty</h2><div class="row"><button data-strip="-1">Previous</button><button data-strip="1">Next</button></div></div>${group([79,80,81,76,78,82],'filmstrip')}</section>${story()}${footer()}`
 const v=$('#campaign')
 v.onloadeddata=()=>v.removeAttribute('poster')
 v.ontimeupdate=()=>{if(!v.isConnected)return;$('#time').textContent='0:'+String(Math.floor(v.currentTime)).padStart(2,'0'); $('#seek').value=v.currentTime}
 v.onloadedmetadata=()=>{if(v.isConnected)$('#seek').max=v.duration}
 $('#seek').oninput=e=>v.currentTime=Number(e.target.value)
 v.onplay=v.onpause=()=>{const b=$('[data-act="play"]');if(!b||!v.isConnected)return;b.innerHTML=icon(v.paused?'play':'pause');b.setAttribute('aria-label',v.paused?'Play film':'Pause film')}
 if(!reduceMotion())v.play().catch(()=>{})
}
const studies=[
 [61,[[47,36,'Peak lapel','The point rises towards the shoulder, turning the pinstripes across the chest.'],[75,45,'Pocket square','A slim white fold picks out the white of the shirt.'],[47,71,'Double-breasted cut','An overlapping front gives this jacket its broad silhouette.']]],
 [31,[[51,47,'Neckline','A bronze panel follows the round neck down the bodice.'],[17,58,'Gathered sleeve','Closely spaced gathers give the shoulder its volume.'],[61,85,'Print','Bronze outlines divide the pale blue ground.']]],
 [45,[[37,50,'Embroidery','The dark vertical motif continues below the neck.'],[71,48,'Outer robe','The outer layer projects beyond the shoulder.']]],
 [51,[[47,40,'Lapel','The diagonal edge interrupts the floral print.'],[64,64,'Print','Warm blooms sit on a deep teal ground.']]]
]
function study(i,point=0){
 tailor=i;const [n,p]=studies[i]
 if(!point||!$('#studyImage img')||$('#studyImage img').getAttribute('src')!==`media/${n}.webp`)$('#studyImage').innerHTML=`${pic(n,pieces[n][0])}${p.map(([x,y,t],j)=>`<button style="left:${x}%;top:${y}%" data-point="${j}" aria-label="${t}">+</button>`).join('')}`
 $$('#studyImage button').forEach((b,j)=>b.setAttribute('aria-pressed',point===j))
 $('#notes').innerHTML=`<div class="kicker gold">Tailoring details</div><h2>${pieces[n][0]}</h2><div class="swatches">${studies.map(([id],j)=>`<button aria-pressed="${i===j}" data-study="${j}" aria-label="${pieces[id][0]}">${pic(id)}</button>`).join('')}</div><div class="annotation" aria-live="polite"><h3>${p[point][2]}</h3><p>${p[point][3]}</p></div><div class="row"><button data-look="${n}" class="btn">View both angles</button>${heart(n)}</div>`
}
function salon(){
 navs=[['Shop the look','outfits'],['Tailoring','studies'],['Find a look','finder'],['The house','house']]
 app.innerHTML=`${header()}${outfitStage()}<section id="studies"><div id="studyImage"></div><div id="notes"></div></section>
 <section class="pad" id="finder"><div class="kicker">Studio selections</div><h2>Dress for the occasion</h2><div class="filters">${['Wedding','Dinner','Work','Weekend'].map((t,i)=>`<button data-find="${i}">${t}</button>`).join('')}</div><div id="choices"></div>${consult}</section>${story()}${footer()}`
 setupOutfits();study(0);findLooks(0)
}
function findLooks(i){
 $$('[data-find]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('#choices').innerHTML=group([[16,45,37],[61,72,14],[7,59,11],[79,80,76]][i],'three')
}
function swipe(el,fn){
 let x,y
 el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
 el.addEventListener('touchend',e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>55&&Math.abs(y-e.changedTouches[0].clientY)<50)fn(Math.sign(dx))},{passive:true})
}
function choose(){
 show('Choose a portfolio',`<div class="pad"><div class="kicker">Jamal Faris</div><h2>Five portfolios</h2><div class="directions">${menu.map(([slug,title,n,sub])=>`<a href="#${slug}" ${mode===slug?'aria-current="page"':''}>${pic(n)}<strong>${title}</strong><small>${sub}</small></a>`).join('')}</div></div>`,'chooser')
}
function go(id){
 close()
 if(id==='top')window.scrollTo({top:0,behavior:reduceMotion()?'instant':'smooth'})
 else document.getElementById(id)?.scrollIntoView({behavior:reduceMotion()?'instant':'smooth'})
}
function step(d){look(context[(context.indexOf(viewing)+d+context.length)%context.length],context,returnTo)}
function play(){let v=$('#campaign');v.paused?v.play().catch(()=>actions.film()):v.pause()}
const actions={
 share:sharePortfolio,personalise,resetStyle:()=>updateStyle(),applyAll,shopLook:()=>{location.hash='salon'},
 zoomPiece:()=>{const button=$('.zoomPiece');button.setAttribute('aria-pressed',button.getAttribute('aria-pressed')!=='true')},
 askPiece,
 close,choose,house,collections:()=>collection(),saved:savedList,consult:()=>consultation(),pairConsult:()=>consultation(true),
 mobile:()=>show('Menu',`<div class="pad mobileNav">${navs.map(navLink).join('')}${consult}<button data-act="saved">Saved looks</button>${switcher}</div>`,'small'),
 film:()=>show('Jamal Faris campaign film',`<video controls autoplay playsinline src="${videoSrc}"></video>`,'movie'),
 nextSlide:()=>slideTo((slide+1)%4),weddings:()=>collection(3),jfss:()=>collection(1),
 backEdit:()=>collection(currentEdit),
 zoom:()=>$('.zoom').classList.toggle('magnify'),
 clear:()=>{query='';$('#search').value='';filter='All';results()},
 play,sound:()=>{let v=$('#campaign');v.muted=!v.muted;let b=$('[data-act=sound]');b.innerHTML=icon(v.muted?'mute':'sound');b.setAttribute('aria-label',v.muted?'Unmute':'Mute')},
 expand:()=>{let v=$('#campaign');if(v.requestFullscreen){v.controls=true;v.onfullscreenchange=()=>v.controls=!!document.fullscreenElement;v.requestFullscreen().catch(()=>{v.controls=false;actions.film()})}else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else actions.film()}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('a,button')
 if(!b)return
 if(b.matches('.directions a')){e.preventDefault();close();if(b.hash==='#'+mode)go('top');else location.hash=b.hash;return}
 const d=b.dataset
 if(d.design)return movePortfolio(+d.design)
 if(d.pane)return studioPane(d.pane)
 if(d.pref)return updateStyle(d.pref,d.val)
 if(d.copy)return copyLink(+d.copy)
 if(d.outfit)return outfit(outfitIndex+Number(d.outfit))
 if(d.category)return outfit(+d.category)
 if(d.pick)return outfit(+d.pick)
 if(d.part)return garment(+d.part)
 if(d.nextpart)return garment(partIndex+Number(d.nextpart))
 if(d.act)return actions[d.act]?actions[d.act]():go(d.act)
 if(d.save)return save(+d.save)
 if(d.look){
  const grid=b.closest('.tiles'),bk=modal.matches('.collection')?'backEdit':modal.matches('.saved')?'saved':null
  let list=grid?Array.from(grid.querySelectorAll('[data-look]'),a=>+a.dataset.look):b.closest('#outfits')?outfits.map(o=>o.id):mode==='salon'?studies.map(s=>s[0]):edits[3][1]
  look(+d.look,list,bk)
  if(b.closest('#albumPhoto')&&albumIds[album]===17)$('[data-angle="17"]').click()
 }
 if(d.angle){$('.zoom img').src=`media/${d.angle}.webp`;$('.zoom').classList.remove('magnify');$$('[data-angle]').forEach(t=>t.setAttribute('aria-pressed',b===t))}
 if(d.step)step(+d.step)
 if(d.edit)collection(+d.edit)
 if(d.slide)slideTo(+d.slide)
 if(d.turn)turn(+d.turn)
 if(d.pair){const [s,n]=d.pair.split('-').map(Number);selection[s]=n;pair(s)}
 if(d.filter){filter=d.filter;results()}
 if(d.layout){layout=d.layout;results()}
 if(d.strip){const rail=$('.filmstrip');let pos=rail.scrollLeft+Number(d.strip)*($('.filmstrip article').offsetWidth+24);if(pos<0)pos=rail.scrollWidth;else if(d.strip==='1'&&rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2)pos=0;rail.scrollTo({left:pos,behavior:reduceMotion()?'instant':'smooth'})}
 if(d.point)study(tailor,+d.point)
 if(d.study)study(+d.study)
 if(d.find)findLooks(+d.find)
})
document.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.matches('input,textarea,select'))return
 const d=e.key==='ArrowLeft'?-1:1
 if(e.altKey||e.metaKey||e.ctrlKey)return
 if(modal.open){if(modal.matches('.detailModal'))step(d);if(modal.matches('.garment'))garment(partIndex+d);return}
 if(e.target.closest('#review')||e.shiftKey){e.preventDefault();movePortfolio(d);return}
 if(mode==='salon'&&scrollY<$('#outfits').offsetHeight*.7)outfit(outfitIndex+d)
 if(scrollY<innerHeight*.6){if(mode==='couture')slideTo((slide+d+4)%4);if(mode==='album')turn(d)}
})
document.addEventListener('pointermove',e=>{
 const z=e.target.closest('.zoom')
 if(z&&e.pointerType==='mouse'){let r=z.getBoundingClientRect();z.style.setProperty('--origin',`${(e.clientX-r.x)/r.width*100}% ${(e.clientY-r.y)/r.height*100}%`)}
})
const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}}))
function render(){
 close();observer.disconnect()
 let idx=Math.max(0,menu.findIndex(m=>m[0]===location.hash.slice(1)))
 const prior=currentIndex()
 mode=menu[idx][0];document.body.className=mode
 syncBar(idx);loadStyle()
 if(prior!==-1&&prior!==idx&&!reduceMotion()){
  const direction=(idx-prior+5)%5<=2?1:-1
  app.animate([{opacity:.38,transform:'translateX('+(direction*16)+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:390,easing:'cubic-bezier(.2,.7,.2,1)'})
 }

 document.title=`Jamal Faris — ${menu[idx][1]}`
 ;[couture,albumPage,archive,motion,salon][idx]()
 if(prior!==-1&&prior!==idx)history.replaceState(null,'',styleUrl())
 $$('.reveal').forEach(n=>observer.observe(n))
 window.scrollTo({top:0,behavior:'instant'})
}
window.addEventListener('hashchange',render)
history.scrollRestoration='manual'
render()
