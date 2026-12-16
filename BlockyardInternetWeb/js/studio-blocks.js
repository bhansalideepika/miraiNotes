/* Blockyard Studio: block definitions + generators (HTML, CSS, JavaScript) */
(function(){
const C={page:'#4a4f63',head:'#7a5c3c',text:'#e8622c',media:'#d4542a',list:'#c4482a',form:'#b8572f',sem:'#9e4a2a',
  rule:'#2f6fe0',box:'#3f7ff0',flex:'#2559c4',motion:'#5b6fe0',dom:'#c79300',ev:'#b07d00',obj:'#8a6d00',async:'#2b9a58',store:'#1f7a45',out:'#6b7083'};
const dd=(name,opts)=>({type:'field_dropdown',name,options:opts.map(o=>Array.isArray(o)?o:[o,o])});
const tx=(name,text)=>({type:'field_input',name,text});
const num=(name,value,min)=>({type:'field_number',name,value,min:min??0});
const st=(name,check)=>({type:'input_statement',name,check});
const val=(name,check)=>({type:'input_value',name,check});
const H=(type,msg,args,colour,tip,extra)=>Object.assign({type,message0:msg,args0:args,previousStatement:'HTML',nextStatement:'HTML',colour,tooltip:tip||''},extra||{});
const P=(type,msg,args,tip)=>({type,message0:msg,args0:args,previousStatement:'CSSP',nextStatement:'CSSP',colour:C.box,tooltip:tip||''});
const J=(type,msg,args,colour,tip,extra)=>Object.assign({type,message0:msg,args0:args,previousStatement:null,nextStatement:null,colour,tooltip:tip||'',inputsInline:true},extra||{});
const V=(type,msg,args,colour,tip,extra)=>Object.assign({type,message0:msg,args0:args,output:null,colour,tooltip:tip||'',inputsInline:true},extra||{});
const IMGS=[['cat','cat'],['mountain','mountain'],['rocket','rocket'],['planet','planet'],['flower','flower'],['robot','robot']];

BY.define([
 {type:'page',message0:'web page  title %1  language %2',args0:[tx('TITLE','My page'),dd('LANG',[['English','en'],['Hindi','hi'],['Spanish','es'],['French','fr'],['Tamil','ta']])],
  message1:'head %1',args1:[st('HEAD','HEAD')],message2:'body %1',args2:[st('BODY','HTML')],message3:'style (CSS) %1',args3:[st('STYLE','CSS')],message4:'script (JavaScript) %1',args4:[st('SCRIPT','JS')],
  colour:C.page,tooltip:'The whole web page. Head = information about the page, body = what you see, style = CSS, script = JavaScript.'},
 {type:'head_meta',message0:'meta description %1',args0:[tx('TEXT','A short summary for search engines')],previousStatement:'HEAD',nextStatement:'HEAD',colour:C.head,tooltip:'Shown under your page title in search results (SEO).'},
 {type:'head_author',message0:'meta author %1',args0:[tx('TEXT','Your name')],previousStatement:'HEAD',nextStatement:'HEAD',colour:C.head,tooltip:'Who made the page.'},
 {type:'head_viewport',message0:'mobile-friendly viewport',args0:[],previousStatement:'HEAD',nextStatement:'HEAD',colour:C.head,tooltip:'Tells phones to use the real screen width. Needed for responsive design.'},
 {type:'head_font',message0:'load Google font %1',args0:[dd('FONT',['Poppins','Lobster','Roboto Slab','Press Start 2P','Caveat'])],previousStatement:'HEAD',nextStatement:'HEAD',colour:C.head,tooltip:'Adds a <link> to a web font. In the preview the system font may be used instead.'},

 H('html_heading','heading %1 %2',[dd('LEVEL',['h1','h2','h3','h4','h5','h6']),tx('TEXT','Hello, web!')],C.text,'Headings make an outline: one h1, then h2, h3…'),
 H('html_p','paragraph %1',[tx('TEXT','Some text about my page.')],C.text,'A paragraph of text.'),
 H('html_textel','%1 id %2 class %3 text %4',[dd('TAG',['p','div','span','strong','em','mark','small','output','code']),tx('ID',''),tx('CLASS',''),tx('TEXT','Text')],C.text,'Any text element with an id or class, handy for CSS and JavaScript.'),
 H('html_link','link to %1 text %2',[tx('HREF','https://developer.mozilla.org'),tx('TEXT','Learn more')],C.text,'An <a> link. href is where it goes.'),
 H('html_img','image %1 alt %2 width %3',[dd('SRC',IMGS),tx('ALT','A sleepy ginger cat'),num('W',200)],C.media,'An image. alt describes it for screen readers and when it cannot load.'),
 H('html_media','%1 source %2 with controls',[dd('TAG',['video','audio']),tx('SRC','media/clip.mp4')],C.media,'Embed video or audio with play controls.'),
 H('html_button','button %1 id %2',[tx('TEXT','Click me'),tx('ID','btn')],C.form,'A clickable button.'),
 H('html_br','line break / divider %1',[dd('TAG',[['line break','br'],['divider','hr']])],C.text,''),
 H('html_raw','raw HTML %1',[tx('CODE','<p>Type <b>any</b> HTML</p>')],C.out,'Write HTML by hand.'),
 H('html_container','%1 id %2 class %3',[dd('TAG',['div','section','header','nav','main','article','aside','footer']),tx('ID',''),tx('CLASS','')],C.sem,'A box that holds other elements. Semantic tags tell what the box is for.',{message1:'%1',args1:[st('DO','HTML')]}),
 H('html_aria','%1 labelled %2 (aria-label)',[dd('TAG',['nav','section','aside','div']),tx('LABEL','Main menu')],C.sem,'A region with an accessible name for screen readers.',{message1:'%1',args1:[st('DO','HTML')]}),
 H('html_list','%1',[dd('TAG',[['bulleted list (ul)','ul'],['numbered list (ol)','ol']])],C.list,'A list. Put item blocks inside.',{message1:'%1',args1:[st('ITEMS','LI')]}),
 {type:'html_li',message0:'item %1',args0:[tx('TEXT','List item')],previousStatement:'LI',nextStatement:'LI',colour:C.list,tooltip:'One list item <li>.'},
 {type:'html_li_link',message0:'item link to %1 text %2',args0:[tx('HREF','#'),tx('TEXT','Home')],previousStatement:'LI',nextStatement:'LI',colour:C.list,tooltip:'A list item containing a link (great for menus).'},
 H('html_table','table caption %1',[tx('CAP','Club timetable')],C.list,'A table of data. Add rows inside.',{message1:'%1',args1:[st('ROWS','TR')]}),
 {type:'html_tr',message0:'row %1',args0:[st('CELLS','TD')],previousStatement:'TR',nextStatement:'TR',colour:C.list,tooltip:'A table row <tr>.'},
 {type:'html_cell',message0:'%1 %2',args0:[dd('TAG',[['header cell','th'],['cell','td']]),tx('TEXT','Monday')],previousStatement:'TD',nextStatement:'TD',colour:C.list,tooltip:'th for headings, td for data.'},
 H('html_form','form id %1',[tx('ID','signup')],C.form,'A form groups inputs and a submit button.',{message1:'%1',args1:[st('DO','HTML')]}),
 H('html_label','label for %1 text %2',[tx('FOR','email'),tx('TEXT','Email')],C.form,'A label names an input. "for" must match the input id.'),
 H('html_input','input %1 id %2 placeholder %3 required %4',[dd('TYPE',['text','email','password','number','date','color','range','checkbox','tel','url','search']),tx('ID','email'),tx('PH','you@school.org'),{type:'field_checkbox',name:'REQ',checked:false}],C.form,'A form input. The type changes the keyboard and validation.'),
 H('html_textarea','text area id %1 placeholder %2',[tx('ID','msg'),tx('PH','Your message')],C.form,'Multi-line text input.'),
 H('html_select','dropdown id %1 options %2',[tx('ID','club'),tx('OPTS','Coding, Art, Music')],C.form,'A <select>. Separate options with commas.'),

 {type:'css_rule',message0:'style %1',args0:[tx('SEL','body')],message1:'%1',args1:[st('PROPS','CSSP')],previousStatement:'CSS',nextStatement:'CSS',colour:C.rule,tooltip:'A CSS rule. Selector examples: h1, .card, #top, a:hover, nav a'},
 {type:'css_media',message0:'when screen %1 %2 px',args0:[dd('KIND',[['is at most','max-width'],['is at least','min-width']]),num('PX',600)],message1:'%1',args1:[st('RULES','CSS')],previousStatement:'CSS',nextStatement:'CSS',colour:C.motion,tooltip:'A media query: rules inside only apply at these screen sizes.'},
 {type:'css_keyframes',message0:'animation named %1',args0:[tx('NAME','bounce')],message1:'from %1',args1:[st('FROM','CSSP')],message2:'to %1',args2:[st('TO','CSSP')],previousStatement:'CSS',nextStatement:'CSS',colour:C.motion,tooltip:'@keyframes: the start and end of an animation.'},
 {type:'css_raw',message0:'raw CSS %1',args0:[tx('CODE','h1 { letter-spacing: 2px; }')],previousStatement:'CSS',nextStatement:'CSS',colour:C.out,tooltip:'Write CSS by hand.'},
 P('css_color','%1 %2',[dd('PROP',[['text colour','color'],['background','background'],['border colour','border-color']]),tx('VAL','#ff5436')],'Colours can be names (tomato), hex (#ff5436) or rgb(255, 84, 54).'),
 P('css_font','font %1',[dd('FONT',[['Sans serif','system-ui, sans-serif'],['Serif','Georgia, serif'],['Monospace','ui-monospace, monospace'],['Rounded','"Trebuchet MS", sans-serif'],['Poppins','Poppins, sans-serif'],['Lobster','Lobster, cursive']])],'The typeface.'),
 P('css_size','%1 %2 %3',[dd('PROP',['font-size','width','max-width','height','padding','margin','border-radius','gap','line-height','font-weight']),num('N',16),dd('UNIT',['px','rem','em','%','vw','vh',['(none)','']])],'Sizes with units. rem follows the root font size, % the parent, vw the screen width.'),
 P('css_border','border %1 px %2 %3',[num('W',3),dd('STYLE',['solid','dashed','dotted','double']),tx('COL','#15161d')],'The line around the box (box model).'),
 P('css_display','display %1',[dd('V',['block','inline','inline-block','flex','grid','none'])],'How the element is laid out. flex and grid turn on layout systems.'),
 P('css_justify','justify content %1',[dd('V',['flex-start','center','flex-end','space-between','space-around','space-evenly'])],'Flex/grid: spacing along the main axis.'),
 P('css_align','align items %1',[dd('V',['stretch','center','flex-start','flex-end','baseline'])],'Flex/grid: alignment across the main axis.'),
 P('css_direction','flex direction %1  wrap %2',[dd('V',['row','column','row-reverse','column-reverse']),dd('W',['nowrap','wrap'])],'Flexbox: row or column, and whether items wrap.'),
 P('css_grid','grid columns %1',[tx('V','repeat(3, 1fr)')],'Grid: how many columns and how wide. Try repeat(auto-fit, minmax(120px, 1fr)).'),
 P('css_textalign','text align %1',[dd('V',['left','center','right','justify'])],''),
 P('css_transition','transition %1 over %2 s',[dd('PROP',['all','transform','background','color','opacity']),num('S',0.3)],'Smoothly animate changes, for example on :hover.'),
 P('css_transform','transform %1',[tx('V','scale(1.1) rotate(-3deg)')],'Move, scale or rotate without affecting layout.'),
 P('css_animation','play animation %1 for %2 s %3',[tx('NAME','bounce'),num('S',1),dd('R',[['forever','infinite alternate'],['once','1'],['3 times','3']])],'Runs a @keyframes animation.'),
 P('css_shadow','shadow %1',[dd('V',[['soft','0 6px 20px rgba(0,0,0,.15)'],['hard','6px 6px 0 #15161d'],['glow','0 0 18px #ffd23f'],['none','none']])],''),
 P('css_prop','%1 : %2',[tx('PROP','opacity'),tx('VAL','0.9')],'Any CSS property and value.'),

 J('js_log','print %1',[val('V')],C.out,'console.log: shows a value in the Console tab.'),
 V('js_el','element %1',[tx('SEL','#msg')],C.dom,'document.querySelector: finds the first element matching a CSS selector.'),
 V('js_els','all elements %1',[tx('SEL','li')],C.dom,'document.querySelectorAll: a list of every match.'),
 J('js_set','set %1 of %2 to %3',[dd('PROP',[['text','textContent'],['HTML','innerHTML'],['value','value'],['text colour','style.color'],['background','style.background'],['font size','style.fontSize'],['display','style.display'],['image src','src']]),val('EL'),val('V')],C.dom,'Change part of an element.'),
 V('js_get','%1 of %2',[dd('PROP',[['text','textContent'],['value','value'],['id','id'],['number of children','children.length']]),val('EL')],C.dom,'Read part of an element.'),
 J('js_class','%1 class %2 on %3',[dd('A',['add','remove','toggle']),tx('CLS','active'),val('EL')],C.dom,'classList: switch CSS classes on and off.'),
 J('js_create','add new %1 with text %2 inside %3',[dd('TAG',['li','p','div','h3','button','span']),val('TEXT'),val('EL')],C.dom,'createElement + appendChild: builds new HTML from code.'),
 J('js_clear','clear everything inside %1',[val('EL')],C.dom,''),
 J('js_on','when %1 gets %2',[val('EL'),dd('EV',[['clicked','click'],['typed in','input'],['changed','change'],['submitted','submit'],['hovered','mouseover'],['key pressed','keydown'],['double-clicked','dblclick']])],C.ev,'addEventListener: run blocks when something happens.',{message1:'do %1',args1:[st('DO')],inputsInline:true}),
 V('js_event','event %1',[dd('K',[['typed value','target.value'],['key','key'],['target id','target.id']])],C.ev,'Information about the event that just happened.'),
 V('js_item','item',[],C.obj,'The current item inside map / filter / for each.'),
 V('js_map','map %1 turning each item into %2',[val('L'),val('E')],C.obj,'list.map(item => …): a new list with every item transformed.'),
 V('js_filter','keep items of %1 where %2',[val('L'),val('E')],C.obj,'list.filter(item => …): only the items where the test is true.'),
 J('js_foreach','for each item in %1',[val('L')],C.obj,'for…of loop over a list.',{message1:'do %1',args1:[st('DO')]}),
 V('js_obj','object %1 : %2 , %3 : %4',[tx('K1','name'),val('V1'),tx('K2','age'),val('V2')],C.obj,'An object groups named values: { name: …, age: … }'),
 V('js_key','%1 of %2',[tx('K','name'),val('O')],C.obj,'Read a property of an object, like data.name'),
 J('js_setkey','set %1 of %2 to %3',[tx('K','score'),val('O'),val('V')],C.obj,''),
 V('js_json','JSON %1 %2',[dd('A',[['to text (stringify)','stringify'],['from text (parse)','parse']]),val('V')],C.obj,'Convert between objects and JSON text.'),
 J('js_timeout','after %1 seconds',[num('S',1)],C.async,'setTimeout: run the blocks inside later (a callback).',{message1:'do %1',args1:[st('DO')]}),
 J('js_interval','every %1 seconds',[num('S',1)],C.async,'setInterval: repeat forever.',{message1:'do %1',args1:[st('DO')]}),
 J('js_fetch_then','fetch JSON from %1 then with data',[tx('URL','/api/jokes/random')],C.async,'fetch() with promises: .then runs when the data arrives.',{message1:'do %1',args1:[st('DO')]}),
 V('js_data','data',[],C.async,'The JSON that came back from fetch.'),
 J('js_async_fn','async function %1',[tx('NAME','loadData')],C.async,'An async function can use await.',{message1:'%1',args1:[st('DO')]}),
 J('js_call','run %1 ( )',[tx('NAME','loadData')],C.async,'Call a function by name.'),
 V('js_await_get','await JSON from %1',[tx('URL','/api/users')],C.async,'await fetch(url) then .json(). Only works inside an async function.'),
 V('js_await_post','await POST to %1 sending %2',[tx('URL','/api/ask'),val('V')],C.async,'Send JSON to a server with method POST.'),
 J('js_wait','wait %1 seconds',[num('S',1)],C.async,'await a promise that resolves after a delay. Only inside async functions.'),
 J('js_try','try',[],C.async,'try…catch: if something fails, run the second part instead of crashing.',{message1:'%1',args1:[st('TRY')],message2:'if it fails %1',args2:[st('CATCH')]}),
 V('js_error','error message',[],C.async,'Inside "if it fails": what went wrong.'),
 J('js_store_set','save %1 in %2 as %3',[val('V'),dd('S',['localStorage','sessionStorage']),tx('KEY','name')],C.store,'setItem: remember a string in the browser.'),
 V('js_store_get','%1 item %2',[dd('S',['localStorage','sessionStorage']),tx('KEY','name')],C.store,'getItem: read a remembered string (null if missing).'),
 J('js_store_remove','forget %1 item %2',[dd('S',['localStorage','sessionStorage']),tx('KEY','name')],C.store,'removeItem.'),
 J('js_raw','raw JavaScript %1',[tx('CODE','console.log("hi")')],C.out,'Type JavaScript by hand.')
]);

/* ---------- generators ---------- */
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const attr=s=>String(s??'').replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const ic=(id,cls)=>(id?` id="${attr(id)}"`:'')+(cls?` class="${attr(cls)}"`:'');
const html=BY.htmlGen=BY.textGen('HTML'), css=BY.cssGen=BY.textGen('CSS');
const js=javascript.javascriptGenerator, O=javascript.Order;
const f=(b,n)=>b.getFieldValue(n);
const inner=(g,b,n)=>g.statementToCode(b,n);

html.forBlock.head_meta=b=>`<meta name="description" content="${attr(f(b,'TEXT'))}">\n`;
html.forBlock.head_author=b=>`<meta name="author" content="${attr(f(b,'TEXT'))}">\n`;
html.forBlock.head_viewport=()=>`<meta name="viewport" content="width=device-width, initial-scale=1">\n`;
html.forBlock.head_font=b=>`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${f(b,'FONT').replace(/ /g,'+')}">\n`;
html.forBlock.html_heading=b=>`<${f(b,'LEVEL')}>${esc(f(b,'TEXT'))}</${f(b,'LEVEL')}>\n`;
html.forBlock.html_p=b=>`<p>${esc(f(b,'TEXT'))}</p>\n`;
html.forBlock.html_textel=b=>`<${f(b,'TAG')}${ic(f(b,'ID'),f(b,'CLASS'))}>${esc(f(b,'TEXT'))}</${f(b,'TAG')}>\n`;
html.forBlock.html_link=b=>`<a href="${attr(f(b,'HREF'))}">${esc(f(b,'TEXT'))}</a>\n`;
html.forBlock.html_img=b=>`<img src="images/${f(b,'SRC')}.svg" alt="${attr(f(b,'ALT'))}" width="${f(b,'W')}">\n`;
html.forBlock.html_media=b=>`<${f(b,'TAG')} src="${attr(f(b,'SRC'))}" controls></${f(b,'TAG')}>\n`;
html.forBlock.html_button=b=>`<button${ic(f(b,'ID'))}>${esc(f(b,'TEXT'))}</button>\n`;
html.forBlock.html_br=b=>`<${f(b,'TAG')}>\n`;
html.forBlock.html_raw=b=>f(b,'CODE')+'\n';
html.forBlock.html_container=b=>`<${f(b,'TAG')}${ic(f(b,'ID'),f(b,'CLASS'))}>\n${inner(html,b,'DO')}</${f(b,'TAG')}>\n`;
html.forBlock.html_aria=b=>`<${f(b,'TAG')} aria-label="${attr(f(b,'LABEL'))}">\n${inner(html,b,'DO')}</${f(b,'TAG')}>\n`;
html.forBlock.html_list=b=>`<${f(b,'TAG')}>\n${inner(html,b,'ITEMS')}</${f(b,'TAG')}>\n`;
html.forBlock.html_li=b=>`<li>${esc(f(b,'TEXT'))}</li>\n`;
html.forBlock.html_li_link=b=>`<li><a href="${attr(f(b,'HREF'))}">${esc(f(b,'TEXT'))}</a></li>\n`;
html.forBlock.html_table=b=>`<table>\n  <caption>${esc(f(b,'CAP'))}</caption>\n${inner(html,b,'ROWS')}</table>\n`;
html.forBlock.html_tr=b=>`<tr>\n${inner(html,b,'CELLS')}</tr>\n`;
html.forBlock.html_cell=b=>`<${f(b,'TAG')}>${esc(f(b,'TEXT'))}</${f(b,'TAG')}>\n`;
html.forBlock.html_form=b=>`<form${ic(f(b,'ID'))}>\n${inner(html,b,'DO')}</form>\n`;
html.forBlock.html_label=b=>`<label for="${attr(f(b,'FOR'))}">${esc(f(b,'TEXT'))}</label>\n`;
html.forBlock.html_input=b=>`<input type="${f(b,'TYPE')}"${ic(f(b,'ID'))}${f(b,'PH')?` placeholder="${attr(f(b,'PH'))}"`:''}${f(b,'REQ')==='TRUE'?' required':''}>\n`;
html.forBlock.html_textarea=b=>`<textarea${ic(f(b,'ID'))} placeholder="${attr(f(b,'PH'))}"></textarea>\n`;
html.forBlock.html_select=b=>`<select${ic(f(b,'ID'))}>\n${f(b,'OPTS').split(',').map(s=>s.trim()).filter(Boolean).map(o=>`  <option>${esc(o)}</option>\n`).join('')}</select>\n`;

css.forBlock.css_rule=b=>`${f(b,'SEL')||'*'} {\n${inner(css,b,'PROPS')}}\n`;
css.forBlock.css_media=b=>`@media (${f(b,'KIND')}: ${f(b,'PX')}px) {\n${inner(css,b,'RULES')}}\n`;
css.forBlock.css_keyframes=b=>`@keyframes ${f(b,'NAME')} {\n  from {\n${css.prefixLines(inner(css,b,'FROM'),'  ')}  }\n  to {\n${css.prefixLines(inner(css,b,'TO'),'  ')}  }\n}\n`;
css.forBlock.css_raw=b=>f(b,'CODE')+'\n';
css.forBlock.css_color=b=>`${f(b,'PROP')}: ${f(b,'VAL')};\n`;
css.forBlock.css_font=b=>`font-family: ${f(b,'FONT')};\n`;
css.forBlock.css_size=b=>`${f(b,'PROP')}: ${f(b,'N')}${f(b,'PROP')==='font-weight'||f(b,'PROP')==='line-height'?'':f(b,'UNIT')};\n`;
css.forBlock.css_border=b=>`border: ${f(b,'W')}px ${f(b,'STYLE')} ${f(b,'COL')};\n`;
css.forBlock.css_display=b=>`display: ${f(b,'V')};\n`;
css.forBlock.css_justify=b=>`justify-content: ${f(b,'V')};\n`;
css.forBlock.css_align=b=>`align-items: ${f(b,'V')};\n`;
css.forBlock.css_direction=b=>`flex-direction: ${f(b,'V')};\nflex-wrap: ${f(b,'W')};\n`;
css.forBlock.css_grid=b=>`grid-template-columns: ${f(b,'V')};\n`;
css.forBlock.css_textalign=b=>`text-align: ${f(b,'V')};\n`;
css.forBlock.css_transition=b=>`transition: ${f(b,'PROP')} ${f(b,'S')}s;\n`;
css.forBlock.css_transform=b=>`transform: ${f(b,'V')};\n`;
css.forBlock.css_animation=b=>`animation: ${f(b,'NAME')} ${f(b,'S')}s ${f(b,'R')};\n`;
css.forBlock.css_shadow=b=>`box-shadow: ${f(b,'V')};\n`;
css.forBlock.css_prop=b=>`${f(b,'PROP')}: ${f(b,'VAL')};\n`;

const q=s=>js.quote_(s);
const v=(b,n,o)=>js.valueToCode(b,n,o??O.NONE);
const body=(b,n)=>js.statementToCode(b,n);
const key=(k)=>/^[A-Za-z_$][\w$]*$/.test(k)?'.'+k:'['+q(k)+']';
const F=js.forBlock;
F.js_log=b=>`console.log(${v(b,'V')||"''"});\n`;
F.js_el=b=>[`document.querySelector(${q(f(b,'SEL'))})`,O.FUNCTION_CALL];
F.js_els=b=>[`[...document.querySelectorAll(${q(f(b,'SEL'))})]`,O.ATOMIC];
F.js_set=b=>`${v(b,'EL',O.MEMBER)||'document.body'}.${f(b,'PROP')} = ${v(b,'V',O.ASSIGNMENT)||"''"};\n`;
F.js_get=b=>[`${v(b,'EL',O.MEMBER)||'document.body'}.${f(b,'PROP')}`,O.MEMBER];
F.js_class=b=>`${v(b,'EL',O.MEMBER)||'document.body'}.classList.${f(b,'A')}(${q(f(b,'CLS'))});\n`;
F.js_create=b=>{const t=f(b,'TAG');return `{\n  const el = document.createElement(${q(t)});\n  el.textContent = ${v(b,'TEXT',O.ASSIGNMENT)||"''"};\n  ${v(b,'EL',O.MEMBER)||'document.body'}.appendChild(el);\n}\n`};
F.js_clear=b=>`${v(b,'EL',O.MEMBER)||'document.body'}.innerHTML = '';\n`;
F.js_on=b=>{const ev=f(b,'EV');return `${v(b,'EL',O.MEMBER)||'document'}.addEventListener(${q(ev)}, (event) => {\n${ev==='submit'?js.INDENT+'event.preventDefault();\n':''}${body(b,'DO')}});\n`};
F.js_event=b=>['event.'+f(b,'K'),O.MEMBER];
F.js_item=()=>['item',O.ATOMIC];
F.js_map=b=>[`${v(b,'L',O.MEMBER)||'[]'}.map((item) => ${v(b,'E',O.ASSIGNMENT)||'item'})`,O.FUNCTION_CALL];
F.js_filter=b=>[`${v(b,'L',O.MEMBER)||'[]'}.filter((item) => ${v(b,'E',O.ASSIGNMENT)||'true'})`,O.FUNCTION_CALL];
F.js_foreach=b=>`for (const item of ${v(b,'L')||'[]'}) {\n${body(b,'DO')}}\n`;
F.js_obj=b=>[`{ ${f(b,'K1')}: ${v(b,'V1',O.COMMA)||'null'}, ${f(b,'K2')}: ${v(b,'V2',O.COMMA)||'null'} }`,O.ATOMIC];
F.js_key=b=>[`${v(b,'O',O.MEMBER)||'{}'}${key(f(b,'K'))}`,O.MEMBER];
F.js_setkey=b=>`${v(b,'O',O.MEMBER)||'{}'}${key(f(b,'K'))} = ${v(b,'V',O.ASSIGNMENT)||'null'};\n`;
F.js_json=b=>[`JSON.${f(b,'A')}(${v(b,'V')||'null'})`,O.FUNCTION_CALL];
F.js_timeout=b=>`setTimeout(() => {\n${body(b,'DO')}}, ${Math.round(f(b,'S')*1000)});\n`;
F.js_interval=b=>`setInterval(() => {\n${body(b,'DO')}}, ${Math.round(f(b,'S')*1000)});\n`;
F.js_fetch_then=b=>`fetch(${q(f(b,'URL'))})\n  .then((response) => response.json())\n  .then((data) => {\n${js.prefixLines(body(b,'DO'),'  ')}  })\n  .catch((error) => console.error(error.message));\n`;
F.js_data=()=>['data',O.ATOMIC];
F.js_async_fn=b=>`async function ${f(b,'NAME').replace(/\W/g,'_')}() {\n${body(b,'DO')}}\n`;
F.js_call=b=>`${f(b,'NAME').replace(/\W/g,'_')}();\n`;
F.js_await_get=b=>[`(await (await fetch(${q(f(b,'URL'))})).json())`,O.ATOMIC];
F.js_await_post=b=>[`(await (await fetch(${q(f(b,'URL'))}, {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify(${v(b,'V')||'{}'})\n})).json())`,O.ATOMIC];
F.js_wait=b=>`await new Promise((resolve) => setTimeout(resolve, ${Math.round(f(b,'S')*1000)}));\n`;
F.js_try=b=>`try {\n${body(b,'TRY')}} catch (error) {\n${body(b,'CATCH')}}\n`;
F.js_error=()=>['error.message',O.MEMBER];
F.js_store_set=b=>`${f(b,'S')}.setItem(${q(f(b,'KEY'))}, ${v(b,'V',O.COMMA)||"''"});\n`;
F.js_store_get=b=>[`${f(b,'S')}.getItem(${q(f(b,'KEY'))})`,O.FUNCTION_CALL];
F.js_store_remove=b=>`${f(b,'S')}.removeItem(${q(f(b,'KEY'))});\n`;
F.js_raw=b=>f(b,'CODE')+'\n';

/* blocks dropped into the wrong section produce a harmless note */
for(const t in Blockly.Blocks){
  if(!html.forBlock[t])html.forBlock[t]=()=>`<!-- a "${t}" block belongs in another section -->\n`;
  if(!css.forBlock[t])css.forBlock[t]=()=>`/* a "${t}" block belongs in another section */\n`;
  if(!F[t])F[t]=(b)=>b.outputConnection?['undefined',O.ATOMIC]:`// a "${t}" block belongs in another section\n`;
}

/* ---------- page assembly ---------- */
BY.buildPage=function(ws){
  const root=ws.getTopBlocks(true).find(b=>b.type==='page');
  if(!root)return {html:'',css:'',js:'',doc:'<!DOCTYPE html>\n<html>\n<body>\n<p>Drag a “web page” block onto the workspace to start.</p>\n</body>\n</html>',title:'',lang:'en',body:''};
  html.init?.(ws);css.init?.(ws);
  js.init(ws);
  const head=html.statementToCode(root,'HEAD').replace(/^ {2}/gm,'');
  const bodyCode=html.statementToCode(root,'BODY');
  const style=css.statementToCode(root,'STYLE').replace(/^ {2}/gm,'');
  let script=js.statementToCode(root,'SCRIPT').replace(/^ {2}/gm,'');
  for(const b of ws.getTopBlocks(true)){if(b.type.startsWith('procedures_def'))js.blockToCode(b)}
  script=js.finish(script).replace(/^var /m,'let ').trim();
  const title=f(root,'TITLE'),lang=f(root,'LANG');
  const ind=(s,n)=>s.trim()?s.replace(/^(?=.)/gm,' '.repeat(n)):'';
  const doc=`<!DOCTYPE html>\n<html lang="${lang}">\n<head>\n  <meta charset="utf-8">\n  <title>${esc(title)}</title>\n${ind(head,2)}${style.trim()?`  <style>\n${ind(style,4)}  </style>\n`:''}</head>\n<body>\n${bodyCode}${script?`  <script>\n${ind(script+'\n',4)}  <\/script>\n`:''}</body>\n</html>\n`;
  return {html:bodyCode,head,css:style,js:script,doc,title,lang};
};

/* built-in picture library (shown at images/NAME.svg) */
const SV={
 cat:'<rect width="200" height="150" fill="#ffd23f"/><path d="M60 60 70 25 90 50ZM140 60 130 25 110 50Z" fill="#e8622c"/><circle cx="100" cy="80" r="45" fill="#e8622c"/><circle cx="83" cy="75" r="6" fill="#15161d"/><circle cx="117" cy="75" r="6" fill="#15161d"/><path d="M93 92h14l-7 7z" fill="#15161d"/>',
 mountain:'<rect width="200" height="150" fill="#9fd3ff"/><circle cx="155" cy="38" r="18" fill="#ffd23f"/><path d="M0 150 70 50 130 150Z" fill="#2b6e4f"/><path d="M60 150 130 35 200 150Z" fill="#1f56d6"/><path d="M115 60 130 35 145 60 130 55Z" fill="#fff"/>',
 rocket:'<rect width="200" height="150" fill="#15161d"/><circle cx="30" cy="30" r="2" fill="#fff"/><circle cx="170" cy="50" r="2" fill="#fff"/><circle cx="60" cy="120" r="2" fill="#fff"/><path d="M100 15c25 25 25 70 15 95H85C75 85 75 40 100 15Z" fill="#f2f3f7"/><circle cx="100" cy="60" r="11" fill="#1f56d6"/><path d="M85 95 68 120 88 110ZM115 95 132 120 112 110Z" fill="#ff5436"/><path d="M90 112h20l-10 25Z" fill="#ffd23f"/>',
 planet:'<rect width="200" height="150" fill="#1b1f3a"/><circle cx="100" cy="75" r="38" fill="#ff8a3c"/><ellipse cx="100" cy="78" rx="72" ry="14" fill="none" stroke="#ffd23f" stroke-width="6"/>',
 flower:'<rect width="200" height="150" fill="#c9f0d6"/><path d="M100 150V80" stroke="#2b9a58" stroke-width="6"/><g fill="#ff5436"><circle cx="100" cy="50" r="16"/><circle cx="80" cy="68" r="16"/><circle cx="120" cy="68" r="16"/><circle cx="88" cy="90" r="16"/><circle cx="112" cy="90" r="16"/></g><circle cx="100" cy="72" r="12" fill="#ffd23f"/>',
 robot:'<rect width="200" height="150" fill="#2f6fe0"/><rect x="60" y="40" width="80" height="70" rx="14" fill="#f2f3f7"/><circle cx="85" cy="70" r="9" fill="#15161d"/><circle cx="115" cy="70" r="9" fill="#15161d"/><rect x="85" y="92" width="30" height="6" rx="3" fill="#ff5436"/><path d="M100 40V22" stroke="#f2f3f7" stroke-width="4"/><circle cx="100" cy="20" r="6" fill="#ffd23f"/>'
};
BY.imgURI=n=>'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150">${SV[n]||SV.cat}</svg>`);
})();
