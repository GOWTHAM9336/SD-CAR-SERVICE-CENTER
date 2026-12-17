(function(){
  var S=[
    ["Car diagnosis","Computer scan and a hands-on check to find the real fault before any work starts.",'<circle cx="11" cy="11" r="6"/><path d="M16 16l5 5M8 11h6M11 8v6"/>'],
    ["Repair & maintenance","Routine upkeep and repairs for brakes, suspension, clutch and more.",'<path d="M14 6a4 4 0 005 5l-9 9a2.5 2.5 0 01-4-4l9-9a4 4 0 00-1-1z"/>'],
    ["Engine service","Tune-ups and engine work to keep your car running smooth and efficient.",'<path d="M4 9h3l2-2h6v3h3v6h-3v2H9l-2-2H4z"/><path d="M2 12v3"/>'],
    ["Wheel alignment","Accurate alignment for even tyre wear and steady handling.",'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M12 4v5.5M12 14.5V20M4.5 8.5l5 2.5M14.5 13l5 2.5"/>'],
    ["AC service","Cooling checks, gas refill and cleaning so the cabin stays comfortable.",'<path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9"/>'],
    ["Battery service","Battery testing, charging and replacement when it's time.",'<rect x="3" y="8" width="18" height="11" rx="2"/><path d="M7 8V5h3v3M14 8V5h3v3M8 13h3M9.5 11.5v3M14 13h3"/>'],
    ["Oil service","Engine oil and filter changes using the right grade for your car.",'<path d="M12 3c3 4.5 6 7.5 6 11a6 6 0 01-12 0c0-3.5 3-6.5 6-11z"/>']
  ];
  var menuToggle=document.getElementById('menuToggle'), mainnav=document.getElementById('mainnav');
  if(menuToggle && mainnav){
    menuToggle.addEventListener('click',function(){
      var open=mainnav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded',String(open));
      menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
    });
    mainnav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){mainnav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation');});});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){mainnav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation');}});
  }
  var grid=document.getElementById('grid'), sel=document.getElementById('s');
  S.forEach(function(x){
    var d=document.createElement('div'); d.className='svc';
    d.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+x[2]+'</svg><h3>'+x[0]+'</h3><p>'+x[1]+'</p>';
    grid.appendChild(d);
    var o=document.createElement('option'); o.textContent=x[0]; sel.appendChild(o);
  });
  var o=document.createElement('option'); o.textContent='Something else'; sel.appendChild(o);

  // hotspots: [service index, left %, top %, label]
  var H=[[2,50,47,"Engine"],[1,30,45,"Suspension"],[3,21,70,"Wheel and brakes"],[6,48,71,"Oil sump"]];
  var stage=document.getElementById('stage'), it=document.getElementById('it'), idd=document.getElementById('id'), ib=document.getElementById('ib'), btns=[];
  function show(i){
    var s=S[H[i][0]]; it.textContent=s[0]; idd.textContent=s[1];
    btns.forEach(function(b,j){b.setAttribute('aria-pressed',String(i===j))});
    ib.onclick=function(){sel.value=s[0]};
  }
  H.forEach(function(h,i){
    var b=document.createElement('button'); b.type='button'; b.className='hot';
    b.style.left=h[1]+'%'; b.style.top=h[2]+'%'; b.setAttribute('aria-label',h[3]+': '+S[h[0]][0]); b.setAttribute('aria-pressed','false');
    b.onclick=function(){show(i)}; stage.appendChild(b); btns.push(b);
  });
  show(0);

  document.getElementById('y').textContent='\u00a9 '+new Date().getFullYear();
  document.getElementById('enq').addEventListener('submit',function(e){
    e.preventDefault();
    var g=function(id){return document.getElementById(id).value.trim()};
    var msg='Hello SD Car Service Center, I\u2019d like to enquire about a service.\nName: '+g('n')+'\nCar: '+(g('v')||'Not given')+'\nService: '+g('s')+(g('m')?'\nMessage: '+g('m'):'');
    window.open('https://wa.me/919900833491?text='+encodeURIComponent(msg),'_blank','noopener');
  });
})();
