const modal=document.querySelector('dialog');
for(const btn of document.querySelectorAll('[data-preview]')){
 btn.onclick=()=>{modal.showModal();modal.querySelector('.paper').scrollTo(0,0)};
}
document.querySelector('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal) modal.close()};
const checks=[
 ['Schedule','Is the job on the schedule with a start time and a finish time?','Ask the planner to reserve a start and finish time.'],
 ['Materials','Do we have enough of the right materials for this order?','Count what is missing and ask the buyer to confirm the delivery time.'],
 ['Specs','Does the team have the latest approved drawing or job sheet?','Have the shift lead confirm the approved revision with the team.'],
 ['Equipment','Is the assigned machine available for the full run?','Check for overlapping jobs and planned downtime with the scheduler.'],
 ['Tooling','Are the correct tools and fixtures at the workstation?','Ask the setup lead to confirm when the missing items will arrive.'],
 ['Staffing','Do we have trained operators to cover the run and breaks?','Confirm coverage with the supervisor, including break relief.'],
 ['Prior steps','Will parts from the previous step arrive before the planned start?','Confirm the handoff time with the previous workstation.'],
 ['Quality','Is there time for required inspections and any needed rework?','Reserve inspection time and allow for rework before packing.'],
 ['Shipping','Can packing finish before the carrier’s pickup cutoff?','Confirm the latest pickup time and work back to a packing deadline.']
];
const box=document.getElementById('box');
let pos=0,answers=[];
function render(focus=true){
 if(pos===checks.length){
  const risks=checks.filter((q,i)=>answers[i]===false);
  box.innerHTML='<h3 class="result" tabindex="-1">'+(risks.length?risks.length+(risks.length===1?' issue needs':' issues need')+' follow-up':'All nine checks confirmed')+'</h3>'+
  (risks.length?'<ul>'+risks.map(([area,,action])=>'<li><strong>'+area+'</strong> — '+action+'</li>').join('')+'</ul><p>Assign each issue to one person. Record a time to check back on the PDF.</p>':'<p>Keep a copy of the checklist for your shift lead. Recheck the order if the schedule changes.</p>')+
  '<div class="actions"><button class="btn orange" id="print">Print results</button><button class="btn glass" id="reset">Start over</button></div><button class="back">Back</button>';
  box.querySelector('#reset').onclick=()=>{answers=[];pos=0;render()};
  box.querySelector('#print').onclick=()=>window.print();
 }else{
  const [area,q]=checks[pos];
  box.innerHTML='<div class="qhead"><b>'+area+'</b><span>Check '+(pos+1)+' of 9</span></div><div class="track"><div style="width:'+((pos+1)*100/9)+'%"></div></div><h3 tabindex="-1">'+q+'</h3><div class="actions"><button class="btn orange" id="yes">Yes</button><button class="btn glass" id="no">No</button></div><button class="back" '+(pos===0?'disabled':'')+'>Back</button>';
  for(const id of ['yes','no']){
   const button=box.querySelector('#'+id);
   if(answers[pos]!==undefined)button.setAttribute('aria-pressed',String(answers[pos]===(id==='yes')));
   button.onclick=()=>{answers[pos++]=id==='yes';render()};
  }
 }
 box.querySelector('.back').onclick=()=>{if(pos>0){pos--;render()}};
 if(focus)box.querySelector('h3').focus({preventScroll:true});
 if(focus && (box.getBoundingClientRect().top<0||box.getBoundingClientRect().bottom>window.innerHeight))box.scrollIntoView({block:'start'});
}
render(false);
