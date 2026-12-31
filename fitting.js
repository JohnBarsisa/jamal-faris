// Pin coordinates use the same 4:5 frame as the model portrait.
// A pin is a reference to a garment in the posted look, not a separate SKU.
const outfits=[
 {id:7,photo:7,parts:[
  [68,47,'Cropped jacket','The jacket stops just above the waist. A small brooch catches the light against the pale fabric.'],
  [47,52,'White top','The scoop neck leaves a clean curve of white between the open edges of the jacket.'],
  [47,75,'Pencil skirt','A high waist and a narrow cut give the skirt a long, uninterrupted line.']
 ]},
 {id:69,photo:69,parts:[
  [54,38,'High-neck blouse','A ruffled panel frames the high neck. Full white sleeves gather at the wrists.'],
  [45,69,'Patterned skirt','A wide pink waistband leads into a flared skirt with a repeating white motif.']
 ]},
 {id:51,photo:52,parts:[
  [60,40,'Floral blazer','Deep blue lapels frame a fitted jacket. The floral pattern continues below the waist.'],
  [46,76,'Matching shorts','The shorts finish just below the blazer, with a narrow band of print at the hem.']
 ]},
 {id:76,photo:76,parts:[
  [44,34,'Ballard shirt','The open neck and soft white collar keep the shirt relaxed above the tartan trousers.'],
  [53,65,'Lio trousers','Bands of red cross a dark ground. The straight leg ends at the ankle, just above the white trainers.']
 ]},
 {id:63,photo:63,parts:[
  [64,40,'Suit jacket','A narrow notch lapel runs down to a lightly shaped waist. A fine check catches the light across the shoulders.'],
  [40,70,'Suit trousers','The trousers carry the check through to a straight hem. A dark belt marks the waist.']
 ]},
 {id:80,photo:80,parts:[
  [35,40,'Oak shirt','An open V at the neck and a generous sleeve give this bright white shirt a relaxed shape.'],
  [77,57,'Barden trousers','A large check in pale brown and grey runs across a light ground. The white shirt picks up the lightest stripe.']
 ]}
]
let outfitIndex=0,partIndex=0
function garmentThumb(item,j){
 const [x,y,title]=item.parts[j]
 return `<span class="garmentCrop" style="--px:${x}%;--py:${y}%">${pic(item.photo)}</span>`
}
function outfitStage(){
 return `<section id="outfits" aria-label="Shop the look"><div class="runwayControls">
 <div class="kicker">Shop the look</div>
 <div class="gender"><button data-category="0">Women</button><button data-category="3">Men</button></div>
 <div class="runwayNav"><button data-outfit="-1" aria-label="Previous outfit">${icon('left')}</button><span id="outfitNum"></span><button data-outfit="1" aria-label="Next outfit">${icon('right')}</button></div></div>
 <div class="stage"><div id="outfitIntro" aria-live="polite"></div><div id="model"></div><aside id="garments"></aside></div></section>`
}
function outfit(i,update=true){
 outfitIndex=(i+outfits.length)%outfits.length
 const item=outfits[outfitIndex],{id,photo,parts}=item,[name,category,copy]=pieces[id]
 if(update)history.replaceState(null,'',styleUrl())
 $('#outfitNum').textContent=two(outfitIndex+1)+' / '+two(outfits.length)
 $$('[data-category]').forEach(b=>b.setAttribute('aria-pressed',(outfitIndex<3)===(+b.dataset.category===0)))
 $('#outfitIntro').innerHTML=`<div class="sequence"><div class="kicker">${category} · ${editName(id)}</div><h1>${name.replace(' & ',' <em>&amp;</em> ')}</h1><p>${copy}</p><div class="instruction">Tap a + to explore each piece</div></div>
 <div class="outfitThumbs">${outfits.map((o,k)=>`<button data-pick="${k}" aria-label="Show ${pieces[o.id][0]}" aria-pressed="${outfitIndex===k}">${pic(o.photo)}</button>`).join('')}</div>`
 $('#model').innerHTML=`<div class="modelPhoto">${pic(photo,name+' by Jamal Faris')}${parts.map(([x,y,t],j)=>`<button class="pin" data-part="${j}" aria-label="Explore ${t}" style="left:${x}%;top:${y}%;--delay:${j*.22}s"><span aria-hidden="true"></span></button>`).join('')}</div>`
 $('#garments').innerHTML=`<div class="outfitTitle"><span class="kicker">In this look</span>${heart(id)}</div>
 <div class="pieceList">${parts.map(([x,y,t],j)=>`<button data-part="${j}" aria-label="Open ${t} details">${garmentThumb(item,j)}<span>${t}</span>${icon('diagonal')}</button>`).join('')}</div>
 <button class="btn wholeLook" data-look="${id}">View full look ${icon('right')}</button>`
}
function garment(j){
 const item=outfits[outfitIndex], {id,parts}=item
 partIndex=(j+parts.length)%parts.length
 const [x,y,title,copy]=parts[partIndex]
 show(title,`<div class="garmentDetails"><div class="pieceHeader kicker">${pieces[id][0]} · ${two(partIndex+1)} / ${two(parts.length)}</div>
 <button class="zoomPiece" data-act="zoomPiece" aria-label="Toggle full outfit" aria-pressed="false">${garmentThumb(item,partIndex)}<i>${icon('expand')}</i></button>
 <div class="drawPad"><div class="kicker">${pieces[id][1]} · ${editName(id)}</div>
 <h2>${title}</h2><p>${copy}</p>
 <div class="partBar"><button data-nextpart="-1" aria-label="Previous piece">${icon('left')}</button>
 ${parts.map(([, ,label],k)=>`<button data-part="${k}" title="${label}" aria-label="${label}" aria-pressed="${k===partIndex}">${garmentThumb(item,k)}</button>`).join('')}
 <button data-nextpart="1" aria-label="Next piece">${icon('right')}</button></div>
 <div class="partActions"><button class="btn" data-act="askPiece">Enquire about this piece</button>${heart(id)}</div>
 ${external(url+links[id],'View '+pieces[id][0]+' on Jamal Faris ↗')}
 <small>The house can confirm pricing and whether this piece is available separately.</small></div></div>`,'drawer garment')
}
function askPiece(){
 const o=outfits[outfitIndex]
 consultation(false,{id:o.id,label:o.parts[partIndex][2]})
}
function setupOutfits(){
 const initial=Number(new URLSearchParams(location.search).get('look'))
 outfit(Math.max(0,outfits.findIndex(o=>o.id===initial)),false)
 swipe($('#model'),d=>outfit(outfitIndex+d))
 for(const event of ['pointerover','pointerout','focusin','focusout']){
  $('#outfits').addEventListener(event,e=>{
   const part=e.target.closest('[data-part]')
   if(!part)return
   $$('#outfits [data-part="'+part.dataset.part+'"]').forEach(b=>b.classList.toggle('active',event==='pointerover'||event==='focusin'))
  })
 }
}

