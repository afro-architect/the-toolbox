// My plan: summary, backup and restore. Everything happens in the browser; nothing is sent anywhere.
const newPlan=msg=>({note:"",contacts:"",safe:false,msg:msg||"",log:[],shown:{},prog:{},hidden:[],open:"",checks:[]});
let plan=newPlan();
const WHO=["A friend","Family","A group","An advocate","Your ancestors","Faith","I prefer my own company at the moment"];
const STATUS=["Want to try","Exploring","Practicing","Part of my routine","Paused","Not for me"];
const planIds=()=>[...new Set([...plan.log.map(l=>l.id),...Object.keys(plan.prog),...Object.values(plan.shown).flat()])].filter(id=>!plan.hidden.includes(id));
const prog=id=>plan.prog[id]||(plan.prog[id]={tried:"",status:"",liked:"",disliked:""});
const afterOf=id=>(plan.log.find(l=>l.id===id)||{}).after;
function tracker(){
 const ids=planIds(),others=TOOLS.filter(t=>!ids.includes(t.id));
 return `<h2>My strategies</h2><p>Strategies you were shown or opened appear here. Tap one to record how it's going.</p>
 ${ids.map(id=>{const t=TOOLS.find(x=>x.id===id),p=plan.prog[id]||{};return `<details class="card" data-s="${id}" ${plan.open===id?"open":""}><summary><b>${t.title}</b> <span class="tag">${p.status||(p.tried==="yes"?"Tried":"Not tried yet")}</span></summary>
 <fieldset><legend>Have you tried it?</legend>${chips("q-tried:"+id,[["yes","Yes"],["no","Not yet"]],p.tried)}</fieldset>
 <fieldset><legend>Where are you with it?</legend>${chips("q-status:"+id,STATUS.map(x=>[x,x]),p.status)}</fieldset>
 <fieldset><legend>Who comes with you</legend>${chips("w-with:"+id,WHO.map(w=>[w,w]),p.with||[])}</fieldset>
 ${afterOf(id)?`<p>Right after trying, it felt: ${afterOf(id)}</p>`:""}
 <label>What I liked<textarea rows="2" data-prog="liked:${id}">${esc(p.liked||"")}</textarea></label>
 <label>What I didn't like<textarea rows="2" data-prog="disliked:${id}">${esc(p.disliked||"")}</textarea></label>
 <p class="row"><button data-tool="${id}">Open the steps</button><button data-drop="${id}">Remove from my plan</button></p></details>`}).join("")||"<p>No strategies yet. Try Name what you experience, or add one below.</p>"}
 <details id="addmore"><summary>Add another strategy</summary><div class="chips">${others.map(t=>`<button data-add="${t.id}">${t.title}</button>`).join("")}</div></details>`;
}
const KIND={good:"Something good",over:"A lot or overwhelming",harm:"Harm or danger",unsure:"Not sure"};
const WHEN={past:"Past",now:"Happening now",unsure:"Unsure"};
const FROM={name:"Name what you experience",underneath:"What's Underneath"};
// Lines describing the answers on screen now, for a dated check-in the person chooses to keep.
function checkLines(from){
 const L=[],add=(h,v,sep=", ")=>{v=[].concat(v||[]).filter(Boolean);if(v.length)L.push(h+": "+v.join(sep))};
 if(from==="name"){
  add("Kind of moment",KIND[flow.kind]);add("Harm is",WHEN[flow.danger]);add("Capacity I had",flow.capacity);
  add("What I noticed",flow.sig);add("In my own words",flow.words);
  add("Needs",(flow.need||[]).map(n=>n==="unsure"?"Not sure or none":needName(n)+((flow.met||{})[n]?" ("+flow.met[n]+")":"")));
  add("What I could choose",flow.choose);add("What would help",flow.access);
 }else{
  add("Needs",under.need.map(needName));add("Feelings",under.feeling);
  add("Parts that fit",under.part.map(p=>PARTS.find(x=>x[0]===p)[1]));
  add("Beliefs that fit",under.belief.map(i=>`"${BELIEFS[i][0]}" Kinder possibility: ${under.edits[i]??BELIEFS[i][2]}`),"; ");
  add("After time with someone",under.people);add("What feeds or gets in the way",under.feeds);
 }
 if(L.length)add("Strategies shown",(plan.shown[from]||[]).map(id=>TOOLS.find(t=>t.id===id).title));
 return L;
}
const isSaved=(from,lines)=>plan.checks.some(c=>c.from===from&&c.lines.join("\n")===lines.join("\n"));
const saveButton=(from,lines)=>isSaved(from,lines)?'<button disabled>Saved to My plan</button>':`<button class="primary" data-check="${from}">Save this check-in to My plan</button>`;
function checkins(){
 const now=Object.keys(FROM).map(f=>[f,checkLines(f)]).filter(([f,l])=>l.length&&!isSaved(f,l));
 return `<h2>My check-ins</h2><p>A dated record from Name what you experience and What's Underneath. You choose what to keep, and only saved check-ins go into your download summary.</p>
 ${now.map(([f,l])=>`<div class="card"><h3>${FROM[f]}: not saved yet</h3><ul>${l.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${saveButton(f,l)}</div>`).join("")}
 ${plan.checks.map((c,i)=>`<details class="card"><summary><b>${FROM[c.from]}</b> <span class="tag">${esc(c.date)}</span></summary><ul>${c.lines.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
 <label>My note (what was happening, what changed)<textarea rows="2" data-note="${i}">${esc(c.note)}</textarea></label><p><button data-uncheck="${i}">Delete this check-in</button></p></details>`).reverse().join("")||(now.length?"":"<p>No check-ins yet. Answer a few questions in Name what you experience or What's Underneath, then save.</p>")}`;
}
function summary(){
 const L=[],add=(h,v)=>{v=[].concat(v||[]).filter(Boolean);if(v.length)L.push("",h,...v.map(x=>"- "+x))};
 const tool=id=>TOOLS.find(t=>t.id===id).title;
 add("What I want my therapist to know",plan.note);
 plan.checks.forEach(c=>add(`${FROM[c.from]} check-in, ${c.date}`,[...c.lines,c.note&&"My note: "+c.note]));
 add("Experiences (Pick the Right Strategy)",[...pr.pick.map(k=>EXPERIENCES.find(e=>e[0]===k)[2]),pr.danger&&"Around me: "+WHEN[pr.danger]]);
 add("My strategies",planIds().map(id=>{const p=plan.prog[id]||{};return [tool(id),"tried: "+(p.tried==="yes"||afterOf(id)?"yes":"not yet"),p.status&&"progress: "+p.status,(p.with||[]).length&&"who comes with me: "+p.with.join(", "),afterOf(id)&&"right after: "+afterOf(id),p.liked&&"liked: "+p.liked,p.disliked&&"didn't like: "+p.disliked].filter(Boolean).join("; ")}));
 add("What has helped me",wisdom);add("People or services I can contact",plan.contacts);
 return ["My plan (from The Toolbox)","Self-reported notes, not a diagnosis or assessment.","Date: "+new Date().toLocaleDateString(),...(L.length?L:["","Nothing recorded yet."])].join("\n");
}
const backup=()=>JSON.stringify({app:"toolbox",v:1,flow,under,pr,wisdom,note:plan.note,contacts:plan.contacts,log:plan.log,shown:plan.shown,prog:plan.prog,hidden:plan.hidden,checks:plan.checks},null,1);
// Accept only known values from a file, so a damaged or altered backup can't break the page.
function restore(text){
 let d;try{d=JSON.parse(text)}catch(e){return false}
 if(!d||d.app!=="toolbox")return false;
 const obj=o=>o&&typeof o==="object"?o:{};
 const str=s=>typeof s==="string"?s.slice(0,4000):"";
 const one=(v,ok)=>ok.includes(v)?v:"";
 const many=(v,ok)=>Array.isArray(v)?[...new Set(v.filter(x=>ok.includes(x)))]:[];
 const needs=NEEDS.map(n=>n[0]),ids=TOOLS.map(t=>t.id),f=obj(d.flow),u=obj(d.under),p=obj(d.pr);
 const met={};needs.forEach(n=>{const v=one(obj(f.met)[n],["met","unmet","partly","unsure"]);if(v)met[n]=v});
 const edits={};BELIEFS.forEach((b,i)=>{if(typeof obj(u.edits)[i]==="string")edits[i]=str(u.edits[i])});
 flow={capacity:one(f.capacity,["little","some","lot"]),kind:one(f.kind,Object.keys(KIND)),danger:one(f.danger,Object.keys(WHEN)),
  sig:many(f.sig,Object.values(SIGNALS).flatMap(g=>g.list.map(x=>x[0]))),words:str(f.words),need:many(f.need,[...needs,"unsure"]),met,
  choose:many(f.choose,[...CHOICES.map(c=>c[0]),"Nothing yet"]),access:many(f.access,ACCESS.map(c=>c[0]))};
 Object.assign(under,{need:many(u.need,needs),feeling:many(u.feeling,FEEL_GROUPS.flatMap(g=>g.list.map(x=>x[0]))),part:many(u.part,PARTS.map(x=>x[0])),belief:many(u.belief,BELIEFS.map((b,i)=>String(i))),people:many(u.people,extraWords("people")),feeds:many(u.feeds,extraWords("feeds")),edits});
 pr={pick:many(p.pick,EXPERIENCES.map(e=>e[0])),danger:one(p.danger,Object.keys(WHEN)),all:false};
 wisdom=Array.isArray(d.wisdom)?d.wisdom.filter(x=>typeof x==="string").map(str):[];
 const prg={};ids.forEach(id=>{const q=obj(d.prog)[id];if(q&&typeof q==="object")prg[id]={tried:one(q.tried,["yes","no"]),status:one(q.status,STATUS),with:many(q.with,WHO),liked:str(q.liked),disliked:str(q.disliked)}});
 const shown={};["name","underneath","protect"].forEach(k=>shown[k]=many(obj(d.shown)[k],ids));
 const checks=(Array.isArray(d.checks)?d.checks:[]).filter(c=>c&&Object.hasOwn(FROM,c.from)&&Array.isArray(c.lines)).slice(-200).map(c=>({from:c.from,date:str(c.date),lines:c.lines.map(str),note:str(c.note)}));
 plan={...plan,checks,prog:prg,shown,hidden:many(d.hidden,ids),note:str(d.note),contacts:str(d.contacts),log:Array.isArray(d.log)?d.log.filter(l=>l&&ids.includes(l.id)).map(l=>({id:l.id,after:one(l.after,["better","same","harder"])})):[]};
 return true;
}
function saveFile(name,text,type){
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}
// Self-care rainbow: the kinds of care tried or listed, so losing one doesn't leave nothing.
const HUES=["#8e4a3b","#b5651d","#c9972c","#6b7d3a","#3f7a5c","#2f7177","#3d6391","#5a558f","#7d4a7a","#9a4560"];
function rainbow(){
 const kinds=[...new Set(planIds().filter(id=>afterOf(id)||(plan.prog[id]||{}).tried==="yes").map(id=>TOOLS.find(t=>t.id===id).type))];
 const all=[...kinds,...wisdom];
 return `<h2>My care rainbow</h2><p>Each color is a kind of care you've tried or added. With several, losing one still leaves you something.</p>${all.length?`<div class="rainbow" aria-hidden="true">${all.map((k,i)=>`<i style="background:${HUES[i%HUES.length]}"></i>`).join("")}</div><ul class="hues">${all.map((k,i)=>`<li><i style="background:${HUES[i%HUES.length]}"></i>${esc(k)}</li>`).join("")}</ul>${all.length<3?"<p>If you like, try one that's different: something with your body, with people, or with your hands.</p>":""}`:"<p>No colors yet. Anything you try or add will show here.</p>"}`;
}
function planView(){const off=plan.safe?"":"disabled";return `<h1>My plan</h1>
<h2>My wisdom</h2><p>Songs, foods, prayers, people, rituals and tools that have helped.</p>
<form id="add" class="row" style="margin:14px 0"><input type="text" id="item" aria-label="Something that helps" placeholder="Something that helps"><button class="primary">Add</button></form>
<ul>${wisdom.map((w,i)=>`<li>${esc(w)} <button data-del="${i}" aria-label="Remove ${esc(w)}">Remove</button></li>`).join("")||"<li>Nothing here yet.</li>"}</ul>
${rainbow()}
${checkins()}
${tracker()}
${careRequests()}
<h2>Notes</h2>
<label>What I want my therapist to know (optional)<textarea rows="3" data-plan="note">${esc(plan.note)}</textarea></label>
<label>People or services I can contact (optional)<textarea rows="2" data-plan="contacts">${esc(plan.contacts)}</textarea></label>
<h2>Before you save or share</h2>
<div class="note"><p>We don't receive or keep your answers. A file you save is yours to protect.</p>
<p>Anyone who can open your device, downloads, cloud backup or messages may read it. If someone monitors or controls your phone or accounts, don't save it there. In legal or custody situations, written notes may be requested, so consider asking an advocate or lawyer first.</p></div>
<label><input type="checkbox" id="safe" ${plan.safe?"checked":""}> I've thought about who could see this</label>
<details><summary>Preview what will be included</summary><pre>${esc(summary())}</pre></details>
<p class="row"><button class="primary" data-save="summary" ${off}>Download summary to share</button><button data-save="backup" ${off}>Download backup to reupload</button><button data-save="copy" ${off}>Copy summary</button></p>
<h2>Bring back a saved plan</h2><p>Choose your backup file (the one ending in .json). It replaces what's on the page now.</p>
<input type="file" id="upload" accept=".json,application/json" aria-label="Backup file">
<p role="status">${esc(plan.msg)}</p>
<button data-erase>Erase everything</button>`}
