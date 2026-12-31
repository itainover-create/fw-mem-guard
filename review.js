'use strict';
// A transparent policy calculator for published numbers. Never reads user files.
function check(value,limit){
 if(![value,limit].every(n=>Number.isSafeInteger(n)&&n>=0)) throw new RangeError('Whole, nonnegative bytes only.');
 const difference=value-limit,n=Math.abs(difference).toLocaleString('en-US');
 return difference>0?'Exceeded by '+n+' B':difference===0?'Pass · exactly at the limit':'Pass · '+n+' B below the limit';
}
if(typeof module!=='undefined')module.exports=check;
if(typeof document!=='undefined')for(const box of document.querySelectorAll('[data-calculator]')){
 const chosen=box.querySelector('select'),limit=box.querySelector('input'),out=box.querySelector('output');
 function render(){
  let n=limit.valueAsNumber;
  if(!limit.validity.valid||!Number.isSafeInteger(n)||n<0){out.textContent='Enter a whole number of bytes from 0 to 1,048,576.';out.removeAttribute('data-verdict');return;}
  const val=Number(chosen.value);
  out.textContent=val.toLocaleString('en-US')+' B · '+check(val,n);
  out.dataset.verdict=val>n?'over':'ok';
 }
 chosen.addEventListener('change',render);limit.addEventListener('input',render);
 for(const button of box.querySelectorAll('button'))button.addEventListener('click',()=>{
   if(button.dataset.set==='reset'){chosen.selectedIndex=0;limit.value=limit.defaultValue;}
   else limit.value=String(Math.max(0,Number(chosen.value)+Number(button.dataset.set)));
   render();
 });
 render();box.hidden=false;
}

// Copy only a public exercise URL or the displayed example, on an explicit click.
if(typeof document!=='undefined'&&typeof navigator!=='undefined'&&navigator.clipboard&&navigator.clipboard.writeText){
 for(const source of document.querySelectorAll('[data-share],pre[data-example]')){
  const share=source.hasAttribute('data-share');
  const button=document.createElement('button');
  const status=document.createElement('span');
  status.setAttribute('role','status');
  status.className='copy-note';
  button.type='button';
  button.className='linktool';
  button.textContent=share?'Copy question link':'Copy '+source.dataset.example;
  button.addEventListener('click',async()=>{
   status.textContent='';
   try{
    await navigator.clipboard.writeText(share?source.href:source.querySelector('code').textContent);
    status.textContent=share?'Link copied.':'Code copied.';
   }catch{
    status.textContent=share?'Use the link beside this button.':'Select the code below to copy it.';
   }
  });
  if(share){source.after(button,status);}
  else{const bar=document.createElement('div');bar.className='example-actions';bar.append(button,status);source.before(bar);}
 }
}
