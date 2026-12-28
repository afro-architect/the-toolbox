const $=s=>document.querySelector(s), main=$("#main");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const needName=k=>(NEEDS.find(n=>n[0]===k)||[k,k])[1];
const link=(u,l)=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${l}</a>`;
const ph=l=>`<div class="ph" role="img" aria-label="Placeholder: ${l}">Placeholder: ${l}</div>`;
const ACCESS_ICONS={"Quiet":"quiet","Food or water":"food","Movement":"movement","Plain, step-by-step words":"steps","More time":"time","Company":"company"};
const chips=(name,items,sel)=>`<div class="chips">${items.map(([v,l])=>`<button data-chip="${name}" data-v="${esc(v)}" aria-pressed="${Array.isArray(sel)?sel.includes(v):sel===v}">${name==="s-access"&&ACCESS_ICONS[v]?`<img src="icons/${ACCESS_ICONS[v]}.webp" alt="" width="48" height="48">`:""}${esc(l)}</button>`).join("")}</div>`;
let flow={}, filter={need:"all",doorway:"all"}, under={tab:"needs",need:[],feeling:[],part:[],belief:[],people:[],feeds:[],type:[],edits:{},all:false}, pr={pick:[],danger:"",all:false}, wisdom=[], timer=null;

const loopPh=l=>`<div class="loop" role="img" aria-label="Placeholder: animation loop, ${l}"><span aria-hidden="true">↻</span><p>Animation loop placeholder<br><small>${l}</small></p></div>`;
// Finished loops (art only). Anything not listed keeps a labeled placeholder.
const LOOPS={water:"A woman sits on a dock with her bare feet touching a calm lake",forest:"An elder rests a hand on a mossy trunk while a young adult looks up into tall trees",move:"A woman using a wheelchair and a man move briskly along a riverside path, laughing",validate:"A man with a hand on his chest says I trust you to his reflection, then smiles",check:"A woman looks over her planner at the door while a neighbor waits",joy:"A man on his back steps holds a ripe tomato he grew",log:"A woman in scrubs writes a short note in a pocket notebook in a quiet break room",support:"Three neighbors carry a heavy green couch down the front steps together",trust:"A woman takes a step where a park path splits in two",ask:"A man shares a short checklist with a friend at his kitchen table",welcome:"A family and friends share a meal",breathe:"A woman rests a hand on her chest",witness:"Two people pour tea among herbs",create:"A man and a girl shape a pot",pleasure:"A family laughs among sunflowers",absorb:"People repair a bicycle together",hum:"A man plays guitar outside a brownstone",advocate:"People talk in a circle",contact:"An elder and a young woman talk something through on a bench",shake:"People dance at an outdoor celebration",step:"An elder lifts a lantern on a forest path",howto:"A judge in robes speaks with a young woman and her supporters",loop:"A woman on porch steps pauses over a loop of yarn she is untangling",bid:"Friends gather around a lantern on a rooftop",repair:"A family cooks a meal together",double:"Builders raise a beam from scaffolding",mistake:"A teacher steadies a person hanging upside down in a sling",place:"People share keys among moving boxes",witnesses:"Friends on a couch gasp and lean in as a young woman tells a story",listen:"Two friends sit on a stoop while one listens",feet:"Bare feet resting flat on a wooden floor",culture:"An elder and a teenager play hand drums with family around them",sense:"A man chooses items from a box of comforting things",elder:"A woman makes a call as a friend arrives with groceries",flare:"A man rests on a couch while someone sets down water",routes:"Two women check a transit map at a bus shelter",collective:"Neighbors build community garden beds",group:"A woman sits apart, thoughtful, after a gathering",orient:"A woman looks around a sunlit room",thought:"A man writes in a notebook at his kitchen table",ifthen:"A woman sets out her shoes by the door",unhook:"A young man watches a pond from a bench, phone face down",part:"A woman holds herself gently beside an old photo album",mine:"A woman sorts notes into two piles while a coworker gives her space",proof:"A woman files certificates and cards into a folder",sharp:"Hands hold ginger under running water"};
// Still images for strategies that have no animation yet.
const STILLS={};
const media=(id,label)=>STILLS[id]?`<figure class="clip still"><img src="stills/${id}.webp" alt="${STILLS[id]}" width="720" height="720"></figure>`:LOOPS[id]?`<figure class="clip">${id==="validate"?'<p class="said">I trust you.</p>':""}<video src="loops/${id}.mp4" poster="loops/${id}.jpg" muted playsinline preload="none" aria-label="${LOOPS[id]}"></video><button data-loop>Play</button></figure>`:loopPh(label);
const stopClips=()=>{au.pause();document.querySelectorAll("video").forEach(v=>v.pause())};
const DUR={"orient":47,"breathe":50,"contact":73,"advocate":63,"witness":83,"hum":49,"sense":50,"feet":42,"step":44,"shake":43,"howto":47,"absorb":47,"thought":47,"ifthen":48,"loop":47,"unhook":43,"bid":43,"part":52,"check":51,"listen":55,"joy":39,"support":55,"repair":59,"elder":49,"log":53,"double":51,"mistake":60,"trust":49,"flare":57,"mine":59,"proof":58,"collective":53,"witnesses":53,"validate":54,"routes":55,"pleasure":50,"culture":54,"create":50,"group":65,"place":58,"affirm-good":6,"affirm":7,"grounding":13,"sharp":50,"ask":53,"water":49,"forest":59,"move":67};
const au=new Audio();let auId="";
const mmss=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`;
const audioPh=(id,title,script)=>`<div class="player"><button class="play" data-play="${id}" aria-label="Play ${title}"></button><div><b>${title}</b><div class="track"></div><small aria-live="polite">AI voice</small></div><span>${mmss(DUR[id])}</span></div><details class="transcript"><summary>Transcript</summary><p><small>Draft script, read by an AI voice.</small></p>${script}</details>`;
// Keeps every player on screen matching the one audio element.
const sync=()=>document.querySelectorAll("[data-play]").forEach(b=>{const id=b.dataset.play,mine=id===auId,on=mine&&!au.paused,p=b.parentElement,t=mine&&!au.ended?au.currentTime:0;
 b.classList.toggle("on",on);b.setAttribute("aria-label",(on?"Pause ":"Play ")+p.querySelector("b").textContent);
 p.querySelector(".track").style.setProperty("--p",Math.min(100,t/DUR[id]*100)+"%");p.querySelector("span").textContent=mmss(t>0?t:DUR[id])});
["play","pause","ended","timeupdate"].forEach(n=>au.addEventListener(n,sync));
const guide=(x,open)=>{const g=GUIDE[x.id];return g?`<p><b>What it is:</b> ${g[0]}</p><p><b>How it helps:</b> ${g[1]}</p><div class="meets"><b>Needs underneath:</b><ul>${x.needs.map((n,i)=>`<li><span>${needName(n)}:</span> ${LINKS[x.id][i]}.</li>`).join("")}</ul></div><details class="ways"${open?" open":""}><summary>Ways to use it</summary><ul>${g[2].map(w=>`<li>${w}</li>`).join("")}</ul></details>`:""};
const card=x=>`<article class="card"><span class="tag">${x.type}</span><h3>${x.title}</h3><p class="needs">${x.needs.map(needName).join(" · ")}</p><button data-tool="${x.id}">Open</button></article>`;

const mistakeFlow=()=>`<fieldset><legend>Is this yours?</legend>${chips("mine",[["yes","Yes"],["partly","Partly"],["no","No"],["unsure","Not sure"]],flow.mine)}</fieldset>${flow.mine==="no"?'<p class="note">You don\'t have to carry blame that isn\'t yours. <button data-tool="proof">Keep proof</button> <button data-tool="witnesses">Gather witnesses</button></p>':flow.mine==="unsure"?'<p class="note">You can stay unsure. <button data-tool="mine">Sort it: Is this mine?</button></p>':flow.mine?`<fieldset><legend>Is there something useful you can do to put it right?</legend>${chips("fix",[["yes","Yes"],["no","No"]],flow.fix)}</fieldset>${flow.fix==="yes"?'<p class="note">Choose one action that fits the size of it: apologize, correct it or ask for help. Do it now or set a time.</p>':flow.fix==="no"?'<p class="note">Name what you can\'t change. The discomfort can be here without putting yourself on trial.</p>':""}${flow.fix?"<p>One lesson for next time, if there is one. If it replays, try naming it: \"This is the replay again.\" You made a mistake. You are not the mistake.</p>":""}`:""}`;

const views={
home:()=>`<section class="story"><h1>You are writing your story</h1><p>Some pages were written for you, by other people and by systems that were not built with you in mind. That is not your fault. You still have a say in what comes next.</p>
<ol><li><b>Choose who comes with you.</b> A friend, family, a group, your ancestors or faith. Just you is okay for now. <button class="textlink" data-go="underneath" data-story="people">Who feels safe?</button></li>
<li><b>Understand why this is happening.</b> <button class="textlink" data-go="name">Name what you experience</button>, then look at <button class="textlink" data-go="underneath" data-story="needs">What's Underneath</button>.</li>
<li><b>Rewrite what comes next.</b> Try one of the <button class="textlink" data-go="toolbox">tools we can use</button>, and keep what helps in <button class="textlink" data-go="wisdom">My plan</button>.</li></ol>
<p>You can't change what happened. You can change what it gets to say about you.</p></section><h2>What's happening right now?</h2><p>You noticed something. That counts. Skip anything; "not sure" is always an answer.</p>
<div class="grid">${[["name","Name what you experience","Walk through it one question at a time."],["toolbox","Tools we can use","Browse coping strategies without naming anything."],["underneath","What's Underneath","Needs, feelings, parts and beliefs."],["protect","Pick the Right Strategy","Name what you're experiencing and find coping strategies."]].map(([v,h,p])=>`<article class="card"><h3>${h}</h3><p>${p}</p><button data-go="${v}">Go</button></article>`).join("")}</div>`,

name:()=>{const s=flow.step||0;let b="";
 const next='<button class="primary" data-next>Continue</button>';
 if(s===0)b=`<h2>How much capacity do you have?</h2>${chips("capacity",[["little","A little"],["some","Some"],["lot","A lot"]],flow.capacity)}`;
 if(s===1)b=`<h2>What kind of moment is this?</h2>${chips("kind",[["good","Something good"],["over","A lot or overwhelming"],["harm","Harm or danger"],["unsure","Not sure"]],flow.kind)}${flow.kind==="harm"?`<fieldset><legend>Is the harm past, happening now, or are you unsure?</legend>${chips("danger",[["past","Past"],["now","Happening now"],["unsure","Unsure"]],flow.danger)}</fieldset><p><button data-go="help">I might hurt myself or someone, or I need help now</button></p>`:""}${flow.kind==="harm"&&flow.danger==="now"?'<p class="note">Keep what protects you. <button data-go="help">See safety and advocacy support</button></p>':""}${flow.kind==="harm"&&flow.danger==="unsure"?'<p class="note">Keep protection in place while you document what happens.</p>':""}`;
 if(s===2){const f=flow.filter||"all",sel=flow.sig||[];
  b=`<h2>What are you noticing?</h2><fieldset><legend>Show</legend>${chips("s-filter",[["all","All"],...Object.entries(SIGNALS).map(([k,g])=>[k,g.name.split(" (")[0]])],f)}</fieldset>
  ${Object.entries(SIGNALS).filter(([k])=>f==="all"||f===k).map(([k,g])=>`<fieldset><legend>${g.name}</legend>${chips("s-sig",g.list.map(x=>[x[0],x[0]]),sel)}</fieldset>`).join("")}
  <p aria-live="polite">${sel.includes("Hopelessness")?'If hopelessness comes with thoughts of ending your life, use Get help now at the top. ':""}${sel.length} selected${sel.length?": "+sel.map(esc).join(", "):""}</p>
  ${SIGNALS.body.list.some(x=>sel.includes(x[0]))||SIGNALS.up.list.slice(1,3).some(x=>sel.includes(x[0]))?'<p class="note">New, severe or unusual body symptoms, chest pain or trouble breathing need medical care.</p>':""}
  <p><small>These groupings are simplified. Bodies often mix states.</small></p><label>In your own words (optional)<textarea rows="2" id="words">${esc(flow.words||"")}</textarea></label>`}
 if(s===3){const sel=flow.need||[];b=`<h2>You noticed. That matters.</h2><p>${flow.kind==="good"?"Good moments count too. You get to stay with this one.":"Nothing about this makes you wrong. You get to check what you need now."}</p>${audioPh(flow.kind==="good"?"affirm-good":"affirm","Affirmation",`<p>You noticed. That matters. ${flow.kind==="good"?"Good moments count too. You get to stay with this one.":"Nothing about this makes you wrong. You get to check what you need now."}</p>`)}<fieldset><legend>Could this be about...? Choose any.</legend>${chips("s-need",[...NEEDS,["unsure","Not sure or none of these"]],sel)}</fieldset>${sel.filter(n=>n!=="unsure").map(n=>`<fieldset><legend>${needName(n)}: is it being met?</legend>${chips("s-met:"+n,[["met","Met"],["unmet","Unmet"],["partly","Partly"],["unsure","Not sure"]],(flow.met||{})[n])}</fieldset>`).join("")}`}
 if(s===4)b=`<h2>What can you choose right now?</h2><fieldset><legend>I can...</legend>${chips("s-choose",[...CHOICES.filter(c=>flow.kind==="harm"||c[0]!=="Write down what happened").map(c=>[c[0],c[0]]),["Nothing yet","Nothing yet"]],flow.choose||[])}</fieldset>${(flow.choose||[]).includes("Nothing yet")?'<p class="note">That is a valid answer. You will see just one gentle option, and you can ignore it.</p>':""}<fieldset><legend>It would help to have...</legend>${chips("s-access",ACCESS.map(c=>[c[0],c[0]]),flow.access||[])}</fieldset>`;
 if(s===5){
  const sigs=[...Object.values(SIGNALS).flatMap(g=>g.list).filter(x=>(flow.sig||[]).includes(x[0])),...CHOICES.filter(x=>(flow.choose||[]).includes(x[0])),...ACCESS.filter(x=>(flow.access||[]).includes(x[0]))];
  const W={unmet:2,partly:1.5,unsure:1,met:.5};
  const why=x=>[...sigs.filter(g=>g[1].includes(x.id)).map(g=>g[0]),...(flow.need||[]).filter(n=>x.needs.includes(n)).map(needName)];
  const score=x=>sigs.filter(g=>g[1].includes(x.id)).length*2+sigs.filter(g=>g[1][0]===x.id).length*1.5+(flow.need||[]).filter(n=>x.needs.includes(n)).reduce((t,n)=>t+(W[(flow.met||{})[n]]||1),0)+(flow.kind==="good"&&x.id==="joy"?8:0)+(["orient","feet","breathe"].includes(x.id)?.4:0);
  const unsafe=flow.danger==="now"||flow.danger==="unsure";
  let m=TOOLS.filter(x=>!unsafe||!["repair","listen","check","ask"].includes(x.id));
  if(flow.kind!=="harm")m=m.filter(x=>!["advocate","contact","log","proof","witnesses","routes"].includes(x.id));
  if(flow.kind==="good")m=m.filter(x=>["joy","hum","elder","bid","absorb","shake","create","pleasure","culture"].includes(x.id));
  if(flow.danger==="now")m=m.filter(x=>["orient","feet","elder","sense"].includes(x.id));
  if(sigs.length||(flow.need||[]).some(n=>n!=="unsure")){const hit=m.filter(x=>why(x).length||(flow.kind==="good"&&x.id==="joy"));if(hit.length)m=hit}
  {const rest=[...m],out=[],seen=new Set(),gain=x=>score(x)+sigs.filter(g=>g[1].includes(x.id)&&!seen.has(g[0])).length*3;
   while(rest.length){rest.sort((a,b)=>gain(b)-gain(a));const x=rest.shift();out.push(x);sigs.forEach(g=>g[1].includes(x.id)&&seen.add(g[0]))}m=out}
  const n=flow.capacity==="little"||(flow.choose||[]).includes("Nothing yet")?1:3, at=(flow.page||0)*n%m.length;
  b=`<h2>${n===1?"One small thing":"Some options"}</h2>${flow.danger==="now"?'<p class="note">Safety first. <button data-go="help">Get support now</button></p>':""}<div class="grid">${m.slice(at,at+n).map(x=>`<div>${card(x)}<p><small>${why(x).length?"Matches: "+why(x).map(esc).join(", ")+"<br>":""}Evidence: ${EV[x.ev][0]}</small></p></div>`).join("")}</div><p>${m.length>n?"<button data-more>Show other options</button> ":""}<button data-tool="witness">I need to be witnessed by a person</button></p><p id="keep"></p>`}
 return `<h1>Name what you experience</h1><p>Step ${s+1} of 6</p>${b}<div class="row" style="margin-top:20px">${s?'<button data-back>Back</button>':""}${s<5?next:""}<button data-reset>Start over</button></div>`},

toolbox:()=>{const m=TOOLS.filter(x=>(filter.need==="all"||x.needs.includes(filter.need))&&(filter.doorway==="all"||x.doorway===filter.doorway));
 return `<h1>Tools we can use</h1><fieldset><legend>Need</legend>${chips("f-need",[["all","All"],...NEEDS],filter.need)}</fieldset><fieldset><legend>Where</legend>${chips("f-doorway",[["all","All"],["inside-me","Inside me"],["between-us","Between us"],["around-me","Around me"]],filter.doorway)}</fieldset><p>${m.length} tools</p><div class="grid">${m.map(card).join("")||"<p>No tools match yet.</p>"}</div>`},

tool:()=>{const x=TOOLS.find(y=>y.id===flow.tool),[label,url]=EV[x.ev];
 return `<h1>${x.title}</h1><span class="tag">${x.type}</span>
 ${x.id==="breathe"?media("breathe"):media(x.id,"demonstration of this strategy")}
 ${guide(x,true)}<h2>Steps</h2><ol>${x.steps.map(s=>`<li>${s}</li>`).join("")}</ol>${x.id==="mistake"?mistakeFlow():""}<p class="note">${x.caution}</p>${x.id==="breathe"?'<div class="breath"><div class="orb" id="orb"></div><p id="cue" aria-live="polite">Still until you choose.</p></div><p><button class="primary" id="show">Show me</button> <button id="pause">Pause</button></p><p><small>The circle keeps the count. The picture is for company.</small></p>':""}${x.src?`<p><small>Inspired by ${x.src}. The wording here is our own.</small></p>`:""}${audioPh(x.id,"Narration",`<p>${x.title}.</p><p>What it is. ${GUIDE[x.id][0]}</p><p>How it helps. ${GUIDE[x.id][1]}</p><p>Needs underneath.</p><ul>${x.needs.map((n,i)=>`<li>${needName(n)}: ${LINKS[x.id][i]}.</li>`).join("")}</ul><p>Ways to use it.</p><ul>${GUIDE[x.id][2].map(w=>`<li>${w}</li>`).join("")}</ul><p>Steps.</p><ol>${x.steps.map(s=>`<li>${s}</li>`).join("")}</ol><p>${x.caution}</p>`)}<fieldset><legend>Choose who comes with you</legend>${chips("w-with:"+x.id,WHO.map(w=>[w,w]),(plan.prog[x.id]||{}).with||[])}<p><small role="status">${((plan.prog[x.id]||{}).with||[]).length?"Added to My plan.":"Tap any to add them to My plan."}</small></p>${care(x)}</fieldset>
 <details><summary>How strong is the evidence?</summary><p>${label} ${url?link(url,"Read the research"):""}</p></details>
 <fieldset><legend>How is it now?</legend>${chips("after",[["better","Better"],["same","Same"],["harder","Harder"]],flow.after)}</fieldset>
 ${flow.after==="harder"?'<p class="note">Stop here. You did nothing wrong. <button data-ground>Ground me</button> <button data-tool="witness">Be witnessed by a person</button> <button data-go="help">Urgent help</button></p>':flow.after?'<p>Any curiosity or connection here? Only if it is there.</p><button data-record="'+x.id+'">Record how it went in My plan</button>':""}`},

underneath:()=>{const t=under.tab,u=under;let b="";
 if(t==="needs")b=`<p>Curiosity and connection are states you can start from or return to; neither is required.</p>${chips("u-need",NEEDS,u.need)}`;
 if(t==="feelings")b=`${ph("original feeling wheel with curiosity and connection at the center")}${FEEL_GROUPS.map(g=>`<fieldset><legend>${g.name}</legend>${chips("u-feeling",g.list.map(f=>[f[0],f[0]]),u.feeling)}</fieldset>`).join("")}`;
 if(t==="parts")b=`<div class="grid">${PARTS.map(p=>`<article class="card"><h3>${p[1]}</h3><p>${p[2]}</p>${chips("u-part",[[p[0],"This fits"]],u.part)}</article>`).join("")}</div><p class="note">This helps you notice protective parts. It does not guide anyone alone into painful memories or unburdening.</p>`;
 if(t==="beliefs")b=`${NEEDS.filter(n=>BELIEFS.some(x=>x[1]===n[0])).map(n=>`<fieldset><legend>${n[1]}</legend>${chips("u-belief",BELIEFS.map((x,i)=>[String(i),x[0],x[1]]).filter(x=>x[2]===n[0]),u.belief)}</fieldset>`).join("")}${u.belief.length?`<h2>Kinder possibilities</h2><div class="grid">${u.belief.map(i=>`<article class="card"><h3>"${BELIEFS[i][0]}"</h3><label>Edit or erase to make it yours<textarea rows="3" data-edit="${i}">${esc(u.edits[i]??BELIEFS[i][2])}</textarea></label></article>`).join("")}</div>`:""}`;
 if(EXTRA[t])b=`<p>${EXTRA[t].title} These describe a moment or a pattern, not what kind of person someone is.</p>${EXTRA[t].groups.map(([n,l])=>`<fieldset><legend>${n}</legend>${chips("u-"+t,l.map(x=>[x[0],x[0]]),u[t])}</fieldset>`).join("")}`;
 const unsafeU=u.people.includes("I feel afraid or watched");
 const picked=[...["people","feeds"].flatMap(k=>u[k].map(w=>["u-"+k,w,w,x=>extraIds(k,w).includes(x.id)])),...u.need.map(k=>["u-need",k,needName(k),x=>x.needs.includes(k)]),
  ...u.feeling.map(k=>["u-feeling",k,k,x=>FEEL_GROUPS.some(g=>g.list.some(f=>f[0]===k&&f[1].includes(x.id)))]),
  ...u.part.map(k=>["u-part",k,PARTS.find(p=>p[0]===k)[1],x=>PART_TOOLS[k].includes(x.id)]),
  ...u.belief.map(k=>["u-belief",k,`"${BELIEFS[k][0]}"`,x=>x.needs.includes(BELIEFS[k][1])])];
 const types=[...new Set(TOOLS.map(x=>x.type))];
 let r="<p>Select one or more above to see strategies.</p>";
 if(picked.length){const m=TOOLS.filter(x=>(!u.type.length||u.type.includes(x.type))&&!(unsafeU&&["repair","listen","check"].includes(x.id))).map(x=>[x,picked.filter(p=>p[3](x)).map(p=>p[2])]).filter(a=>a[1].length).sort((a,b)=>b[1].length-a[1].length);
  const shown=u.all?m:m.slice(0,3);
  r=`<p>Your selections (tap to remove):</p><div class="chips">${picked.map(p=>`<button data-chip="${p[0]}" data-v="${p[1]}" aria-label="Remove ${esc(p[2])}">${esc(p[2])} ×</button>`).join("")}<button data-clear>Clear all</button></div>
  <details ${u.type.length?"open":""} id="types"><summary>Choose kinds of strategy (optional)</summary>${chips("u-type",types.map(y=>[y,y]),u.type)}</details>
  ${shown.some(a=>a[0].doorway==="between-us")?'<p class="note">Relationship tools are for people it is safe to disagree with. If there is fear or control, <button data-go="help">see safety support</button></p>':""}
  ${u.feeling.includes("Hopelessness")||u.belief.some(i=>["Nothing will ever change.","No one will come."].includes(BELIEFS[i][0]))?'<p class="note">If this comes with thoughts of ending your life or harming someone, <button data-go="help">get help now</button></p>':""}
  <p aria-live="polite">${m.length} matching ${m.length===1?"strategy":"strategies"}, closest first</p>
  <div class="grid">${shown.map(([x,why])=>`<div>${card(x)}<p><small>Matches: ${why.map(esc).join(", ")}</small></p></div>`).join("")}</div>
  ${m.length>3?`<p><button data-all>${u.all?"Show fewer":"Show all "+m.length}</button></p>`:""}`}
 return `<h1>What's Underneath</h1><section class="story"><h2>Why look underneath?</h2><p>The same moment can feel very different from one person, or one day, to the next. These help explain why.</p>
<ul><li><b>Needs:</b> what you are missing or protecting, like safety, rest or belonging.</li><li><b>Parts:</b> sides of you that step in to protect you, like one that criticizes or one that shuts down.</li><li><b>Lenses:</b> the beliefs, past experiences, culture and conditions that color what you see.</li></ul>
<p>It helps to look when the same thing keeps happening, when a reaction feels bigger than the moment, or when a tool hasn't helped. Then you can choose tools with more information. If you're overwhelmed or in danger, skip this for now: <button class="textlink" data-ground>ground yourself</button> or <button class="textlink" data-go="help">get help</button> first.</p></section>${chips("tab",[["needs","Needs"],["feelings","Feelings"],["parts","Parts"],["beliefs","Core beliefs"],["people","Who feels safe"],["feeds","What feeds me"]],t)}${b}<section><h2>Your strategies${picked.length?` (${picked.length} selected)`:""}</h2>${r}</section><p id="keep"></p>`},

protect:()=>{
 const picked=EXPERIENCES.filter(e=>pr.pick.includes(e[0]));
 const groups=["Inside me","Between us","Around me","Any time"].map(g=>`<fieldset><legend>${g}</legend>${chips("p-pick",EXPERIENCES.filter(e=>e[1]===g).map(e=>[e[0],e[2]]),pr.pick)}</fieldset>`).join("");
 const has=(...k)=>k.some(x=>pr.pick.includes(x));
 const around=has("doubt","control","contact","discredit","state","barred"), partner=has("doubt","control","contact");
 const unsafe=has("doubt","control")||(around&&(pr.danger==="now"||pr.danger==="unsure"));
 let r="<p>Choose what sounds like you. Your strategies will appear here.</p>";
 if(picked.length){
  let ids=[...new Set([0,1,2,3,4].flatMap(n=>picked.map(e=>e[4][n]).filter(Boolean)))].filter(id=>!unsafe||!["repair","listen","check"].includes(id));
  if(unsafe&&partner&&!ids.includes("advocate"))ids.unshift("advocate");
  const why=id=>picked.filter(e=>e[4].includes(id)).map(e=>e[2]);
  const rank=id=>why(id).length+(unsafe&&id==="advocate"?100:0)+(id==="witness"?50:0);
  ids.sort((a,b)=>rank(b)-rank(a));
  if(!ids.includes("witness"))ids.push("witness");
  const shown=pr.all?ids:ids.slice(0,3); if(!shown.includes("witness"))shown.push("witness");
  r=`${unsafe?'<p class="note">Your safety comes first. Conversation and repair tools are set aside. <button data-go="help">See safety support</button></p>':""}
  ${has("critiqued","discredit","abandon")?`<div class="card"><h3>A path back to inner safety</h3><p>One order to try. Skip or reorder any step.</p><ol>${[["orient","Settle your body"],["log","Name what happened"],["mine","Separate their words from yours"],["witness","Reconnect with someone who sees you"],["create","Make or do something that's yours"]].map(([i,l])=>`<li><button data-tool="${i}">${l}</button></li>`).join("")}</ol></div>`:""}
  <h3>Words you could use</h3><ul>${picked.map(e=>`<li>${e[3]}</li>`).join("")}</ul>
  <p class="note">Pause first: what can I choose right now? "Nothing yet" counts.</p>
  <div class="grid">${shown.map(id=>{const x=TOOLS.find(y=>y.id===id),w=why(id);return `<div>${card(x)}<p><small>${w.length?"Matches: "+w.join(", "):"Always here if you want a person"}<br>Evidence: ${EV[x.ev][0]}</small></p></div>`}).join("")}</div>
  ${ids.length>3?`<p><button data-pall>${pr.all?"Show fewer":"Show more strategies"}</button></p>`:""}
  ${has("fight","flight","freeze","fawn","flop","close")?`<details><summary>Why this might happen</summary><p>These responses may have helped you survive. You get to notice whether they're still needed. They are not types of people, and closeness patterns can change. ${link("https://pmc.ncbi.nlm.nih.gov/articles/PMC13680432/","Fawn is less researched")}.</p></details>`:""}
  ${has("boundary","conflict","loved")?`<details><summary>Why conversations can feel threatening</summary><p>Feeling a loss of ${link("https://www.isbe.net/Documents_Ed_Stat/The_SCARF_Model.pdf","status, certainty, autonomy, relatedness or fairness")} can set off a threat response. This explains harm; it doesn't excuse it.</p></details>`:""}`}
 return `<h1>Pick the Right Strategy</h1>${groups}
 ${around?`<fieldset><legend>For what's around you: is it past, happening now, or are you unsure?</legend>${chips("p-danger",[["past","Past"],["now","Happening now"],["unsure","Unsure"]],pr.danger)}</fieldset>`:""}
 <section id="results"><h2>Your strategies</h2>${picked.length?'<p><button data-pclear>Clear all</button></p>':""}${r}</section>`},

wisdom:()=>planView(),

help:()=>`<h1>Get more help</h1><p>Choose what's true. Nothing here is scored or sent anywhere.</p>
<div class="card"><h3>Injury, overdose or an attempt under way</h3><p><a href="tel:911">Call 911</a></p></div>
<div class="card"><h3>A plan or intent to harm yourself or someone else, getting the means, or "I can't keep myself or someone safe"</h3><p><a href="tel:988">Call 988</a> or <a href="sms:988">text 988</a>. Ask someone to stay with you, and move away from the means if you safely can.</p></div>
<div class="card"><h3>Thoughts of harm, with no plan or intent</h3><p>You can talk to someone now. 988 is open, or reach Call BlackLine or a person you trust.</p></div>
<div class="card"><h3>Someone is hurting or threatening you</h3><p>National Domestic Violence Hotline: <a href="tel:18007997233">800-799-7233</a> or text START to <a href="sms:88788">88788</a>. StrongHearts Native Helpline: <a href="tel:18447628483">844-762-8483</a>. ${link("https://www.thehotline.org/get-help/","More options")}. Quick exit is at the top.</p></div>
<div class="card"><h3>New or distressing voices, visions or beliefs</h3><p>Consider a prompt check with a doctor. Hearing voices alone is not an emergency. Sudden confusion, seizure, new physical signs, or symptoms soon after giving birth need urgent medical care.</p></div>
<div class="card"><h3>Can't get food, water, sleep or shelter safely</h3><p>You deserve same-day help, and you keep your say in it. ${ph("local food, shelter and low-cost care listings")}</p></div>
<h2>Before you call</h2><p>988 ${link("https://www.blackhealth.org/articles/what-happens-when-you-call-988","can involve emergency services")} when there is imminent risk to life. You can ask for a mobile crisis team instead of police, where one exists.</p><p>${link("https://www.callblackline.com/","Call BlackLine")}: <a href="tel:18006045841">1-800-604-5841</a>, peer support prioritizing Black, Brown and Native communities. It says it never shares calls with law enforcement. It does not replace emergency medical care.</p>`,

about:()=>`<h1>About</h1><p>A reflection and coping library held in liberation psychology. It is not therapy, diagnosis or crisis care, and it can't replace being witnessed by a person.</p><p>"We did not just inherit wounds. We inherited wisdom." (from Dr. Thema Bryant's slides)</p><h2>Roots</h2><p>Liberation psychology, Freire, transformative justice, Kwanzaa and Pan-African values, Sankofa and trauma-informed design.</p><h2>What guides it</h2><ul><li>Self-care alone cannot fix harm that systems cause.</li><li>Healing happens with others. "Rarely, if ever, are any of us healed in isolation. Healing is an act of communion." (bell hooks, ${link("https://www.uua.org/worship/words/quote/healing-act-communion","All About Love")})</li><li>No one should have to be that strong. This site does not praise anyone for getting over it.</li></ul>${media("welcome")}<h2>Learning from</h2><p>${link("https://arrow-journal.org/healing-justice-for-a-world-on-fire/","Loretta Pyles on healing justice")}; Pyles, Progressive Community Organizing; Kelly Hayes and Mariame Kaba, ${link("https://www.haymarketbooks.org/books/1922-let-this-radicalize-you","Let This Radicalize You")}; Dean Spade; adrienne maree brown; Prentis Hemphill; Dr. Thema Bryant; Dr. Mariel Buqué; John Ratey, Spark; Nedra Tawwab; Sara Kuburic; Nawal Mustafa; Emily Esfahani Smith. Ideas are credited and the wording is our own; none of them has reviewed or endorsed this site.</p><h2>Evidence</h2><p>${link("https://pmc.ncbi.nlm.nih.gov/articles/PMC12284662/","Unguided digital PTSD programs have not shown a significant effect")}, so please keep reaching toward people. Transformative justice has ${link("https://pmc.ncbi.nlm.nih.gov/articles/PMC13262466/","limited formal outcome evidence")}; it is a values commitment here.</p><p>${link("https://pmc.ncbi.nlm.nih.gov/articles/PMC4314337/","A review of 29 studies found exercise raises BDNF measured in blood")}, with a smaller effect in studies with more women.</p><h2>Privacy</h2><p>No accounts, ads or tracking. Your answers are not sent to us. They disappear when the page closes unless you download them in My plan. Quick exit does not erase browser history or saved files.</p><h2>Still to come</h2><p>Art, animation loops, narration, local resources and reviewer names.</p>`};

const HOW={
home:"Pick where to start. If you're not sure, choose Name what you experience.",
name0:"Tap the one that matches your energy. It sets how many options you'll see. Then tap Continue.",
name1:"Tap the one closest to this moment, then Continue. \"Not sure\" is fine.",
name2:"Tap everything you're noticing, or skip. Use Show to see one group at a time.",
name3:"Tap any needs that might be involved. For each, say whether it's being met. Guessing is fine.",
name4:"Tap what feels possible and what would help. These shape your options.",
name5:"Open one option to see its steps. You don't have to do them all.",
toolbox:"Browse all strategies. Tap a need or a place to narrow the list, then Open one.",
tool:"Try the steps at your own pace. Afterwards, tap how it is now.",
"under-needs":"What might you need? Tap any that fit. Matching strategies appear below.",
"under-feelings":"What are you feeling? Tap any that fit, including mixed ones. Matching strategies appear below.",
"under-parts":"Does a part of you sound like any of these? Tap \"This fits\". Matching strategies appear below.",
"under-beliefs":"Does a belief sound familiar? Tap any that fit. You can rewrite the kinder possibility. Matching strategies appear below.",
"under-people":"Think of one person or group. Tap what you notice. Matching strategies appear below.",
"under-feeds":"Tap what you want more of and what is getting in the way. Matching strategies appear below.",
protect:"What are you experiencing? Tap as many as fit. Your strategies appear at the bottom.",
wisdom:"Track your strategies and note what helps. You can download a summary to share or a backup to reupload.",
help:"Find the line that sounds like your situation and tap a number to call or text.",
about:"What this site is, what it isn't, and how your information is handled."};
let view="home";
const tooldlg=$("#tooldlg");
function renderTool(){const body=$("#toolbody");body.innerHTML=views.tool();body.querySelector(".tag").insertAdjacentHTML("afterend",`<p class="how">${HOW.tool}</p>`)}
$("#groundmedia").innerHTML=`<figure class="clip ground"><video src="loops/ground.mp4" poster="loops/ground.jpg" muted playsinline preload="none" aria-label="Under a full moon, an elder rests a hand on the shoulder of a young woman who holds a hand to her heart"></video><button data-loop>Play</button></figure>`+audioPh("grounding","Grounding","<p>Let your eyes move slowly around the space. Name three things that tell you where you are.</p><p>Feel your feet, seat or back being held. Nothing else is needed right now.</p>");
// Button text follows the video, however it was started or stopped.
// Every animation plays through once when it appears; the button rewatches it. Nothing auto-plays with reduced motion.
const label=(v,t)=>{v.nextElementSibling.textContent=t};
["play","pause","ended"].forEach(n=>document.addEventListener(n,e=>{const v=e.target;if(v.tagName==="VIDEO")label(v,n==="play"?"Pause":v.ended?"Play again":"Play")},true));
const playOnce=v=>{if(!v||matchMedia("(prefers-reduced-motion: reduce)").matches)return;v.muted=true;v.currentTime=0;v.play().catch(()=>{})};
let shownView="",heroSeen=false;
document.querySelector("#hero").addEventListener("click",e=>{const v=document.querySelector("#hero video");v.paused?v.play().catch(()=>{}):v.pause();e.stopPropagation()});
tooldlg.addEventListener("close",()=>{stopClips();const y=scrollY;render();scrollTo(0,y)});
function render(focus){clearInterval(timer);main.innerHTML=views[view]();
 const hero=$("#hero");hero.hidden=view!=="home";const hv=hero.querySelector("video");if(hero.hidden)hv.pause();
 if(view!==shownView){shownView=view;if(view==="home"&&!heroSeen){heroSeen=true;playOnce(hv)}playOnce(main.querySelector("video"))}
 const key=view==="name"?"name"+(flow.step||0):view==="underneath"?"under-"+under.tab:view;
 const at=view==="name"?main.querySelector("h2"):view==="underneath"?main.querySelector(".chips"):main.querySelector("h1");
 at.insertAdjacentHTML("afterend",`<p class="how">${HOW[key]}</p>`);
 if(view==="underneath"||view==="protect"||(view==="name"&&flow.step===5)){const ids=[...main.querySelectorAll("article [data-tool]")].map(b=>b.dataset.tool);plan.shown[view]=ids;plan.hidden=plan.hidden.filter(x=>!ids.includes(x))}
 const keep=main.querySelector("#keep");if(keep){const l=checkLines(view);if(l.length)keep.innerHTML=saveButton(view,l)}
 document.querySelectorAll("nav button").forEach(b=>b.dataset.go===view?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));
 if(tooldlg.open)renderTool();
 if(auId&&![...document.querySelectorAll(`[data-play="${auId}"]`)].some(b=>main.contains(b)||b.closest("dialog[open]")))au.pause();
 sync();
 if(focus){main.focus({preventScroll:true});scrollTo(0,0)}}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if("play" in d){const id=d.play;if(auId===id&&!au.paused)return au.pause();if(auId!==id){auId=id;au.src=`audio/${id}.mp3?v=g5`}au.play().catch(()=>{b.parentElement.querySelector("small").textContent="Audio didn't load. The words are in the transcript."});return}
 if("loop" in d){const v=b.previousElementSibling;v.paused?v.play().catch(()=>{}):v.pause();return}
 if("close" in d)return tooldlg.close();
 if(d.go){if(tooldlg.open)tooldlg.close();view=d.go;if(d.story)under.tab=d.story;return render(true)}
 if(b.id==="ground"||"ground" in d){stopClips();return $("#dlg").showModal()}
 if(b.id==="exit"||"exit" in d){au.pause();au.removeAttribute("src");document.body.innerHTML="";location.replace("https://www.google.com/search?q=weather");return}
 if(d.tool){flow.tool=d.tool;flow.after="";flow.mine="";flow.fix="";plan.hidden=plan.hidden.filter(x=>x!==d.tool);if(!plan.log.some(l=>l.id===d.tool))plan.log.push({id:d.tool,after:""});clearInterval(timer);au.pause();renderTool();if(!tooldlg.open)tooldlg.showModal();sync();tooldlg.scrollTop=0;playOnce($("#toolbody video"));return}
 if("next" in d){flow.step=(flow.step||0)+1;return render(true)}
 if("back" in d){flow.step--;return render(true)}
 if("reset" in d){flow={};return render(true)}
 if("more" in d){flow.page=(flow.page||0)+1;return render()}
 if("all" in d){under.all=!under.all;const y=scrollY;render();return scrollTo(0,y)}
 if("clear" in d){Object.assign(under,{need:[],feeling:[],part:[],belief:[],people:[],feeds:[],type:[],all:false});return render()}
 if("pall" in d){pr.all=!pr.all;const y=scrollY;render();return scrollTo(0,y)}
 if("pclear" in d){pr={pick:[],danger:"",all:false};return render(true)}
 if(d.need){filter={need:d.need,doorway:"all"};view="toolbox";return render(true)}
 if(d.chip){const v=d.v,k=d.chip;
  if(k==="tab")under.tab=v;else if(k.startsWith("u-")){const n=k.slice(2),l=under[n];under[n]=l.includes(v)?l.filter(a=>a!==v):[...l,v]}else if(k.startsWith("q-")){const [f,id]=k.slice(2).split(":");const p=prog(id);p[f]=p[f]===v?"":v;if(f==="status"&&["Exploring","Practicing","Part of my routine","Paused"].includes(p[f]))p.tried="yes";plan.open=id}
  else if(k==="c-need"){careNeed=!careNeed;drafts={}}
  else if(k.startsWith("w-")){const p=prog(k.slice(7)),l=p.with||[];p.with=l.includes(v)?l.filter(a=>a!==v):v===OWN?[v]:[...l.filter(a=>a!==OWN),v];plan.open=k.slice(7)}
  else if(k.startsWith("f-"))filter[k.slice(2)]=v;
  else if(k.startsWith("s-")){const flip=l=>(l||[]).includes(v)?l.filter(a=>a!==v):[...(l||[]),v];flow.page=0;
   if(k==="s-filter")flow.filter=v;else if(k==="s-sig")flow.sig=flip(flow.sig);else if(k==="s-need")flow.need=v==="unsure"?((flow.need||[]).includes(v)?[]:[v]):flip(flow.need).filter(a=>a!=="unsure");else if(k==="s-choose")flow.choose=v==="Nothing yet"?((flow.choose||[]).includes(v)?[]:[v]):flip(flow.choose).filter(a=>a!=="Nothing yet");else if(k==="s-access")flow.access=flip(flow.access);else{const n=k.slice(6);flow.met={...flow.met,[n]:v}}}
  else if(k==="p-pick")pr.pick=pr.pick.includes(v)?pr.pick.filter(a=>a!==v):[...pr.pick,v];
  else if(k==="p-danger")pr.danger=pr.danger===v?"":v;else{flow[k]=flow[k]===v?"":v;if(k==="kind"){flow.danger="";flow.choose=[];flow.page=0}}
  if(k==="after"){const l=plan.log.find(l=>l.id===flow.tool);if(l)l.after=flow.after;if(flow.after)prog(flow.tool).tried="yes"}
  const y=scrollY;render();scrollTo(0,y);[...(tooldlg.open?tooldlg:main).querySelectorAll(`[data-chip="${k}"]`)].find(x=>x.dataset.v===v)?.focus({preventScroll:true});return}
 if(d.copy){const box=b.closest(".ask"),say=m=>box.querySelector("[role=status]").textContent=m,no=()=>{box.querySelector("textarea").select();say("Copy didn't work here. The text is selected for you.")};if(!navigator.clipboard)return no();navigator.clipboard.writeText(box.querySelector("textarea").value).then(()=>say("Copied."),no);return}
 if(d.check){const lines=checkLines(d.check);if(lines.length&&!isSaved(d.check,lines))plan.checks.push({from:d.check,date:new Date().toLocaleString([], {dateStyle:"medium",timeStyle:"short"}),lines,note:""});const y=scrollY;render();return scrollTo(0,y)}
 if(d.uncheck){plan.checks.splice(+d.uncheck,1);const y=scrollY;render();return scrollTo(0,y)}
 if(d.record){if(tooldlg.open)tooldlg.close();plan.open=d.record;view="wisdom";render(true);main.querySelector(`[data-s="${d.record}"]`)?.scrollIntoView();return}
 if(d.add){plan.hidden=plan.hidden.filter(x=>x!==d.add);prog(d.add);plan.open=d.add;const y=scrollY;render();return scrollTo(0,y)}
 if(d.drop){plan.hidden.push(d.drop);delete plan.prog[d.drop];drafts={};plan.log=plan.log.filter(l=>l.id!==d.drop);const y=scrollY;render();return scrollTo(0,y)}
 if(d.del){wisdom.splice(+d.del,1);return render()}
 if("erase" in d){wisdom=[];drafts={};careNeed=false;flow={};pr={pick:[],danger:"",all:false};Object.assign(under,{need:[],feeling:[],part:[],belief:[],people:[],feeds:[],type:[],edits:{},all:false});plan=newPlan("Everything on this page is erased. Files you already saved are still on your device.");return render()}
 if(d.save){const day=new Date().toISOString().slice(0,10);
  if(d.save==="summary")saveFile(`my-plan-${day}.txt`,summary(),"text/plain");
  if(d.save==="backup")saveFile(`my-plan-backup-${day}.json`,backup(),"application/json");
  const say=m=>{plan.msg=m;main.querySelector('[role=status]').textContent=m};
  if(d.save==="copy")navigator.clipboard?.writeText(summary()).then(()=>say("Copied."),()=>say("Copy didn't work here. Open the preview and select the text.")) ;
  else say("Download started. If nothing appears in your downloads, use Copy summary.");return}
 if(b.id==="show"){tooldlg.querySelector("video")?.play().catch(()=>{});clearInterval(timer);const orb=$("#orb"),cue=$("#cue");let s=0;
  const tick=()=>{const p=s%10;if(p===0){orb.style.transitionDuration="4s";orb.style.transform="scale(1.15)";cue.textContent="Breathe in, about 4"}if(p===4){orb.style.transitionDuration="6s";orb.style.transform="scale(.6)";cue.textContent="Breathe out, about 6"}s++};tick();timer=setInterval(tick,1000)}
 if(b.id==="pause"){stopClips();clearInterval(timer);const o=$("#orb");o.style.transform=getComputedStyle(o).transform;$("#cue").textContent="Paused"}
});
$("#ground").addEventListener("click",()=>{clearInterval(timer)});
document.addEventListener("input",e=>{if(e.target.id==="words")flow.words=e.target.value;if(e.target.dataset.edit)under.edits[e.target.dataset.edit]=e.target.value;const k=main.querySelector("#keep");if(k){const l=checkLines(view);k.innerHTML=l.length?saveButton(view,l):""}});
document.addEventListener("input",e=>{const k=e.target.dataset.plan;if(k){plan[k]=e.target.value;main.querySelector("pre").textContent=summary()}});
document.addEventListener("change",e=>{
 if(e.target.id==="safe"){plan.safe=e.target.checked;main.querySelectorAll("[data-save]").forEach(b=>b.disabled=!plan.safe)}
 if(e.target.id==="upload"){const f=e.target.files[0];if(!f)return;
  const done=t=>{const ok=restore(t);plan.msg=ok?"Your plan is back. Visit Name what you experience, What's Underneath or Pick the Right Strategy to see your choices.":"That file couldn't be read. Choose a backup ending in .json.";render()};
  f.size>500000?done(""):f.text().then(done)}
});
document.addEventListener("input",e=>{const k=e.target.dataset.prog;if(k){const [f,id]=k.split(":");prog(id)[f]=e.target.value;main.querySelector("pre").textContent=summary()}});
document.addEventListener("input",e=>{const i=e.target.dataset.note;if(i){plan.checks[i].note=e.target.value;main.querySelector("pre").textContent=summary()}});
document.addEventListener("submit",e=>{if(e.target.id==="add"){e.preventDefault();const v=$("#item").value.trim();if(v){wisdom.push(v);render()}}});
render();

// Ground me plays once each time it opens; tap the card or button to stop or rewatch.
const gd=$("#dlg"),gv=gd.querySelector("video");
new MutationObserver(()=>{gd.open?playOnce(gv):gv.pause()}).observe(gd,{attributes:true,attributeFilter:["open"]});
gv.addEventListener("click",()=>gv.paused?gv.play().catch(()=>{}):gv.pause());

$("#dlg").addEventListener("close",()=>au.pause());
const pin=()=>{$("#stuck").hidden=$("header .safe").getBoundingClientRect().bottom>=0};
addEventListener("scroll",pin,{passive:true});addEventListener("resize",pin);pin();
document.addEventListener("input",e=>{const k=e.target.dataset.draft;if(k)drafts[k]=e.target.value});
