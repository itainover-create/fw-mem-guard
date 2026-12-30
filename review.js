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
