
(function(){
 const toggle=document.querySelector('.menu-toggle');
 const nav=document.querySelector('#mainNav');
 if(toggle&&nav){
  toggle.addEventListener('click',function(){
   const open=nav.classList.toggle('open');
   toggle.setAttribute('aria-expanded',String(open));
  });
 }
})();
