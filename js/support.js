(() => {
  const get=id=>document.getElementById(id);
  const copy=get('copySupportReport'), email=get('emailSupportReport'), page=get('supportPage'), problem=get('supportProblem'), category=get('supportCategory'), consent=get('supportPrivacyCheck'), status=get('supportCopyStatus'), preview=get('supportReportPreview');
  if (![copy,email,page,problem,category,consent,status,preview].every(Boolean)) return;
  function prepare(){
    if(!page.value.trim()||!problem.value.trim()){status.textContent='Please enter the page or topic and describe the issue.';(!page.value.trim()?page:problem).focus();return null;}
    if(!consent.checked){status.textContent='Please review the report for private information first.';consent.focus();return null;}
    const report=['Acorn & Shine support report','Category: '+category.value,'Page or topic: '+page.value.trim(),'Problem: '+problem.value.trim()].join('\n');
    preview.value=report;preview.hidden=false;return report;
  }
  [page,problem,category].forEach(field=>field.addEventListener('input',()=>{consent.checked=false;preview.hidden=true;preview.value='';status.textContent='';}));
  copy.addEventListener('click',async()=>{
    const report=prepare();if(!report)return;
    try{await navigator.clipboard.writeText(report);status.textContent='Report copied. Review it before sending privately.';}
    catch{preview.focus();preview.select();status.textContent='Copy was blocked. Copy the selected report manually.';}
  });
  email.addEventListener('click',()=>{
    const report=prepare();if(!report)return;
    status.textContent='Your email application may open. Review the draft and send it yourself, or copy the report if it does not open.';
    location.href='mailto:acornshine@gmail.com?subject='+encodeURIComponent('Acorn & Shine support: '+category.value)+'&body='+encodeURIComponent(report);
  });
})();
