/* Blockyard shared helpers: menu, progress store, toast, Blockly setup */
(function(){
  const KEY='blockyard-progress-v1';
  const mem={};
  function read(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return mem.p||{}}}
  function write(p){mem.p=p;try{localStorage.setItem(KEY,JSON.stringify(p))}catch(e){}}
  const BY=window.BY={
    progress:read,
    mark(group,id){const p=read();p[group]=p[group]||{};if(!p[group][id]){p[group][id]=Date.now();write(p);return true}return false},
    done(group,id){const p=read();return !!(p[group]&&p[group][id])},
    count(group){const p=read();return p[group]?Object.keys(p[group]).length:0},
    reset(){write({})},
    save(k,v){try{localStorage.setItem('blockyard-'+k,JSON.stringify(v))}catch(e){mem[k]=v}},
    load(k){try{const v=localStorage.getItem('blockyard-'+k);return v?JSON.parse(v):mem[k]}catch(e){return mem[k]}},
    esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))},
    toast(msg){let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}
      t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2600)},
    dark(){const r=document.documentElement.dataset.theme;return r?r==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
  };
  const m=document.querySelector('.menu');
  if(m)m.addEventListener('click',()=>{const n=document.querySelector('.nav');const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)});

  /* ---- Blockly helpers (only on pages that load Blockly) ---- */
  if(!window.Blockly)return;
  BY.theme=function(){
    const d=BY.dark();
    return Blockly.Theme.defineTheme('by'+(d?'d':'l')+Math.random().toString(36).slice(2,6),{
      base:Blockly.Themes.Classic,
      fontStyle:{family:'Nunito, sans-serif',weight:'700',size:11.5},
      componentStyles:{workspaceBackgroundColour:d?'#0f1117':'#ffffff',toolboxBackgroundColour:d?'#181b24':'#f4f5f9',toolboxForegroundColour:d?'#f2f3f7':'#15161d',
        flyoutBackgroundColour:d?'#1d2130':'#eceef5',flyoutForegroundColour:d?'#f2f3f7':'#15161d',flyoutOpacity:.97,scrollbarColour:'#8a8fa3',insertionMarkerColour:'#ff5436',markerColour:'#ff5436',cursorColour:'#ff5436'}
    });
  };
  /* A tiny generator whose blocks emit text (HTML, CSS, commands) */
  BY.textGen=function(name){
    const g=new Blockly.Generator(name);
    g.INDENT='  ';
    g.scrub_=function(block,code,thisOnly){const n=block.nextConnection&&block.nextConnection.targetBlock();return code+(thisOnly?'':this.blockToCode(n))};
    return g;
  };
  BY.define=function(defs){Blockly.defineBlocksWithJsonArray(defs)};
  /* Build serialized block JSON compactly: B(type,{FIELD:v},{INPUT:block},next) */
  BY.B=function(type,fields,inputs,next){
    const o={type};if(fields&&Object.keys(fields).length)o.fields=fields;
    if(inputs){o.inputs={};for(const k in inputs){if(inputs[k])o.inputs[k]={block:inputs[k]}}}
    if(next)o.next={block:next};return o;
  };
  BY.chain=function(list){list=list.filter(Boolean);for(let i=list.length-2;i>=0;i--){list[i].next={block:list[i+1]}}return list[0]||null};
})();
