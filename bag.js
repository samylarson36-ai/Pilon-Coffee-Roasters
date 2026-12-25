(function(){
  function bag(c,a,name){var w=name.toUpperCase().split(' ');var t=w.map(function(x,i){return '<text x="60" y="'+(112+i*16)+'" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="700" font-size="'+(x.length>7?11:14)+'" fill="'+c+'">'+x+'</text>';}).join('');
  return '<svg viewBox="0 0 120 170" aria-hidden="true"><path d="M16 22L104 22L110 156Q110 162 104 162L16 162Q10 162 10 156Z" fill="'+c+'"/><path d="M16 22L104 22L103 34L17 34Z" fill="#000" opacity=".18"/><rect x="24" y="50" width="72" height="88" rx="12" fill="'+a+'"/><circle cx="60" cy="76" r="14" fill="none" stroke="'+c+'" stroke-width="3"/><path d="M49 80Q60 66 71 72Q64 86 49 80Z" fill="'+c+'"/>'+t+'</svg>';}
  [].forEach.call(document.querySelectorAll('[data-bag]'),function(el){var p=el.dataset.bag.split('|');el.innerHTML=bag(p[0],p[1],p[2]);});
  var steps=[].slice.call(document.querySelectorAll('.trk li')),bar=document.getElementById('trkBar');
  if(!steps.length)return;var i=0;
  function tick(){steps.forEach(function(s,k){s.classList.toggle('on',k<=i);});bar.style.height=(i/(steps.length-1)*100)+'%';}
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){i=2;tick();}else{tick();setInterval(function(){i=(i+1)%steps.length;tick();},1700);}
})();
