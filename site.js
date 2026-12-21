/* Teman Kasih Care shared site behaviour. */
(function () {
  function initLegacySite() {
    try {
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
   lang=(lang==='ms'||lang==='bm')?'ms':'en';
   document.documentElement.lang=lang;
   document.body.classList.toggle('lang-ms',lang==='ms');
   langButtons.forEach(b=>{b.classList.toggle('active',b.dataset.lang===lang);b.setAttribute('aria-pressed',String(b.dataset.lang===lang));});
   document.querySelectorAll('[data-en]').forEach(el=>{
     const translated = lang === 'ms' ? (el.dataset.ms ?? el.dataset.bm) : el.dataset.en;
     if (translated !== undefined) el.textContent = translated;
   });
   document.querySelectorAll('[data-placeholder-en]').forEach(el=>{
     const translated = lang === 'ms' ? (el.dataset.placeholderMs ?? el.dataset.placeholderBm) : el.dataset.placeholderEn;
     if (translated !== undefined) el.placeholder = translated;
   });
   document.querySelectorAll('[data-title-en]').forEach(el=>{
     const translated = lang === 'ms' ? (el.dataset.titleMs ?? el.dataset.titleBm) : el.dataset.titleEn;
     if (translated !== undefined) el.title = translated;
   });
   document.dispatchEvent(new CustomEvent('tkc:languagechange',{detail:{language:lang}}));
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
     if(!n.parentElement.closest('script,style,textarea,input,select,option,button,[data-en]')){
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
    } catch (error) {
      console.error('[TKC site] Existing site initialisation failed:', error);
    }
  }


function initTKCSupportWidget() {
  try {
    if (!document.body) return;
    if (document.getElementById('tkcSupportLauncher') || document.getElementById('tkcSupportPanel')) return;

    const supportCopy = {
      en: {
        launch: 'Chat with us', title: 'TKC Support',
        welcome: 'Welcome to Teman Kasih Care Support. Select a topic below and I will show you the relevant instructions.',
        reset: 'Clear / Reset',
        topics: [
          { q: 'Activate Access Key', a: 'After purchasing from our Shopee store (TemanKasihCareServices), open the official activation link provided with your purchase in Safari on iPhone or Chrome on Android. Enter your unique TKC access key to activate access. Each access key can be used only once and is locked to the device used for activation.' },
          { q: 'Browser Lock Warning', a: 'Each TKC access key is strictly one-time-use and locks to the device used for activation. Activate it on the device you intend to use. Do not open the activation link inside Shopee’s in-app browser or in Private / Incognito mode. Use Safari on iPhone or Chrome on Android.' },
          { q: 'Add to Home Screen', a: 'iPhone (Safari): 1. Open the app link in Safari. 2. Tap Share, then Add to Home Screen.\n\nAndroid (Chrome): 1. Open the app link in Chrome. 2. Tap Menu (⋮), then Add to Home Screen or Install app if offered.' },
          { q: 'Didn’t Receive Email', a: 'Check your Spam or Junk folder for an email from support@temankasihcare.com. Also make sure you provided your email address in Shopee’s Message for Seller or Shopee Chat.' },
          { q: 'Contact Support', a: 'For further assistance, contact our support team. Our team replies within 3–4 working days.' }
        ]
      },
      ms: {
        launch: 'Bual dengan kami', title: 'Sokongan TKC',
        welcome: 'Selamat datang ke Sokongan Teman Kasih Care. Pilih topik di bawah untuk melihat panduan yang berkaitan.',
        reset: 'Mula Semula',
        topics: [
          { q: 'Cara aktifkan kunci akses', a: 'Selepas membuat pembelian di kedai Shopee kami (TemanKasihCareServices), buka pautan pengaktifan rasmi yang diberikan bersama pembelian menggunakan Safari pada iPhone atau Chrome pada Android. Masukkan kunci akses TKC unik anda untuk mengaktifkan akses. Setiap kunci akses hanya boleh digunakan sekali dan dikunci kepada peranti yang digunakan semasa pengaktifan.' },
          { q: 'Amaran browser', a: 'Setiap kunci akses TKC hanya boleh digunakan sekali dan dikunci kepada peranti yang digunakan semasa pengaktifan. Aktifkan pada peranti yang anda ingin gunakan. Jangan buka pautan pengaktifan melalui browser dalam aplikasi Shopee atau mod Private / Incognito. Gunakan Safari pada iPhone atau Chrome pada Android.' },
          { q: 'Simpan ke Home Screen', a: 'iPhone (Safari): 1. Buka pautan aplikasi dalam Safari. 2. Tekan Share, kemudian Add to Home Screen.\n\nAndroid (Chrome): 1. Buka pautan aplikasi dalam Chrome. 2. Tekan Menu (⋮), kemudian Add to Home Screen atau Install app jika pilihan itu tersedia.' },
          { q: 'Belum terima emel', a: 'Semak folder Spam atau Junk untuk emel daripada support@temankasihcare.com. Pastikan anda juga telah memberikan alamat emel anda melalui Message for Seller atau Shopee Chat.' },
          { q: 'Hubungi Sokongan', a: 'Untuk bantuan lanjut, hubungi pasukan sokongan kami. Pasukan kami akan membalas dalam tempoh 3–4 hari bekerja.' }
        ]
      }
    };

    const launcher = document.createElement('button');
    launcher.id = 'tkcSupportLauncher';
    launcher.type = 'button';
    launcher.className = 'tkc-chat-launcher';
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-controls', 'tkcSupportPanel');
    launcher.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-4-.98L3 21l1.98-5.5A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01"/></svg><span></span>';

    const panel = document.createElement('section');
    panel.id = 'tkcSupportPanel';
    panel.className = 'tkc-chat-panel';
    panel.setAttribute('aria-label', 'TKC Support');
    panel.setAttribute('aria-hidden', 'true');
    panel.innerHTML = '<div class="tkc-chat-header"><div class="tkc-chat-heading"></div><button class="tkc-chat-close" type="button" aria-label="Close support chat">×</button></div><div class="tkc-chat-body"><div class="tkc-chat-messages" aria-live="polite" aria-relevant="additions"></div><div class="tkc-chat-topics"></div><div class="tkc-chat-footer"><button class="tkc-chat-reset" type="button"></button></div></div>';

    // Append directly to body so the fixed controls are not nested in page sections/cards.
    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    const messages = panel.querySelector('.tkc-chat-messages');
    const topics = panel.querySelector('.tkc-chat-topics');

    function currentLang() {
      return document.documentElement.lang === 'ms' ? 'ms' : 'en';
    }
    function addBubble(text, kind) {
      const bubble = document.createElement('div');
      bubble.className = 'tkc-chat-bubble ' + kind;
      bubble.textContent = text;
      messages.appendChild(bubble);
      const body = panel.querySelector('.tkc-chat-body');
      body.scrollTop = body.scrollHeight;
    }
    function render() {
      const lang = currentLang();
      const copy = supportCopy[lang];
      launcher.querySelector('span').textContent = copy.launch;
      panel.querySelector('.tkc-chat-heading').textContent = copy.title;
      panel.querySelector('.tkc-chat-reset').textContent = copy.reset;
      panel.querySelector('.tkc-chat-close').setAttribute('aria-label', lang === 'ms' ? 'Tutup sembang sokongan' : 'Close support chat');
      topics.replaceChildren();
      copy.topics.forEach((topic, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'tkc-chat-topic';
        const label = document.createElement('span');
        label.textContent = topic.q;
        const arrow = document.createElement('span');
        arrow.textContent = '›';
        button.append(label, arrow);
        button.addEventListener('click', () => {
          addBubble(topic.q, 'user');
          addBubble(topic.a, 'bot');
          if (index === 4) {
            const link = document.createElement('a');
            link.className = 'tkc-chat-contact';
            link.href = 'contact.html';
            link.textContent = lang === 'ms' ? 'Hubungi Kami' : 'Contact Us';
            messages.appendChild(link);
          }
        });
        topics.appendChild(button);
      });
    }
    function reset() {
      messages.replaceChildren();
      addBubble(supportCopy[currentLang()].welcome, 'bot');
    }
    function open() {
      render();
      if (!messages.childElementCount) reset();
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      launcher.setAttribute('aria-expanded', 'true');
      panel.querySelector('.tkc-chat-close').focus();
    }
    function close() {
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      launcher.setAttribute('aria-expanded', 'false');
      launcher.focus();
    }

    // Draggable launcher: persist only the snapped edge and vertical top coordinate.
    const POSITION_KEY = 'tkc_support_launcher_position_v3';
    const EDGE_PADDING = 12;
    const TOP_CLEARANCE = 76;
    const BOTTOM_CLEARANCE = 20;
    const EDGE_OFFSET = 16;
    const DRAG_THRESHOLD = 8;
    let dragState = null;
    let suppressNextClick = false;
    let suppressClickTimer = null;

    function visibleViewport() {
      const vv = window.visualViewport;
      return {
        left: vv ? vv.offsetLeft : 0,
        top: vv ? vv.offsetTop : 0,
        width: vv ? vv.width : window.innerWidth,
        height: vv ? vv.height : window.innerHeight
      };
    }
    function clamp(value, min, max) {
      return Math.min(Math.max(value, min), Math.max(min, max));
    }
    function launcherBounds() {
      const rect = launcher.getBoundingClientRect();
      const view = visibleViewport();
      return {
        rect, view,
        minX: view.left + EDGE_PADDING,
        maxX: Math.max(view.left + EDGE_PADDING, view.left + view.width - rect.width - EDGE_PADDING),
        minY: view.top + TOP_CLEARANCE,
        maxY: Math.max(view.top + TOP_CLEARANCE, view.top + view.height - rect.height - BOTTOM_CLEARANCE)
      };
    }
    function setEdgePosition(side, top, animate) {
      const bounds = launcherBounds();
      const safeTop = clamp(top, bounds.minY, bounds.maxY);
      launcher.classList.add('is-positioned');
      launcher.classList.remove('is-dragging');
      launcher.style.setProperty('position', 'fixed', 'important');
      launcher.style.setProperty('top', safeTop + 'px', 'important');
      launcher.style.setProperty('bottom', 'auto', 'important');
      if (side === 'right') {
        launcher.style.setProperty('right', EDGE_OFFSET + 'px', 'important');
        launcher.style.setProperty('left', 'auto', 'important');
      } else {
        launcher.style.setProperty('left', EDGE_OFFSET + 'px', 'important');
        launcher.style.setProperty('right', 'auto', 'important');
      }
      launcher.classList.toggle('is-snapping', !!animate);
      return safeTop;
    }
    function savePosition(side, top) {
      const saved = { side, top: Math.round(top) };
      try { localStorage.setItem(POSITION_KEY, JSON.stringify(saved)); } catch (error) {}
    }
    function restorePosition() {
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem(POSITION_KEY) || 'null'); } catch (error) {}
      if (!saved || !['left', 'right'].includes(saved.side) || !Number.isFinite(saved.top)) {
        // Keep the default right-side CSS placement when no valid preference exists.
        launcher.classList.remove('is-positioned');
        launcher.style.removeProperty('left');
        launcher.style.removeProperty('top');
        launcher.style.removeProperty('right');
        launcher.style.removeProperty('bottom');
        return;
      }
      const top = setEdgePosition(saved.side, saved.top, false);
      // Persist the clamped top so later page loads start from a valid position.
      savePosition(saved.side, top);
    }
    function dragStart(clientX, clientY, pointerId, inputType) {
      if (panel.classList.contains('is-open') || dragState) return;
      const rect = launcher.getBoundingClientRect();
      dragState = {
        startX: clientX, startY: clientY,
        originX: rect.left, originY: rect.top,
        pointerId, inputType, moved: false
      };
    }
    function dragMove(clientX, clientY, event) {
      if (!dragState) return;
      const dx = clientX - dragState.startX;
      const dy = clientY - dragState.startY;
      if (!dragState.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      if (!dragState.moved) {
        dragState.moved = true;
        launcher.classList.add('is-dragging', 'is-positioned');
      }
      if (event && event.cancelable) event.preventDefault();
      const bounds = launcherBounds();
      const x = clamp(dragState.originX + dx, bounds.minX, bounds.maxX);
      const y = clamp(dragState.originY + dy, bounds.minY, bounds.maxY);
      // During the drag only, use viewport coordinates. Release always switches to an edge anchor.
      launcher.style.setProperty('left', x + 'px', 'important');
      launcher.style.setProperty('right', 'auto', 'important');
      launcher.style.setProperty('top', y + 'px', 'important');
      launcher.style.setProperty('bottom', 'auto', 'important');
    }
    function dragEnd() {
      if (!dragState) return;
      const finished = dragState;
      dragState = null;
      if (!finished.moved) return;
      const bounds = launcherBounds();
      const rect = launcher.getBoundingClientRect();
      const side = (rect.left + rect.width / 2) < (bounds.view.left + bounds.view.width / 2) ? 'left' : 'right';
      const top = setEdgePosition(side, rect.top, true);
      savePosition(side, top);
      suppressNextClick = true;
      if (suppressClickTimer) clearTimeout(suppressClickTimer);
      suppressClickTimer = setTimeout(() => { suppressNextClick = false; }, 450);
    }

    if (typeof window.PointerEvent === 'function') {
      launcher.addEventListener('pointerdown', event => {
        if (event.button !== undefined && event.button !== 0) return;
        dragStart(event.clientX, event.clientY, event.pointerId, 'pointer');
        if (dragState) { try { launcher.setPointerCapture(event.pointerId); } catch (error) {} }
      });
      window.addEventListener('pointermove', event => {
        if (dragState && dragState.inputType === 'pointer' && dragState.pointerId === event.pointerId) dragMove(event.clientX, event.clientY, event);
      }, { passive: false });
      window.addEventListener('pointerup', event => {
        if (dragState && dragState.inputType === 'pointer' && dragState.pointerId === event.pointerId) dragEnd();
      });
      window.addEventListener('pointercancel', event => {
        if (dragState && dragState.inputType === 'pointer' && dragState.pointerId === event.pointerId) dragEnd();
      });
    } else {
      launcher.addEventListener('touchstart', event => {
        if (event.touches.length !== 1) return;
        const touch = event.touches[0];
        dragStart(touch.clientX, touch.clientY, touch.identifier, 'touch');
      }, { passive: true });
      window.addEventListener('touchmove', event => {
        if (!dragState || dragState.inputType !== 'touch' || event.touches.length !== 1) return;
        const touch = event.touches[0];
        dragMove(touch.clientX, touch.clientY, event);
      }, { passive: false });
      window.addEventListener('touchend', () => { if (dragState && dragState.inputType === 'touch') dragEnd(); }, { passive: true });
      window.addEventListener('touchcancel', () => { if (dragState && dragState.inputType === 'touch') dragEnd(); }, { passive: true });
      launcher.addEventListener('mousedown', event => { if (event.button === 0) dragStart(event.clientX, event.clientY, null, 'mouse'); });
      window.addEventListener('mousemove', event => { if (dragState && dragState.inputType === 'mouse') dragMove(event.clientX, event.clientY, event); });
      window.addEventListener('mouseup', () => { if (dragState && dragState.inputType === 'mouse') dragEnd(); });
    }

    launcher.addEventListener('click', event => {
      if (suppressNextClick) {
        suppressNextClick = false;
        if (suppressClickTimer) clearTimeout(suppressClickTimer);
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      panel.classList.contains('is-open') ? close() : open();
    });

    // Restore the saved edge and relative vertical position on every page load.
    restorePosition();
    let viewportRefreshQueued = false;
    function refreshForViewportChange() {
      if (viewportRefreshQueued || dragState) return;
      viewportRefreshQueued = true;
      requestAnimationFrame(() => {
        viewportRefreshQueued = false;
        if (savedPosition) restorePosition();
      });
    }
    // Mobile browser chrome changes the visual viewport while scrolling. Reposition;
    // do not clear the saved position or hide the launcher.
    window.addEventListener('resize', refreshForViewportChange, { passive: true });
    window.addEventListener('orientationchange', refreshForViewportChange, { passive: true });
    if (window.visualViewport) window.visualViewport.addEventListener('resize', refreshForViewportChange, { passive: true });

    panel.querySelector('.tkc-chat-close').addEventListener('click', close);
    panel.querySelector('.tkc-chat-reset').addEventListener('click', reset);

    // Observe the existing language system so the widget follows saved or changed language.
    if (typeof MutationObserver !== 'undefined') {
      const languageObserver = new MutationObserver(function () {
        render();
        if (messages.childElementCount) reset();
      });
      languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }

    render();
    launcher.dataset.widgetReady = 'true';
  } catch (error) {
    // A support-widget failure must not break the rest of the website.
    console.error('[TKC support widget] Initialization failed:', error);
  }
}

  function startTKCSite() {
    // Start the widget first and independently from the legacy language/theme code.
    initTKCSupportWidget();
    initLegacySite();
    // Re-render after the legacy code has applied the saved language.
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startTKCSite, { once: true });
  } else {
    startTKCSite();
  }
})();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('./sw.js').catch(function (error) {
      console.warn('[TKC site] Service worker registration failed:', error);
    });
  });
}
