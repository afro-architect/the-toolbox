const NEEDS=[
 ["safety","Safety and care"],["autonomy","Choice, skill and identity"],["voice","Saying what I need and feel"],
 ["play","Play and spontaneity"],["limits","Limits and steadiness"],["connection","Connection and belonging"],["rest","Rest"],["fairness","Fairness and dignity"]];
const FEELINGS=["love","joy","surprise","anger","sadness","fear","numb","looping","not sure"];
const RESPONSES=[
 ["Fight","Dignity, fairness, boundaries","Name the need before the accusation."],
 ["Flight","Distance, control","Say when you'll come back."],
 ["Freeze","Time, not being noticed","Try one small movement or choice."],
 ["Fawn (appeasing)","Connection, avoiding escalation","\"Let me check and get back to you.\""],
 ["Flop (collapse)","Getting through the inescapable","Rest and warmth, then orient. New or unexplained fainting needs a doctor."]];
const EV={
 cbt:["Skill from CBT. CBT has a strong research base; one card is not the full therapy.","https://www.nice.org.uk/guidance/NG116/chapter/recommendations"],
 body:["Supports wellbeing. Promising research, with high risk of bias.","https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/jts.22968"],
 parts:["Parts-informed. Promising but limited research.","https://www.tandfonline.com/doi/full/10.1080/13284207.2025.2533127"],
 rum:["Draws on research about rumination; not tested as this single card.","https://pmc.ncbi.nlm.nih.gov/articles/PMC3357968/"],
 wisdom:["Practice and lived wisdom. Not clinically tested here.",""]};
// t(id,title,type,needs,feelings,evidence,steps,caution,doorway)
const t=(id,title,type,needs,states,ev,steps,caution="Stop at any time.",doorway="inside-me")=>({id,title,type,needs:needs.split(" "),states:states.split(","),ev,steps,caution,doorway});
const TOOLS=[
 t("breathe","Longer exhale","Self-regulation","safety rest","fear,anger","body",["Breathe in for about 4.","Let the breath out for about 6.","No holding. Change the counts to suit you."],"If breath focus is uncomfortable, look around the room instead."),
 t("orient","Look around the room","Somatic","safety autonomy","fear,numb,surprise","body",["Let your eyes move slowly around the space.","Name three things that tell you where you are."],"If looking around makes you more alert, rest your eyes on one kind object."),
 t("feet","Feet on the floor","Somatic","safety","fear,numb,looping","body",["Press your feet, or whatever is supported, gently down.","Notice what holds you."]),
 t("shake","Gentle shake","Somatic","play rest","anger,fear,numb","body",["Shake your hands or shoulders, as much as is comfortable.","Pause and notice."],"Skip if movement hurts."),
 t("hum","Hum or sing","Somatic","play connection","sadness,fear,joy","body",["Hum a song that feels like home.","Feel the sound in your chest or face."]),
 t("sense","Sensory kit","Self-regulation","safety rest","numb,fear,anger","wisdom",["Choose a texture, scent, temperature or sound.","Give it one full minute."]),
 t("step","Tiny next step","CBT and skills","autonomy limits","sadness,looping,numb","cbt",["Pick something that takes two minutes.","Do only that. Stopping afterwards counts."]),
 t("thought","Thought check","CBT and skills","autonomy fairness","sadness,fear,looping","cbt",["Write the thought as a sentence.","What supports it? What doesn't?","Is any part of this a real injustice? Name that too."]),
 t("howto","From why to how","Rumination","autonomy","looping,sadness","rum",["Notice the \"why\" question.","Ask: what happened, and what is one next step?"]),
 t("ifthen","If-then plan","Rumination","limits autonomy","looping,fear","cbt",["\"If I notice the loop at ___, then I'll ___.\"","Keep the action small."]),
 t("loop","What is the loop for?","Parts-informed","safety autonomy","looping,fear","parts",["Ask whether it is trying to prevent, solve or protect something.","Thank it. You don't have to obey it."]),
 t("absorb","Absorb in doing","Rumination","play rest","looping,sadness","wisdom",["Cook, braid, drum, garden or walk.","Let your hands lead for a few minutes."]),
 t("unhook","Unhook from a thought","Rumination","autonomy","looping","wisdom",["Say: \"I notice I'm having the thought that...\"","Set it down for now."]),
 t("part","Meet a protective part","Parts-informed","voice safety","anger,fear,numb,not sure","parts",["\"A part of me may be...\"","Ask what it is protecting.","Stay with the protector. Leave painful memories for supported work."],"Stop if it pulls you into memories."),
 t("check","I'll get back to you","Boundary script","autonomy limits voice","fear,not sure","cbt",["\"I need to check and get back to you.\"","Ask yourself first what might happen if you say it."],"If saying this could put you in danger, keep what protects you and see Get help now.","between-us"),
 t("bid","Make a bid for care","Coregulation","connection voice","sadness,love,fear","wisdom",["\"Can you sit with me for a bit?\"","Say whether you want comfort, help or company."],"Choose someone who has been safe with you.","between-us"),
 t("listen","Listen without fixing","Attunement","connection","love,sadness,not sure","wisdom",["Ask: \"Comfort, help or company?\"","Reflect back what you heard.","Respect a no."],"Check your own capacity first.","between-us"),
 t("repair","Repair with curiosity","Conflict and repair","connection fairness voice","anger,sadness","wisdom",["Name what you did and its effect.","Ask what would help.","Agree on one change."],"Only where it is safe to disagree. Fear or control means safety support first.","between-us"),
 t("elder","Call on your people","Coregulation","connection safety","sadness,fear,joy,love","wisdom",["Text or call an elder, friend or group.","A pet, a prayer or an ancestor's song counts too."],"Choose who is safe for you.","between-us"),
 t("log","Document what happened","Discernment","safety fairness","not sure,fear,anger","wisdom",["Note what happened, how often and who else saw.","Trust that you can stay unsure while you document."],"Only keep notes where no one unsafe can find them.","around-me"),
 t("support","Name the shared load","Community care","rest fairness connection","sadness,anger","wisdom",["List what you're carrying.","Which piece belongs to someone else or a system?","Ask one person to hold one piece."],"Stop at any time.","around-me"),
 t("joy","Savor a small win","Joy and rest","play rest","joy,love,surprise","wisdom",["Name one thing that went right.","Stay with it for three slow moments."])];
const BELIEFS=[
 ["I'm too much.","connection","My needs take up a fair amount of space."],
 ["I have to earn rest.","rest","Rest is something I'm allowed."],
 ["No one will come.","safety","I can look for who might, one person at a time."],
 ["It was my fault.","fairness","I can hold my choices apart from what was done to me."]];
const PARTS=[
 ["manager","Managers","A part of me may plan, please or control so pain doesn't happen."],
 ["firefighter","Firefighters","A part of me may numb, leave or rage to put out pain fast."],
 ["exile","Exiles","A part of me may carry old hurt. Go gently and with support."],
 ["self","Self","Calm, curiosity, compassion and connection you can return to."]];
const PART_TOOLS={manager:["step","ifthen","check","thought","unhook"],firefighter:["orient","breathe","shake","loop","absorb"],exile:["bid","elder","sense","hum","orient"],self:["joy","listen","repair","part","howto"]};
EV.witness=["Everyday positive support is linked with fewer PTSD symptoms, and bad reactions to disclosure with more. A link, not proof of treatment.","https://pmc.ncbi.nlm.nih.gov/articles/PMC8075088/"];
EV.advocate=["Established support service; research on outcomes is mixed.","https://www.cochrane.org/CD005043/BEHAV_advocacy-interventions-help-women-who-experience-intimate-partner-abuse-access-community-resources"];
TOOLS.unshift(
 t("witness","Be witnessed by a person","Human support","connection voice safety","sadness,fear,anger,numb,looping,not sure","witness",["Needing a real person is not a failure. Some things are too heavy to hold alone.","It may be time if you keep carrying it alone, it keeps coming back, tools aren't enough, or you want to be believed.","Choose someone who has been safe: a friend, elder, peer group, warm line or therapist.","You can say: \"I don't need you to fix it. Can you listen and believe me?\"","Low or no money: look for peer support groups, warm lines, sliding-scale or community clinics."],"You choose how much to share. Stop if their response feels harmful.","between-us"),
 t("advocate","Plan with an advocate","Safety planning","safety autonomy","fear,not sure","advocate",["Contact an advocate from a device and place that feel safe.","Say what is happening in your own words. You don't need proof or a decision.","Ask about safety planning before leaving or cutting contact."],"Numbers are under Get help now. Don't confront anyone or announce plans if that could put you in danger.","around-me"),
 t("contact","Weigh contact options","Discernment","safety autonomy limits","anger,sadness,fear,not sure","wisdom",["List options: as now, less often, certain topics only, through others, or none.","Ask what each might cost and protect.","None of these is a test of healing."],"Where there is fear or control, plan with an advocate first, because risk can rise.","around-me"));
// id, group, words, naming line, strategy ids
const EXPERIENCES=[
 ["fight","Inside me","I'm on guard or ready to fight","A part of me is defending my dignity.",["breathe","shake","part"]],
 ["flight","Inside me","I want to escape or avoid","A part of me wants distance to stay safe.",["orient","step","part"]],
 ["freeze","Inside me","I freeze or go blank","A part of me is buying time.",["orient","feet","sense"]],
 ["fawn","Inside me","I keep appeasing or saying yes","A part of me is keeping the peace to stay safe.",["check","part","thought"]],
 ["flop","Inside me","I collapse or can't move","My body may be getting through something too big.",["sense","feet","step"]],
 ["close","Inside me","I cling or pull away when close","I'm protecting closeness, or protecting myself from it.",["part","bid","thought"]],
 ["loop","Inside me","My mind keeps looping","My mind is trying to solve or prevent something.",["howto","unhook","absorb","ifthen"]],
 ["ask","Between us","I want care and don't know how to ask","I'm longing to be cared for.",["bid","elder"]],
 ["boundary","Between us","I need a boundary","Something of mine needs protecting.",["check","thought"]],
 ["conflict","Between us","We're stuck in conflict","I want to be heard without losing each other.",["listen","repair","breathe"]],
 ["loved","Between us","Someone I love is struggling","I want to show up without losing myself.",["listen","support"]],
 ["doubt","Around me","I'm made to doubt what I remember","Someone may be denying or twisting what happened.",["log","advocate","orient"]],
 ["control","Around me","Someone monitors, isolates or threatens me","My fear is information, and this is not my fault.",["advocate","orient","elder"]],
 ["contact","Around me","I'm considering less or no contact","I get to decide what access people have to me.",["contact","advocate","part"]],
 ["load","Around me","I'm carrying too much or being treated unfairly","Some of this belongs to people or systems, not only me.",["support","thought","joy"]],
 ["seen","Any time","I need someone to really witness me","I deserve not to hold this alone.",["witness"]]];
TOOLS.push(
 t("flare","Flare-up care","Body care","rest safety","","wisdom",["Lower demands where you can.","Use your care plan if you have one: rest, warmth or cold, water, medication as prescribed.","Note what came before, only if that helps."],"New, severe or unusual symptoms, chest pain or trouble breathing need medical care."),
 t("double","Borrow some structure","Executive function support","autonomy limits connection","","wisdom",["Write only the next step where you can see it.","Set a short timer, or ask someone to sit nearby while you start.","Stopping after one step counts."]));
// signals: id, words, strategy ids
const SG=(name,list)=>({name,list:list.split(";").map(r=>{const [words,ids]=r.split("|");return [words,ids.split(" ")]})});
const SIGNALS={
 feel:SG("Feelings","Love|joy bid;Joy|joy hum;Surprise|orient joy;Anger|breathe shake part;Sadness|hum bid elder;Fear|orient feet breathe;Shame|part elder thought;Grief|elder hum bid;Not sure|orient part"),
 up:SG("Activated (sympathetic)","Anxiety|orient breathe feet;Panic|orient feet elder;Racing heart or fast breathing|orient breathe;Tension or clenching|shake breathe;Irritability or urge to fight|shake breathe part;Restlessness or urge to flee|shake orient step;On guard or startled|orient feet part;Racing or looping thoughts|howto unhook absorb"),
 rest:SG("Settled (parasympathetic)","Calm|joy hum;Present|joy;Relaxed or sleepy|joy sense;Connected|joy bid"),
 down:SG("Slowed or shut down","Numb|sense orient shake;Freeze|orient feet sense;Flop or collapse|sense feet elder;Heavy or exhausted|sense step support;Foggy or far away|orient feet sense;Withdrawing|bid elder part"),
 exec:SG("Thinking and doing (executive function)","Can't start|step double;Can't decide|step unhook double;Losing track or forgetting|double ifthen;Scattered or can't focus|double orient absorb;Stuck on one thing|howto ifthen double;Overwhelmed by steps|step double support;Words won't come|sense hum orient"),
 body:SG("Body","Flare-up|flare sense support;Pain or headache|flare sense;Stomach or gut upset|flare breathe;Trouble sleeping|flare absorb breathe;Sensory overload|sense flare orient;Tight chest or throat|flare orient hum"),
 others:SG("With others","Appeasing or saying yes (fawn)|check part;Clinging or seeking reassurance|bid part breathe;Pulling away|part bid;Snapping at people|breathe repair listen")};
const CHOICES=SG("choose","Slow my breathing|breathe;Ground where I am|orient feet sense;Move my body|move shake absorb;Get some space|water forest orient absorb step;Wait before I respond|check breathe;Do one small task|step double;Rest|sense flare;Reach out to someone|witness elder bid;Write down what happened|log").list;
const ACCESS=SG("access","Quiet|sense orient;Food or water|flare step;Movement|move shake absorb;Plain, step-by-step words|double step;More time|check ifthen;Company|witness elder bid").list;
// feelings by family: "word|strategy ids"
const FEEL_GROUPS=[
 ["Love","Love|joy bid;Tenderness|joy listen;Compassion|listen part;Longing|bid elder witness"],
 ["Joy","Joy|joy hum;Gratitude|joy elder;Pride|joy;Hope|joy step;Relief|joy breathe;Contentment|joy hum"],
 ["Surprise","Surprise|orient joy;Amazement|joy;Confusion|orient double howto"],
 ["Anger","Anger|breathe shake part;Frustration|shake step breathe;Resentment|support thought check;Irritation|shake sense;Betrayal|witness part log;Envy|thought part"],
 ["Sadness","Sadness|hum bid elder;Grief|elder hum witness;Loneliness|bid witness elder;Disappointment|thought hum bid;Hurt|witness bid part;Hopelessness|witness elder step;Shame|witness part thought;Guilt|thought repair part"],
 ["Fear","Fear|orient feet breathe;Worry|howto ifthen unhook;Dread|orient feet witness;Insecurity|part bid thought;Embarrassment|breathe unhook;Overwhelm|orient double support"],
 ["Unsure","Numb|sense orient shake;Mixed|part orient;Not sure|orient part"]].map(([name,l])=>({name,list:l.split(";").map(r=>{const [w,i]=r.split("|");return [w,i.split(" ")]})}));
SIGNALS.feel.list=FEEL_GROUPS.flatMap(g=>g.list);
BELIEFS.length=0;
BELIEFS.push(
 ["No one will come.","safety","I can look for who might, one person at a time."],
 ["I'm never safe.","safety","Some moments and people may be safer than others."],
 ["I can't trust anyone.","safety","Trust can be given slowly, and taken back."],
 ["If I relax, something bad will happen.","safety","I can rest for a moment and still notice what matters."],
 ["I'm too much.","connection","My needs take up a fair amount of space."],
 ["I'm unlovable.","connection","How I was treated does not measure my worth."],
 ["I don't belong.","connection","There may be places that have room for all of me."],
 ["Everyone leaves.","connection","Some have left. That does not decide who stays next."],
 ["I'm not capable.","autonomy","I can learn in steps, with support."],
 ["I have no control.","autonomy","There may be one small thing that is mine to choose."],
 ["I don't know who I am.","autonomy","I'm allowed to discover myself over time."],
 ["My needs don't matter.","voice","My needs count, even when someone can't meet them."],
 ["If I speak up, I'll be punished.","voice","That may have been true somewhere. I can check who is safe now."],
 ["I have to keep everyone happy.","voice","Other people's feelings are not mine to manage alone."],
 ["I have to earn rest.","rest","Rest is something I'm allowed."],
 ["If I stop, everything falls apart.","rest","Some things can wait, or be shared."],
 ["Joy isn't for people like me.","play","Joy is part of my inheritance too."],
 ["I have to be serious to be respected.","play","I can be playful and still be taken seriously."],
 ["I can't handle this.","limits","I don't have to handle all of it at once, or alone."],
 ["I always ruin things.","limits","A mistake can be repaired; it isn't who I am."],
 ["It was my fault.","fairness","I can hold my choices apart from what was done to me."],
 ["I have to be twice as good.","fairness","That pressure may come from unfair systems, not from a lack in me."],
 ["My pain doesn't count.","fairness","My pain is real without being compared."],
 ["Nothing will ever change.","fairness","I can't see it yet. Others may be able to hold hope with me."]);
