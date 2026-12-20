(function(){
 const toggle=document.querySelector('.menu-toggle');
 const nav=document.querySelector('#mainNav');
 if(toggle&&nav){toggle.addEventListener('click',function(){const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
 const translations = {"Day":"Siang","Dark":"Malam",
 "Home":"Utama","About Us":"Mengenai Kami","Our Products":"Produk Kami","FAQ":"Soalan Lazim","Contact Us":"Hubungi Kami","Explore Products":"Lihat Produk",
 "A Malaysian software company":"Sebuah syarikat perisian Malaysia","Practical digital applications for everyday needs.":"Aplikasi digital praktikal untuk keperluan harian.",
 "We develop useful, accessible digital applications designed around real tasks and everyday challenges faced by people in Malaysia.":"Kami membangunkan aplikasi digital yang berguna dan mudah diakses, berdasarkan tugasan sebenar serta cabaran harian masyarakat di Malaysia.",
 "Explore Our Products":"Terokai Produk Kami","Get to Know Us":"Kenali Kami","By Malaysians, For Malaysians.":"Oleh Rakyat Malaysia, Untuk Rakyat Malaysia.",
 "MADE FOR EVERYDAY USE":"DIREKA UNTUK KEGUNAAN HARIAN","Simple tools.":"Alat yang mudah.","Practical solutions.":"Penyelesaian praktikal.","Malaysian-first":"Mengutamakan rakyat Malaysia","Designed around local needs and everyday challenges.":"Direka berdasarkan keperluan tempatan dan cabaran harian.","Easy to use":"Mudah digunakan","Practical applications without unnecessary complexity.":"Aplikasi praktikal tanpa kerumitan yang tidak perlu.","Built for everyday life":"Dibina untuk kehidupan harian","Useful digital tools accessible across mobile and desktop devices.":"Alat digital berguna yang boleh diakses melalui telefon dan komputer.",
 "What we do":"Apa yang kami lakukan","Technology should solve real problems.":"Teknologi sepatutnya menyelesaikan masalah sebenar.","Our focus is on practical software: clear purpose, straightforward experiences and useful features for everyday users.":"Fokus kami ialah perisian praktikal: tujuan yang jelas, pengalaman yang mudah dan ciri berguna untuk pengguna harian.",
 "Practical by design":"Praktikal sejak dari reka bentuk","Applications are developed around specific everyday needs, not technology for its own sake.":"Aplikasi dibangunkan berdasarkan keperluan harian tertentu, bukan teknologi semata-mata.","Built for local users":"Dibina untuk pengguna tempatan","We consider Malaysian context, habits and day-to-day use when shaping our digital products.":"Kami mengambil kira konteks, kebiasaan dan penggunaan harian masyarakat Malaysia semasa membangunkan produk digital.","Clear and accessible":"Jelas dan mudah diakses","We aim to make product features, pricing, limitations and support information easy to understand.":"Kami berusaha memastikan ciri produk, harga, batasan dan maklumat sokongan mudah difahami.",
 "Our applications":"Aplikasi kami","Explore the product range.":"Terokai rangkaian produk.","Different applications for different practical needs. Product availability and features are shown on each product page.":"Aplikasi berbeza untuk keperluan praktikal yang berbeza. Ketersediaan dan ciri produk diterangkan pada halaman setiap produk.","PAID APPLICATION":"APLIKASI BERBAYAR","INCLUDED WITH MYKALORI":"DISERTAKAN BERSAMA MYKALORI",
 "Food and calorie tracking with AI-assisted meal estimation and personal tracking tools.":"Penjejakan makanan dan kalori dengan anggaran hidangan berbantukan AI serta alat penjejakan peribadi.","A practical application for managing information and care records in multi-cat households.":"Aplikasi praktikal untuk mengurus maklumat dan rekod penjagaan bagi isi rumah yang mempunyai beberapa ekor kucing.","A digital application in the Teman Kasih Care product range.":"Aplikasi digital dalam rangkaian produk Teman Kasih Care.","A daily expense tracking application, included with MyKalori.":"Aplikasi penjejakan perbelanjaan harian yang disertakan bersama MyKalori.","An included companion application in the Teman Kasih Care product range.":"Aplikasi pendamping yang disertakan dalam rangkaian produk Teman Kasih Care.","View MyKalori →":"Lihat MyKalori →","Product information →":"Maklumat produk →",
 "Need assistance?":"Perlukan bantuan?","We provide customer support for our applications.":"Kami menyediakan sokongan pelanggan untuk aplikasi kami.","For product questions or technical assistance, contact our support team.":"Untuk pertanyaan produk atau bantuan teknikal, hubungi pasukan sokongan kami.","Explore":"Terokai","Legal & Support":"Perundangan & Sokongan","Frequently Asked Questions":"Soalan Lazim","Privacy Notice":"Notis Privasi","Terms & Conditions":"Terma & Syarat","Disclaimer":"Penafian",
 "Malaysian software company developing practical digital applications.":"Syarikat perisian Malaysia yang membangunkan aplikasi digital praktikal.","Malaysian-developed digital applications.":"Aplikasi digital yang dibangunkan di Malaysia.","A Malaysian software company developing practical digital applications.":"Sebuah syarikat perisian Malaysia yang membangunkan aplikasi digital praktikal.","Software built with local needs in mind.":"Perisian dibangunkan dengan mengambil kira keperluan tempatan.","Who we are":"Siapa kami","Our approach":"Pendekatan kami","Our identity":"Identiti kami",
 "We believe useful software should have a clear purpose. We aim to build applications that are understandable, accessible and relevant to the people who use them.":"Kami percaya perisian yang berguna perlu mempunyai tujuan yang jelas. Kami berusaha membina aplikasi yang mudah difahami, mudah diakses dan relevan kepada penggunanya.","Practicality: focus on real tasks and useful features.":"Praktikal: memberi tumpuan kepada tugasan sebenar dan ciri yang berguna.","Local context: develop with Malaysian users and everyday use in mind.":"Konteks tempatan: dibangunkan dengan mengambil kira pengguna Malaysia dan kegunaan harian.","Transparency: communicate pricing, product scope, limitations and support arrangements clearly.":"Ketelusan: menerangkan harga, skop produk, batasan dan aturan sokongan dengan jelas.","Continuous improvement: refine products based on testing and user feedback.":"Penambahbaikan berterusan: memperkemas produk berdasarkan ujian dan maklum balas pengguna.",
 "Frequently asked questions":"Soalan lazim","Find answers about our applications, purchases and customer support.":"Dapatkan jawapan tentang aplikasi, pembelian dan sokongan pelanggan.","Legal information":"Maklumat perundangan","General terms for accessing the Teman Kasih Care website and related digital applications.":"Terma umum untuk mengakses laman web Teman Kasih Care dan aplikasi digital berkaitan.","Important information about application outputs, AI-assisted features and the limits of general product information.":"Maklumat penting tentang hasil aplikasi, ciri berbantukan AI dan had maklumat produk umum.","DRAFT — REVIEW BEFORE PUBLICATION":"DRAF — SEMAKAN SEBELUM PENERBITAN","© 2026 Teman Kasih Care Services. All rights reserved.":"© 2026 Teman Kasih Care Services. Hak cipta terpelihara.",
 "Personal information submitted through the website is addressed in our":"Maklumat peribadi yang dihantar melalui laman web ini diterangkan dalam",
 "Please read it before submitting information.":"Sila baca notis tersebut sebelum menghantar maklumat.",
 "For questions about these terms, contact":"Jika anda mempunyai pertanyaan tentang terma ini, hubungi",
 "For questions about this disclaimer, contact":"Jika anda mempunyai pertanyaan tentang penafian ini, hubungi",
 "Teman Kasih Care Services":"Teman Kasih Care Services",
 "SSM Registration No. AS0517732-W":"No. Pendaftaran SSM: AS0517732-W",
 "Malaysia":"Malaysia",
 "Email:":"E-mel:"
 };
 const langButtons=[...document.querySelectorAll('.lang-option')];
 const originalText=new WeakMap();
 function setLanguage(lang){
   lang=lang==='ms'?'ms':'en';
   document.documentElement.lang=lang;
   document.body.classList.toggle('lang-ms',lang==='ms');
   langButtons.forEach(b=>{b.classList.toggle('active',b.dataset.lang===lang);b.setAttribute('aria-pressed',String(b.dataset.lang===lang));});
   document.querySelectorAll('[data-en][data-ms]').forEach(el=>{el.textContent=el.dataset[lang];});
   // Theme controls are buttons, so translate them explicitly (the text-node
   // translator intentionally skips buttons to avoid changing control labels).
   document.querySelectorAll('.theme-option[data-theme-choice]').forEach(button=>{
     button.textContent = lang === 'ms'
       ? (button.dataset.themeChoice === 'dark' ? 'Malam' : 'Siang')
       : (button.dataset.themeChoice === 'dark' ? 'Dark' : 'Day');
   });
   const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
   const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
   nodes.forEach(n=>{
     if(!n.parentElement.closest('script,style,textarea,input,select,option,button')){
       if(!originalText.has(n)) originalText.set(n,n.nodeValue);
       const original=originalText.get(n);const trimmed=original.trim();
       if(translations[trimmed]) n.nodeValue=original.replace(trimmed,lang==='ms'?translations[trimmed]:trimmed);
     }
   });
   try{localStorage.setItem('tkc-language',lang);}catch(e){}
 }
 langButtons.forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
 document.querySelectorAll('[data-theme-choice]').forEach(b=>b.addEventListener('click',()=>applyTheme(b.dataset.themeChoice)));
 function readCookie(name){const m=document.cookie.match(new RegExp('(?:^|; )'+name.replace(/[.*+?^${}()|[\\]\\]/g,'\\$&')+'=([^;]*)'));return m?decodeURIComponent(m[1]):null;}
 function writeSharedCookie(name,value){let cookie=name+'='+encodeURIComponent(value)+'; Path=/; Max-Age=31536000; SameSite=Lax';if(location.hostname==='temankasihcare.com'||location.hostname.endsWith('.temankasihcare.com'))cookie+='; Domain=.temankasihcare.com; Secure';document.cookie=cookie;}
 function applyTheme(theme){theme=theme==='dark'?'dark':'light';document.documentElement.setAttribute('data-theme',theme);document.body.setAttribute('data-theme',theme);document.querySelectorAll('.theme-option').forEach(b=>{b.classList.toggle('active',b.dataset.themeChoice===theme);b.setAttribute('aria-pressed',String(b.dataset.themeChoice===theme));});try{localStorage.setItem('tkc_site_theme',theme);}catch(e){}writeSharedCookie('tkc_site_theme',theme);}
 let savedLang='en',savedTheme='light';try{savedLang=localStorage.getItem('tkc-language')||'en';savedTheme=localStorage.getItem('tkc_site_theme')||'light';}catch(e){}
 const sharedTheme=readCookie('tkc_site_theme');applyTheme(sharedTheme||savedTheme);setLanguage(savedLang);
})();
if ('serviceWorker' in navigator) { window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {})); }
