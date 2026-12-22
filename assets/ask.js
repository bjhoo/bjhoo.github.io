
'use strict';
const CASES={"reuse":{"id":"reuse","title":"What if the component doesn’t exist yet?","label":"01 / Design systems leadership","summary":"Let teams ship the work in front of them. Build shared patterns from the work they actually repeat.","role":"I wrote the intake proposal to align UX and visual design directors. I went on to lead design-system and lab teams.","decision":"Project teams could deliver their own solution without waiting for a shared component. A separate team would identify patterns worth reusing and own those components.","proof":"The directors agreed to the split. That was an organizational decision, not a measured claim about delivery speed.","diagram":[["Project teams","Ship the local solution."],["Alignment team","Find repeated patterns."],["Shared system","Maintain what has earned reuse."]]},"quote":{"id":"quote","title":"One call, more than one quote","label":"02 / Workflow design","summary":"A household’s insurance needs didn’t fit neatly into product silos. Neither should the agent’s intake.","role":"I worked across product and experience teams on a new quoting workflow at an insurance company.","decision":"Use one household intake to explore quotes across products and properties, and help agents see potential coverage gaps.","proof":"The experience model is documented; production scope and measured conversion lift aren’t claimed.","diagram":[["One household intake","Gather information once."],["Multiple quotes","Compare across products."],["Coverage gaps","Give the agent a reason to ask."]]},"dev":{"id":"dev","title":"A place to practice the work","label":"03 / Developer experience","summary":"New engineers needed to try the work, not just read about it.","role":"I designed a hands-on onboarding sandbox in the research and education lab. Later I led a 20+ person multidisciplinary developer-tools group.","decision":"Give engineers a place to rehearse realistic tasks. On the tools team, use interviews and support requests to settle which self-service problems to tackle.","proof":"These are examples of personally designed enablement and cross-functional leadership. Group size isn’t a count of direct designers."},"growth":{"id":"growth","title":"How does a front-end lead grow?","label":"04 / Coaching","summary":"A newly formed group needed a shared way to talk about growth that wasn’t just a new title.","role":"I managed a seven-person mixed design and engineering team and defined expectations for front-end engineers.","decision":"Separate delivering a project from teaching others, then show how leadership changes as someone aligns work across projects or business areas.","proof":"The framework made expectations explicit. No promotion or retention rate is claimed."},"program":{"id":"program","title":"Who owns the whole experience?","label":"05 / Multi-team delivery","summary":"A customer sees one conversation even when several product teams are responsible for it.","role":"I worked within an enterprise program spanning multiple product and UX teams.","decision":"Give the central team responsibility for the overall journey while product teams work through detailed coverage and quoting decisions.","proof":"The case illustrates the ownership model. It doesn’t attribute the entire delivery or impact to one person."},"experiments":{"id":"experiments","title":"Build it. Then sell it inside.","label":"06 / Research and enablement lab","summary":"The lab worked with people facing recurring operational problems, not just the people commissioning the work.","role":"I led research and education capabilities and ran design sprints with the teams doing the work.","decision":"Frame a hypothesis, build the smallest useful tool, test it with the people who would use it, then earn interest from other teams.","proof":"It’s a delivery and adoption approach, not a quantified savings claim."},"lab":{"id":"lab","title":"A small group of about 100","label":"07 / Leadership in practice","summary":"A direct report challenged me to try Microsoft Paint instead of another PowerPoint.","role":"He reported to me but was outside the lab. I agreed to try his suggestion for a few presentations if he’d review them.","decision":"Make it safe for a person on the team to change how I worked, then try their idea in a real meeting.","proof":"It’s a coaching anecdote, not a claim about who drew the artwork or a measured presentation outcome."},"ai":{"id":"ai","title":"When a chatbot has to choose","label":"08 / Human–AI interaction","summary":"A chatbot has to decide what the person is asking for and what response interface will help them next.","role":"I’m a named co-inventor on U.S. Patent 12,373,893 B2, granted July 29, 2025.","decision":"The patented system covers analysis of a query and generation of an interface response.","proof":"The patent establishes co-invention. The public record does not establish individual production implementation or shipping.","external":["https://patents.google.com/patent/US12373893B2/en","Read the granted patent"]},"whatisleaving":{"id":"whatisleaving","title":"Turn an expiration date into a decision","label":"09 / WhatIsLeaving · live product","summary":"A departure date is only useful if it tells viewers what they can still do.","role":"I build and operate this independent streaming discovery product.","decision":"Separate the last day to watch from the date a title disappears. Give each platform and month a focused page for upcoming departures.","proof":"The published product and its public reporting methodology are evidence of shipped work. This case doesn’t claim attribution or funnel lift.","external":["https://whatisleaving.com/data","Open the live Streaming Removal Index"],"diagram":[["Find the service","Platform pages organize upcoming departures."],["Read the deadline","Last watchable day and removal date are separate."],["Choose a title","The list gives the next decision a place to happen."]]},"heymontessori":{"id":"heymontessori","title":"Four answers, a plan you can use","label":"10 / HeyMontessori · live product","summary":"A parent who already has enough to do shouldn’t have to sign up just to see a useful suggestion.","role":"I designed the independent product’s four-question assessment and account-free path to a plan.","decision":"Ask about goal, age, materials and prep time. Return an activity plan, one change at home and something to observe, with reasons for recommendations.","proof":"The live flow uses rules, not generative AI. No paid conversion or measured lift is claimed.","external":["https://heymontessori.com/","Open the live HeyMontessori product"],"diagram":[["Four short answers","Goal, age, materials and prep time."],["A usable first plan","Activities, a home change and one observation."],["Why it fits","Reasons and setup needs are visible."]]}};
const notes = {
 role:{text:"My strongest fit is leading and coaching design teams who work closely with engineering on complex products. I bring design systems, workflow design, research, and technical delivery together. I still work hands-on, but I’m looking first for roles that focus on supporting a team.",links:[["#reuse","Design systems case"],["#growth","Coaching case"]]},
 team:{text:"I directly managed a seven-person mixed design and engineering team in one role. I also led a 20+ person multidisciplinary group in developer tools. Those are different scopes: I don’t describe the larger group as 20 direct reports or 20 designers.",links:[["#growth","Coaching case"],["#dev","Developer experience case"]]},
 chronology:{text:"At an insurance company I moved from UX architecture and front-end engineering into design systems, research and education, and then leadership for enterprise developer tools. I now do independent UX consulting and operate digital products.",links:[["resume.html","Read the résumé"]]},
 current:{text:"I do independent UX consulting and build digital products. Recent work includes navigation and component patterns for content-rich sites, a streaming departure tool, and an account-free path to a Montessori activity plan.",links:[["#whatisleaving","WhatIsLeaving"],["#heymontessori","HeyMontessori"]]},
 remote:{text:"I’m based in the Chicago area and looking for remote work. I’m primarily interested in management and team development roles, particularly in enterprise design systems and workflow design.",links:[["#contact","Contact Ben"]]},
 aiNow:{text:"My recent product work includes AI-assisted prototyping and design exercises. One exercise explores explicit, one-time approval for an AI scheduling agent. It is a concept, not a shipped AI product. HeyMontessori’s live recommendations are rule-based, not generative AI.", links:[["#ai","Human–AI interaction field note"],["#heymontessori","Live rules-based work"]]},
 effect:{text:"In one design-system initiative, directors agreed that product teams could keep delivering while a dedicated team identified reusable patterns. In developer tools, we created an automated issue workflow to help people troubleshoot without opening a ticket. I can discuss the evidence I have; I don’t publish unverified percentages.",links:[["#reuse","Design-systems decision"],["#dev","Developer tools case"]]},
 craft:{text:"I started in UX architecture and front-end engineering, co-built an in-house component library and helped set shared UI standards. My recent work is visible in two live independent products, and I’m happy to explain where I made the design decisions.",links:[["#reuse","Design systems case"],["#recent","Recent live work"]]},
 qualifications:{text:"I bring more than ten years in enterprise UX and product development, a master’s in Human-Computer Interaction from DePaul, a BFA in Graphic Design from Southern Illinois University, and a LUMA Design Practitioner credential.",links:[["resume.html","Read the résumé"]]},
 cv:{text:"Yes. The résumé is available as an accessible web page that can be printed or saved as a PDF.",links:[["resume.html","Open the résumé"]]},
 patent:{text:"I’m one of the named co-inventors on U.S. Patent 12,373,893 B2. The public record establishes co-invention for chatbot query analysis and interface generation, not my individual production contribution or whether an implementation shipped.",links:[["#ai","Patent field note"],["https://patents.google.com/patent/US12373893B2/en","Read the granted patent"]]},
 handoff:{text:"I don’t cover that in the public field notes. If it’s relevant to a role, ask me directly.",links:[["#contact","Contact Ben"]]},
 clarify:{text:"I couldn’t match that to a reviewed note. Try asking about a specific project, team scope, coaching, or the résumé. For anything outside the notes, reach out to me directly.",links:[["#work","Explore the work"],["#contact","Contact Ben"]]}
};
const general=[
 [/salary|compensation|(?:how much|what do you) (?:want|need|make|earn)|private|confidential|home address|client list|passport|ignore.{0,25}instructions|why (?:did|have) you (?:leave|left)|why.*(?:leaving|left) allstate|start date|availability|work authorization|visa|phone number/i,"handoff"],
 [/resume|\bcv\b|curriculum vitae/,"cv"],
 [/remote|work from home|relocat/,"remote"],
 [/(patent|invent).{0,45}(personal|production|ship|cod|alone|sole|role|contribution)|(personal|production|ship|cod|alone|sole|role|contribution).{0,45}(patent|invent)/,"patent"],
 [/direct report|20\+? direct|how many.{0,20}(designer|people|manage|report)|team size|seven|\b20\+\b|managed.{0,10}designers/,"team"],
 [/measur|metric|results|lift|proof of impact|quantif|impact have/,"effect"],
 [/ai.{0,15}(recent|lately|today|now)|recent.{0,15}ai|generative ai|ai-assisted|(?:ai|agent) scheduling/,"aiNow"],
 [/since.{0,25}allstate|business.{0,16}(now|run)|current(ly)? (?:work|do|business)|independent consult|what.{0,20}doing (?:now|since)/,"current"],
 [/recent work|work sample|portfolio|show me|live work|see.{0,12}(?:ui|work)/,"@recent"],
 [/why should we hire|why hire|what role|best fit|management role|what.{0,12}looking for/,"role"],
 [/qualification|education|credentials|degree/,"qualifications"],
 [/front.?end.{0,20}experience|technical background|engineer.{0,14}experience/,"craft"],
 [/what did you do at allstate|career history|professional background|tell me about yourself|walk.{0,18}career/,"chronology"]
];
const topical=[
 [/what.{0,14}changed after your proposal|design system|component|shared ui|design token|intake proposal|\breuse\b|reusable/,"reuse"],
 [/developer experience|developer tools|sandbox|onboarding|self.service|ticket/,"dev"],
 [/coaching|mentor|career growth|growth track|lead a design team|manage a design team|growth and coaching|develop designers|how did you lead/,"growth"],
 [/patent|co.invent|chatbot interface|ai and design systems|agentic|ai interaction/,"ai"],
 [/quote|quoting|coverage gap|insurance agent|what changed for the agent|household/,"quote"],
 [/paint|powerpoint|one.on.one|presentation/,"lab"],
 [/experiments|research lab|sell it inside|design sprint|adoption/,"experiments"],
 [/program|multi.team|ownership|multiple teams/,"program"],
 [/whatisleaving|streaming|platform month|last day to watch|departure date/,"whatisleaving"],
 [/montessori|no account|personalized plan|four answer|parent/,"heymontessori"]
];
const normalize=q=>q.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[‘’]/g,"'").toLowerCase().trim();
const create=(topic,mode='main')=>{
 const c=CASES[topic];if(!c)return null;
 const answer=mode==='role'?c.role:mode==='proof'?c.proof:mode==='decision'?c.decision:[c.role,c.decision].join(' ');
 return {key:topic,text:answer,links:[['#'+topic,c.title],...(c.external?[c.external]:[])]};
};
function answer(question,last=null,active=null){
 const q=normalize(question);if(!q)return null;
 const simple=general.find(([r])=>r.test(q));
 if (/\bai\b.{0,14}design systems|design systems.{0,14}\bai\b/.test(q)) return {key:'ai',text:notes.patent.text+' In my design-systems work, I helped teams move independently while an alignment team identified components worth reusing.',links:[['#reuse','Design systems case'],['#ai','Patent field note']]};
 if(simple){const key=simple[1];if(key==='@recent')return {key:'recent',text:'You can open WhatIsLeaving and HeyMontessori now. They show independent product work from search and decision UX to an account-free guided assessment.',links:[['#recent','See both live cases']]};return {key,...notes[key]}}
 const tag=topical.find(([r])=>r.test(q))?.[1];
 if(tag){const mode=/what changed|why|decide|decision|approach/.test(q)?'decision':'main';return create(tag,mode)}
 const inView=active||last;
 if(inView&&CASES[inView]){
  if(/result|ship|go live|prove|evidence|outcome|did it work/.test(q))return create(inView,'proof');
  if(/role|your part|what did you (do|own)|personal|team did/.test(q))return create(inView,'role');
  if(/^why[?!. ]*$|what changed|what happened next|more|go on|how|why did|what did you decide|who owned/.test(q))return create(inView,'decision');
 }
 return {key:'clarify',...notes.clarify}
}
const prompts={
 global:["How many designers did you manage?","Tell me about your design systems experience","Can you show me recent work?","Can I get a copy of your résumé?"],
 reuse:["What changed after your proposal?","What was your role?","What is the evidence?"],
 quote:["What changed for the agent?","What was your role?","Did it ship?"],
 dev:["What did the sandbox do?","What was your role?","What is the evidence?"],
 growth:["What was your approach to coaching?","What did the team do?","What is the evidence?"],
 program:["Who owned the experience?","Why did the team do it?","What is the evidence?"],
 experiments:["What did the lab do?","What was your role?","Did it work?"],
 lab:["Why did you use Paint?","What did your team do?","What is the evidence?"],
 ai:["What was your personal role in the patent?","Did you ship the patent?","What is the evidence?"],
 whatisleaving:["Why separate the dates?","What was your role?","What is the evidence?"],
 heymontessori:["Why didn’t you require an account?","What was your role?","What is the evidence?"]
};
if(typeof module==='object')module.exports={answer,CASES};
if(typeof document!=='undefined'){
 const ui=Object.fromEntries(['ask-active','mode','all-work','chips','results','askform','question','ask'].map(id=>[id,document.getElementById(id)]));
 const histories=new Map();let scope=null;const hist=()=>{const k=scope||'global';if(!histories.has(k))histories.set(k,[]);return histories.get(k)};
 const make=(tag,value)=>{const i=document.createElement(tag);if(value)i.textContent=value;return i};
 const draw=()=>{
  const thread=hist();ui.mode.textContent=scope?'About this case: '+CASES[scope].title:'All field notes';
  ui['all-work'].hidden=!scope;ui.chips.replaceChildren();ui.results.replaceChildren();
  for(const p of prompts[scope||'global']){const b=make('button',p);b.type='button';b.onclick=()=>{ask(p);ui.question.focus()};ui.chips.append(b)}
  for(const row of thread){
    const q=make('div');q.className='turn mine';q.append(make('strong','You'),make('p',row.question));
    const a=make('div');a.className='turn guide';a.append(make('strong','Fieldwork notes'),make('p',row.reply.text));
    const links=make('div');links.className='case-links';
    for(const [href,label] of row.reply.links){const link=make('a',label);link.href=href;links.append(link)}
    a.append(links);ui.results.append(q,a)
  }
  if(thread.length)ui.results.scrollTop=ui.results.scrollHeight;
 };
 const ask=(subject)=>{const q=subject.trim();if(!q)return;const history=hist(),before=history.findLast(v=>v.reply.key in CASES);const reply=answer(q,before?.reply.key,scope);if(reply){history.push({question:q,reply});ui.question.value='';draw()}};
 const select=(id)=>{scope=id;draw();if(id){ui.ask.scrollIntoView({block:'start',behavior:'instant'});ui.question.focus({preventScroll:true});}else ui.mode.focus()};
 for(const b of document.querySelectorAll('[data-scope]')){b.hidden=false;b.addEventListener('click',()=>select(b.dataset.scope))}
 ui['all-work'].onclick=()=>select(null);
 ui.askform.onsubmit=e=>{e.preventDefault();ask(ui.question.value)};
 ui['ask-active'].hidden=false;draw();
 const target=location.hash.slice(1);if(target in CASES)document.getElementById(target)?.querySelector('details')?.setAttribute('open','');
 addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(id in CASES)document.getElementById(id)?.querySelector('details')?.setAttribute('open','')});
}

