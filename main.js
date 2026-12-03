(function(){var t=document.querySelector('.menu-toggle'),m=document.getElementById('mobile-menu');if(!t||!m)return;
function close(){m.classList.remove('open');t.setAttribute('aria-expanded','false');t.textContent='Menu';document.documentElement.style.overflow='';}
t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');t.textContent=o?'Close':'Menu';document.documentElement.style.overflow=o?'hidden':'';});
window.addEventListener('resize',function(){if(window.innerWidth>900)close();});
m.addEventListener('click',function(e){if(e.target.tagName==='A')close();});})();