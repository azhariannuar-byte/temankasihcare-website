(function(){
  "use strict";
  const root=document.documentElement;
  const readCookie=(name)=>document.cookie.split("; ").find(x=>x.startsWith(name+"="))?.slice(name.length+1);
  function setTheme(theme){
    theme=theme==="dark"?"dark":"light";
    root.setAttribute("data-theme",theme);
    try{localStorage.setItem("tkc_site_theme",theme);}catch(e){}
    document.cookie="tkc_site_theme="+encodeURIComponent(theme)+"; Path=/; Max-Age=31536000; SameSite=Lax; Domain=.temankasihcare.com; Secure";
    document.querySelectorAll("[data-theme-choice]").forEach(b=>{
      const active=b.dataset.themeChoice===theme;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));
    });
    document.querySelectorAll(".theme-option").forEach(b=>{
      const active=(b.dataset.themeChoice||b.dataset.theme)===(theme==="dark"?"dark":"light");
      b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));
    });
  }
  function setLanguage(lang){
    lang=(lang==="ms"||lang==="bm")?"ms":"en";
    try{localStorage.setItem("tkc-language",lang);localStorage.setItem("tkc_site_lang",lang);}catch(e){}
    document.querySelectorAll("[data-lang]").forEach(b=>{
      const active=(b.dataset.lang==="ms"||b.dataset.lang==="bm")=== (lang==="ms");
      b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));
    });
    root.lang=lang==="ms"?"ms":"en";
  }
  document.addEventListener("DOMContentLoaded",function(){
    const theme=decodeURIComponent(readCookie("tkc_site_theme")||"")||(()=>{try{return localStorage.getItem("tkc_site_theme")||"light"}catch(e){return "light"}})();
    const lang=(()=>{try{return localStorage.getItem("tkc-language")||localStorage.getItem("tkc_site_lang")||"en"}catch(e){return "en"}})();
    setTheme(theme);setLanguage(lang);
    document.querySelectorAll(".menu-toggle").forEach(toggle=>{
      const nav=document.getElementById(toggle.getAttribute("aria-controls")||"mainNav");
      if(!nav)return;
      toggle.addEventListener("click",()=>{
        const open=!nav.classList.contains("open");
        nav.classList.toggle("open",open);toggle.setAttribute("aria-expanded",String(open));
      });
    });
    document.querySelectorAll("[data-theme-choice]").forEach(b=>b.addEventListener("click",()=>setTheme(b.dataset.themeChoice)));
    document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>{
      const lang=(b.dataset.lang==="ms"||b.dataset.lang==="bm")?"bm":"en";
      if(typeof window.setLang==="function") window.setLang(lang); else setLanguage(lang);
    }));
  });
})();