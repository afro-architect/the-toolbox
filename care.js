// Care requests and calling-in guide. Draft wording. Nothing is sent from the site.
const OWN="I prefer my own company at the moment";
const HELPERS=["A friend","Family","A group","An advocate"];
const ASK={witness:"listen to me without trying to fix it",advocate:"help me think through a safety plan",contact:"help me think through how much contact feels right with someone",breathe:"take a few slow breaths with me",orient:"look around with me and name what is here now",feet:"sit with me while I feel my feet on the floor",shake:"shake it out or move to a song with me",hum:"sing or hum a familiar song with me",sense:"help me gather a few things that feel comforting",step:"keep me company while I take one small step",thought:"help me look at what does and does not support a worry",howto:"help me work out one next step",ifthen:"help me make a simple plan for a hard moment",loop:"listen while I sort out what a repeating worry may be trying to do",absorb:"do something hands-on with me",unhook:"remind me that a thought is only a thought",part:"listen with curiosity while I describe a side of me that is trying to protect me",check:"practice a short pause line with me",bid:"sit with me or check in",listen:"trade some listening time with me",repair:"set aside a calm time to talk and repair",elder:"share a story, prayer or time together",log:"help me keep a clear record of what happened",support:"take one task off my list",joy:"let me share a good moment with you",flare:"help with the basics while my body needs care",double:"be nearby or on a call while I start a task",trust:"let me make a small choice and back me up",mine:"help me sort useful feedback from what I can leave behind",mistake:"help me figure out what is mine to repair",validate:"remind me of the kind, true things you see in me",proof:"help me gather a record of what I have made and done",witnesses:"share what you saw or know about my work",routes:"help me look for another way forward",collective:"join me in working on a problem we share",group:"talk with me about whether this group gives and takes fairly",place:"help me think about which places are good for me",create:"make something with me, just for fun",pleasure:"enjoy a small good thing with me",culture:"cook, sing or celebrate something from our culture with me",ask:"choose one thing from my list that you can help with",sharp:"bring me something cool or strong-tasting and stay close",water:"spend a few quiet minutes near water with me",forest:"take a slow walk or roll among trees with me",move:"move or dance with me"};
let careNeed=false,drafts={};
const namedNeeds=()=>[...new Set([...(flow.need||[]),...under.need])].filter(n=>n!=="unsure");
const needsFor=x=>{const n=namedNeeds().filter(k=>x.needs.includes(k));return (n.length?n:x.needs).map(needName)};
function message(who,tools){
 const hi={"A friend":"Hi, could you support me with something?","Family":"Hi, I could use some family support.","A group":"Hi all, I could use some support.","An advocate":"Hello, I would like your help as an advocate."}[who];
 const asks=tools.length===1?[`Could you ${ASK[tools[0].id]}?`]:["Could you help with any of these?",...tools.map(t=>`- ${ASK[t.id][0].toUpperCase()+ASK[t.id].slice(1)}`)];
 const needs=[...new Set(tools.flatMap(needsFor))];
 return [hi,...asks,...(careNeed?[`What I'm needing: ${needs.join(", ").toLowerCase()}.`]:[]),"It's okay to say no or suggest another way."].join("\n");
}
function request(who,tools,key){
 return `<div class="ask"><label><b>A request for ${who.toLowerCase()}</b><textarea rows="${7+(tools.length>1?tools.length:0)}" data-draft="${key}">${esc(drafts[key]??message(who,tools))}</textarea></label><p class="row"><button class="primary" data-copy="${key}">Copy request</button></p><p role="status"></p></div>`;
}
const needToggle=()=>chips("c-need",[["need","Include what I'm needing"]],careNeed?["need"]:[]);
const askNote="<p><small>You can edit this first. Your notes, feelings and check-ins are not added. Nothing is sent from this site, so send it only to someone who feels safe.</small></p>";
function callIn(who,needs){
 const faith=who==="Faith";
 return `<details class="ways"><summary>A way to call in ${faith?"your faith":"your ancestors"}</summary><ol><li>Settle in a way that is comfortable: a seat, a candle, a photo, a song or nothing at all.</li><li>${faith?"Turn toward God, Spirit or whatever you hold sacred, with your own words, prayer or silence.":"Call in only those who are loving and safe for you, by name or as “those who wish me well.” You don't have to invite anyone who caused harm."}</li><li>Ask for what you need: “I am asking for ${esc(needs.join(", ").toLowerCase())}. Help me notice it and receive it.”</li><li>Pause and notice. A memory, a feeling, an idea or nothing may come. Nothing is not failure.</li><li>Give thanks, close in your own way and look around the room.</li></ol><p><small>Follow the ways of your own tradition. Some practices need an elder or faith leader. Stop if it feels unsettling.</small></p></details>`;
}
function care(x){
 const w=(plan.prog[x.id]||{}).with||[],helpers=w.filter(v=>HELPERS.includes(v));
 return (w.includes(OWN)?"<p>Your own company counts. You can change this whenever you like.</p>":"")
  +["Your ancestors","Faith"].filter(v=>w.includes(v)).map(v=>callIn(v,needsFor(x))).join("")
  +(helpers.length?needToggle()+helpers.map(v=>request(v,[x],x.id+"|"+v)).join("")+askNote:"");
}
function careRequests(){
 const by=HELPERS.map(v=>[v,planIds().filter(id=>((plan.prog[id]||{}).with||[]).includes(v)).map(id=>TOOLS.find(t=>t.id===id))]).filter(([,t])=>t.length);
 return `<h2>Ask for care</h2>`+(by.length?needToggle()+by.map(([v,t])=>request(v,t,"plan|"+v+"|"+t.map(a=>a.id))).join("")+askNote:"<p>Choose who comes with you on a strategy, and a short request you can edit will appear here.</p>");
}
