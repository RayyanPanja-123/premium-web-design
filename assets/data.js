/* All content is fictional sample data. */
const BRAND = 'Some Business Name'; // single place to rename

const SERVICES = [
  ['advisory-board-matching','Advisory Board Matching','Seat the right outside minds around your table.','Advisory board matching connects founders and leadership teams with vetted senior advisors whose experience fills a defined gap.'],
  ['business-transformation','Business Transformation','Redesign how the business operates, end to end.','Business transformation re-shapes operating model, processes and technology so strategy can actually be executed.'],
  ['growth-strategy','Growth Strategy','Choose where to play and how to win next.','Growth strategy sets markets, offers and priorities, and turns them into a sequenced plan with owners.'],
  ['audits-assurances','Audits & Assurances','Independent checks you can show to a board or investor.','Audits and assurances give leadership an independent view of risk, controls and performance.'],
  ['brand-building','Brand Building','A brand that earns attention and trust.','Brand building defines positioning, identity and voice, and aligns every touchpoint behind them.'],
  ['change-management','Change Management','Get people to adopt what you decide.','Change management plans and runs the human side of change so new ways of working stick.'],
  ['asset-management-tagging','Asset Management & Tagging','Know what you own, where it is, and what it is worth.','Asset management and tagging creates a reliable register of physical and digital assets, with a consistent tagging scheme.'],
].map(([slug,title,short,definition])=>({slug,title,short,definition,
  offer:['Discovery workshop and written findings','Recommended plan with owners and milestones','Hands-on delivery support','Progress reporting and a clean handover'],
  approach:[['Discover','Short diagnostic to understand context, goals and constraints.'],['Design','Co-create options and a recommended path with your team.'],['Deliver','Run or support implementation with clear owners and milestones.'],['Sustain','Review results and hand over so the gains last.']],
  faq:[['How long does an engagement take?','Most engagements run 8 to 12 weeks. We scope after the free consultation.'],['Who will work with us?','A named lead plus specialists from our expert network. See the Experts page.'],['What does it cost?','Pricing is a fixed fee or a monthly retainer, depending on scope. The first consultation is free.']]}));

const PLANS = [
  {hrs:40,price:'€1,900',name:'Starter',blurb:'One steady stream of work.',pts:['One assigned professional','Weekly check-in','Unused hours review monthly']},
  {hrs:80,price:'€3,600',name:'Growth',blurb:'Regular output across a channel.',pts:['One or two professionals','Dedicated account manager','Priority turnaround'],feat:1},
  {hrs:120,price:'€5,200',name:'Scale',blurb:'A mini-team on call.',pts:['Multi-discipline team','Dedicated account manager','Monthly strategy session']},
  {hrs:160,price:'€6,800',name:'Embedded',blurb:'Your extended in-house team.',pts:['Full-time equivalent capacity','Shared roadmap and reporting','White-label available'],plus:1},
];
const DISCIPLINES = ['Graphic design','Video editing','Social media'];

const EXPERT_CATS = ['Strategy','Finance & Audit','Brand & Marketing','Operations','Technology'];
const EXPERTS = [
  ['john-doe','John Doe','Strategy','Growth strategist'],['jane-smith','Jane Smith','Finance & Audit','Audit & assurance lead'],
  ['richard-roe','Richard Roe','Brand & Marketing','Brand strategist'],['mary-major','Mary Major','Operations','Transformation lead'],
  ['alex-morgan','Alex Morgan','Technology','Digital advisor'],['sam-rivera','Sam Rivera','Strategy','Board advisor'],
  ['taylor-reed','Taylor Reed','Brand & Marketing','Content & PR advisor'],['chris-walker','Chris Walker','Operations','Change management lead'],
].map(([slug,name,cat,role])=>({slug,name,cat,role,bio:`${name} has spent over 15 years advising leadership teams, working with founders and boards on practical, measurable change.`,focus:['Board and leadership advisory','Operating model design','Executive coaching']}));

const TOPICS=['Leadership','Growth','Brand','Operations','Technology','Finance'];
const EPISODES = Array.from({length:14},(_,i)=>{const n=14-i;return{slug:'episode-'+n,n,title:['The first hundred days','Why boards stall','Brand is a decision','Scaling without chaos','Audits as an advantage','Hiring your first advisor','Change that sticks','Small teams, big output','Data you can trust','Founder energy','Pricing with courage','What good governance feels like','Saying no to growth','Building in public'][i],
  guest:['John Doe','Jane Smith','Richard Roe','Mary Major','Alex Morgan','Sam Rivera','Taylor Reed','Chris Walker','Jane Roe','Joe Bloggs','Erika Mustermann','Max Mustermann','Pat Sample','Lee Example'][i],topic:TOPICS[i%6],mins:8+(i*3)%9,date:new Date(2026,10,28-i*7).toISOString().slice(0,10),
  desc:'A quick conversation of under ten minutes on one idea, with practical takeaways you can use this week.'}});

const POSTS = ['How to brief an advisor','Capacity plans vs. freelancers','Audit readiness checklist','Brand basics for scale-ups','Run a better change programme','Asset tagging 101'].map((t,i)=>({title:t,tag:TOPICS[i],date:'2026-1'+(i%3)+'-0'+(i+1),desc:'A short, practical read on this topic, with a checklist you can use this week.'}));
const READS = ['The Advisor’s Edge','Capacity by Design','Trust at Scale','Small Teams, Big Output'].map((t,i)=>({title:t,by:['John Doe','Jane Smith','Richard Roe','Mary Major'][i],desc:'A practical guide for leaders who want more done with less noise.',c:['','c2','c3',''][i]}));
const CONTRIBUTORS = ['Jane Roe','Joe Bloggs','Erika Mustermann','Max Mustermann','Pat Sample','Lee Example'].map((n,i)=>({name:n,role:['Columnist','Guest writer','Podcast host','Illustrator','Columnist','Guest writer'][i]}));
const JOBS = [['Senior Advisory Consultant','Advisory','Berlin, Germany'],['Talent Operations Manager','Talent','Remote'],['Podcast Producer','Media','Remote'],['Account Manager (Talent)','Talent','Berlin, Germany']].map(([t,d,l])=>({title:t,dept:d,loc:l}));
const NOMINATIONS = [['Business Excellence Awards','14 March 2027','Open for nominations'],['Leaders Summit 2027','9 June 2027','Save the date'],['Founders Roundtable Series','21 September 2027','Invite only']];

/* Form definitions: n=name, l=label, t=type, r=required, o=options, f=full width */
const FORMS = {
  contact:{btn:'Send message',ok:'Thanks, we will reply within two working days.',f:[{n:'name',l:'Name',r:1},{n:'email',l:'Email',t:'email',r:1},{n:'subject',l:'Subject',f:1},{n:'message',l:'Message',t:'textarea',r:1,f:1}]},
  consult:{btn:'Book free consultation',ok:'Request received. We will confirm a time by email.',f:[{n:'name',l:'Name',r:1},{n:'email',l:'Email',t:'email',r:1},{n:'company',l:'Company'},{n:'phone',l:'Phone',t:'tel'},{n:'area',l:'What do you need help with?',t:'select',o:['Advisory & Consulting','Managed Talent','Media & Visibility','Not sure yet'],r:1,f:1},{n:'when',l:'Preferred date',t:'date'},{n:'notes',l:'Anything we should know?',t:'textarea',f:1}]},
  talent:{btn:'Send requirements',ok:'Thanks. We will return a proposed plan and professional match.',f:[{n:'name',l:'Name',r:1},{n:'email',l:'Email',t:'email',r:1},{n:'company',l:'Company / agency',r:1},{n:'plan',l:'Monthly hours',t:'select',o:['40','80','120','160+'],r:1},{n:'disc',l:'Discipline',t:'select',o:DISCIPLINES,r:1},{n:'wl',l:'White-label for your clients?',t:'select',o:['No','Yes','Not sure']},{n:'brief',l:'Describe the work',t:'textarea',r:1,f:1}]},
  guest:{btn:'Apply to be a guest',ok:'Thanks. Our producers review applications each week.',f:[{n:'name',l:'Name',r:1},{n:'email',l:'Email',t:'email',r:1},{n:'role',l:'Role & company',r:1,f:1},{n:'topic',l:'Topic you would speak on',r:1,f:1},{n:'pitch',l:'Your pitch (max 150 words)',t:'textarea',r:1,f:1},{n:'link',l:'Link to your work',t:'url',f:1}]},
  nomination:{btn:'Submit nomination',ok:'Nomination received. Thank you.',f:[{n:'nominee',l:'Nominee name',r:1},{n:'cat',l:'Category',t:'select',o:['Leadership','Innovation','Growth'],r:1},{n:'why',l:'Why should they win?',t:'textarea',r:1,f:1},{n:'you',l:'Your name',r:1},{n:'email',l:'Your email',t:'email',r:1}]},
  expert:{btn:'Apply to join',ok:'Thanks. We will review your profile and be in touch.',f:[{n:'name',l:'Name',r:1},{n:'email',l:'Email',t:'email',r:1},{n:'cat',l:'Expertise',t:'select',o:EXPERT_CATS,r:1},{n:'link',l:'LinkedIn or website',t:'url',r:1},{n:'bio',l:'Short bio',t:'textarea',r:1,f:1}]},
  job:{btn:'Submit application',ok:'Application received. Thank you.',f:[{n:'name',l:'Name',r:1},{n:'email',l:'Email',t:'email',r:1},{n:'role',l:'Role',t:'select',o:JOBS.map(j=>j.title),r:1,f:1},{n:'cv',l:'CV',t:'file',r:1,f:1},{n:'note',l:'Cover note',t:'textarea',f:1}]},
  newsletter:{btn:'Subscribe',ok:'Subscribed. Check your inbox to confirm.',f:[{n:'email',l:'Email',t:'email',r:1,f:1}]},
};
