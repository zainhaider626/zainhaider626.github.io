(()=>{const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');toggle.textContent=open?'Close':'Menu'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='Menu'}));}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const revealItems=document.querySelectorAll('.reveal');if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.08});revealItems.forEach(el=>io.observe(el))}else revealItems.forEach(el=>el.classList.add('is-visible'));
const back=document.querySelector('.back-top');if(back){const update=()=>back.classList.toggle('visible',window.scrollY>500);window.addEventListener('scroll',update,{passive:true});update();back.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}))}
document.querySelectorAll('form[data-mailto]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const fields=[];for(const [k,v] of data.entries()){if(k==='consent')continue;fields.push(k.replace(/[-_]/g,' ').toUpperCase()+': '+v)}const subject=encodeURIComponent(form.dataset.subject||'NVISCO Project Enquiry');const body=encodeURIComponent('NVISCO WEBSITE ENQUIRY\n\n'+fields.join('\n\n')+'\n\nPlease review this enquiry and reply to the sender.');const mail='mailto:nvisco.pak@gmail.com?subject='+subject+'&body='+body;const status=form.querySelector('.form-status');if(status){status.classList.add('show');status.textContent='Your email application should open with the enquiry prepared. Review the details and press Send. If it does not open, email nvisco.pak@gmail.com and include the information shown above.'}window.location.href=mail;}));
document.querySelectorAll('[data-copy-enquiry]').forEach(btn=>btn.addEventListener('click',async()=>{const form=btn.closest('form');if(!form)return;const data=new FormData(form);const text=Array.from(data.entries()).map(([k,v])=>k.toUpperCase()+': '+v).join('\n');try{await navigator.clipboard.writeText(text);btn.textContent='Copied';}catch(e){const area=document.createElement('textarea');area.value=text;document.body.appendChild(area);area.select();document.execCommand('copy');area.remove();btn.textContent='Copied';}setTimeout(()=>btn.textContent='Copy enquiry',1800)}));
document.querySelectorAll('[data-carousel]').forEach(car=>{const track=car.querySelector('.carousel-track');const prev=car.querySelector('[data-prev]'),next=car.querySelector('[data-next]');if(!track)return;const move=d=>track.scrollBy({left:d* Math.max(260,track.clientWidth*.78),behavior:'smooth'});prev?.addEventListener('click',()=>move(-1));next?.addEventListener('click',()=>move(1));});
const params=new URLSearchParams(window.location.search);const enquiryForm=document.querySelector('form[data-mailto]');if(enquiryForm){const wantedType=params.get('type');const wantedService=params.get('service')||params.get('solution');const typeSelect=enquiryForm.querySelector('[name="enquiry-type"]');const serviceSelect=enquiryForm.querySelector('[name="solution-area"]');if(wantedType&&typeSelect){const option=Array.from(typeSelect.options).find(o=>o.text.toLowerCase().includes(wantedType.toLowerCase()));if(option)typeSelect.value=option.value;}if(wantedService&&serviceSelect){const option=Array.from(serviceSelect.options).find(o=>o.text.toLowerCase().includes(wantedService.toLowerCase()));if(option)serviceSelect.value=option.value;}}
/* Temporary full-site exam-break screen. Remove this block to reopen the website. */
const maintenance=document.createElement('section');
maintenance.className='maintenance-screen';
maintenance.setAttribute('role','dialog');
maintenance.setAttribute('aria-modal','true');
maintenance.setAttribute('aria-labelledby','maintenance-title');
maintenance.innerHTML=`
  <div class="maintenance-orbit orbit-one" aria-hidden="true"></div>
  <div class="maintenance-orbit orbit-two" aria-hidden="true"></div>
  <div class="maintenance-shell">
    <a class="maintenance-brand" href="https://nvisco.com/" aria-label="NVISCO"><span class="maintenance-mark">N</span><span>NVISCO</span></a>
    <div class="maintenance-art" role="img" aria-label="A friendly cartoon robot and engineer taking a short break">
      <span class="spark spark-a">✦</span><span class="spark spark-b">✧</span><span class="spark spark-c">✦</span>
      <div class="cartoon-gear gear-back">⚙</div>
      <div class="cartoon-robot">
        <div class="robot-antenna"></div><div class="robot-head"><i></i><i></i><b></b></div>
        <div class="robot-body"><span class="robot-heart">✦</span></div>
        <div class="robot-arm robot-arm-left"></div><div class="robot-arm robot-arm-right"></div>
        <div class="robot-leg robot-leg-left"></div><div class="robot-leg robot-leg-right"></div>
      </div>
      <div class="cartoon-engineer">
        <div class="engineer-hair"></div><div class="engineer-head"><span class="engineer-eye"></span><span class="engineer-smile"></span></div>
        <div class="engineer-neck"></div><div class="engineer-body"><span class="engineer-pocket">N</span></div>
        <div class="engineer-arm engineer-arm-left"></div><div class="engineer-arm engineer-arm-right"></div>
        <div class="engineer-leg engineer-leg-left"></div><div class="engineer-leg engineer-leg-right"></div>
      </div>
      <div class="art-ground"></div>
      <div class="mini-plant"><i></i><b></b></div>
    </div>
    <p class="maintenance-kicker"><span class="status-dot"></span> A SHORT PAUSE · A BETTER RETURN</p>
    <h1 id="maintenance-title">We’ll be <span>back soon.</span></h1>
    <p class="maintenance-copy">NVISCO is taking a short break while we focus on exams and recharge for what comes next.</p>
    <p class="maintenance-subcopy">The workshop lights are dimmed for now. We’ll be back to building after exams.</p>
    <div class="maintenance-progress" aria-label="Taking a short break"><span></span></div>
    <div class="maintenance-footer"><span>ENGINEERING NEVER STOPS. JUST PAUSES.</span><span>© <b data-maintenance-year></b> NVISCO</span></div>
  </div>`;
document.body.appendChild(maintenance);
document.body.classList.add('maintenance-active');
maintenance.querySelector('[data-maintenance-year]').textContent=new Date().getFullYear();
})();