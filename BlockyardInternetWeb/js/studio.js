/* Blockyard Studio app */
(function(){
const B=BY.B, ch=BY.chain, $=s=>document.querySelector(s);

/* ---------------- block-building shorthands for starters & solutions ---------------- */
const T=s=>B('text',{TEXT:s}), N=n=>B('math_number',{NUM:n});
const h=(l,t)=>B('html_heading',{LEVEL:l,TEXT:t}), p=t=>B('html_p',{TEXT:t});
const te=(tag,id,cls,t)=>B('html_textel',{TAG:tag,ID:id||'',CLASS:cls||'',TEXT:t});
const link=(href,t)=>B('html_link',{HREF:href,TEXT:t}), img=(s,alt,w)=>B('html_img',{SRC:s,ALT:alt,W:w||200});
const btn=(t,id)=>B('html_button',{TEXT:t,ID:id}), box=(tag,id,cls,kids)=>B('html_container',{TAG:tag,ID:id||'',CLASS:cls||''},{DO:ch(kids)});
const list=(tag,items)=>B('html_list',{TAG:tag},{ITEMS:ch(items.map(i=>B('html_li',{TEXT:i})))});
const navlist=items=>B('html_list',{TAG:'ul'},{ITEMS:ch(items.map(i=>B('html_li_link',{HREF:'#',TEXT:i})))});
const table=(cap,rows)=>B('html_table',{CAP:cap},{ROWS:ch(rows.map(r=>B('html_tr',{},{CELLS:ch(r.map(([t,x])=>B('html_cell',{TAG:t,TEXT:x})))})))});
const form=(id,kids)=>B('html_form',{ID:id},{DO:ch(kids)}), label=(f,t)=>B('html_label',{FOR:f,TEXT:t});
const input=(type,id,ph,req)=>B('html_input',{TYPE:type,ID:id,PH:ph||'',REQ:!!req});
const rule=(sel,props)=>B('css_rule',{SEL:sel},{PROPS:ch(props)});
const col=(prop,v)=>B('css_color',{PROP:prop,VAL:v}), size=(prop,n,u)=>B('css_size',{PROP:prop,N:n,UNIT:u??'px'});
const disp=v=>B('css_display',{V:v}), font=v=>B('css_font',{FONT:v}), border=(w,s,c)=>B('css_border',{W:w,STYLE:s,COL:c});
const el=sel=>B('js_el',{SEL:sel}), log=x=>B('js_log',{},{V:x}), set=(prop,e,x)=>B('js_set',{PROP:prop},{EL:e,V:x});
const on=(e,ev,kids)=>B('js_on',{EV:ev},{EL:e,DO:ch(kids)}), join=(...xs)=>({type:'text_join',extraState:{itemCount:xs.length},inputs:Object.fromEntries(xs.map((x,i)=>['ADD'+i,{block:x}]))});
const vset=(id,x)=>B('variables_set',{VAR:{id}},{VALUE:x}), vget=id=>B('variables_get',{VAR:{id}});
const page=(title,{head=[],body=[],style=[],script=[]},vars)=>{const r=B('page',{TITLE:title,LANG:'en'},{HEAD:ch(head),BODY:ch(body),STYLE:ch(style),SCRIPT:ch(script)});r.x=24;r.y=24;
  return {blocks:{languageVersion:0,blocks:[r]},variables:vars||[]}};
const withExtra=(state,extra)=>{extra.forEach((b,i)=>{b.x=520;b.y=24+i*120;state.blocks.blocks.unshift(b)});return state};

/* ---------------- missions ---------------- */
const TR={html:['HTML5','var(--html)'],css:['CSS3','var(--css)'],js:['JavaScript','#b98b00'],async:['Async & Deploy','var(--async)']};
const cssRules=c=>{const out=[];c.replace(/([^{}@]+)\{([^{}]*)\}/g,(m,s,b)=>{out.push({sel:s.trim(),body:b})});return out};
const cssHas=(c,selTest,prop)=>cssRules(c).some(r=>selTest(r.sel)&&(!prop||new RegExp('(^|;|\\s)'+prop+'\\s*:').test(r.body)));
const txt=(d,s)=>{const e=d.querySelector(s);return e?e.textContent.trim():null};
const M=[
 {id:'html-1',t:'Hello, web',goal:'Give your page a <b>title</b>, then put a <b>main heading (h1)</b> and a <b>paragraph</b> in the body.',
  hints:['Change “My page” in the web page block to your own title.','Open the <b>Text</b> category and drag “heading h1” into body.','Snap a “paragraph” block under the heading.'],
  start:()=>page('My page',{}),sol:()=>page('Hello web',{body:[h('h1','Hello, web!'),p('This is my very first web page.')]}),
  check:c=>[[c.title&&c.title!=='My page','Page has its own title'],[!!c.doc.querySelector('h1'),'There is an h1 heading'],[!!c.doc.querySelector('p'),'There is a paragraph']]},
 {id:'html-2',t:'Links & images',goal:'Add an <b>image with alt text</b> that describes it and a <b>link</b> to another website.',
  hints:['“image” is in <b>Text</b>. Alt text should describe the picture, e.g. “Ginger cat asleep on a rug”.','Links need an address in “link to”, starting with https://'],
  start:()=>page('My pet',{body:[h('h1','My pet')]}),sol:()=>page('My pet',{body:[h('h1','My pet'),img('cat','A ginger cat with big eyes',220),p('This is Biscuit. She sleeps all day.'),link('https://en.wikipedia.org/wiki/Cat','Read about cats')]}),
  check:c=>{const im=[...c.doc.querySelectorAll('img')];const a=c.doc.querySelector('a[href]');return[[im.length>0,'There is an image'],[im.length>0&&im.every(i=>(i.getAttribute('alt')||'').trim().length>3),'Every image has descriptive alt text'],[!!a&&/^https?:\/\//.test(a.getAttribute('href')),'A link points to a web address'],[!!a&&a.textContent.trim().length>2,'The link has readable text']]}},
 {id:'html-3',t:'Lists & tables',goal:'Make a <b>list with at least 3 items</b> and a <b>table</b> with a header row and at least two data rows.',
  hints:['“bulleted list” lives in <b>Lists & Tables</b>. Drop “item” blocks inside it.','Tables: put “row” blocks in the table and “cell” blocks in each row. Use “header cell” for the first row.'],
  start:()=>page('Lists and tables',{body:[h('h1','My club week')]}),
  sol:()=>page('Lists and tables',{body:[h('h1','My club week'),h('h2','Bring with you'),list('ul',['Laptop','Water bottle','Big ideas']),table('Club timetable',[[['th','Day'],['th','Club']],[['td','Monday'],['td','Coding']],[['td','Wednesday'],['td','Art']]])]}),
  check:c=>{const L=[...c.doc.querySelectorAll('ul,ol')];const t=c.doc.querySelector('table');return[[L.some(l=>l.querySelectorAll('li').length>=3),'A list has 3 or more items'],[!!t&&!!t.querySelector('th'),'The table has header cells'],[!!t&&t.querySelectorAll('tr').length>=3,'The table has at least 2 data rows']]}},
 {id:'html-4',t:'Sign-up form',goal:'Build a form with a <b>labelled email input</b> (type email, required) and a <b>button</b> to submit it.',
  hints:['The label’s “for” must match the input’s id exactly.','Pick “email” in the input’s first dropdown and tick required.'],
  start:()=>page('Join the club',{body:[h('h1','Join the coding club'),form('signup',[])]}),
  sol:()=>page('Join the club',{body:[h('h1','Join the coding club'),form('signup',[label('name','Your name'),input('text','name','Ada Lovelace'),label('email','Email'),input('email','email','you@school.org',true),btn('Join','join')])]}),
  check:c=>{const f=c.doc.querySelector('form');const e=f&&f.querySelector('input[type=email]');const lab=e&&e.id&&c.doc.querySelector(`label[for="${e.id}"]`);return[[!!f,'There is a form'],[!!e,'It has an email input'],[!!e&&e.hasAttribute('required'),'The email input is required'],[!!lab,'The email input has a matching label'],[!!f&&!!f.querySelector('button'),'There is a submit button']]}},
 {id:'html-5',t:'Semantic page',goal:'Restructure the page with <b>header</b>, <b>nav</b>, <b>main</b> and <b>footer</b>, and add a <b>video or audio</b> element inside main.',
  hints:['Use the box block (“div id class”) and switch its tag to header, nav, main or footer.','Move existing blocks into the right box by dragging them.','Video files can’t play inside this preview, but the element and its controls still appear.'],
  start:()=>page('School radio',{body:[h('h1','School radio'),navlist(['Home','Shows','Contact']),h('h2','Today’s show'),p('Live from the library at 1pm.'),p('© School radio club')]}),
  sol:()=>page('School radio',{body:[box('header','','',[h('h1','School radio'),box('nav','','',[navlist(['Home','Shows','Contact'])])]),box('main','','',[box('article','','',[h('h2','Today’s show'),p('Live from the library at 1pm.'),B('html_media',{TAG:'audio',SRC:'media/show.mp3'})])]),box('footer','','',[p('© School radio club')])]}),
  check:c=>['header','nav','main','footer'].map(t=>[!!c.doc.querySelector(t),`Has a <${t}>`]).concat([[!!c.doc.querySelector('main video,main audio'),'main contains video or audio']])},
 {id:'html-6',t:'Find & fix',goal:'This page has <b>SEO and accessibility problems</b>. Fix them all: add a meta description, use one h1, give the image alt text, label the search input and replace “click here” with a descriptive link.',
  hints:['Press <b>Accessibility check</b> in the toolbar to list problems.','The meta description block is in <b>Page & Head</b>.','Screen‑reader users often jump between links, so “click here” tells them nothing.'],
  start:()=>page('page',{body:[h('h3','Welcome to the science fair'),img('rocket','',260),input('search','q','Search projects'),p('Projects open at 10am.'),link('https://example.org/map','click here')]}),
  sol:()=>page('Science fair 2026',{head:[B('head_meta',{TEXT:'Projects, times and a map for our school science fair.'})],body:[h('h1','Welcome to the science fair'),img('rocket','Cardboard rocket built by year 7',260),label('q','Search projects'),input('search','q','e.g. volcano'),p('Projects open at 10am.'),link('https://example.org/map','Map of the exhibition hall')]}),
  check:c=>{const ins=[...c.doc.querySelectorAll('input')];return[[!!c.doc.querySelector('meta[name=description]'),'Has a meta description'],[c.doc.querySelectorAll('h1').length===1,'Exactly one h1'],[[...c.doc.querySelectorAll('img')].every(i=>(i.getAttribute('alt')||'').trim()),'All images have alt text'],[ins.every(i=>i.id&&c.doc.querySelector(`label[for="${i.id}"]`)),'Every input has a label'],[![...c.doc.querySelectorAll('a')].some(a=>/click here|^here$/i.test(a.textContent.trim())),'No “click here” links'],[c.title&&c.title.toLowerCase()!=='page','Title describes the page']]}},

 {id:'css-1',t:'Colour & type',goal:'Style <b>body</b> with a background colour and a font, and give the <b>.note</b> paragraph its own text colour using a class selector.',
  hints:['Drag “style body” from <b>CSS Rules</b> into the style section.','For the class, make a second rule and type <code>.note</code> as the selector.','Specificity: .note beats p, and #id beats .note.'],
  start:()=>page('Colour and type',{body:[h('h1','Space facts'),p('The Sun is a star.'),te('p','','note','Tip: never look straight at the Sun!')]}),
  sol:()=>page('Colour and type',{body:[h('h1','Space facts'),p('The Sun is a star.'),te('p','','note','Tip: never look straight at the Sun!')],style:[rule('body',[col('background','#fff7d6'),font('system-ui, sans-serif'),size('padding',24)]),rule('h1',[col('color','#e8622c'),size('font-size',3,'rem')]),rule('.note',[col('color','#1f56d6'),size('font-weight',700,'')])]}),
  check:c=>[[cssHas(c.css,s=>s==='body','background'),'body has a background'],[cssHas(c.css,s=>s==='body','font-family'),'body has a font'],[cssHas(c.css,s=>s.startsWith('.note'),'color'),'.note has its own colour']]},
 {id:'css-2',t:'Card boxes',goal:'Turn each <b>.card</b> into a neat box using the box model: <b>padding</b>, a <b>border</b> and a <b>margin</b>.',
  hints:['Padding is space inside the border; margin is space outside it.','Try border‑radius for rounded corners and max‑width to stop cards getting too wide.'],
  start:()=>page('Cards',{body:[box('div','','card',[h('h2','Robotics'),p('Build and code robots on Fridays.')]),box('div','','card',[h('h2','Drama'),p('Rehearsals every Tuesday.')])]}),
  sol:()=>page('Cards',{body:[box('div','','card',[h('h2','Robotics'),p('Build and code robots on Fridays.')]),box('div','','card',[h('h2','Drama'),p('Rehearsals every Tuesday.')])],style:[rule('.card',[size('padding',16),border(3,'solid','#15161d'),size('margin',12),size('border-radius',14),size('max-width',320),B('css_shadow',{V:'6px 6px 0 #15161d'})])]}),
  check:c=>['padding','border','margin'].map(pp=>[cssHas(c.css,s=>s.includes('.card'),pp),`.card has ${pp}`])},
 {id:'css-3',t:'Flex nav bar',goal:'Lay the menu links out in a row with <b>display: flex</b>, spread them with <b>justify-content</b> and add a <b>gap</b>.',
  hints:['Select the nav with the selector <code>nav</code>.','space-between pushes items to the edges; center bunches them in the middle.'],
  start:()=>page('Flex nav',{body:[B('html_aria',{TAG:'nav',LABEL:'Main menu'},{DO:ch([link('#','Home'),link('#','Clubs'),link('#','Events'),link('#','Contact')])}),h('h1','Welcome')]}),
  sol:()=>page('Flex nav',{body:[B('html_aria',{TAG:'nav',LABEL:'Main menu'},{DO:ch([link('#','Home'),link('#','Clubs'),link('#','Events'),link('#','Contact')])}),h('h1','Welcome')],style:[rule('nav',[disp('flex'),B('css_justify',{V:'space-between'}),size('gap',12),size('padding',14),col('background','#15161d')]),rule('nav a',[col('color','#ffd23f')])]}),
  check:c=>[[cssHas(c.css,s=>/nav|menu/.test(s),'display')&&/display:\s*flex/.test(c.css),'nav uses display: flex'],[/justify-content/.test(c.css),'Uses justify-content'],[/gap\s*:/.test(c.css),'Uses gap']]},
 {id:'css-4',t:'Photo grid',goal:'Make <b>.gallery</b> a <b>CSS grid</b> with three columns and a gap, and make images fill their cell.',
  hints:['display grid + grid columns block.','repeat(3, 1fr) makes three equal columns. Try repeat(auto-fit, minmax(120px, 1fr)) to make it reflow.','Use the selector <code>.gallery img</code> with width 100%.'],
  start:()=>page('Gallery',{body:[h('h1','Our art show'),box('div','','gallery',['cat','mountain','rocket','planet','flower','robot'].map(n=>img(n,'Student artwork: '+n,200)))]}),
  sol:()=>page('Gallery',{body:[h('h1','Our art show'),box('div','','gallery',['cat','mountain','rocket','planet','flower','robot'].map(n=>img(n,'Student artwork: '+n,200)))],style:[rule('.gallery',[disp('grid'),B('css_grid',{V:'repeat(3, 1fr)'}),size('gap',10)]),rule('.gallery img',[size('width',100,'%'),B('css_prop',{PROP:'height',VAL:'auto'}),size('border-radius',10)])]}),
  check:c=>[[cssHas(c.css,s=>s.includes('.gallery')&&!s.includes('img'),'display'),'.gallery has a display rule'],[/display:\s*grid/.test(c.css),'Uses display: grid'],[/grid-template-columns/.test(c.css),'Defines grid columns'],[cssHas(c.css,s=>s.includes('img'),'width'),'Images have a width']]},
 {id:'css-5',t:'Make it move',goal:'Give the button a smooth <b>:hover transition</b>, and make the heading bounce with an <b>@keyframes animation</b>.',
  hints:['Rule 1: <code>button</code> with transition. Rule 2: <code>button:hover</code> with transform scale(1.2).','“animation named” defines the keyframes; “play animation” uses it, and the names must match.'],
  start:()=>page('Motion',{body:[h('h1','Wheee!'),btn('Hover me','go')]}),
  sol:()=>page('Motion',{body:[h('h1','Wheee!'),btn('Hover me','go')],style:[rule('button',[B('css_transition',{PROP:'transform',S:0.3}),size('font-size',20),size('padding',12)]),rule('button:hover',[B('css_transform',{V:'scale(1.2) rotate(-3deg)'})]),B('css_keyframes',{NAME:'bounce'},{FROM:B('css_transform',{V:'translateY(0)'}),TO:B('css_transform',{V:'translateY(-20px)'})}),rule('h1',[B('css_animation',{NAME:'bounce',S:0.6,R:'infinite alternate'}),B('css_prop',{PROP:'display',VAL:'inline-block'})])]}),
  check:c=>[[/:hover/.test(c.css),'Has a :hover rule'],[/transition\s*:/.test(c.css),'Uses a transition'],[/@keyframes\s+(\w+)/.test(c.css),'Defines @keyframes'],[(()=>{const m=c.css.match(/@keyframes\s+([\w-]+)/);return !!m&&new RegExp('animation:\\s*'+m[1]).test(c.css)})(),'An element plays that animation']]},
 {id:'css-6',t:'Go responsive',goal:'The two columns sit side by side. Add a <b>media query</b> so they <b>stack</b> on screens 600px wide or less, and add the mobile‑friendly <b>viewport</b> tag.',
  hints:['“when screen is at most 600 px” is in <b>Motion & Responsive</b>; put a rule for .cols inside it.','Inside, set flex direction to column.','Drag the preview’s width slider to test.'],
  start:()=>page('Responsive',{body:[box('div','','cols',[box('div','','col',[h('h2','News'),p('The robotics team won!')]),box('div','','col',[h('h2','Events'),p('Bake sale on Friday.')])])],style:[rule('.cols',[disp('flex'),size('gap',16)]),rule('.col',[col('background','#e6efff'),size('padding',16),B('css_prop',{PROP:'flex',VAL:'1'})])]}),
  sol:()=>page('Responsive',{head:[B('head_viewport')],body:[box('div','','cols',[box('div','','col',[h('h2','News'),p('The robotics team won!')]),box('div','','col',[h('h2','Events'),p('Bake sale on Friday.')])])],style:[rule('.cols',[disp('flex'),size('gap',16)]),rule('.col',[col('background','#e6efff'),size('padding',16),B('css_prop',{PROP:'flex',VAL:'1'})]),B('css_media',{KIND:'max-width',PX:600},{RULES:rule('.cols',[B('css_direction',{V:'column',W:'nowrap'})])})]}),
  check:c=>[[/@media/.test(c.css),'Has a media query'],[/@media[^{]*\{[^@]*flex-direction:\s*column/.test(c.css),'Columns stack inside it'],[!!c.doc.querySelector('meta[name=viewport]'),'Has the viewport meta tag']]},

 {id:'js-1',t:'Variables',goal:'Make a variable <b>name</b> and a variable <b>score</b>, then <b>print</b> a sentence that joins them, like “Ada has 10 points”.',
  hints:['<b>Variables</b> → Create variable. Use “set … to” blocks inside script.','“create text with” in <b>Text</b> joins several values into one string.','Results appear in the Console tab.'],
  start:()=>page('Variables',{body:[h('h1','Open the Console tab')]}),
  sol:()=>page('Variables',{body:[h('h1','Open the Console tab')],script:[vset('vn',T('Ada')),vset('vs',N(10)),log(join(vget('vn'),T(' has '),vget('vs'),T(' points'))),log(B('math_arithmetic',{OP:'MULTIPLY'},{A:vget('vs'),B:N(2)}))]},[{name:'name',id:'vn'},{name:'score',id:'vs'}]),
  check:c=>[[/let\s/.test(c.js),'Declares variables'],[c.logs.length>0,'Prints something'],[c.logs.some(l=>/\D\s*\d+/.test(l)&&/[a-z]/i.test(l)),'A printed line mixes text and a number']]},
 {id:'js-2',t:'Loops',goal:'Use a <b>loop</b> to print the numbers <b>1 to 10</b>. Bonus: only print the even ones with an <b>if</b>.',
  hints:['“count with i from 1 to 10 by 1” is in <b>Loops</b>.','Drag a “print” block inside it and put the variable i in.','For even numbers: if (i % 2 = 0) using the remainder block in Math.'],
  start:()=>page('Loops',{body:[h('h1','Counting')]}),
  sol:()=>page('Loops',{body:[h('h1','Counting')],script:[B('controls_for',{VAR:{id:'vi'}},{FROM:N(1),TO:N(10),BY:N(1),DO:log(vget('vi'))})]},[{name:'i',id:'vi'}]),
  check:c=>{const n=c.logs.map(l=>l.trim());return[[/for\s*\(|while\s*\(/.test(c.js),'Uses a loop'],[n.includes('1')||n.includes('2'),'Prints the first numbers'],[n.includes('10'),'Reaches 10']]}},
 {id:'js-3',t:'Functions & map',goal:'Define a <b>function</b> called greet that prints a message, <b>call</b> it, then use <b>map</b> to double every number in a list and print the result.',
  hints:['<b>Functions</b> → “to do something”: rename it greet. Its call block appears in the same category.','map lives in <b>Objects & Lists+</b>. Inside, use “item × 2”.'],
  start:()=>page('Functions',{body:[h('h1','Functions')]}),
  sol:()=>withExtra(page('Functions',{body:[h('h1','Functions')],script:[{type:'procedures_callnoreturn',extraState:{name:'greet'}},log(B('js_map',{},{L:{type:'lists_create_with',extraState:{itemCount:4},inputs:{ADD0:{block:N(1)},ADD1:{block:N(2)},ADD2:{block:N(3)},ADD3:{block:N(4)}}},E:B('math_arithmetic',{OP:'MULTIPLY'},{A:B('js_item'),B:N(2)})}))]}),[B('procedures_defnoreturn',{NAME:'greet'},{STACK:log(T('Hello from a function!'))})]),
  check:c=>[[/function\s+\w+/.test(c.js),'Defines a function'],[/\.map\(/.test(c.js),'Uses map'],[c.logs.some(l=>/\[.*\]/.test(l)),'Prints a list']]},
 {id:'js-4',t:'Change the page',goal:'Use the <b>DOM</b> to change the text of <b>#msg</b>, change its colour and add the class <b>big</b>.',
  hints:['“set text of element #msg to …” is in <b>DOM</b>.','“add class big on element #msg”. A CSS rule for .big already exists.'],
  start:()=>page('DOM',{body:[h('h1','Robot says:'),te('p','msg','','Waiting…')],style:[rule('.big',[size('font-size',2,'rem')])]}),
  sol:()=>page('DOM',{body:[h('h1','Robot says:'),te('p','msg','','Waiting…')],style:[rule('.big',[size('font-size',2,'rem')])],script:[set('textContent',el('#msg'),T('Beep boop! I changed the page.')),set('style.color',el('#msg'),T('#e8622c')),B('js_class',{A:'add',CLS:'big'},{EL:el('#msg')})]}),
  check:c=>{const m=c.doc.querySelector('#msg');return[[!!m&&m.textContent.trim()!=='Waiting…','#msg text changed'],[!!m&&/color/.test(m.getAttribute('style')||''),'#msg colour changed'],[!!m&&m.classList.contains('big'),'#msg has class big']]}},
 {id:'js-5',t:'Click counter',goal:'Make a counter: when <b>#add</b> is clicked, add 1 to a variable and show it in <b>#count</b>. The checker clicks three times.',
  hints:['Create a variable count and set it to 0 first.','“when element #add gets clicked” is in <b>Events</b>.','Inside: “change count by 1”, then “set text of #count to count”.'],
  start:()=>page('Counter',{body:[h('h1','Click counter'),te('output','count','','0'),btn('Add one','add')],style:[rule('#count',[size('font-size',4,'rem'),disp('block')])]}),
  sol:()=>page('Counter',{body:[h('h1','Click counter'),te('output','count','','0'),btn('Add one','add')],style:[rule('#count',[size('font-size',4,'rem'),disp('block')])],script:[vset('vc',N(0)),on(el('#add'),'click',[B('math_change',{VAR:{id:'vc'}},{DELTA:N(1)}),set('textContent',el('#count'),vget('vc'))])]},[{name:'count',id:'vc'}]),
  probe:[{click:'#add'},{click:'#add'},{click:'#add'}],
  check:c=>[[/addEventListener\(['"]click/.test(c.js),'Listens for clicks'],[txt(c.doc,'#count')==='3','#count shows 3 after three clicks']]},

 {id:'async-1',t:'Timers',goal:'Print “Start”, then <b>after 1 second</b> change <b>#status</b> to “Ready!”, and print “Done” inside the timer. Notice the order in the Console.',
  hints:['“after 1 seconds do” is in <b>Async & Fetch</b>. The blocks inside are a callback.','Code after the timer block runs straight away, before the callback.'],
  start:()=>page('Timers',{body:[h('h1','Rocket launch'),te('p','status','','Loading…')]}),
  sol:()=>page('Timers',{body:[h('h1','Rocket launch'),te('p','status','','Loading…')],script:[log(T('Start')),B('js_timeout',{S:1},{DO:ch([set('textContent',el('#status'),T('Ready!')),log(T('Done'))])}),log(T('This prints second!'))]}),
  wait:1500,check:c=>[[/setTimeout/.test(c.js),'Uses a timer'],[txt(c.doc,'#status')!=='Loading…','#status changed'],[c.logs.indexOf('Start')>-1&&c.logs.indexOf('Done')>c.logs.indexOf('Start'),'“Done” printed after “Start”']]},
 {id:'async-2',t:'Joke fetcher',goal:'<b>Fetch</b> a joke from <code>/api/jokes/random</code> and show its <b>setup</b> in #joke and its <b>punchline</b> in #punch.',
  hints:['“fetch JSON from … then with data” uses promises.','“setup of data” is a property block in <b>Objects & Lists+</b>. Change its key.','Open the Network tab to see the request and its status code.'],
  start:()=>page('Jokes',{body:[h('h1','Random joke'),te('p','joke','','…'),te('p','punch','','')]}),
  sol:()=>page('Jokes',{body:[h('h1','Random joke'),te('p','joke','','…'),te('p','punch','','')],script:[B('js_fetch_then',{URL:'/api/jokes/random'},{DO:ch([set('textContent',el('#joke'),B('js_key',{K:'setup'},{O:B('js_data')})),set('textContent',el('#punch'),B('js_key',{K:'punchline'},{O:B('js_data')}))])})]}),
  wait:1200,check:c=>[[c.net.some(r=>/\/api\/jokes/.test(r.url)&&r.status===200),'Requested /api/jokes (200 OK)'],[txt(c.doc,'#joke')&&txt(c.doc,'#joke')!=='…','#joke shows the setup'],[!!txt(c.doc,'#punch'),'#punch shows the punchline']]},
 {id:'async-3',t:'User list',goal:'Write an <b>async function</b> that uses <b>await</b> to load <code>/api/users</code>, then adds an <b>li for every user</b> to #users.',
  hints:['Inside “async function”, set a variable users to “await JSON from /api/users”.','“for each item in users” then “add new li with text … inside element #users”.','Don’t forget the “run loadUsers ( )” block.'],
  start:()=>page('Users',{body:[h('h1','Club members'),B('html_raw',{CODE:'<ul id="users"></ul>'})]}),
  sol:()=>page('Users',{body:[h('h1','Club members'),B('html_raw',{CODE:'<ul id="users"></ul>'})],script:[B('js_async_fn',{NAME:'loadUsers'},{DO:ch([vset('vu',B('js_await_get',{URL:'/api/users'})),B('js_foreach',{},{L:vget('vu'),DO:B('js_create',{TAG:'li'},{TEXT:join(B('js_key',{K:'name'},{O:B('js_item')}),T(' from '),B('js_key',{K:'city'},{O:B('js_item')})),EL:el('#users')})})])}),B('js_call',{NAME:'loadUsers'})]},[{name:'users',id:'vu'}]),
  wait:1200,check:c=>[[/async function/.test(c.js)&&/await/.test(c.js),'Uses async/await'],[c.net.some(r=>/\/api\/users/.test(r.url)),'Requested /api/users'],[c.doc.querySelectorAll('#users li').length>=5,'#users has an li for every user']]},
 {id:'async-4',t:'Remember me',goal:'When <b>#save</b> is clicked, store the value of <b>#name</b> in <b>localStorage</b>. When the page loads, greet a saved name in <b>#hello</b>.',
  hints:['“save … in localStorage as name” is in <b>Storage</b>.','On load: if “localStorage item name” ≠ null, set #hello’s text.','Check the Storage tab. Press Run again and the greeting appears.'],
  start:()=>page('Remember me',{body:[h('h1','Remember me'),te('p','hello','','Hello, stranger!'),label('name','Your name'),input('text','name','Ada'),btn('Save','save')]}),
  sol:()=>page('Remember me',{body:[h('h1','Remember me'),te('p','hello','','Hello, stranger!'),label('name','Your name'),input('text','name','Ada'),btn('Save','save')],script:[B('controls_if',{},{IF0:B('logic_compare',{OP:'NEQ'},{A:B('js_store_get',{S:'localStorage',KEY:'name'}),B:B('logic_null')}),DO0:set('textContent',el('#hello'),join(T('Welcome back, '),B('js_store_get',{S:'localStorage',KEY:'name'}),T('!')))}),on(el('#save'),'click',[B('js_store_set',{S:'localStorage',KEY:'name'},{V:B('js_get',{PROP:'value'},{EL:el('#name')})}),set('textContent',el('#hello'),T('Saved! Press Run to reload.'))])]}),
  probe:[{type:'#name',value:'Ada'},{click:'#save'}],check:c=>[[/localStorage\.setItem/.test(c.js),'Saves to localStorage'],[c.store.local.name==='Ada','Saved the typed name (checker typed “Ada”)'],[/localStorage\.getItem/.test(c.js),'Reads it back on load']]},
 {id:'async-5',t:'AI helper widget',goal:'Build a homework helper: when <b>#ask</b> is clicked, <b>POST</b> the question from #q to <code>/api/ask</code> and show the <b>answer</b> in #answer. Handle errors with <b>try</b>.',
  hints:['Make an async function askAI. Set a variable reply to “await POST to /api/ask sending object question : value of #q”.','Set #answer’s text to “answer of reply”.','The click handler just runs askAI ( ). In real life, /api/ask is a serverless function that keeps the AI key secret.'],
  start:()=>page('AI helper',{body:[h('h1','Homework helper'),label('q','Ask a coding question'),input('text','q','What is flexbox?'),btn('Ask','ask'),te('p','answer','','')]}),
  sol:()=>page('AI helper',{body:[h('h1','Homework helper'),label('q','Ask a coding question'),input('text','q','What is flexbox?'),btn('Ask','ask'),te('p','answer','','')],script:[B('js_async_fn',{NAME:'askAI'},{DO:ch([set('textContent',el('#answer'),T('Thinking…')),B('js_try',{},{TRY:ch([vset('vr',B('js_await_post',{URL:'/api/ask'},{V:B('js_obj',{K1:'question',K2:'level'},{V1:B('js_get',{PROP:'value'},{EL:el('#q')}),V2:T('beginner')})})),set('textContent',el('#answer'),B('js_key',{K:'answer'},{O:vget('vr')}))]),CATCH:set('textContent',el('#answer'),join(T('Sorry: '),B('js_error')))})])}),on(el('#ask'),'click',[B('js_call',{NAME:'askAI'})])]},[{name:'reply',id:'vr'}]),
  probe:[{type:'#q',value:'what is flexbox'},{click:'#ask'}],wait:1400,check:c=>[[c.net.some(r=>r.method==='POST'&&/\/api\/ask/.test(r.url)),'Sent a POST to /api/ask'],[(txt(c.doc,'#answer')||'').length>20,'#answer shows the reply'],[/try\s*\{/.test(c.js),'Handles errors with try/catch']]}
];
M.forEach(m=>{m.track=m.id.split('-')[0]});
const FREE={id:'free',t:'Free build',goal:'Build anything you like. Every category is open.',hints:['Load an example from any mission with “Show solution”, then remix it.'],start:()=>page('My project',{head:[B('head_viewport')],body:[h('h1','My project')]}),check:null};

/* ---------------- toolbox ---------------- */
const sh=(type,fields)=>({shadow:{type,fields}});
const tb=(type,extra)=>Object.assign({kind:'block',type},extra||{});
const cat=(name,colour,contents,extra)=>Object.assign({kind:'category',name,colour,contents},extra||{});
const elS={EL:{shadow:{type:'js_el',fields:{SEL:'#msg'}}}};
const TOOLBOX={kind:'categoryToolbox',contents:[
 cat('Page & Head','#4a4f63',[tb('page'),tb('head_meta'),tb('head_viewport'),tb('head_author'),tb('head_font')]),
 cat('Text','#e8622c',[tb('html_heading'),tb('html_p'),tb('html_textel'),tb('html_link'),tb('html_img'),tb('html_media'),tb('html_br'),tb('html_raw')]),
 cat('Lists & Tables','#c4482a',[tb('html_list'),tb('html_li'),tb('html_li_link'),tb('html_table'),tb('html_tr'),tb('html_cell')]),
 cat('Forms','#b8572f',[tb('html_form'),tb('html_label'),tb('html_input'),tb('html_textarea'),tb('html_select'),tb('html_button')]),
 cat('Boxes & A11y','#9e4a2a',[tb('html_container'),tb('html_aria')]),
 {kind:'sep'},
 cat('CSS Rules','#2f6fe0',[tb('css_rule'),tb('css_rule',{fields:{SEL:'.card'}}),tb('css_rule',{fields:{SEL:'button:hover'}}),tb('css_raw')]),
 cat('Colour & Box','#3f7ff0',[tb('css_color'),tb('css_font'),tb('css_size'),tb('css_border'),tb('css_textalign'),tb('css_shadow'),tb('css_prop')]),
 cat('Flex & Grid','#2559c4',[tb('css_display'),tb('css_direction'),tb('css_justify'),tb('css_align'),tb('css_grid'),tb('css_size',{fields:{PROP:'gap',N:12,UNIT:'px'}})]),
 cat('Motion & Responsive','#5b6fe0',[tb('css_transition'),tb('css_transform'),tb('css_keyframes'),tb('css_animation'),tb('css_media')]),
 {kind:'sep'},
 cat('Logic','#5b80a5',[tb('controls_if'),tb('logic_compare'),tb('logic_operation'),tb('logic_negate'),tb('logic_boolean'),tb('logic_null')]),
 cat('Loops','#5ba55b',[tb('controls_repeat_ext',{inputs:{TIMES:sh('math_number',{NUM:5})}}),tb('controls_for',{inputs:{FROM:sh('math_number',{NUM:1}),TO:sh('math_number',{NUM:10}),BY:sh('math_number',{NUM:1})}}),tb('controls_whileUntil'),tb('controls_flow_statements')]),
 cat('Math','#5b67a5',[tb('math_number'),tb('math_arithmetic',{inputs:{A:sh('math_number',{NUM:1}),B:sh('math_number',{NUM:1})}}),tb('math_modulo',{inputs:{DIVIDEND:sh('math_number',{NUM:10}),DIVISOR:sh('math_number',{NUM:2})}}),tb('math_random_int',{inputs:{FROM:sh('math_number',{NUM:1}),TO:sh('math_number',{NUM:6})}}),tb('math_round'),tb('math_number_property')]),
 cat('Text (strings)','#5ba58c',[tb('text'),tb('text_join'),tb('text_length'),tb('text_changeCase'),tb('text_indexOf'),tb('text_isEmpty')]),
 cat('Lists','#745ba5',[tb('lists_create_with'),tb('lists_create_empty'),tb('lists_length'),tb('lists_getIndex'),tb('lists_setIndex'),tb('lists_sort')]),
 {kind:'category',name:'Variables',colour:'#a55b80',custom:'VARIABLE'},
 {kind:'category',name:'Functions',colour:'#995ba5',custom:'PROCEDURE'},
 cat('Objects & Lists+','#8a6d00',[tb('js_item'),tb('js_map'),tb('js_filter'),tb('js_foreach'),tb('js_obj'),tb('js_key'),tb('js_setkey'),tb('js_json')]),
 {kind:'sep'},
 cat('DOM','#c79300',[tb('js_el'),tb('js_els'),tb('js_set',{inputs:{EL:elS.EL,V:sh('text',{TEXT:'Hello!'})}}),tb('js_get',{inputs:elS}),tb('js_class',{inputs:elS}),tb('js_create',{inputs:{TEXT:sh('text',{TEXT:'New item'}),EL:{shadow:{type:'js_el',fields:{SEL:'ul'}}}}}),tb('js_clear',{inputs:elS}),tb('js_log',{inputs:{V:sh('text',{TEXT:'hello'})}}),tb('js_raw')]),
 cat('Events','#b07d00',[tb('js_on',{inputs:{EL:{shadow:{type:'js_el',fields:{SEL:'button'}}}}}),tb('js_event')]),
 cat('Async & Fetch','#2b9a58',[tb('js_timeout'),tb('js_interval'),tb('js_fetch_then'),tb('js_data'),tb('js_async_fn'),tb('js_call'),tb('js_await_get'),tb('js_await_post'),tb('js_wait'),tb('js_try'),tb('js_error')]),
 cat('Storage','#1f7a45',[tb('js_store_set',{inputs:{V:sh('text',{TEXT:'Ada'})}}),tb('js_store_get'),tb('js_store_remove')])
]};

/* ---------------- workspace ---------------- */
$('#wsLoading')?.remove();
const ws=Blockly.inject('ws',{media:'media/',toolbox:TOOLBOX,theme:BY.theme(),renderer:'zelos',trashcan:true,sounds:false,
  zoom:{controls:true,wheel:true,startScale:.72,maxScale:2,minScale:.35},move:{scrollbars:true,drag:true,wheel:false},grid:{spacing:24,length:2,colour:BY.dark()?'#262a37':'#e6e8f0',snap:true}});

let cur=FREE, page$=null, timer=null, logs=[], net=[];
const store=BY.load('sandbox-store')||{local:{},session:{}};
store.session={};

function home(){const r=ws.getTopBlocks(true).find(b=>b.type==='page')||ws.getTopBlocks(true)[0];if(!r)return;
  const tbx=document.querySelector('.blocklyToolboxDiv'),ref=document.getElementById('ws').getBoundingClientRect();
  const left=(tbx?tbx.getBoundingClientRect().right:ref.left)+28,top=ref.top+24;const bb=r.getSvgRoot().getBoundingClientRect();
  ws.scroll(ws.scrollX+(left-bb.left),ws.scrollY+(top-bb.top))}
function loadMission(id){
  cur=M.find(m=>m.id===id)||FREE;
  const saved=BY.load('ws-'+cur.id);
  ws.clear();
  try{Blockly.serialization.workspaces.load(saved||cur.start(),ws)}catch(e){console.warn(e);Blockly.serialization.workspaces.load(cur.start(),ws)}
  home();
  renderMission();
  $('#pick').value=cur.id;
  schedule(10);
}
function renderMission(){
  const tr=TR[cur.track];const i=M.indexOf(cur);
  $('#mTag').textContent=tr?`${tr[0]} · mission ${M.filter(m=>m.track===cur.track).indexOf(cur)+1}`:'Free build';
  $('#mTag').style.setProperty('--c',tr?tr[1]:'var(--ink)');
  $('#mTitle').textContent=cur.t+(BY.done('studio',cur.id)?'  ✓':'');
  $('#mGoal').innerHTML=cur.goal;
  $('#mHints').innerHTML=cur.hints.map(x=>`<li hidden>${x}</li>`).join('');
  $('#mRes').innerHTML='';
  $('#bCheck').hidden=!cur.check;$('#bSol').hidden=!cur.sol;
  $('#bNext').hidden=i<0||i===M.length-1;
}
function fillPicker(){
  const groups={};M.forEach(m=>{(groups[m.track]=groups[m.track]||[]).push(m)});
  $('#pick').innerHTML='<option value="free">Free build</option>'+Object.entries(groups).map(([k,ms])=>`<optgroup label="${TR[k][0]}">${ms.map(m=>`<option value="${m.id}">${BY.done('studio',m.id)?'✓ ':''}${BY.esc(m.t)}</option>`).join('')}</optgroup>`).join('');
}

/* ---------------- preview sandbox ---------------- */
const PRELUDE=`<script>(function(){
var send=function(t,d){parent.postMessage({__by:1,type:t,data:d},'*')};
var fmt=function(v){if(typeof v==='string')return v;try{var s=JSON.stringify(v);return s===undefined?String(v):s}catch(e){return String(v)}};
['log','info','warn','error'].forEach(function(k){var o=console[k];console[k]=function(){var a=[].slice.call(arguments);send('log',{k:k,a:a.map(fmt)});try{o.apply(console,a)}catch(e){}}});
window.addEventListener('error',function(e){send('log',{k:'error',a:[e.message+(e.lineno?' (line '+e.lineno+')':'')]})});
window.addEventListener('unhandledrejection',function(e){send('log',{k:'error',a:['Promise failed: '+((e.reason&&e.reason.message)||e.reason)]})});
window.alert=function(m){console.log('[alert] '+m)};window.prompt=function(m,d){console.log('[prompt] '+m);return d||''};window.confirm=function(m){console.log('[confirm] '+m);return true};
function mk(name,init){var d=Object.assign({},init);var api={getItem:function(k){k=String(k);return Object.prototype.hasOwnProperty.call(d,k)?d[k]:null},setItem:function(k,v){d[String(k)]=String(v);sync()},removeItem:function(k){delete d[String(k)];sync()},clear:function(){for(var k in d)delete d[k];sync()},key:function(i){return Object.keys(d)[i]||null}};
 Object.defineProperty(api,'length',{get:function(){return Object.keys(d).length}});function sync(){send('store',{which:name,data:d})}return api}
var LS=mk('local',__STORE__.local),SS=mk('session',__STORE__.session);
try{Object.defineProperty(window,'localStorage',{value:LS,configurable:true});Object.defineProperty(window,'sessionStorage',{value:SS,configurable:true})}catch(e){}
var J=[["Why do programmers prefer dark mode?","Because light attracts bugs."],["Why did the developer go broke?","He used up all his cache."],["How do you comfort a JavaScript bug?","You console it."],["Why was the CSS file sad?","It had too many issues with its relationships: parent, child, sibling."],["What is a web page's favourite snack?","Cookies, accepted of course."],["Why did the HTML tag break up with the CSS rule?","It felt too styled."],["Why do Git users never get lost?","They always know where HEAD is."],["Why was the function so calm?","It had no side effects."]];
var U=[{id:1,name:"Asha",city:"Pune",club:"Robotics"},{id:2,name:"Leo",city:"Lisbon",club:"Art"},{id:3,name:"Mei",city:"Osaka",club:"Coding"},{id:4,name:"Tomas",city:"Bogotá",club:"Music"},{id:5,name:"Zara",city:"Nairobi",club:"Coding"}];
var TODO=[{id:1,title:"Finish HTML mission",done:true},{id:2,title:"Learn flexbox",done:false}];
var AI=[[/flex/,"Flexbox lines items up in one direction (a row or a column). Put display: flex on the parent, then use justify-content to spread items along the row and align-items to line them up across it."],[/grid/,"CSS Grid places items in rows and columns at the same time. Try display: grid; grid-template-columns: repeat(3, 1fr); on the parent."],[/fetch|api|json/,"fetch(url) asks a server for data and returns a promise. Use await response.json() to turn the reply into a JavaScript object."],[/promise|async|await/,"A promise is a value that arrives later. Inside an async function, await pauses until the promise is ready, so your code reads top to bottom."],[/dom|queryselector|element/,"The DOM is the page as JavaScript objects. document.querySelector('#id') finds an element; then change .textContent or .classList."],[/html|tag|semantic/,"HTML describes structure and meaning. Use semantic tags like header, nav, main and footer so browsers and screen readers understand the page."],[/css|colou?r|style/,"CSS rules have a selector and declarations: h1 { color: tomato; }. More specific selectors win when rules clash."],[/loop|for|while/,"A loop repeats code. for (let i = 1; i <= 10; i++) runs ten times, with i counting up each time."],[/git|commit|branch/,"Git saves snapshots called commits. Branches let you try ideas without breaking main, then merge them back."],[/storage|localstorage/,"localStorage.setItem('key', 'value') keeps a string in this browser, even after it is closed. getItem reads it back."],[/access|alt|aria/,"Accessibility means everyone can use your page: add alt text to images, labels to inputs, and keep headings in order."]];
function route(m,u,body){var p=u.pathname,q=u.searchParams;
 if(p==='/api/jokes/random'&&m==='GET'){var j=J[Math.floor(Math.random()*J.length)];return[200,{id:J.indexOf(j)+1,setup:j[0],punchline:j[1]}]}
 if(p==='/api/jokes'&&m==='GET')return[200,J.map(function(j,i){return{id:i+1,setup:j[0],punchline:j[1]}})];
 if(p==='/api/users'&&m==='GET')return[200,U];
 var mu=p.match(/^\\/api\\/users\\/(\\d+)$/);if(mu&&m==='GET'){var us=U.filter(function(x){return x.id==mu[1]})[0];return us?[200,us]:[404,{error:'No user with id '+mu[1]}]}
 if(p==='/api/weather'&&m==='GET'){var c=q.get('city')||'Delhi';var h=0;for(var i=0;i<c.length;i++)h=(h*31+c.charCodeAt(i))%997;return[200,{city:c,tempC:12+h%22,condition:['sunny','cloudy','rainy','windy'][h%4]}]}
 if(p==='/api/todos'&&m==='GET')return[200,TODO];
 if(p==='/api/todos'&&m==='POST'){var t;try{t=JSON.parse(body||'{}')}catch(e){return[400,{error:'Body must be JSON'}]}var n={id:TODO.length+1,title:t.title||'Untitled',done:false};TODO.push(n);return[201,n]}
 if(p==='/api/ask'){if(m!=='POST')return[405,{error:'Use POST with a JSON body like {"question":"..."}'}];var b;try{b=JSON.parse(body||'{}')}catch(e){return[400,{error:'Body must be JSON'}]}var qs=String(b.question||'').toLowerCase();if(!qs.trim())return[400,{error:'Please send a question'}];
   for(var k=0;k<AI.length;k++)if(AI[k][0].test(qs))return[200,{answer:AI[k][1],model:'practice-tutor (canned answers)'}];
   return[200,{answer:"Good question! Try breaking it into smaller steps, test each step in the console, and check MDN Web Docs for examples.",model:'practice-tutor (canned answers)'}]}
 return[404,{error:'Not found: '+m+' '+p}]}
window.fetch=function(url,opts){opts=opts||{};var m=String(opts.method||'GET').toUpperCase(),t0=Date.now(),u;
 try{u=new URL(String(url),'https://api.blockyard.dev/')}catch(e){return Promise.reject(new TypeError('Invalid URL: '+url))}
 if(u.host!=='api.blockyard.dev'){send('net',{method:m,url:String(url),status:'blocked',ms:0});return Promise.reject(new TypeError('Failed to fetch '+url+': only the practice API (/api/...) works in Blockyard'))}
 return new Promise(function(res){setTimeout(function(){var r=route(m,u,opts.body);send('net',{method:m,url:u.pathname+u.search,status:r[0],ms:Date.now()-t0});
   res(new Response(JSON.stringify(r[1]),{status:r[0],headers:{'Content-Type':'application/json'}}))},180+Math.random()*260)})};
function snap(){send('snap',{html:document.documentElement.outerHTML})}
window.addEventListener('message',function(e){var d=e.data||{};if(!d.__probe)return;var steps=d.steps||[],i=0;
 (function next(){if(i>=steps.length){setTimeout(snap,d.wait||600);return}var s=steps[i++],el;
  try{if(s.click){el=document.querySelector(s.click);if(el)el.click()}if(s.type){el=document.querySelector(s.type);if(el){el.value=s.value;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))}}}catch(err){console.error(err.message)}
  setTimeout(next,160)})()});
window.addEventListener('load',function(){send('loaded',{})});
})();<\/script>`;

function previewDoc(doc){
  const pre=PRELUDE.replace(/__STORE__/g,JSON.stringify(store).replace(/</g,'\\u003c'));
  doc=doc.replace(/src="images\/(\w+)\.svg"/g,(m,n)=>`src="${BY.imgURI(n)}"`);
  return /<head>/.test(doc)?doc.replace('<head>','<head>\n'+pre):pre+doc;
}
let last=null, pendingCheck=null;
function generate(){
  try{last=BY.buildPage(ws)}catch(e){console.error(e);last={doc:'<p>Could not build: '+BY.esc(e.message)+'</p>',html:'',css:'',js:'',title:''}}
  showCode();
  return last;
}
function run(){
  generate();logs=[];net=[];renderLogs();renderNet();
  const f=$('#frame');f.srcdoc=previewDoc(last.doc);
  $('#pvTitle').textContent=last.title||'Untitled';
}
function schedule(ms){clearTimeout(timer);timer=setTimeout(()=>{$('#auto').checked?run():generate()},ms??450)}
ws.addChangeListener(e=>{if(e.isUiEvent||e.type===Blockly.Events.FINISHED_LOADING)return;
  try{BY.save('ws-'+cur.id,Blockly.serialization.workspaces.save(ws))}catch(x){}
  schedule()});

window.addEventListener('message',e=>{
  if(e.source!==$('#frame').contentWindow)return;const d=e.data;if(!d||!d.__by)return;
  if(d.type==='log'){logs.push({k:d.data.k,t:d.data.a.join(' ')});renderLogs()}
  else if(d.type==='net'){net.push(d.data);renderNet()}
  else if(d.type==='store'){store[d.data.which]=d.data.data;if(d.data.which==='local')BY.save('sandbox-store',{local:store.local,session:{}});renderStore()}
  else if(d.type==='loaded'&&pendingCheck){$('#frame').contentWindow.postMessage({__probe:1,steps:pendingCheck.probe||[],wait:pendingCheck.wait||700},'*')}
  else if(d.type==='snap'&&pendingCheck){const cb=pendingCheck.cb;pendingCheck=null;cb(new DOMParser().parseFromString(d.data.html,'text/html'))}
});
function snapshot(m,cb){pendingCheck={probe:m.probe,wait:m.wait,cb};run()}

/* ---------------- panes ---------------- */
let codeView='doc';
function showCode(){const c=last||{};const map={doc:c.doc,html:c.html,css:c.css,js:c.js};$('#code').textContent=(map[codeView]||'').trim()||'(nothing yet)'}
document.querySelectorAll('#codeTabs button').forEach(b=>b.addEventListener('click',()=>{codeView=b.dataset.v;document.querySelectorAll('#codeTabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));showCode()}));
$('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#code').textContent);BY.toast('Code copied')}catch(e){BY.toast('Copy blocked here. Select the code and copy it manually.')}});
function renderLogs(){const L=$('#logs');L.innerHTML=logs.length?logs.map(l=>`<li class="${l.k}">${BY.esc(l.t)}</li>`).join(''):'<li class="empty">Nothing printed yet. Use a “print” block.</li>';
  const n=logs.length;$('#tLog').textContent='Console'+(n?` (${n})`:'');if(logs.some(l=>l.k==='error'))$('#tLog').textContent+=' ⚠'}
function renderNet(){$('#net').innerHTML=net.length?net.map(r=>`<tr><td>${r.method}</td><td><code>${BY.esc(r.url)}</code></td><td><b class="s s${String(r.status)[0]}">${r.status}</b></td><td>${r.ms} ms</td></tr>`).join(''):'<tr><td colspan="4" class="empty">No requests yet. Try fetch with /api/jokes/random</td></tr>';$('#tNet').textContent='Network'+(net.length?` (${net.length})`:'')}
function renderStore(){const rows=[];for(const w of ['local','session'])for(const k in store[w])rows.push(`<tr><td>${w}Storage</td><td><code>${BY.esc(k)}</code></td><td><code>${BY.esc(store[w][k])}</code></td></tr>`);
  $('#storeRows').innerHTML=rows.join('')||'<tr><td colspan="3" class="empty">Empty. Save something with a Storage block.</td></tr>'}
$('#storeClear').addEventListener('click',()=>{store.local={};store.session={};BY.save('sandbox-store',store);renderStore();run()});
const tabs=[...document.querySelectorAll('#paneTabs button')];
function showTab(id){tabs.forEach(t=>t.setAttribute('aria-selected',t.dataset.p===id));document.querySelectorAll('.pane').forEach(p=>p.hidden=p.id!==id)}
tabs.forEach(t=>t.addEventListener('click',()=>showTab(t.dataset.p)));
$('#width').addEventListener('input',e=>{const v=+e.target.value;$('#frame').style.width=v>=100?'100%':(v*4+200)+'px';$('#wLab').textContent=v>=100?'full width':(v*4+200)+'px'});

/* ---------------- mission buttons ---------------- */
$('#bHint').addEventListener('click',()=>{const h=[...document.querySelectorAll('#mHints li')].find(l=>l.hidden);if(h)h.hidden=false;else BY.toast('No more hints. Try Show solution.')});
$('#bCheck').addEventListener('click',()=>{const m=cur;$('#mRes').innerHTML='<li>Checking…</li>';
  snapshot(m,doc=>{let res;try{res=m.check({doc,title:last.title,css:last.css,js:last.js,html:last.html,logs:logs.map(l=>l.t),net,store})}catch(e){res=[[false,'Checker error: '+e.message]]}
    $('#mRes').innerHTML=res.map(([ok,t])=>`<li class="${ok?'ok':'no'}">${ok?'✓':'✗'} ${BY.esc(t)}</li>`).join('');
    if(res.every(r=>r[0])){BY.mark('studio',m.id);BY.toast('Mission complete!');renderMission();$('#mRes').innerHTML=res.map(([ok,t])=>`<li class="ok">✓ ${BY.esc(t)}</li>`).join('')+'<li class="win">Mission complete. Read the Code tab to see what you built.</li>';fillPicker();$('#pick').value=m.id}
  })});
$('#bSol').addEventListener('click',()=>{const ok=$('#solConfirm');ok.hidden=!ok.hidden});
$('#solYes').addEventListener('click',()=>{$('#solConfirm').hidden=true;ws.clear();Blockly.serialization.workspaces.load(cur.sol(),ws);home();BY.toast('Solution loaded. Press Undo to go back.')});
$('#solNo').addEventListener('click',()=>{$('#solConfirm').hidden=true});
$('#bNext').addEventListener('click',()=>{const i=M.indexOf(cur);if(i>-1&&i<M.length-1)location.hash=M[i+1].id});
$('#bReset').addEventListener('click',()=>{ws.clear();Blockly.serialization.workspaces.load(cur.start(),ws);BY.toast('Mission reset')});
$('#bMin').addEventListener('click',()=>{const m=$('.mission');const c=m.classList.toggle('min');$('#bMin').textContent=c?'Show mission':'Hide';$('#bMin').setAttribute('aria-expanded',!c)});

/* ---------------- toolbar ---------------- */
$('#pick').addEventListener('change',e=>{location.hash=e.target.value});
$('#run').addEventListener('click',()=>{run();showTab('pvPane')});
$('#auto').addEventListener('change',()=>{if($('#auto').checked)run()});
$('#undo').addEventListener('click',()=>ws.undo(false));$('#redo').addEventListener('click',()=>ws.undo(true));
$('#tidy').addEventListener('click',()=>ws.cleanUp());
$('#a11y').addEventListener('click',()=>{snapshot({},doc=>{showTab('a11yPane');$('#a11yList').innerHTML=audit(doc).map(([ok,t])=>`<li class="${ok?'ok':'no'}">${ok?'✓':'✗'} ${t}</li>`).join('')})});
function audit(d){const r=[];const imgs=[...d.querySelectorAll('img')],ins=[...d.querySelectorAll('input,textarea,select')],hs=[...d.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(x=>+x.tagName[1]);
  r.push([!!d.documentElement.getAttribute('lang'),'The page declares its language (lang)']);
  r.push([!!(last.title&&last.title.trim()),'The page has a title']);
  r.push([!!d.querySelector('meta[name=description]'),'Meta description for search engines']);
  r.push([d.querySelectorAll('h1').length===1,`Exactly one h1 (found ${d.querySelectorAll('h1').length})`]);
  let skip=hs.some((v,i)=>i>0&&v-hs[i-1]>1);r.push([!skip,'Heading levels don’t skip (h1 → h2 → h3)']);
  const noAlt=imgs.filter(i=>!(i.getAttribute('alt')||'').trim()).length;r.push([!noAlt,noAlt?`${noAlt} image(s) missing alt text`:'Images have alt text']);
  const unl=ins.filter(i=>!(i.id&&d.querySelector(`label[for="${i.id}"]`))&&!i.getAttribute('aria-label')&&!i.closest('label')).length;r.push([!unl,unl?`${unl} input(s) without a label`:'Inputs have labels']);
  const eb=[...d.querySelectorAll('button')].filter(b=>!b.textContent.trim()&&!b.getAttribute('aria-label')).length;r.push([!eb,eb?`${eb} button(s) with no text`:'Buttons have text']);
  const vague=[...d.querySelectorAll('a')].filter(a=>/^(click here|here|link|more)$/i.test(a.textContent.trim())).length;r.push([!vague,vague?`${vague} link(s) with vague text like “click here”`:'Link text is descriptive']);
  r.push([!!d.querySelector('main'),'Has a <main> landmark']);
  return r.map(([ok,t])=>[ok,BY.esc(t)]);
}

/* ---------------- start ---------------- */
fillPicker();renderStore();renderLogs();renderNet();
function fromHash(){const id=location.hash.slice(1);loadMission(M.some(m=>m.id===id)?id:'free')}
window.addEventListener('hashchange',fromHash);fromHash();
const ro=new ResizeObserver(()=>Blockly.svgResize(ws));ro.observe(document.getElementById('ws'));
})();
