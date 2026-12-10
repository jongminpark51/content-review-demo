import {actors,seed,visible,actions,transition} from './core.js';
let docs=seed(),actor='author-a',selected='doc-001';
const $=id=>document.getElementById(id);
function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function render(){
 const list=docs.filter(d=>visible(d,actor));if(!list.some(d=>d.id===selected))selected=list[0]?.id;
 $('cards').replaceChildren();for(const d of list){const b=el('button',undefined,'card'+(d.id===selected?' selected':''));b.setAttribute('aria-pressed',String(d.id===selected));b.append(el('span',d.status,'status'),el('strong',d.title),el('span',`${actors[d.owner].name} · Version ${d.version}`,'small muted'));b.onclick=()=>{selected=d.id;render();};$('cards').append(b);}
 const d=list.find(x=>x.id===selected),box=$('detail');box.replaceChildren();if(!d){box.append(el('p','No documents for this role.'));return;}
 box.append(el('span',d.status,'status'),el('h2',d.title),el('p',d.body),el('p',`${d.id} · Owner: ${actors[d.owner].name} · Version ${d.version}`,'small muted'));
 const options=actions(d,actor);
 if(options.length){const label=el('label','Review note / revision summary');label.htmlFor='note';const note=el('textarea');note.id='note';note.maxLength=500;note.placeholder='Use a fictional note. Nothing is uploaded.';box.append(label,note);const row=el('div',undefined,'actions');for(const action of options){const b=el('button',action,action==='Request changes'?'':'primary');b.onclick=()=>{try{docs=docs.map(x=>x.id===d.id?transition(x,actor,action,note.value):x);$('message').textContent=`${action} completed by ${actors[actor].name}.`;$('message').classList.remove('error');render();}catch(e){$('message').textContent=e.message;$('message').classList.add('error');}};row.append(b);}box.append(row);}else box.append(el('p','No action for this role at this stage. Switch demo roles to continue.','notice'));
 box.append(el('h3','Activity'));const history=el('ol',undefined,'history');for(const h of d.history)history.append(el('li',`${h.actor} · ${h.action} · v${h.version}${h.note?' — '+h.note:''}`));box.append(d.history.length?history:el('p','No activity yet.','muted'));
}
$('actor').onchange=e=>{actor=e.target.value;render();};$('reset').onclick=()=>{docs=seed();actor='author-a';selected='doc-001';$('actor').value=actor;$('message').textContent='Demo reset. Start with Alex’s draft.';$('message').classList.remove('error');render();};render();
