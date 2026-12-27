// Additions from the photo intake. Creators are credited; all wording is our own.
NEEDS.push(["creativity","Creativity and making"]);
const adds=(ids,need)=>ids.forEach(id=>TOOLS.find(x=>x.id===id).needs.push(need));
adds(["hum","absorb"],"creativity");
const T=(src,...a)=>TOOLS.push({...t(...a),src});
T("Dr. Mariel Buqué","trust","Start with one small choice","Self-trust","autonomy safety","fear,looping,not sure","wisdom",["Pick something small: what to drink, which way to walk.","Decide without asking anyone, if that is safe.","Notice that you chose. It does not have to be the best choice."]);
T("","mine","Is this mine?","Discernment","fairness autonomy voice","sadness,anger,not sure","wisdom",["Write the criticism as they said it.","Is it about something you did, or about who you are?","Useful feedback names a specific thing and leaves you a choice. Control demands that you shrink.","Keep what helps. Set down the rest."],"Not sure is an answer. Someone who knows your work may help you sort it.","around-me");
T("@myeasytherapy","mistake","After a mistake","Self-compassion","autonomy limits safety","sadness,fear,looping","wisdom",["Pause. Feel your feet and let one breath out slowly.","Stick to what happened, without judging who you are.","Answer the questions below."],"Blame someone pushed onto you is not automatically your mistake.");
T("Nawal Mustafa","validate","Say it back to yourself","Self-compassion","voice safety","sadness,anger,fear","wisdom",["Try: \"Today was hard for me.\"","Or: \"It's okay that I said no.\"","Or: \"Not everyone has to like me.\"","Or: \"I trust you.\"","Ask: what would help a little?"],"Skip any sentence that doesn't feel true.");
T("Dr. Thema Bryant","proof","Keep proof of your work and worth","Documentation","fairness creativity safety","sadness,anger,not sure","wisdom",["Save dated copies of your work, thanks and results.","Note who saw you do it.","Look at it when someone tries to dim what you know you did."],"Keep it on a device and account that only you control.","around-me");
T("","witnesses","Gather your witnesses","Community care","connection fairness safety","anger,fear,sadness","wisdom",["List who saw what happened or knows your work.","Ask one of them what they remember, in their own words.","Ask whether they would say so if it matters."],"Think about who might pass this on before you tell them.","around-me");
T("","routes","Find another route","Advocacy","fairness autonomy","anger,fear,sadness","wisdom",["Name the exact thing being blocked.","List other doors: another office, a mutual aid group, a union, an ombudsperson, legal aid.","Ask for decisions and reasons in writing.","Ask one person to make a call with you."],"Deadlines can apply to complaints. Ask an advocate or legal aid early.","around-me");
T("Kelly Hayes, Mariame Kaba and Dean Spade","collective","Join others upstream","Collective care","fairness connection","anger,sadness","wisdom",["Self-care alone cannot fix harm that institutions cause.","Find people already working on it.","Choose a role that fits your capacity. Resting is allowed."],"Public action can carry risk. Learn the risks before you join.","around-me");
T("Dean Spade","group","Is this group feeding me?","Healthy organizing","connection safety limits","sadness,anger,not sure","wisdom",["Are newcomers welcomed and oriented?","Are decisions made openly?","Are expectations clear, and is feedback given with care?","Can others learn the work, so no one person holds it all?","Do you find dignity, belonging, safety and room to create?"],"A no is information. It is not proof that you failed.","around-me");
T("Lalah Delia","place","Does this place nourish or deplete me?","Discernment","safety limits","sadness,anger,numb","wisdom",["Think of one place: work, school, home, a group, a feed.","What does it give you? What does it take?","Choose one: stay with support, limit contact, or plan an exit."],"Leaving is not always safe or affordable. There is no pressure to.","around-me");
T("","create","Make something badly on purpose","Creativity","creativity play","numb,sadness,looping,joy","wisdom",["Grab whatever is near: a pen, a beat, scraps, your voice.","Make it badly, on purpose, for two minutes.","No one has to see it. It does not have to be finished."]);
T("adrienne maree brown, Pleasure Activism, and Earthseed Holistic","pleasure","List small pleasures","Joy and rest","play rest creativity","numb,sadness,joy","wisdom",["List small things that feel good to your senses.","Choose one for today.","If you organize: what would make this work feel good, not only urgent?"]);
T("","culture","Return to your own traditions","Culture","connection creativity safety","sadness,joy,love","wisdom",["Choose a song, dance, food, language or ceremony that is yours.","Sit with an elder or healer if you have one.","Still looking for yours? Start with one question to a relative or community."],"Invitations into another people's ceremony are theirs to give.","between-us");
T("","ask","Ask with a yes-or-no list","Asking for help","connection voice rest","sadness,fear,numb","wisdom",["Send: \"I don't know how to ask, so here is a list. Yes or no is enough.\"","List small things: a meal, a ride, company, a call, help with laundry.","A no is about their capacity, not your worth."],"Choose someone who has been safe with you.","between-us");
T("","sharp","Cool water or a sharp taste","Somatic","safety","fear,anger,numb","body",["Hold something cool, or splash cool water on your face.","Or taste something sour or gingery.","Notice the change, if there is one."],"Skip the cold if you have a heart condition, a low heart rate or an eating disorder, unless a clinician says it is fine.");
// Water, forest and movement.
EV.water=["Time near water is linked with better mood and wellbeing. Studies vary and cannot prove cause.","https://bluehealth2020.eu/publications/systematic-review-bluespace/"];
EV.forest=["Promising for short-term anxiety and low mood. One 2026 review rated the certainty very low.","https://pmc.ncbi.nlm.nih.gov/articles/PMC12932220/"];
EV.move=["Walking, jogging, yoga and strength training have reduced depression in trials. Exercise can also raise BDNF, a protein that helps brain cells grow and connect.","https://www.bmj.com/content/384/bmj-2023-075847"];
T("","water","Sit by water","Nature","safety rest","fear,looping,numb,sadness","water",["Go to water you can reach: a lake, river, ocean or fountain.","Watch it move, or listen to it, for a few minutes.","No water nearby? Try a bath, a bowl for your hands or a recording of waves."],"Stay where you feel safe. Don't swim alone or when you're overwhelmed.");
T("","forest","Forest bathing","Nature","rest safety","fear,sadness,looping,anger","forest",["Find trees: a forest, a park or one tree on your block.","Walk, roll or sit slowly. There is nowhere to get to.","Notice something you see, hear, smell and touch."],"Go where you feel safe, with company if that helps. Watch for heat, ticks and plants that sting.");
T("John Ratey","move","Move until you're warm","Movement","play autonomy","sadness,anger,looping,numb","move",["Pick movement you like: a brisk walk or roll, dancing, cycling or swimming.","Moderate means warmer and breathing faster: you can talk but not sing.","Ten minutes counts. Build up only if it feels good."],"Ask a clinician first if you have a health condition or haven't moved much lately. If exercise feels compulsive or you have an eating disorder, check with your care team.");
// Words that help, folded into an existing strategy.
Object.assign(TOOLS.find(x=>x.id==="listen"),{steps:["Ask: \"Comfort, help or company?\"","Try: \"Thank you for telling me. I believe you. I'm here.\"","Skip \"look on the bright side\", \"everything happens for a reason\" and \"I know exactly how you feel\".","Ask before touching. Respect a no."]});
EXPERIENCES.splice(EXPERIENCES.findIndex(e=>e[0]==="seen"),0,
 ["critiqued","Around me","I've been criticized until I gave in","My own judgment still counts.",["mine","trust","validate","create"]],
 ["discredit","Around me","Someone is working to discredit me","This may be about control, not my worth.",["proof","witnesses","log","mine"]],
 ["barred","Around me","I'm being blocked from resources or opportunities","Being shut out is not proof I don't belong.",["routes","proof","witnesses","collective"]],
 ["state","Around me","Institutions or state violence are harming me or my people","This is bigger than self-care, and I shouldn't have to face it alone.",["collective","routes","culture","witness"]],
 ["abandon","Inside me","I keep leaving myself to keep others comfortable","I can come back to myself in small steps.",["trust","validate","check","create"]],
 ["mistake","Inside me","I'm spiralling after a mistake","A mistake is something I did, not who I am.",["mistake","validate","repair"]],
 ["burnout","Any time","I'm burned out from work, care or organizing","Rest and shared load are not quitting.",["pleasure","group","support","ask"]]);
BELIEFS.push(
 ["I can't trust my own judgment.","autonomy","I can practice with small choices."],
 ["I'm only worthy if people approve.","fairness","My worth may not be up for a vote."],
 ["It isn't safe to be seen.","safety","With some people, in some places, it may be."],
 ["Asking makes me a burden.","connection","Some people may be glad to be asked."],
 ["If they criticize it, it must be bad.","creativity","Criticism is one view. I can keep making."],
 ["What I make doesn't matter.","creativity","Making it can matter even if no one sees it."]);
// Connection and nourishment check-ins: [words, strategy ids]
const L=s=>s.split(";").map(r=>{const [w,i]=r.split("|");return [w,i.split(" ")]});
const EXTRA={
 people:{title:"After time with one person or group, I notice...",groups:[
  ["Signs of safety",L("I can be myself|joy bid;They ask and listen|bid joy;My no is respected|bid check;They follow through|bid elder;They own their part and repair|repair;I feel calmer or more like me|joy elder")],
  ["Signs it drains me",L("I dread it|place check;I need to recover after|place sense;I shrink what I share|validate check place;I second-guess myself|mine trust;I keep replaying it|unhook mine;I feel afraid or watched|advocate log")]]},
 feeds:{title:"What is feeding me, and what is getting in the way?",groups:[
  ["Meaning I want more of",L("Belonging|culture elder group;Purpose|collective step;Awe|water forest pleasure orient culture;My story|proof witness culture;Creativity|create pleasure")],
  ["What steadies me",L("Sleep and rest|flare pleasure;Less noise and input|water forest orient sense;Safe people|bid ask witness;A slower pace|breathe step;Clear boundaries|check;Routine|double ifthen;Movement and breath|move shake breathe")],
  ["What gets in the way",L("Too much stimulation|sense orient;Constant urgency|breathe step;Doing everyone's part|support ask;People-pleasing|check validate;Doomscrolling|absorb ifthen;No downtime|pleasure support;Missed meals or water|step double")]]}};
const extraIds=(k,w)=>EXTRA[k].groups.flatMap(g=>g[1]).find(x=>x[0]===w)[1];
const extraWords=k=>EXTRA[k].groups.flatMap(g=>g[1].map(x=>x[0]));
