/* Galeria: graella de miniatures i visor a pantalla completa.
   Cada pàgina defineix FOTOS = [{t:"miniatura.jpg", l:"foto_gran.jpg", c:"peu de foto"}, ...] */
(function(){
  var g=document.getElementById('graella'), v=document.getElementById('visor'),
      im=v.querySelector('img'), peu=v.querySelector('.peu'), i=0;
  FOTOS.forEach(function(f,n){
    var fig=document.createElement('figure'), img=document.createElement('img'), cap=document.createElement('figcaption');
    img.src=f.t; img.alt=f.c||('Foto '+(n+1)); img.loading='lazy';
    cap.textContent=f.c||'';
    fig.appendChild(img); fig.appendChild(cap);
    fig.addEventListener('click',function(){ obre(n); });
    g.appendChild(fig);
  });
  function mostra(){
    var f=FOTOS[i]; im.src=f.l; im.alt=f.c||'';
    peu.textContent=(f.c? f.c+' · ' : '')+(i+1)+' / '+FOTOS.length;
    new Image().src=FOTOS[(i+1)%FOTOS.length].l;
  }
  function obre(n){ i=n; mostra(); v.classList.add('obert'); }
  function tanca(){ v.classList.remove('obert'); im.removeAttribute('src'); }
  function mou(d){ i=(i+d+FOTOS.length)%FOTOS.length; mostra(); }
  v.querySelector('.tanca').onclick=tanca;
  v.querySelector('.ant').onclick=function(e){ e.stopPropagation(); mou(-1); };
  v.querySelector('.seg').onclick=function(e){ e.stopPropagation(); mou(1); };
  v.addEventListener('click',function(e){ if(e.target===v) tanca(); });
  document.addEventListener('keydown',function(e){
    if(!v.classList.contains('obert')) return;
    if(e.key==='Escape') tanca(); else if(e.key==='ArrowLeft') mou(-1); else if(e.key==='ArrowRight') mou(1);
  });
  var x0=null;
  v.addEventListener('touchstart',function(e){ x0=e.touches[0].clientX; },{passive:true});
  v.addEventListener('touchend',function(e){ if(x0===null) return; var dx=e.changedTouches[0].clientX-x0; if(Math.abs(dx)>40) mou(dx<0?1:-1); x0=null; });
})();
