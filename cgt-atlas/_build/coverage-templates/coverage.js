'use strict';
(()=>{
 const rows=[...document.querySelectorAll('.coverage-table tbody tr')];
 const search=document.querySelector('#coverageSearch');
 const filter=document.querySelector('#coverageFilter');
 const count=document.querySelector('#coverageCount');
 function apply(){
  const tokens=search.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  let visible=0;
  rows.forEach(row=>{
   const show=tokens.every(t=>row.dataset.search.includes(t))&&(filter.value!=='pending'||row.dataset.followUp==='true');
   row.hidden=!show;if(show)visible++;
  });
  count.textContent=`匹配 ${visible} / ${rows.length} 条目录记录`;
  document.querySelector('#coverageEmpty').hidden=visible>0;
 }
 search.addEventListener('input',apply);filter.addEventListener('change',apply);
 document.querySelector('.coverage-controls').hidden=false;apply();
})();
