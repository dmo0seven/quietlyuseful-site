'use strict';
const el=id=>document.getElementById(id), all=s=>Array.from(document.querySelectorAll(s));
function nav(open){
 el('menu').setAttribute('aria-expanded',String(open));el('links').classList.toggle('open',open)
}
el('menu').onclick=e=>{const open=!el('links').classList.contains('open');nav(open);if(open&&e.detail===0)el('links').firstElementChild.focus()};
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))nav(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('#menu,#links'))nav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&el('links').classList.contains('open')){nav(false);el('menu').focus()}});
const dialog=document.querySelector('dialog');
all('[data-zoom]').forEach(button=>button.onclick=()=>{
 const source=button.querySelector('img');el('full').src=source.src;el('full').alt=source.alt;dialog.showModal()
});
el('enlarge').onclick=()=>document.querySelector('.big').click();
dialog.onclick=e=>{if(e.target!==el('full'))dialog.close()};
function switcher(selector,update){
 const buttons=all(selector+' button');
 buttons.forEach((button,i)=>button.onclick=()=>{
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));update(i)
 });
}
function imageAt(id,name,alt){
 const target=el(id);target.src='assets/'+name+'.webp';target.alt=alt;target.classList.remove('fade');void target.offsetWidth;target.classList.add('fade')
}
const opening=all('.phones .main,.phones .left,.phones .right').map(b=>[b.querySelector('img').src,b.querySelector('img').alt,b.getAttribute('aria-label')]);
function showPhone(i){
 const [src,alt,label]=opening[[1,0,2][i]];
 el('home').src=src;el('home').alt=alt;el('home').parentElement.setAttribute('aria-label',label)
}
switcher('.mobile-views',showPhone);
matchMedia('(max-width:620px)').addEventListener('change',()=>document.querySelector('.mobile-views button').click());
const features=[
 ['your-appearances','Four finishes at the same race, with a fastest time of 1:57:54.'],
 ['race-passport','A passport with stamps for the United States, Mexico, Canada and United Kingdom.'],
 ['year-in-review','The 2021 review with 14 starts, 146 miles and the longest race.'],
 ['personal-collection','A personal collection called Firsts with three races.'],
 ['upcoming-race-detail','Upcoming race that starts in Detroit, runs through Windsor and finishes in Detroit.']
];
const options=document.querySelector('.tour-options');
function fit(){
 const mobile=window.matchMedia('(max-width:620px)').matches;
 const active=options.querySelector('[aria-pressed=true] span');
 if(mobile)options.style.setProperty('--space',active.offsetHeight+25+'px');
 else options.style.removeProperty('--space')
}
switcher('.tour-options',i=>{imageAt('preview',...features[i]);fit()});
window.addEventListener('resize',fit);fit();
const sports=[
 ['running-results','Running','How did you pace it','Log your time and distance to see your average pace. Add checkpoint splits when you have them, and compare road and trail bests separately.','Running result with finish time, average pace and checkpoint splits.'],
 ['new-relay','Relay','Your part of the team','Two legs of 4.2 and 6.5 miles add up to 10.7 miles for you. Keep the team’s 50-mile result alongside your own distance.','A team relay of 50 miles with two individual legs totaling 10.7 miles.'],
 ['triathlon-results','Triathlon','From the swim to the run','Record your overall finish, then add the swim, bike and run splits. Keep both transition times in race order.','Triathlon showing swim, first transition, bike, second transition and run times.'],
 ['hyrox-results','HYROX','Eight runs. Eight stations','Put each run next to the station that followed it. Look back at your SkiErg, sled push and other splits within the same format and division.','HYROX result with division, finish time, runs and stations.'],
 ['obstacle-records','Obstacle','How far and how long','Your longest race by distance might be different from your longest effort by time. Keep both records, along with the race behind each one.','Obstacle records showing the longest race, longest time and longest challenge.']
];
function sport(i){
 const [img,label,title,body,alt]=sports[i];
 el('sport-label').textContent=label;el('sport-title').textContent=title;const dot=document.createElement('span');dot.textContent=i===0?'?':'.';el('sport-title').append(dot);
 el('sport-info').textContent=body;imageAt('sport-img',img,alt)
}
switcher('.sports-buttons',sport);
const names={"AL": "Alabama", "AK": "Alaska", "AZ": "Arizona", "AR": "Arkansas", "CA": "California", "CO": "Colorado", "CT": "Connecticut", "DE": "Delaware", "FL": "Florida", "GA": "Georgia", "HI": "Hawaii", "ID": "Idaho", "IL": "Illinois", "IN": "Indiana", "IA": "Iowa", "KS": "Kansas", "KY": "Kentucky", "LA": "Louisiana", "ME": "Maine", "MD": "Maryland", "MA": "Massachusetts", "MI": "Michigan", "MN": "Minnesota", "MS": "Mississippi", "MO": "Missouri", "MT": "Montana", "NE": "Nebraska", "NV": "Nevada", "NH": "New Hampshire", "NJ": "New Jersey", "NM": "New Mexico", "NY": "New York", "NC": "North Carolina", "ND": "North Dakota", "OH": "Ohio", "OK": "Oklahoma", "OR": "Oregon", "PA": "Pennsylvania", "RI": "Rhode Island", "SC": "South Carolina", "SD": "South Dakota", "TN": "Tennessee", "TX": "Texas", "UT": "Utah", "VT": "Vermont", "VA": "Virginia", "WA": "Washington", "WV": "West Virginia", "WI": "Wisconsin", "WY": "Wyoming"};
const samples={
 "MI": [
  [
   "River Crossing Half",
   "2025"
  ],
  [
   "Mill Pond 5K",
   "2026"
  ],
  [
   "North Woods Ultra",
   "2021"
  ]
 ],
 "IL": [
  [
   "Canal Path 10 Mile",
   "2025"
  ],
  [
   "Spring Bluff Half",
   "2026"
  ],
  [
   "Harbor to Harbor Relay",
   "2025"
  ]
 ],
 "CA": [
  [
   "Cliffside Double",
   "2021"
  ],
  [
   "Pacific Steps 10K",
   "2025"
  ]
 ],
 "OH": [
  [
   "Switchyard 10K",
   "2024"
  ],
  [
   "Lock Nine 5K",
   "2026"
  ]
 ],
 "FL": [
  [
   "Lake Loop Weekend",
   "2026"
  ],
  [
   "Sand Dune 5K",
   "2024"
  ]
 ],
 "WI": [
  [
   "Blue Heron 5K",
   "2025"
  ],
  [
   "Pine Ridge 5K",
   "2026"
  ]
 ],
 "PA": [
  [
   "Incline Park Half",
   "2023"
  ],
  [
   "Foundry Hill 10K",
   "2024"
  ]
 ],
 "CO": [
  [
   "Quarry Ridge Endurance",
   "2022"
  ],
  [
   "Summit Lake 5K",
   "2025"
  ]
 ],
 "MN": [
  [
   "Birch Island 10K",
   "2022"
  ],
  [
   "First Snow 5K",
   "2023"
  ]
 ],
 "NY": [
  [
   "Reservoir Loop 5K",
   "2024"
  ],
  [
   "Viaduct Mile",
   "2025"
  ]
 ],
 "WA": [
  [
   "Rainshadow Run",
   "2020"
  ],
  [
   "Ferry Landing 5K",
   "2022"
  ]
 ],
 "NC": [
  [
   "High Meadow Half",
   "2022"
  ],
  [
   "Stone Creek Mile",
   "2023"
  ]
 ],
 "IN": [
  [
   "Old Depot 5K",
   "2023"
  ],
  [
   "Grain Mill Run",
   "2025"
  ]
 ],
 "OR": [
  [
   "Iron Pines",
   "2023"
  ]
 ],
 "MA": [
  [
   "Beacon Pier Mile",
   "2019"
  ]
 ],
 "VA": [
  [
   "Ridge Trail 10K",
   "2024"
  ]
 ],
 "TX": [
  [
   "Canyon Bend 5K",
   "2025"
  ]
 ],
 "TN": [
  [
   "Cedar Rail 10K",
   "2024"
  ]
 ],
 "AZ": [
  [
   "Painted Hills Half",
   "2023"
  ]
 ],
 "VT": [
  [
   "Sugarhouse 10K",
   "2025"
  ]
 ],
 "GA": [
  [
   "Magnolia Bend Run",
   "2019"
  ]
 ],
 "KY": [
  [
   "Paddock Lane 5K",
   "2020"
  ]
 ]
};
const tiles=['. . . . . . . . . ME','. . . . . . . VT NH MA','WA ID MT ND MN WI MI NY CT RI','OR NV WY SD IA IL IN OH PA NJ','CA UT CO NE MO KY WV VA MD DE','. AZ NM KS AR TN NC SC . .','. . . OK LA MS AL GA . .','AK HI . TX . . . . FL .'].join(' ').split(' ');
let state='MI',list=false,last=null;
const selections={};
function loadMap(){
 const m=el('map');m.replaceChildren();m.classList.toggle('list',list);
 (list?Object.keys(names).sort((a,b)=>names[a].localeCompare(names[b])):tiles).forEach((code,i)=>{
  if(code==='.')return;
  const b=document.createElement('button'),visited=!!samples[code];
  b.className='tile'+(visited?' raced':'');b.dataset.code=code;
  b.setAttribute('aria-label',names[code]+(visited?', raced':', still to go'));
  if(list){b.textContent=names[code];const tag=document.createElement('span');tag.textContent=visited?'Raced':'To go';b.append(tag)}
  else {b.textContent=code;b.style.gridColumn=i%10+1;b.style.gridRow=Math.floor(i/10)+1}
  b.onclick=()=>{state=code;last=null;updateState();if(matchMedia('(max-width:800px)').matches)document.querySelector('.state-copy').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};m.append(b)
 });
 el('view-list').textContent=list?'View as map':'View as list';
 updateState();
 if(list){const active=m.querySelector('[aria-pressed=true]');m.scrollTop=active.offsetTop-m.firstElementChild.offsetTop-50}
}
function updateState(){
 all('.tile').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.code===state)));
 el('state-title').textContent=names[state];
 const options=samples[state]||[],which=selections[state]||0;
 el('state-hint').textContent=options.length>1?'Choose the race that represents this state.':options.length?'One race in this sample collection.':'Still on the list. Your first race here could fill this spot.';
 const here=el('state-races');here.replaceChildren();
 options.forEach(([race,year],i)=>{
 const row=document.createElement(options.length>1?'button':'div');row.className='state-row';
 const name=document.createElement('strong'),detail=document.createElement('small');
 name.textContent=race;detail.textContent=year+(i===which?' · Selected':'');row.append(name,detail);
 if(options.length>1){
 row.setAttribute('aria-pressed',String(i===which));
 row.onclick=()=>{if(i===which)return;last=which;selections[state]=i;updateState();here.children[i].focus({preventScroll:true})}
 }
 here.append(row)
 });
 el('undo').hidden=last===null
}
el('undo').onclick=()=>{selections[state]=last;last=null;updateState();el('state-races').children[selections[state]].focus({preventScroll:true})};
el('view-list').onclick=()=>{list=!list;loadMap()};
loadMap();
let night=false;
function draw(){
 const c=el('card'),ctx=c.getContext('2d'),w=c.width,h=c.height;
 const time=el('time').checked,date=el('date').checked,place=el('place').checked;
 const ink=night?'#faf9f4':'#181300',accent=night?'#c9944a':ink;
 const fill=ctx.createLinearGradient(0,0,w,h);
 fill.addColorStop(0,night?'#292b30':'#dca95a');fill.addColorStop(1,night?'#0b0d10':'#ce9945');
 ctx.fillStyle=fill;ctx.fillRect(0,0,w,h);
 if(night){
 ctx.save();ctx.strokeStyle='#c9944a65';ctx.lineWidth=4;
 for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(1600,510,289+25*i,Math.PI,2*Math.PI);ctx.stroke()}
 ctx.restore()
 }else{
 for(const x of [64,w-64])for(const y of [64,h-64]){ctx.beginPath();ctx.fillStyle=ink;ctx.arc(x,y,18,0,2*Math.PI);ctx.fill()}
 }
 function text(value,x,y,size,weight=600,color=ink,mono=false){
 ctx.fillStyle=color;ctx.font=weight+' '+size+'px '+(mono?'Menlo,monospace':'Quiet,-apple-system,Arial,sans-serif');ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(value,x,y,w-130)
 }
 text('F I N I S H   L I N E S',720,115,39,700,accent,true);
 ctx.fillStyle=accent;
 for(const x of [284,1000])for(let i=0;i<7;i++)ctx.fillRect(x+i*22,93+i%2*22,22,22);
 const bottom=date||place,shift=bottom?0:94;
 text(time?'1:57:54':'13.1 mi',720,410+shift,244,770,accent);
 text('River Crossing Half',720,623+shift,83,720);
 if(time)text('13.1 mi  ·  9:00 /mi',720,746+shift,48,550);
 if(bottom){
 ctx.strokeStyle=night?'#c9944a66':'#27180970';ctx.lineWidth=3;ctx.setLineDash([10,10]);ctx.beginPath();ctx.moveTo(78,864);ctx.lineTo(w-78,864);ctx.stroke();ctx.setLineDash([]);
 if(date)text('October 12, 2025',720,place?952:1000,45);
 if(place)text('Detroit, MI  →  Windsor, ON  →  Detroit, MI',720,date?1036:1000,43,540)
 }
 c.setAttribute('aria-label',[night?'Night track':'Gold bib','River Crossing Half','13.1 miles',time?'1 hour 57 minutes 54 seconds, 9 minutes per mile':'',date?'October 12, 2025':'',place?'Detroit via Windsor and back':''].filter(Boolean).join(', '));
}
switcher('.styles',i=>{night=i===1;draw()});all('.switches input').forEach(input=>input.onchange=draw);draw();
document.fonts.ready.then(()=>{draw();fit()});
el('save').onclick=()=>{
 const link=document.createElement('a');link.download='finish-lines-'+(night?'night-track':'gold-bib')+'.png';link.href=el('card').toDataURL('image/png');document.body.appendChild(link);link.click();link.remove();
}
