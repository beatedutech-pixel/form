{
const LEAD=true, A=window.BEAT_ASSETS, WA='919946363311';
/* Google Sheet: paste the Apps Script web app address here. Leave empty to save nothing. */
const SHEET_URL='https://script.google.com/macros/s/AKfycbwpYugJw8_ruc35vIcneM1rgcqScwt3GBIAUbIgyp8krU6Y61jWaKDXhw3Rna0QCm79/exec';
const $=i=>document.getElementById(i), esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');


/* ---------- schools, domains, courses (from Beat's website) ---------- */
const S={tech:['Tech','#2563ec','#ffffff'],finance:['Finance','#00c92b','#0b2a12'],marketing:['Marketing','#ffb300','#2a1a00'],business:['Business','#e11d43','#ffffff'],people:['People and Culture','#7a5cd6','#ffffff'],media:['Media','#e6077e','#ffffff']};
const D={data:['data analysis','tech'],code:['software development','tech'],finance:['accounting and finance','finance'],marketing:['digital marketing','marketing'],sap:['SAP and business systems','business'],people:['HR','people'],media:['content and video','media']};
const P={
fin:{n:'FinEdge AI',parts:[['Accounting','finance'],['Data analysis','tech']],t:'6 months',learn:'Accounting, GST, Excel, SQL, Power BI and AI reporting',roles:'accountant, finance analyst, MIS and reporting executive',best:'B.Com, BBA and M.Com graduates, and working accountants'},
sapd:{n:'SAP InsightPro',parts:[['SAP','business'],['Data analysis','tech']],t:'4 months',learn:'SAP FICO, MM, SD, SQL and Power BI',roles:'SAP end user, junior SAP consultant, reporting analyst',best:'commerce and management graduates, and professionals moving into ERP'},
gro:{n:'GrowthX AI',parts:[['Digital marketing','marketing'],['Data analysis','tech']],t:'4 months',learn:'SEO, paid ads, web analytics, automation and AI content',roles:'digital marketing executive, SEO analyst, performance marketer',best:'graduates from any stream, and working marketers'},
lau:{n:'LaunchPad AI',parts:[['Python full stack','tech'],['Digital marketing','marketing'],['CreatorX','media']],t:'6 months',learn:'Apps, AI agents, product launch and promotion',roles:'full stack developer, freelancer, startup founder',best:'BCA and B.Tech graduates, freelancers and founders'},
peo:{n:'PeoplePro AI',parts:[['HR management','people'],['SAP HR','business'],['Data analysis','tech']],t:'6 months',learn:'Recruitment, payroll, PF and ESI, SuccessFactors and HR dashboards',roles:'HR executive, payroll executive, HR analyst',best:'BBA, MBA and B.Com graduates, and HR executives'},
da:{n:'Data Analytics',s:'tech',t:'4 months',learn:'Excel with Copilot, SQL, Power BI and Python',roles:'data analyst, business intelligence analyst, MIS and reporting executive'},
ds:{n:'Data Science',s:'tech',t:'7 months',learn:'Python, SQL, statistics and machine learning',roles:'junior data scientist, data analyst'},
py:{n:'Python Full Stack',s:'tech',t:'6 months',learn:'Python, databases, APIs, front end and deployment',roles:'Python developer, full stack developer'},
acc:{n:'AI Corporate Accounting',s:'finance',t:'7 months',learn:'Tally, Excel, GST, financial statements and AI reporting',roles:'accountant, GST and VAT executive, audit assistant'},
gulf:{n:'Gulf Accounting',s:'finance',t:'3 months',learn:'GCC VAT, corporate tax basics, Excel and accounting software',roles:'Gulf accounts executive'},
fa:{n:'Finance Analytics',s:'finance',t:'2 months',learn:'Excel, Power BI and finance models',roles:'finance analyst'},
dm:{n:'Digital Marketing',s:'marketing',t:'6 months',learn:'SEO, Google Ads, Meta Ads, email, content and web analytics',roles:'digital marketing executive, SEO analyst, social media manager'},
sap:{n:'SAP FICO, MM and SD',s:'business',t:'3 months',learn:'SAP for finance, purchasing and sales, on a practice system',roles:'SAP end user, junior SAP consultant'},
hr:{n:'HR Management',s:'people',t:'6 months',learn:'Recruitment, payroll, PF and ESI, and labour law basics',roles:'HR executive, talent acquisition specialist, payroll executive'},
ghr:{n:'Global HR Management',s:'people',t:'3 months',learn:'UAE HR practice, contracts, policies and end of service',roles:'HR roles in Gulf and multinational workplaces'},
hra:{n:'HR Analytics',s:'people',t:'3 months',learn:'Excel, Power BI and HR metrics',roles:'HR analyst'},
cx:{n:'CreatorX',s:'media',t:'3 months',learn:'Story, shooting, editing, AI video and publishing',roles:'content creator, video editor, AI video artist'},
bba:{n:'BBA in Entrepreneurship and Family Business',s:'business',t:'3 years',learn:'Startup fundamentals, AI skills, family business and a venture lab',roles:'startup founder, family business successor'}};
for(const k in P)if(!P[k].parts)P[k].parts=[[P[k].n,P[k].s]];

/* ---------- the two profiles ---------- */
const MI={W:['Words','Language, reading and explaining'],L:['Logic','Patterns, reasons and problem solving'],S:['Visual','Pictures, layouts and space'],B:['Hands-on skill','Movement, tools and doing'],M:['Music','Sound, tune and rhythm'],I:['People skills','Reading and working with others'],A:['Self-awareness','Knowing and directing yourself'],N:['Nature','Living things and the outdoors']};
const RI={R:['Practical','building things that work'],I:['Investigating','finding out how and why'],A:['Creative','making something new'],S:['Helping','supporting people and helping them do well'],E:['Leading','persuading, leading and starting things'],C:['Organising','keeping records and processes in order']};
/* statements: [text, key] */
const SM=[
[['I can tell a story so well that people put their phones down.','W'],['Give me a puzzle or a brain game and I lose track of time.','L'],['A badly designed poster or app screen bothers me.','S'],['Skip the manual. I learn by trying it with my hands.','B']],
[['I catch the beat or the tune before I notice the words.','M'],['When two friends fight, both of them message me.','I'],['I set my own goals and actually check on them.','A'],['A day outdoors recharges me more than a day online.','N']]];
const SA=[
[['Tracking where every rupee went until the accounts match','acc','C'],['Building an app that your friends would really use','app','R'],['Making an ad people don’t skip','ad','E'],['Finding the right person for a job and helping them do well','hire','S']],
[['Digging through data to find out why a brand’s sales dropped','data','I'],['Shooting and editing a reel until every cut lands','video','A'],['Following an online order from “buy now” to delivery and fixing the delays','proc','C'],['Starting something of your own and leading the team','lead','E']]];
/* original statements on the four stages of Kolb's experiential learning cycle; not items from the Kolb inventory */
const SL=[
[['Throw me into the real thing and I’ll figure it out.','E'],['I like to watch how others do it before I try.','R'],['Give me the big idea first, then the steps.','T'],['I’d rather test it and fix it than plan it perfectly.','A']]];
const ST={E:['Experience','doing the real thing','Start each topic with a real case or a live project.','Say yes to a live project early, even before you feel ready.'],R:['Reflect','watching and thinking back','Watch a demo first and keep a short log of what you noticed.','After each project, write down three things you would change.'],T:['Think','building the idea or model','Get the big picture first: draw a one-page map of the topic.','Before you start a task, write the idea in two lines of your own.'],A:['Act','testing ideas in practice','Try each lesson the same day, even on a tiny task.','Use every lesson within 24 hours, on anything small.']};
const LS={Doer:'You learn by jumping into something real and adjusting as you go.',Observer:'You learn by living an experience, then looking at it from several sides.',Thinker:'You learn by watching closely and building a clear idea before you move.',Builder:'You take an idea and put it to work quickly.',Balanced:'You move between all four stages without a strong favourite, which makes you flexible.'};
const MW={W:['You explain, persuade and remember through words.','writing, sales, teaching and law'],L:['You look for the pattern and the reason behind things.','accounts, data, coding and research'],S:['You see how things look and fit together before others do.','video, design and architecture'],B:['You understand things by handling and moving.','trades, sport, lab work and healthcare'],M:['You notice sound, tone and timing.','music, video editing and performance'],I:['You read people quickly and they trust you.','HR, sales, care and leadership'],A:['You know yourself and can manage your own goals.','freelancing, founding a business and self-paced study'],N:['You notice and care for living things and places.','agriculture, environment and animal care']};
const NS='Not sure';
const Q=[
{k:'stage',p:0,q:'First up, where are you in life right now?',o:['Class 12, studying or just finished','In college','Graduate, looking for work','Working','Running a business','Returning after a break']},
{k:'study',p:0,q:'What’s most of your background in, study or work?',o:[['Commerce or accounts',{finance:4,sap:2}],['Management, HR or admin',{people:4,sap:1,marketing:1}],['IT, computer science or engineering',{code:4,data:3}],['Science or maths',{data:3,code:1}],['Sales or marketing',{marketing:4}],['Operations, stores or purchase',{sap:4}],['Arts, media or design',{media:4,marketing:2}],['Something else',{}]]},
...SM.map((l,i)=>({k:'m'+i,p:1,l,q:['Is this you?','Still you?'][i],e:['Not me','So me'],n:i?'':'Go with your gut. No right answers here, and nobody is judging.'})),
...SA.map((l,i)=>({k:'c'+i,p:2,l,q:['Would you enjoy doing this for work?','How about these?'][i],e:['No thanks','Love it'],n:i?'':'Forget the salary and what your relatives would say. Just the work.'})),
...SL.map((l,i)=>({k:'l'+i,p:3,l,q:'New skill to learn. What’s your style?',e:['Not me','So me'],n:''})),
{k:'read',p:4,c:1,q:'Three reels sell the same sneakers. Which one is best at turning viewers into buyers?',n:'Brain warm-up. The next three have right answers, so pick “Not sure” instead of guessing.',v:[['Reel A','1,000','20'],['Reel B','500','20'],['Reel C','2,000','30']],o:['Reel A','Reel B','Reel C','They are all equal',NS]},
{k:'logic',p:4,c:1,q:'Your college fest has one rule: any spend above ₹5,000 needs the coordinator’s OK. The DJ was paid without an OK, and no rule was broken. What must be true?',o:['The DJ cost more than ₹5,000','The DJ cost ₹5,000 or less','The coordinator was absent','Someone paid by mistake',NS]},
{k:'reply',p:4,c:3,q:'You run a small Insta store. A customer DMs: “I’ve messaged twice. Nobody replied.” What do you send?',o:['We’re busy right now, please wait.','Send your issue again with full details.','Thanks for your valuable feedback!','Sorry for the wait. I’m checking now and will update you by 4 pm.',NS]},
{k:'pain',p:5,m:2,q:'Real talk. What’s stressing you most about your career?',n:'Pick up to two.',o:['I have no idea which field suits me','I apply everywhere and get ghosted','I reach the interview but never the offer','My salary and role are stuck','My degree gave me theory, not skills','I worry AI will take my job','I want to switch fields but don’t know how','My business needs skills I don’t have']},
{k:'goal',p:5,q:'It’s one year from now and you’re proud of yourself. What happened?',o:['I got my first job','I got better pay or a bigger role','I moved into a new field','I got a job in the Gulf or abroad','I started or grew my own business','I’m earning as a freelancer or creator']},
{k:'block',p:5,m:2,q:'What’s been holding you back from taking a course?',n:'Pick up to two.',o:['The fees','Not enough time','My last course was only theory','Fear of finishing with no job','My family needs convincing','Too many options to choose from','I feel weak in maths, English or computers','Nothing, I am ready']},
{k:'when',p:5,q:'When would you want to start?',o:['This month','In 1 to 3 months','After 3 months','Just exploring for now']}];
const PARTS=['Quick intro','How you’re wired','Work you’d enjoy','How you learn','Brain warm-up','Real talk'];
const NQ=Q.length, lab=(k,i)=>{const o=Q.find(q=>q.k===k).o[i];return Array.isArray(o)?o[0]:o};
const full1=(q,a)=>a!=null&&(!q.l||(a.length===4&&[0,1,2,3].every(i=>a[i]>0)))&&(!q.m||a.length>0);

/* ---------- fields: act = liked work, mi = intelligences, apt = ability tasks ---------- */
const F={
data:{act:{data:.85,proc:.15},mi:{L:.8,A:.2},apt:['read','logic']},
code:{act:{app:.9,data:.1},mi:{L:.7,B:.3},apt:['logic']},
finance:{act:{acc:.85,proc:.15},mi:{L:.8,A:.2},apt:['read','logic']},
marketing:{act:{ad:.75,video:.1,lead:.15},mi:{W:.5,I:.5},apt:['read','reply']},
sap:{act:{proc:.8,acc:.2},mi:{L:.8,A:.2},apt:['logic']},
people:{act:{hire:.9,lead:.1},mi:{I:.7,W:.3},apt:['reply']},
media:{act:{video:.9,ad:.1},mi:{S:.6,W:.2,M:.2},apt:['reply']},
venture:{act:{lead:.85,ad:.15},mi:{I:.5,A:.5},apt:['read','reply']}};
const BEAT=['data','code','finance','marketing','sap','people','media','venture'];
D.venture=['entrepreneurship','business'];
const BN={data:'Data and analytics',code:'Software and apps',finance:'Accounting and finance',marketing:'Digital marketing',sap:'SAP and business systems',people:'HR and people',media:'Video and content',venture:'Entrepreneurship'};
const fn=d=>BN[d];

/* ---------- scoring ---------- */
const LIM={good:.6,strong:.75};   /* change these after checking real results */
const mean=l=>l.reduce((s,x)=>s+x,0)/l.length;
function score(a){
  const act={},mi={},pair={},ri={},ok={};
  SM.forEach((s,i)=>s.forEach(([,k],j)=>{(pair[k]=pair[k]||[]).push(a['m'+i][j])}));
  SA.forEach((s,i)=>s.forEach(([,k,r],j)=>{act[k]=(a['c'+i][j]-1)/4;(ri[r]=ri[r]||[]).push(act[k])}));
  for(const k in MI)mi[k]=(mean(pair[k])-1)/4; for(const k in ri)ri[k]=mean(ri[k]);
  for(const q of Q)if(q.c!=null)ok[q.k]=a[q.k]===q.c;
  /* half raw score, half score compared with the person's own average: limits yes-saying */
  const ma=mean(Object.values(act)),mm=mean(Object.values(mi)),adj=(v,m)=>.5*v+.5*Math.max(0,Math.min(1,.5+v-m));
  const le={};SL.forEach((s,i)=>s.forEach(([,k],j)=>{le[k]=(a['l'+i][j]-1)/4}));
  const dx=le.A-le.R,dy=le.E-le.T,style=Math.max(Math.abs(dx),Math.abs(dy))<.3?'Balanced':dy>=0?(dx>=0?'Doer':'Observer'):(dx>=0?'Builder':'Thinker');
  const lr=Object.keys(ST).sort((x,y)=>le[y]-le[x]);
  const pt={},f={}; for(const d in F){const x=F[d],w=(o,src,m)=>Object.entries(o).reduce((s,[k,v])=>s+v*adj(src[k],m),0);
    pt[d]=[.55*w(x.act,act,ma),.25*w(x.mi,mi,mm),.2*(x.apt.length?mean(x.apt.map(k=>+ok[k])):.6)];f[d]=pt[d][0]+pt[d][1]+pt[d][2]}
  const raw=[...Object.values(pair).flat(),...SA.flatMap((s,i)=>a['c'+i])],sd=Math.sqrt(mean(raw.map(v=>(v-mean(raw))**2))),flat=sd<.5;
  const beat=BEAT.filter(d=>d!=='venture'||a.stage===0);
  /* background is not in the score. It only decides which of two close fields comes first */
  const bg=d=>{const w=Q.find(q=>q.k==='study').o[a.study][1][d]||0;return .07*w/4};
  const rank=[...beat].sort((x,y)=>f[y]+bg(y)-f[x]-bg(x)),core=rank[0];
  const own=a.goal===4||a.goal===5,gulf=a.goal===3,job=a.stage===3,numeric=ok.read||mi.L>=.7||act.data>=.7,g=d=>f[d]>=.58;
  const pick=c=>{switch(c){
    case'finance':return numeric?'fin':'acc';
    case'sap':return numeric?'sapd':'sap';
    case'marketing':return numeric?'gro':'dm';
    case'people':return numeric||g('sap')?'peo':'hr';
    case'media':return g('code')&&own?'lau':'cx';
    case'code':return g('marketing')||g('media')?'lau':g('data')?'ds':'py';
    case'venture':return'bba';
    case'data':{const b=['finance','sap','marketing','people'].sort((x,y)=>f[y]+bg(y)-f[x]-bg(x))[0];
      return g(b)?{finance:'fin',sap:'sapd',marketing:'gro',people:'peo'}[b]:g('code')?'ds':'da'}}};
  const best=pick(core);
  let light={fin:'acc',sapd:'sap',gro:'dm',lau:core==='media'?'cx':'py',peo:'hr',ds:'da'}[best]||null;
  if(core==='data'&&best!=='da')light='da'; if(job&&a.study===0&&best==='fin')light='fa'; if(job&&a.study===1&&best==='peo')light='hra';
  const next={fin:gulf?'gulf':g('sap')?'sap':null,sapd:gulf&&g('finance')?'gulf':g('finance')?'fa':null,gro:g('media')?'cx':null,lau:'da',peo:gulf?'ghr':null,da:'ds',ds:g('code')?'py':null,py:own?'dm':'da',acc:gulf?'gulf':'fa',fa:gulf?'gulf':'sap',dm:'cx',sap:g('finance')?'fa':null,hr:gulf?'ghr':'hra',cx:g('marketing')?(numeric?'gro':'dm'):null,bba:'dm'}[best];
  let other=null; for(const c of rank.slice(1)){if(f[c]<LIM.good)continue;const o=pick(c);if(o!==best&&o!==light&&o!==next){other=o;break}}
  const fit=f[core],verdict=flat?'open':fit>=LIM.strong?'strong':fit>=LIM.good?'good':'open';
  const rd=[3,2,1,0][a.when]+(a.block.includes(7)?1:0);
  return{pt,le,style,lr,f,act,mi,ri,ok,rank,core,best,light:light===next?null:light,next,other,all:[...beat].sort((x,y)=>f[y]-f[x]),verdict,flat,right:Object.values(ok).filter(Boolean).length,ready:rd>=3?0:rd>=2?1:2,gulf,own,close:f[rank[0]]-f[rank[1]]<.05,
    code:Object.keys(RI).sort((x,y)=>ri[y]-ri[x]).slice(0,3),top:Object.keys(MI).sort((x,y)=>mi[y]-mi[x]).slice(0,3)}
}
const lvl=v=>v>=.75?'Strong':v>=.5?'Medium':'Lower';
const lc=s=>s[0].toLowerCase()+s.slice(1), fixc=s=>s.replace(/\bhR\b/,'HR').replace(/\biT\b/,'IT').replace(/\bbBA\b/,'BBA').replace(/\bsAP\b/,'SAP').replace(/\bsEO\b/,'SEO').replace(/\bgCC\b/,'GCC').replace(/\buAE\b/,'UAE'), first=()=>(st.name||'').trim().split(/\s+/)[0]||'You';
const and=l=>l.length>1?l.slice(0,-1).join(', ')+' and '+l[l.length-1]:l[0]||'';
const plus=p=>p.parts.length>1;
const mo=k=>{const[n,u]=P[k].t.split(' ');return n*(u[0]==='y'?12:1)}, short=r=>r.light&&mo(r.light)<mo(r.best), lt=r=>short(r)?'A shorter option':'One field only';

const TR=r=>{const k=r.ok;return[
 ['Reading numbers',+k.read,1,'You compare rates correctly, not only totals.','Practise percentages and rates. Many jobs use them every week.'],
 ['Logical steps',+k.logic,1,'You follow rules and steps to the right answer.','Practise working through rules one step at a time.'],
 ['Clear communication',+k.reply,1,'You choose replies that own the problem and give a time.','Practise replies that say what you will do and by when.']]
 .map(([n,g,m,y,z])=>({n,l:g?'Right':'Build this',x:g?y:z}))};
const FIX=['Your two profiles give you a starting point. Test it by talking to someone who does this work.','You finish with projects and a portfolio, and get a resume review, so an employer has work to look at.','Mock interviews with feedback are part of the placement training.','A second skill beside the one you have lets you take on work your current role does not cover.','You learn on real cases and live projects, so you practise the job itself.','AI tools are taught inside every school, on the same work you will do in the job.','You start from the basics and build projects in the new field, so your resume shows more than your old job.','You learn the skills well enough to do the work yourself, or to judge the people you hire for it.'];

const actName={acc:'getting accounts to match',app:'building apps',ad:'making ads',data:'digging through data',hire:'finding the right person for a job',video:'shooting and editing reels',proc:'following orders through a business',lead:'starting something and leading a team'};
function why(d,r){ /* evidence for one field, from the person's own answers */
  const x=F[d],o=[],liked=Object.keys(x.act).filter(k=>r.act[k]>=.75).sort((p,q)=>x.act[q]-x.act[p]).slice(0,2);
  if(liked.length)o.push(`You would enjoy ${and(liked.map(k=>actName[k]))}.`);
  const m=Object.keys(x.mi).filter(k=>r.mi[k]>=.6); if(m.length)o.push(`${and(m.map((k,i)=>i?lc(MI[k][0]):MI[k][0]))} ${m.length>1?'are':'is'} among your stronger intelligences, and this field uses ${m.length>1?'them':'it'}.`);
  const g=x.apt.filter(k=>r.ok[k]); if(g.length)o.push(`You solved the ${and(g.map(k=>({read:'number',logic:'logic',reply:'communication'}[k])))} task${g.length>1?'s':''} that this field needs.`);
  return o}
function reasons(a,r){
  const p=P[r.best],o=why(r.core,r),known=(Q.find(q=>q.k==='study').o[a.study][1][r.core]||0)>=2;
  if(known)o.push(`Your background in ${fixc(lc(lab('study',a.study)))} gives you a head start.`);
  const g=['get your first job','grow in your field','move into a new field','work in the Gulf or abroad','run your own business','earn as a freelancer or creator'][a.goal];
  o.push(`You want to ${g}. The course prepares you for roles such as ${p.roles}.`);return o}
const ML={strong:'Strong match',good:'Good match',open:'Worth exploring'};
function head(r){const n=first()==='You'?'':first()+', ',t=(r.verdict==='open'?'your closest Beat course is ':'your best start at Beat is ')+P[r.best].n;return n?n+t:t[0].toUpperCase()+t.slice(1)}
function sub(r){const p=P[r.best],b=plus(p)?`It teaches ${and(p.parts.map(x=>x[0]))} as one course.`:`It covers ${fixc(lc(p.learn))}.`;
  return b+(r.verdict==='open'?(r.flat?' Your ratings were nearly all the same, so treat this as a starting point.':' This is a light match.')+' Sit in on a class before you decide.':'')}
function steps(a,r){const p=P[r.best],n=P[r.next],o=[
  [`Learn: ${p.n}`,`${p.t}. ${p.learn}.`],
  ['Build your portfolio','Finish projects, then prepare your resume and LinkedIn.'],
  ['Prepare for work',r.own?'Launch your own project or client work. Placement training is there if you want a job too.':'Mock interviews, feedback and introductions to employers.']];
  if(n)o.push([`Add later: ${n.n}`,`${n.t}. ${n.learn}. Optional, once the first course is done.`]);return o}
const NOTE='This is career guidance, not a psychological assessment, an IQ test or an admission decision.';
const JOB=' Beat gives placement assistance. Offers depend on your interviews, so a job is not promised.';
const METHOD=[
['Career orientation, 55 of 100 points','Eight work activities, grouped by Holland’s six types. A review of 60 studies linked the fit between interests and work to performance and to staying the course (Nye and others, 2012).'],
['Intelligences, 25 points','Eight statements based on Gardner’s eight intelligences. They describe how you see your strengths. Many researchers dispute the theory (Waterhouse, 2023), so it counts for less.'],
['Abilities, 20 points','Three short tasks with right answers. Each field uses only the tasks that matter for it.'],
['Learning cycle, 0 points','Four statements based on Kolb’s experiential learning cycle. This is not the licensed Kolb inventory. It shapes your study plan only, because matching courses to learning styles is not well supported (Pashler and others, 2008).']];
const LIMIT='Scores run from 0 to 100 inside this test. They are not percentiles, because the test has not yet been compared with a large group. This is a short test, so treat it as a starting point for a conversation.';
const SCOPE='This test compares you with Beat’s fields only. It does not measure careers such as healthcare, law or teaching.';

function radar(K,val,names,bold,label){const n=K.length,cx=170,cy=132,R=88,pt=(i,v)=>{const t=(i*360/n-90)*Math.PI/180;return[cx+R*v*Math.cos(t),cy+R*v*Math.sin(t)]},pg=v=>K.map((k,i)=>pt(i,typeof v==='number'?v:Math.max(.05,v[k])).map(q=>q.toFixed(1)).join()).join(' ');
  return`<svg viewBox="-32 0 404 268" role="img" aria-label="${label}: ${K.map(k=>names[k][0]+' '+Math.round(val[k]*100)).join(', ')}">${[1,.75,.5,.25].map(v=>`<polygon points="${pg(v)}" fill="none" stroke="var(--line)"/>`).join('')}${K.map((k,i)=>`<line x1="${cx}" y1="${cy}" x2="${pt(i,1)[0]}" y2="${pt(i,1)[1]}" stroke="var(--line)"/>`).join('')}<polygon points="${pg(val)}" fill="var(--sun)" fill-opacity=".55" stroke="var(--act)" stroke-width="3" stroke-linejoin="round"/>${K.map((k,i)=>{const[x,y]=pt(i,1.1),m=Math.abs(x-cx)<2;return`<text x="${x.toFixed(1)}" y="${(y+(m?(y<cy?-2:13):5)).toFixed(1)}" text-anchor="${m?'middle':x>cx?'start':'end'}" fill="var(--ink)" font-size="13.5" font-weight="${bold.includes(k)?600:400}">${names[k][0]}${n===4&&!m?'':' '}${m||n===6?Math.round(val[k]*100):''}${n===4&&!m?' '+Math.round(val[k]*100):''}</text>`}).join('')}</svg>`}
const pc=v=>Math.round(v*100);
const oriText=r=>{const c=r.code,g=r.ri[c[0]]-r.ri[c[2]];return`Your three-letter code is ${c.join('')}: ${c.map(k=>RI[k][0]).join(', ')}. Your strongest pull is towards ${RI[c[0]][1]}, then ${RI[c[1]][1]}. ${g>=.25?'The gap between your first and third type is wide, so your preference is clear.':'Your top types are close together, so you may enjoy roles that mix them.'}`};
const glance=r=>[[r.flat?'Not shown':pc(r.f[r.core])+'/100',ML[r.verdict]+(r.flat?'':', '+fixc(lc(fn(r.core))))],[r.code.join(''),'Career orientation code'],[r.style,'Learning preference'],[r.right+' of 3','Ability tasks right']];
const learnTips=r=>[['Start here: '+ST[r.lr[0]][0],ST[r.lr[0]][2]],['Then use: '+ST[r.lr[1]][0],ST[r.lr[1]][2]],['Practise: '+ST[r.lr[3]][0],ST[r.lr[3]][3]]];
function report(a,r){
  const p=P[r.best],al=[[lt(r),r.light],['Another direction',r.other]].filter(x=>x[1]),mk=Object.keys(MI).sort((x,y)=>r.mi[y]-r.mi[x]);
  const eq=(plus(p)?p.parts.map(x=>`<div style="background:${S[x[1]][1]};color:${S[x[1]][2]}">${x[0]}<small>${S[x[1]][0]}</small></div>`).join('<span>+</span>')+'<span>=</span>':'')+`<div class="tot">${p.n}<small>${p.t}</small></div>`;
  const sec=(m,h)=>`<div class="sec${m?' m':''}"><div class="w">${h}</div></div>`, dl=(h,x)=>`<div><b>${h[0]}</b><span>${h[1]}</span><p>${x}</p></div>`;
  const fields=`<h2>${r.flat?'Field scores are not shown':'How you fit Beat’s fields'}</h2>`+(r.flat?'<p>Your ratings were nearly all the same, so a ranking would not mean much.</p>':`<div class="sb">${r.all.map(d=>`<span>${fn(d)}</span><div>${r.pt[d].map((v,i)=>`<i style="width:${v*100}%" class="k${i}"></i>`).join('')}<u></u></div><b>${pc(r.f[d])}</b>`).join('')}</div><p class="sm key"><i class="k0"></i>Career orientation, up to 55 <i class="k1"></i>Intelligences, up to 25 <i class="k2"></i>Abilities, up to 20. A good match starts at the line, 60.</p>`)+`<p class="sm s" style="margin-top:10px">${SCOPE}</p>`;
  const mid=sec(1,`<div class="g2"><div><h2>Why it fits you</h2><ul class="pl">${reasons(a,r).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><h2>What you told us, and what helps</h2><div class="tr">${a.pain.map(i=>dl([lab('pain',i),''],FIX[i])).join('')}</div></div></div>`)
   +sec(0,`<h2>Your path</h2><div class="path">${steps(a,r).map((x,i)=>`<div style="--t:${2+i*3}px"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>`);
  $('rep').innerHTML=`<div class="hero"><div class="w"><p class="to">Career report${st.name?' for '+esc(st.name):''}, ${esc(st.date)}${st.sample?' (sample answers)':''}</p><h1>${esc(head(r))}</h1><p class="why">${esc(sub(r))}</p>${eq?`<div class="eq">${eq}</div>`:''}<dl class="gl">${glance(r).map(x=>`<div><dd>${x[0]}</dd><dt>${x[1]}</dt></div>`).join('')}</dl></div></div>`
  +sec(0,fields)+mid
  +sec(1,`<h2>Your intelligences</h2><div class="g2"><div><div class="fit mi">${mk.map((k,i)=>`<span>${MI[k][0]}</span><i style="--k:var(--act);--v:${Math.max(3,pc(r.mi[k]))}%;--t:${20-i*2}px"></i><em>${pc(r.mi[k])}</em>`).join('')}</div><p class="sm s" style="margin-top:12px">Each score comes from one rating you gave yourself.</p></div><div class="tr">${mk.slice(0,3).map(k=>dl([MI[k][0],lvl(r.mi[k])],`${MW[k][0]} Used in ${MW[k][1]}.`)).join('')}</div></div>`)
  +sec(0,`<div class="g2"><div><h2>Your career orientation</h2>${radar(Object.keys(RI),r.ri,RI,r.code,'Career orientation')}<p>${oriText(r)}</p></div><div><h2>How you learn: ${r.style}</h2>${radar(Object.keys(ST),r.le,ST,r.lr.slice(0,2),'Learning cycle')}<p>${LS[r.style]}</p></div></div>`)
  +sec(1,`<div class="g2"><div><h2>Your learning plan</h2><div class="tr">${learnTips(r).map(x=>dl([x[0],''],x[1])).join('')}</div></div><div><h2>Your abilities</h2><div class="tr">${TR(r).map(t=>dl([t.n,t.l],t.x)).join('')}</div></div></div>`)
  +sec(0,`<h2>${al.length?'Also worth a look':'Next step'}</h2><div class="path">${al.map(([k,c])=>`<div><h3>${P[c].n}, ${P[c].t}</h3><p>${k}. ${P[c].learn}.</p></div>`).join('')}<div><h3>Talk to a counsellor</h3><p>Ask for the fee, the next batch date and a look at a learner’s project. Counselling is free.</p></div></div>`)
  +sec(1,`<h2>How this report was made</h2><div class="pain">${METHOD.map(m=>`<div><h3>${m[0]}</h3><p>${m[1]}</p></div>`).join('')}</div><p style="margin-top:22px">${LIMIT}</p>`)
  +sec(0,`<div class="ft"><p>${NOTE}${JOB}</p><p>Beat Educations, 4th Floor, Emerald Mall, Mavoor Road, Kozhikode. +91 99463 63311. info@beateducations.com</p></div>`);
}



/* ---------- state ---------- */
const blank=()=>({name:'',phone:'',couns:'',centre:'',date:new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),i:0,a:{},t0:0,v:'start'});
let st=blank(); const ls={g(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const save=()=>{try{sessionStorage.setItem('beat-fit-draft3',JSON.stringify(st))}catch(e){}};
const enc=a=>'BF3-'+Q.map(q=>q.l?a[q.k].join(''):q.m?(a[q.k].join('')+'x').slice(0,2):a[q.k]).join('');
const LEN=Q.reduce((n,q)=>n+(q.l?4:q.m?2:1),0);
function dec(s){const m=/BF3-([0-9x]+)/.exec(s);if(!m||m[1].length!==LEN)return null;let i=0;const a={};for(const q of Q){const w=q.l?4:q.m?2:1,c=[...m[1].slice(i,i+=w)].filter(x=>x!=='x').map(Number);a[q.k]=q.l||q.m?c:c[0];
  if(!c.length||(q.l?c.length<4||c.some(v=>v<1||v>5):c.some(v=>v>=q.o.length)))return null}return a}
function show(v){st.v=v;for(const x of['start','quiz','res'])$(x).hidden=x!==v;scrollTo(0,0);save()}
function say(t){$('msg').textContent=t;$('msg').hidden=!t}
async function copy(t,m){try{await navigator.clipboard.writeText(t);say(m)}catch(e){say('Your browser blocked the copy. Select the text and copy it by hand.')}scrollTo({top:0,behavior:'smooth'})}

$('ribs').innerHTML=Object.keys(S).map((s,i)=>`<div style="--f:${1+i*.35}"><i style="--k:${s==='people'?'#cbbcff':S[s][1]};height:${28+i*13}%"></i><span>${s==='people'?'People':S[s][0]}</span></div>`).join('');

/* ---------- questions ---------- */
function ask(){
  const q=Q[st.i],a=st.a[q.k];$('qs').textContent=PARTS[q.p];
  const left=Q.slice(st.i).reduce((s,x)=>s+(x.l?16:x.c!=null?18:8),0);
  $('qt').textContent=`${st.i+1} of ${NQ}, ${left>50?'about '+Math.round(left/60)+' min left':'nearly done'}`;
  $('bar').innerHTML=Q.map((_,i)=>`<i class="${i<=st.i?'d':''}" style="--h:${3+i*13/NQ}px"></i>`).join('');$('bar').setAttribute('aria-valuenow',st.i+1);$('bar').setAttribute('aria-valuemax',NQ);
  $('qq').textContent=q.q;$('qn').textContent=q.n||'';$('qn').hidden=!q.n;
  $('qv').innerHTML=q.v?`<div class="vis"><table><tr><th>Reel</th><th>Views</th><th>Pairs sold</th></tr>${q.v.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`:q.b?`<div class="vis"><b>${q.b}</b></div>`:'';
  $('ops').className=q.l?'lk':'';
  if(q.l){$('ops').innerHTML=q.l.map((x,i)=>`<div class="it" role="group" aria-labelledby="s${i}"><p id="s${i}">${x[0]}</p><div class="sc"><span>${q.e[0]}</span>${[1,2,3,4,5].map(v=>`<button type="button" data-r="${i}" data-n="${v}" style="--z:${16+v*4}px" aria-label="${v} of 5" aria-pressed="${!!a&&a[i]===v}"><i></i></button>`).join('')}<span>${q.e[1]}</span></div></div>`).join('');
    $('ops').querySelectorAll('button').forEach(b=>b.onclick=()=>rate(+b.dataset.r,+b.dataset.n))}
  else{$('ops').innerHTML=q.o.map((o,i)=>{const l=Array.isArray(o)?o[0]:o;return`<button type="button" data-i="${i}" class="${l===NS?'ns':''}" aria-pressed="${q.m?(a||[]).includes(i):a===i}">${l}</button>`}).join('');
    $('ops').querySelectorAll('button').forEach(b=>b.onclick=()=>choose(+b.dataset.i))}
  $('nx').hidden=!full1(q,a);
  $('nx').textContent=st.edit?'Save and see result':st.i===NQ-1?'See my report':'Next'; $('bk').textContent=st.i?'Back':'Exit';
  $('qq').focus({preventScroll:true}); scrollTo(0,0); save();
}
let wait=0;
function rate(i,v){
  const q=Q[st.i];if(wait)return;const a=st.a[q.k]||(st.a[q.k]=[0,0,0,0]),was=full1(q,a);a[i]=v;
  $('ops').querySelectorAll(`[data-r="${i}"]`).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===v));save();
  if(full1(q,a)){$('nx').hidden=false;if(!was)wait=setTimeout(()=>{wait=0;fwd()},380)}
}
function choose(i){
  const q=Q[st.i]; if(wait)return;
  if(q.m){let a=st.a[q.k]||[];const none=q.k==='block'&&i===7;
    if(a.includes(i))a=a.filter(x=>x!==i);else a=none?[7]:[...a.filter(x=>!(q.k==='block'&&x===7)),i].slice(-q.m);
    st.a[q.k]=a;$('ops').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',a.includes(+b.dataset.i)));$('nx').hidden=!a.length;save();return}
  st.a[q.k]=i;$('ops').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));
  wait=setTimeout(()=>{wait=0;fwd()},180);
}
function fwd(){
  if(st.edit){const m=Q.findIndex(q=>!full1(q,st.a[q.k]));if(m>=0){st.i=m;return ask()}st.edit=false;if(st.before!==enc(st.a))st.changed=true;return done()}
  if(st.i<NQ-1){st.i++;ask()}else done()
}
$('nx').onclick=()=>{if(!wait)fwd()};
$('bk').onclick=()=>{if(st.edit&&Q.every(q=>full1(q,st.a[q.k]))){st.edit=false;return done(1)}if(st.i){st.i--;ask()}else{show('start');fill()}};
addEventListener('keydown',e=>{if(st.v!=='quiz'||e.ctrlKey||e.metaKey||e.altKey)return;const n=+e.key;if(n>=1&&!Q[st.i].l){const b=$('ops').querySelectorAll('button')[n-1];if(b)b.click()}});


/* ---------- save the finished test to Beat's Google Sheet ---------- */
function toSheet(a,r){
  if(!SHEET_URL||st.sample)return;const code=enc(a);if(st.sent===code)return;st.sent=code;save();
  const nm=d=>d==='venture'?'starting a business':(D[d]?D[d][0]:d),pn=k=>k&&P[k]?P[k].n:'';
  const row={name:st.name,phone:st.phone,stage:lab('stage',a.stage),study:lab('study',a.study),goal:lab('goal',a.goal),when:lab('when',a.when),
    block:(a.block||[]).map(i=>lab('block',i)).join(', '),best:pn(r.best),light:pn(r.light),next:pn(r.next),other:pn(r.other),core:nm(r.core),
    verdict:{strong:'Strong match',good:'Good match',open:'Open, needs a conversation'}[r.verdict],fit:Math.round(r.f[r.core]*100),style:r.style,
    top:r.all.slice(0,3).map(d=>nm(d)+' '+Math.round(r.f[d]*100)+'%').join(', '),right:r.right+' of '+Q.filter(q=>q.c!=null).length,
    ready:['Ready to start','Starting soon','Still exploring'][r.ready],code,page:location.href.split('#')[0],website:($('f-web')||{}).value||''};
  const body=JSON.stringify(row);
  try{fetch(SHEET_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body,keepalive:true}).catch(()=>{try{navigator.sendBeacon(SHEET_URL,body)}catch(e){}})}catch(e){}
}

/* ---------- result ---------- */
function done(quiet){
  const a=st.a,r=score(a);say('');report(a,r);toSheet(a,r);
  
  const p=P[r.best],ph=st.phone.replace(/\D/g,''),num=ph.length===10?'91'+ph:ph;
  const msg=LEAD?`Hi Beat, I took the career test.\nName: ${st.name||''}\nBest start: ${p.n}\nPlease share the fee and the next batch date.\nResult code: ${enc(a)}`
   :`Hi ${first()==='You'?'there':first()}, thank you for taking the Beat career test. Your ${r.verdict==='open'?'closest course':'best start'} is ${p.n} (${p.t}). ${sub(r)}${r.light?` ${lt(r)}: ${P[r.light].n} (${P[r.light].t}).`:''} I will send the full report here.`;
  const url=`https://wa.me/${LEAD?WA:num}?text=${encodeURIComponent(msg)}`;
  $('acts').innerHTML=`<button class="b" type="button" id="pdf">Download PDF</button>${st.sample?'':`<a class="b l" target="_blank" rel="noopener" href="${esc(url)}">${LEAD?'Send to a counsellor on WhatsApp':'Message on WhatsApp'}</a>`}<button class="b l" type="button" id="new">${LEAD?'Start again':'New lead'}</button>`;
  $('pdf').onclick=()=>pdf(a,r);$('new').onclick=()=>{const k={couns:st.couns,centre:st.centre};st=Object.assign(blank(),st.sample?{}:k);show('start');fill()};
  show('res')
}

function fill(){$('f-name').value=st.name;$('f-phone').value=st.phone;$('err').hidden=true;}
function form(){st.name=$('f-name').value.trim();st.phone=$('f-phone').value.trim();}
$('sf').addEventListener('input',()=>{form();save()});
$('sf').onsubmit=e=>{e.preventDefault();form();const d=st.phone.replace(/\D/g,'').length,m=!st.name?'Enter a name for the report.':d&&d<8?'That number looks too short. Correct it or leave it empty.':'';$('err').textContent=m;$('err').hidden=!m;if(m)return;st.sample=false;show('quiz');ask()};
const demo=(n,c)=>()=>{form();st=Object.assign(blank(),{couns:st.couns,centre:st.centre,name:n,sample:true,a:dec(c)});done()};
$('sample').onclick=demo('Anjali Menon','BF3-2035322342532342433354113140341');

/* ---------- PDF, drawn as vector A4 ---------- */
async function pdf(a,r){
  if(!window.jspdf){say('The PDF tool has not loaded. Check your connection and try again.');return}
  const d=new jspdf.jsPDF({unit:'mm',format:'a4',compress:true});
  for(const k of['P4','P6','A7']){d.addFileToVFS(k+'.ttf',A[k]);d.addFont(k+'.ttf',k,'normal')}
  const p=P[r.best],L=16,W=178,C2=85,RX=L+93,ink='#1c1238',soft='#5b5275',line='#d9d1ee',pur='#461BA6',cl=s=>String(s).replace(/₹/g,'Rs ').replace(/[^\x20-\x7E‘’“”–£©À-ÿ]/g,'');
  let y=0,pg=1;const PN=4;
  const tx=(s,x,yy,o={})=>{d.setFont(o.f||'P4','normal');d.setFontSize(o.z||9.5);d.setTextColor(o.c||ink);const ln=d.splitTextToSize(cl(s),o.w||W),lh=(o.z||9.5)*.3528*(o.h||1.42);ln.forEach((l,i)=>d.text(l,x,yy+i*lh,{align:o.a||'left'}));return yy+ln.length*lh};
  const box=(x,yy,w,h,c,rr=2.5)=>{d.setFillColor(c);rr?d.roundedRect(x,yy,w,h,rr,rr,'F'):d.rect(x,yy,w,h,'F')};
  const rule=(x,yy,w)=>{d.setDrawColor(line);d.setLineWidth(.25);d.line(x,yy,x+w,yy)};
  const h2=(s,x,yy,w)=>tx(s,x,yy,{f:'A7',z:14.5,h:1.15,w:w||W});
  const nm=cl(st.name).trim();
  const foot=()=>{rule(L,284,W);tx('Beat Educations  |  +91 99463 63311  |  info@beateducations.com',L,289,{z:8,c:soft});tx(`Page ${pg} of ${PN}`,L+W,289,{z:8,c:soft,a:'right'})};
  const page=t=>{foot();d.addPage();pg++;box(0,0,210,17,'#22124f',0);tx(t,L,11,{z:9,c:'#ffffff'});tx(nm||'Career report',L+W,11,{z:9,c:'#cfc5ee',a:'right',w:100})};
  const item=(h,rt,t,x,yy,w)=>{rule(x,yy-1,w);const e=tx(h,x,yy+4.3,{f:'P6',z:9.8,w:rt?w-24:w,h:1.3});if(rt)tx(rt,x+w,yy+4.3,{z:9,c:pur,a:'right'});return tx(t,x,e+.7,{z:9.2,w,c:soft})+2.2};
  const bul=(l,x,yy,w)=>{for(const s of l){d.setFillColor(pur);d.circle(x+1.1,yy-1.1,.8,'F');yy=tx(s,x+4.6,yy,{w:w-4.6})+1.5}return yy};
  const radarP=(K,val,names,bold,cx,cy,R)=>{const n=K.length,pt=(i,v)=>{const t=(i*360/n-90)*Math.PI/180;return[cx+R*v*Math.cos(t),cy+R*v*Math.sin(t)]},poly=(q,m)=>{const e=q.slice(1).map((z,i)=>[z[0]-q[i][0],z[1]-q[i][1]]);d.lines(e,q[0][0],q[0][1],[1,1],m,true)};
    d.setDrawColor(line);d.setLineWidth(.25);[1,.75,.5,.25].forEach(v=>poly(K.map((k,i)=>pt(i,v)),'S'));K.forEach((k,i)=>d.line(cx,cy,...pt(i,1)));
    d.setFillColor('#ffe98a');d.setDrawColor(pur);d.setLineWidth(.8);poly(K.map((k,i)=>pt(i,Math.max(.05,val[k]))),'FD');
    K.forEach((k,i)=>{const[x,yy]=pt(i,1.1),m=Math.abs(x-cx)<1;tx(names[k][0]+' '+pc(val[k]),x,yy+(m?(yy<cy?-.5:3.2):1.2),{z:9,f:bold.includes(k)?'P6':'P4',a:m?'center':x>cx?'left':'right',w:60})})};

  /* page 1: result */
  const hd=head(r);box(0,0,210,146,'#22124f',0);d.addImage('data:image/png;base64,'+A.LW,'PNG',L,13,28,10.05);
  tx(`Career report${nm?' for '+nm:''}`,L+W,17,{c:'#cfc5ee',a:'right',w:120});tx(st.date+(st.sample?' (sample answers)':''),L+W,22,{c:'#cfc5ee',a:'right'});
  y=tx(hd,L,40,{f:'A7',z:hd.length>54?20:hd.length>38?22.5:26,c:'#ffffff',w:174,h:1.1});tx(sub(r),L,y,{z:10.5,c:'#e6defa',w:168});
  const cells=[...(plus(p)?p.parts.map(q=>[q[0],S[q[1]][0],S[q[1]][1],S[q[1]][2]]):[]),[p.n,p.t,'#ffd21f',ink]];
  const n=cells.length,gap=n>1?7:0,bw=n?(W-gap*(n-1))/n:0;
  cells.forEach((c,i)=>{const x=L+i*(bw+gap),z=n>3?10.5:12.5;box(x,84,bw,25,c[2]);d.setFont('A7','normal');d.setFontSize(z);const k=d.splitTextToSize(c[0],bw-7).length;tx(c[0],x+4,100-(k-1)*4.9,{f:'A7',z,c:c[3],w:bw-7,h:1.12});tx(c[1],x+4,105.5,{z:8.3,c:c[3],w:bw-6});if(i<n-1)tx(i===n-2?'=':'+',x+bw+gap/2,98,{z:15,c:'#ffffff',a:'center'})});
  glance(r).forEach((g,i)=>{const w=(W-6*3)/4,x=L+i*(w+6);box(x,118,w,.7,'#ffd21f',0);tx(g[0],x,127,{f:'A7',z:16,c:'#ffffff',w:w+4,h:1});tx(g[1],x,132.5,{z:8.3,c:'#cfc5ee',w,h:1.3})});
  h2(r.flat?'Field scores are not shown':'How you fit Beat’s fields',L,160);y=171;
  if(r.flat)y=tx('Your ratings were nearly all the same, so a ranking would not mean much.',L,168);
  else{const bx=L+66,bW=W-66-12;r.all.forEach(k=>{tx(fn(k),L,y+1,{f:'P6',z:9.3,w:64});box(bx,y-3,bW,6,'#f3f0fb',0);let x=bx;r.pt[k].forEach((v,i)=>{box(x,y-3,Math.max(.01,v*bW),6,['#6a4fc4','#ffd21f','#e6077e'][i],0);x+=v*bW});tx(pc(r.f[k]),L+W,y+1.2,{f:'P6',z:10.5,a:'right'});y+=10.4});
    d.setDrawColor(ink);d.setLineWidth(.35);d.setLineDashPattern([1,1],0);d.line(bx+.6*bW,166,bx+.6*bW,y-5);d.setLineDashPattern([],0);
    let x=L;[['Career orientation, up to 55','#6a4fc4',52],['Intelligences, up to 25','#ffd21f',44],['Abilities, up to 20','#e6077e',38]].forEach(q=>{box(x,y-1.6,3,3,q[1],.6);tx(q[0],x+4.5,y+1,{z:8.5,c:soft});x+=q[2]});tx('Good match from 60',L+W,y+1,{z:8.5,c:soft,a:'right'});y+=11}
  tx(SCOPE+' Page 2 explains the suggested course and your path. Pages 3 and 4 show the profiles behind it.',L,y,{z:9.5});

  /* page 2: what to do */
  {page('Your course and your path');
    h2('Why it fits you',L,30);const y1=bul(reasons(a,r),L,38,C2);h2('What you told us, and what helps',RX,30,C2);let y2=39;a.pain.forEach(i=>y2=item(lab('pain',i),'',FIX[i],RX,y2,C2));
    y=Math.max(y1,y2)+10;h2('Your path',L,y);const ss=steps(a,r),sw=(W-7*(ss.length-1))/ss.length;let ym=0;y+=9;
    ss.forEach((s,i)=>{const X=L+i*(sw+7),t=.8+i*.9;box(X,y-t,sw,t,pur,0);const q=tx(s[0],X,y+6.5,{f:'P6',z:10,w:sw,h:1.25});ym=Math.max(ym,tx(s[1],X,q+1.2,{w:sw}))});
    const al=[[lt(r),r.light],['Another direction',r.other]].filter(q=>q[1]);y=ym+10;
    if(al.length){h2('Also worth a look',L,y);y+=9;let m=y;al.forEach(([k,c],i)=>m=Math.max(m,item(P[c].n,P[c].t,`${k}. ${P[c].learn}.`,i?RX:L,y,C2)));y=m+5}
    y=Math.min(y,235);box(L,y,W,32,'#ffd21f',3);tx('Next step: talk to a counsellor',L+7,y+11,{f:'A7',z:14.5});
    tx(`Ask for the current fee, the next batch date and a look at a learner’s project.${st.couns?' Your counsellor is '+cl(st.couns)+(st.centre?', '+st.centre:'')+'.':''} WhatsApp or call +91 99463 63311. Counselling is free.`,L+7,y+18,{z:10,w:W-14})}

  /* page 3: profiles */
  page('Your profiles');const mk=Object.keys(MI).sort((u,v)=>r.mi[v]-r.mi[u]);h2('Your intelligences',L,30);y=40;
  mk.forEach((k,i)=>{const t=5.6-i*.5;tx(MI[k][0],L,y+1,{f:i<3?'P6':'P4'});box(L+38,y-t/2,38,t,'#f3f0fb',0);box(L+38,y-t/2,Math.max(.8,r.mi[k]*38),t,pur,0);tx(pc(r.mi[k]),L+C2,y+1.1,{f:'P6',a:'right'});y+=9});
  tx('Each score comes from one rating you gave yourself.',L,y+1,{z:8.3,c:soft,w:C2});
  let q3=32;mk.slice(0,3).forEach(k=>q3=item(MI[k][0],lvl(r.mi[k]),`${MW[k][0]} Used in ${MW[k][1]}.`,RX,q3,C2));q3=item('Lower for you: '+MI[mk[7]][0],'',`This is not a weakness. It only means that ${lc(MI[mk[7]][1])} describe you least today.`,RX,q3,C2);
  y=132;h2('Your career orientation',L,y);radarP(Object.keys(RI),r.ri,RI,r.code,L+41,y+43,21);
  let q4=item('Your code: '+r.code.join(''),'',oriText(r).replace(/^[^.]*\. /,''),RX,y+1,C2);r.code.forEach(k=>q4=item(RI[k][0],pc(r.ri[k])+'',`You are drawn to ${RI[k][1]}.`,RX,q4,C2));
  y=Math.max(q4,y+82)+6;tx('How to read this: intelligences describe strengths you see in yourself. Orientation describes the work you would enjoy. When both point to the same field, that is a better sign than either one alone.',L,Math.min(y,262),{c:soft});

  /* page 4: learning, abilities, method */
  page('How you learn, and how this report was made');h2(`How you learn: ${r.style}`,L,30);radarP(Object.keys(ST),r.le,ST,r.lr.slice(0,2),L+43,68,23);
  tx(LS[r.style],L,103,{w:C2});let q5=32;learnTips(r).forEach(t=>q5=item(t[0],'',t[1],RX,q5,C2));
  y=122;h2('Your abilities',L,y);y+=9;let yl=y,yr=y;TR(r).forEach((t,i)=>{if(i%2)yr=item(t.n,t.l,t.x,RX,yr,C2);else yl=item(t.n,t.l,t.x,L,yl,C2)});
  y=Math.max(yl,yr)+9;h2('How this report was made',L,y);y+=9;let ml=y,mr=y;METHOD.forEach((m,i)=>{if(i%2)mr=item(m[0],'',m[1],RX,mr,C2);else ml=item(m[0],'',m[1],L,ml,C2)});
  y=Math.max(ml,mr)+4;y=tx(LIMIT,L,y,{z:8.8})+2;tx(NOTE+JOB,L,y,{z:8.8,c:soft});foot();window.__y=y;
  const file=`Beat career report ${nm.replace(/[^A-Za-z0-9 ]/g,'')||'lead'}.pdf`, out=d.output('blob');
  if(window.claude?.use){let dl=null;try{dl=await Promise.race([claude.use('downloads'),new Promise(z=>setTimeout(z,8000,null))])}catch(e){}
    if(!dl){say(LEAD?'PDF download is not available in this test link. Your full report is on this page.':'This view cannot save files. Open the page while signed in to Claude, or use the HTML file version.');return}
    try{await dl.save({filename:file,data:out});say('PDF saved.')}catch(e){say('The PDF was not saved.')}return}
  const l=document.createElement('a');l.href=URL.createObjectURL(out);l.download=file;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(l.href),9e3);say('PDF downloaded. You can attach it in WhatsApp.');
}

/* ---------- boot, keeping an unfinished test ---------- */
function boot(o){if(!o||!o.v){try{o=JSON.parse(sessionStorage.getItem('beat-fit-draft3'))}catch(e){o=null}}
  if(o&&o.v)st=Object.assign(blank(),o);fill();const full=Q.every(q=>full1(q,st.a[q.k]));
  if(st.v==='quiz'){show('quiz');ask()}else if(st.v==='res'&&full)done(1);else show('start')}
const hot=window.claude?.hot;hot?.snapshot?.(()=>st);boot();if(hot?.ready)hot.ready(o=>{if(o&&o.v)boot(o)});
}
