export const actors = {
 'author-a': {name:'Alex',role:'author'}, 'author-b': {name:'Sam',role:'author'},
 reviewer:{name:'Morgan',role:'reviewer'},admin:{name:'Taylor',role:'admin'}
};
export function seed(){return [
 {id:'doc-001',title:'A guide to urban gardens',owner:'author-a',status:'Draft',version:1,body:'A fictional short guide to growing herbs in small spaces.',history:[]},
 {id:'doc-002',title:'Notes on stargazing',owner:'author-b',status:'Submitted',version:1,body:'A fictional introduction to observing the night sky.',history:[{actor:'Sam',action:'Submitted',version:1,note:''}]},
 {id:'doc-003',title:'A weekend walking journal',owner:'author-a',status:'Changes requested',version:1,body:'A fictional journal template for short walks.',history:[{actor:'Morgan',action:'Changes requested',version:1,note:'Add a short example entry.'}]}
];}
export function visible(d,a){return !!actors[a]&&(actors[a].role!=='author'||d.owner===a);}
export function actions(d,a){
 if(!visible(d,a))return [];
 const role=actors[a].role;
 if(role==='author'&&d.owner===a)return d.status==='Draft'?['Submit']:d.status==='Changes requested'?['Resubmit']:[];
 if(d.status==='Submitted'&&role==='reviewer')return ['Request changes','Recommend approval'];
 if(d.status==='Ready for approval'&&role==='admin')return ['Request changes','Approve'];
 return [];
}
export function transition(d,a,action,note=''){
 if(!actions(d,a).includes(action))throw new Error('This role cannot perform that action in the current state.');
 if(action==='Request changes'&&!note.trim())throw new Error('Add feedback before requesting changes.');
 const status={Submit:'Submitted',Resubmit:'Submitted','Request changes':'Changes requested','Recommend approval':'Ready for approval',Approve:'Approved'}[action];
 const version=d.version+(action==='Resubmit'?1:0);
 return {...d,status,version,history:[...d.history,{actor:actors[a].name,action:status,version,note:note.trim()}]};
}
