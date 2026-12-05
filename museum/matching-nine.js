/* One full-page matching grid, with nine whole words and nine visible picture pads. */
(()=>{
 const lower=level=>['E','F','G','H','I'].includes(level),previous=pictureTask;
 pictureTask=function(level=state.level,p=state.p){
  const task=previous(level,p);if(!lower(level)||task.words.length>=9)return task;
  const closed=state?.level===level&&(state.done||state.sectionLocks?.[p]?.pictures||state.locked?.some(l=>l.kind==='story'&&l.section===p+1));
  if(closed&&!['Teacher-copy','Teacher-Audit'].includes(state.sid))return task;
  const config=window.READING_CONFIG,words=[...task.words],start=(p*4)%config.objects.length;
  for(let i=0;words.length<9&&i<config.objects.length;i++){const word=config.objects[(start+i)%config.objects.length];if(!words.includes(word))words.push(word);}
  const next={...task,version:9,split:false,words,indices:words.map(w=>config.objects.indexOf(w)),order:[2,0,4,6,1,7,3,8,5]};delete next.parts;
  if(state?.level===level){state.pictureTasks||={};state.pictureTasks[p]=structuredClone(next);}return next;
 };
 const markup=pictureMarkup;pictureMarkup=function(...args){return markup.apply(this,args).replace('whole-word-picture-card',lower(state.level)?'whole-word-picture-card nine-picture-card':'whole-word-picture-card');};
 const fit=fitPictureActivityRows;fitPictureActivityRows=function(config){if(!config.card?.classList.contains('nine-picture-card'))return fit(config);config.card.querySelectorAll('.activity-item-pager').forEach(n=>n.remove());config.rows.forEach(n=>n.hidden=false);const columns=config.rows.length>4?3:2;config.grid.style.setProperty('grid-template-columns','repeat('+columns+',minmax(0,1fr))','important');config.grid.style.setProperty('grid-template-rows','repeat('+Math.ceil(config.rows.length/columns)+',minmax(0,1fr))','important');config.grid.dataset.visibleStart='0';config.grid.dataset.visibleEnd=String(config.rows.length);};
 const place=placePictureWord;placePictureWord=function(key,word,source){
  if(!lower(state.level))return place(key,word,source);
  if(syncLatest()||!state||state.done||taskLock('pictures'))return;const task=pictureTask(),index=Number(key.slice(1));if(!/^v\d+$/.test(key)||index>=task.words.length||!task.words.includes(word))return;
  const a=state.answers[state.p]||={},old=a[key],existing=source||task.words.map((_,i)=>'v'+i).find(k=>a[k]===word);
  if(existing&&existing!==key){if(old)a[existing]=old;else delete a[existing];noteAnswerEdit(existing,a[existing]);}
  a[key]=word;noteAnswerEdit(key,word);pictureSelection=null;navpush('picture_answer_changed',key);render();const pad=document.querySelector('[data-picture-pad="'+key+'"]');pad?.focus({preventScroll:true});pad?.classList.add('picture-drop-ready');setTimeout(()=>pad?.classList.remove('picture-drop-ready'),650);
 };
 const complete=groupComplete;groupComplete=function(group,section,answers={}){if(group!=='pictures'||!lower(state.level))return complete(group,section,answers);const task=pictureTask();return task.legacySplit?task.words.every((_,i)=>picturePartResponse(task.legacySplit,answers,i).complete):task.words.every((_,i)=>task.words.includes(answers['v'+i]));};
 if(state)render();
})();
