(function(){
  var tete=document.querySelector('.entete'),bm=document.querySelector('.menu-mobile');
  bm.onclick=function(){bm.setAttribute('aria-expanded',tete.classList.toggle('ouvert'))};
  var sous=[].slice.call(document.querySelectorAll('.entete li>button'));
  function fermer(sauf){sous.forEach(function(b){if(b!==sauf){b.parentNode.classList.remove('ouvert');b.setAttribute('aria-expanded','false')}})}
  sous.forEach(function(b){b.onclick=function(){fermer(b);b.setAttribute('aria-expanded',b.parentNode.classList.toggle('ouvert'))}});
  document.addEventListener('click',function(e){if(!e.target.closest('.entete'))fermer()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')fermer()});
  var v=document.querySelector('video');if(v&&matchMedia('(prefers-reduced-motion:reduce)').matches){v.removeAttribute('autoplay');v.pause()}
  var bp=document.querySelector('.pause');
  if(v&&bp){var etat=function(){bp.textContent=v.paused?'Lecture':'Pause'};v.onplay=v.onpause=etat;etat();bp.onclick=function(){if(v.paused)v.play();else v.pause()}}
  var l=[].slice.call(document.querySelectorAll('.galerie a'));if(!l.length||!window.HTMLDialogElement)return;
  var d=document.createElement('dialog'),i=0;
  d.innerHTML='<button class="fermer" aria-label="Fermer">×</button><button class="prec" aria-label="Précédent">‹</button><button class="suiv" aria-label="Suivant">›</button><figure><img alt=""><figcaption><strong></strong><br><span style="white-space:pre-line"></span></figcaption></figure>';
  document.body.appendChild(d);
  function voir(n){i=(n+l.length)%l.length;var a=l[i],m=d.querySelector('img');m.src=a.href;m.alt=a.querySelector('img').alt;d.querySelector('strong').textContent=a.dataset.titre;d.querySelector('span').textContent=a.dataset.detail}
  l.forEach(function(a,n){a.onclick=function(e){if(e.ctrlKey||e.metaKey)return;e.preventDefault();voir(n);d.showModal()}});
  d.querySelector('.fermer').onclick=function(){d.close()};d.querySelector('.prec').onclick=function(){voir(i-1)};d.querySelector('.suiv').onclick=function(){voir(i+1)};
  d.onclick=function(e){if(e.target.tagName==='FIGURE')d.close()};
  d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')voir(i-1);if(e.key==='ArrowRight')voir(i+1)});
})();
