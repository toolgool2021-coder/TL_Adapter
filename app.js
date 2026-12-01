(()=>{'use strict';
const destination='https://toolgool.site/';
const duration=5000;
const statusTitle=document.getElementById('status-title');
const statusText=document.getElementById('status-text');
const countdown=document.getElementById('countdown-number');
const ring=document.getElementById('progress-ring');
const cancel=document.getElementById('cancel-redirect');
const link=document.getElementById('continue-link');
const circumference=2*Math.PI*18;
let stopped=false;
let timer=0;
const started=performance.now();
ring.style.strokeDasharray=String(circumference);
function update(now){
 if(stopped)return;
 const elapsed=now-started;
 const remaining=Math.max(0,duration-elapsed);
 const seconds=Math.ceil(remaining/1000);
 countdown.textContent=String(seconds);
 statusText.textContent=`Откроем новый сайт через ${seconds} секунд`;
 ring.style.strokeDashoffset=String(circumference*(elapsed/duration));
 ring.parentElement.setAttribute('role','progressbar');
 ring.parentElement.setAttribute('aria-valuemin','0');
 ring.parentElement.setAttribute('aria-valuemax','5');
 ring.parentElement.setAttribute('aria-valuenow',String(5-seconds));
 if(remaining<=0){location.replace(destination);return}
 timer=requestAnimationFrame(update);
}
function stop(){
 if(stopped)return;
 stopped=true;
 cancelAnimationFrame(timer);
 statusTitle.textContent='Переход приостановлен';
 statusText.textContent='Открой сайт кнопкой справа, когда будешь готов';
 cancel.hidden=true;
 ring.style.strokeDashoffset=String(circumference);
 ring.parentElement.setAttribute('aria-valuenow','0');
}
cancel.addEventListener('click',stop);
link.addEventListener('click',()=>{stopped=true;cancelAnimationFrame(timer)});
update(started);
})();
