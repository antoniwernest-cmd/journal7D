/* Fit the visible art and its choices as one group, without a wide empty picture frame. */
(()=>{
 const questionBefore=tickQuestionMarkup;tickQuestionMarkup=function(...args){const html=questionBefore.apply(this,args);return html.includes('question-illustration')?html:html.replace('<div class="tick-question-body">','<div class="tick-question-body">'+notebookPicture(null));};
 const fitBefore=fitCoreQuestions;fitCoreQuestions=function(...args){
  if(view==='story')document.querySelector('.comprehension-card')?.classList.add('illustrated-questions');
  const value=fitBefore.apply(this,args);
  const card=document.querySelector('.illustrated-questions'),grid=card?.querySelector('.tick-questions'),items=grid?[...grid.children]:[],visible=items.filter(n=>!n.hidden);
  if(visible.length>1){
   const current=Math.min(state.questionView?.[state.p]||0,items.length-1);items.forEach((n,i)=>n.hidden=i!==current);grid.style.setProperty('grid-template-rows','minmax(0,1fr)','important');
   if(!card.querySelector('.question-page-tools')){const nav=document.createElement('nav');nav.className='sentence-part-tools question-page-tools';nav.setAttribute('aria-label','Complete all '+items.length+' questions');nav.innerHTML='<button type="button" data-question-step="-1" '+(current===0?'disabled':'')+'>‹</button><div class="question-page-buttons"><span>Questions</span>'+items.map((_,i)=>'<button type="button" data-question-page="'+i+'" aria-label="Question '+(i+1)+'" aria-pressed="'+(i===current)+'">'+(i+1)+(state.answers[state.p]?.['m'+i]!==undefined?' ✓':'')+'</button>').join('')+'</div><button type="button" data-question-step="1" '+(current===items.length-1?'disabled':'')+'>›</button>';grid.before(nav);const open=i=>{commitVisibleAnswers();state.questionView||={};state.questionView[state.p]=i;store();render();};nav.querySelectorAll('[data-question-page]').forEach(b=>b.onclick=()=>open(Number(b.dataset.questionPage)));nav.querySelectorAll('[data-question-step]').forEach(b=>b.onclick=()=>open(current+Number(b.dataset.questionStep)));}
  }
  for(const body of document.querySelectorAll('.illustrated-questions .tick-question-body')){
   if(!body.getClientRects().length)continue;const image=body.querySelector('.question-illustration'),options=body.querySelector('.tick-options');if(!image||!options||body.classList.contains('question-stacked'))continue;
   const labels=[...options.querySelectorAll('.tick-option')],measure=document.createElement('canvas').getContext('2d'),ratio=(image.naturalWidth||1)/(image.naturalHeight||1),wanted=Math.max(...labels.map(n=>{const c=getComputedStyle(n);measure.font=c.fontWeight+' '+c.fontSize+' '+c.fontFamily;return measure.measureText(n.textContent.trim()).width+(n.querySelector('input')?.getBoundingClientRect().width||0)+(parseFloat(c.paddingLeft)||0)+(parseFloat(c.paddingRight)||0)+(parseFloat(c.columnGap)||0)+4;})),long=labels.some(n=>n.textContent.trim().length>24),reserve=Math.min(Math.max(80,wanted+2),body.clientWidth*(long?.62:.48)),width=Math.max(0,Math.min(body.clientWidth-reserve-10,body.clientHeight*ratio));
   labels.forEach(n=>{n.style.setProperty('flex','0 0 auto','important');n.style.setProperty('height','auto','important');});
   options.style.setProperty('width',reserve+'px','important');options.style.setProperty('max-width',reserve+'px','important');options.style.setProperty('gap','4px','important');
   body.classList.toggle('compact-question-choices',body.clientHeight<170);
   body.style.setProperty('grid-template-columns','minmax(0,'+width+'px) minmax(0,'+reserve+'px)','important');body.style.setProperty('justify-content','center','important');body.style.setProperty('column-gap','8px','important');
   let font=Math.min(...labels.map(n=>parseFloat(getComputedStyle(n).fontSize)));while((options.scrollHeight>body.clientHeight+2||options.scrollWidth>options.clientWidth+2)&&font>14){font-=.5;labels.forEach(n=>n.style.setProperty('font-size',font+'px','important'));}
  }return value;
 };
 const renderBefore=render;render=function(...args){const value=renderBefore.apply(this,args);if(view==='story'&&state?.stage==='story')fitCoreQuestions();return value;};
 if(state)render();
})();
