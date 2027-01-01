/* ============================================================
   POSHMASTER SITE MENU
   Change the order of the top menu or the Quick menu by moving
   whole lines up or down. Every line ends with a comma, so a
   moved line never breaks anything. Keep the quotes around every
   word. Save the file and refresh the page.
   "label" is the text people see. "link" is the page it opens.
   ============================================================ */
window.PM_MENU = {
  "menu": [
    {"label": "Home", "link": "index.html"},
    {"label": "Employees", "link": "employees.html"},
    {"label": "IC Members", "link": "ic-members.html"},
    {"label": "External Members", "link": "external-members.html"},
    {"label": "Novera®", "link": "novera.html"},
    {"label": "Pricing", "link": "pricing.html"},
  ],

  "quickMenu": {
    "title": "Quick menu",
    "links": [
      {"label": "I train employees", "link": "employees.html"},
      {"label": "I am on the Internal Committee", "link": "ic-members.html"},
      {"label": "I am, or want to be, an External Member", "link": "external-members.html"},
      {"label": "Meet Novera®, the AI POSH Coach", "link": "novera.html"},
      {"label": "See all prices", "link": "pricing.html"},
    ],
    "buttons": [
      {"label": "Book a 20-minute call", "link": "employees.html#book-call", "style": "gold"},
      {"label": "Enquire", "link": "index.html#enquire", "style": "line"},
    ]
  }
};

/* ============================================================
   GO-LIVE SETTINGS  (fill these in once; every page uses them)
   Paste each link between the quotes. Leave "" if you do not have it yet.
   - pay: the payment-page link for each course plan (Razorpay, Cashfree,
     PayU, Instamojo etc.). While a link is empty, the Enroll button opens
     the enquiry form for that plan, so no click is ever dead.
   - formEndpoint: the web address that receives every enquiry form
     (Google Apps Script web app, Formspree, Web3Forms or your CRM).
   - bookingUrl: the calendar link for "Book a call" (Calendly, Zoho, Google).
   - whatsapp: number with country code and no plus or spaces, e.g. 919876543210.
   - email / phone: shown in the strip above the menu and in the footer.
   - ga4 / gtm: Google Analytics 4 id (G-XXXXXXXXXX) or Tag Manager id (GTM-XXXXXXX).
   ============================================================ */
window.PM_SITE = {
  "pay": {
    "ic_basic": "",
    "ic_ai": "",
    "em_basic": "",
    "em_ai": "",
    "combo_basic": "",
    "combo_ai": "",
    "combopro_basic": "",
    "combopro_ai": ""
  },
  "formEndpoint": "https://script.google.com/macros/s/AKfycbwF_BLnzU_oeq6oUxP7GchA0MfqpGLq_6J_jbCvoCpz177_BVXopYPnHkf0vkpOfaMb/exec",
  "bookingUrl": "",
  "whatsapp": "",
  "email": "info@poshmaster.ai",
  "phone": "+91-93448-20226",
  "ga4": "",
  "adsId": "AW-18551863814",
  "adsLabel": "5CeoCPm2xLAdEIb0m45F",
  "gtm": ""
};

/* ---- engine below: no need to edit ---- */
(function(){
  var v;
  try{Object.defineProperty(window,'PM_CONFIG',{configurable:true,get:function(){return v},set:function(o){
    o=o||{};var S=window.PM_SITE||{};
    ['formEndpoint','bookingUrl','whatsapp'].forEach(function(k){if(S[k])o[k]=S[k]});
    var p={},k;for(k in (o.pay||{}))p[k]=o.pay[k];for(k in (S.pay||{}))if(S.pay[k])p[k]=S.pay[k];o.pay=p;v=o}})}catch(e){}
  var f=window.fetch;
  /* Google Apps Script form receiver: send as plain text, read the answer, and fail honestly.
     A lead_id is added so a repeat send of the same enquiry is saved only once. */
  function gas(u,o){
    var body=o.body;
    try{var d=JSON.parse(body);if(!d.lead_id){d.lead_id=Date.now().toString(36)+Math.random().toString(36).slice(2,8)}body=JSON.stringify(d)}catch(e){}
    var base={method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:body};
    return f(u,Object.assign({redirect:'follow'},base)).then(function(r){
      return r.json().then(function(j){if(j&&j.ok){lead();return j}throw new Error('rejected')});
    },function(){
      /* the browser would not let us read the answer: send once more without reading it */
      return f(u,Object.assign({mode:'no-cors'},base)).then(function(){lead();return{ok:true,opaque:true}});
    });
  }
  if(f)window.fetch=function(u,o){try{if(/script\.google(usercontent)?\.com/.test(String(u))&&o){return gas(u,o)}}catch(e){}return f.call(this,u,o)};
  var S=window.PM_SITE||{};
  window.dataLayer=window.dataLayer||[];
  function ld(src){var s=document.createElement('script');s.async=true;s.src=src;document.head.appendChild(s)}
  if(S.gtm){window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});ld('https://www.googletagmanager.com/gtm.js?id='+encodeURIComponent(S.gtm))}
  /* Google Analytics and Google Ads run only on the real domain, so demo visits and tests are not counted */
  var live=/(^|\.)poshmaster\.ai$/.test(location.hostname);
  if(live&&(S.ga4||S.adsId)){window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());
    if(S.ga4)window.gtag('config',S.ga4);if(S.adsId)window.gtag('config',S.adsId);
    ld('https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(S.ga4||S.adsId))}
  /* called only after an enquiry was really sent */
  function lead(){try{if(!live||!window.gtag)return;if(S.ga4)window.gtag('event','generate_lead',{send_to:S.ga4});
    if(S.adsId&&S.adsLabel)window.gtag('event','conversion',{send_to:S.adsId+'/'+S.adsLabel,value:1,currency:'INR'})}catch(e){}}
})();

/* ---- phone menu: hamburger button and full-width panel (phones and small tablets) ----
   It reads the same menu list at the top of this file, so reordering the menu changes it too. */
(function(){
  var css='.pm .pm-hb,.pm .pm-mm{display:none}'
  +'@media (max-width:900px){'
  +'html{-webkit-text-size-adjust:100%;text-size-adjust:100%}'
  +'.pm .pm-hb{display:inline-flex;flex-direction:column;justify-content:center;align-items:center;gap:5px;width:44px;height:44px;padding:0;margin-left:10px;border-radius:12px;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.08);cursor:pointer;flex:none;-webkit-tap-highlight-color:transparent}'
  +'.pm .pm-hb span{display:block;width:20px;height:2.5px;border-radius:2px;background:#fff;transition:transform .22s cubic-bezier(.23,1,.32,1),opacity .15s}'
  +'.pm .pm-hb[aria-expanded="true"] span:nth-child(1){transform:translateY(7.5px) rotate(45deg)}'
  +'.pm .pm-hb[aria-expanded="true"] span:nth-child(2){opacity:0}'
  +'.pm .pm-hb[aria-expanded="true"] span:nth-child(3){transform:translateY(-7.5px) rotate(-45deg)}'
  +'.pm .pm-hb:focus-visible{outline:3px solid #FFCB2E;outline-offset:2px}'
  +'.pm .pm-mm{display:block;position:fixed;left:0;right:0;z-index:58;background:#1A0848;border-top:1px solid rgba(255,255,255,.14);box-shadow:0 26px 44px rgba(10,2,30,.5);padding:6px 18px 14px;overflow-y:auto;opacity:0;visibility:hidden;transform:translateY(-8px);transition:opacity .2s ease,transform .22s cubic-bezier(.23,1,.32,1),visibility 0s linear .22s}'
  +'.pm .pm-mm.open{opacity:1;visibility:visible;transform:none;transition-delay:0s}'
  +'.pm .pm-mm a{display:flex;align-items:center;justify-content:space-between;min-height:54px;padding:0 4px;color:#E6DCFF;font:700 17.5px/1.2 Inter,"Segoe UI",Roboto,Arial,sans-serif;text-decoration:none;border-bottom:1px solid rgba(255,255,255,.09);-webkit-tap-highlight-color:transparent}'
  +'.pm .pm-mm a:last-child{border-bottom:0}'
  +'.pm .pm-mm a::after{content:"\\203A";font-size:24px;font-weight:400;color:#FFCB2E;opacity:.8}'
  +'.pm .pm-mm a[aria-current="page"]{color:#FFCB2E}'
  +'.pm .pm-mm a:active{background:rgba(255,255,255,.06)}'
  +'html,body,.pm{overflow-x:clip}'
  +'/* pm-small-text */.pm small,.pm .sbn,.pm .sinc,.pm .ploc span,.pm .rrl,.pm .vfree,.pm .pfree,.pm .dummy,.pm .free,.pm .nvl{font-size:12px!important}'
  +'.pm .pm-mm sup{font-size:.6em}'
  +'.pm .pm-mm .pm-mm-b{display:flex;flex-direction:column;gap:10px;padding:14px 0 4px}'
  +'.pm .pm-mm .pm-mm-b a{justify-content:center;min-height:50px;border:0;border-radius:999px;font-size:16.5px}'
  +'.pm .pm-mm .pm-mm-b a::after{content:none}'
  +'.pm .pm-mm .pm-mm-b a.gold{background:linear-gradient(180deg,#FFE36A,#FFCB2E 55%,#F2AE00);color:#1E0B47}'
  +'.pm .pm-mm .pm-mm-b a.line{border:1.5px solid rgba(255,255,255,.55);color:#fff}'
  +'.pm .brand{flex:none}'
  +'.pm .hdr .hact .btn-ghost{display:none}'
  +'.pm .bar .act .btn,.pm .hdr .hact .btn{padding:10px 16px!important;font-size:14px!important;white-space:nowrap}'
  +'.pm .ctop .cw{height:44px}'
  +'.pm .ctop a{padding:13px 0}'
  +'.pm footer.gfoot a{display:inline-block;padding:9px 0}'
  +'.pm input[type="checkbox"]{width:22px;height:22px}'
  +'}';
  function init(){
    var M=window.PM_MENU,root=document.querySelector('.pm'),hdr=document.querySelector('.pm .bar .wrap,.pm .hdr .hrow');
    if(!M||!M.menu||!root||!hdr)return;
    var st=document.createElement('style');st.id='pm-mobile-shared';st.textContent=css;document.head.appendChild(st);
    var here=(location.pathname.split('/').pop()||'index.html');
    function esc(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML}
    var btn=document.createElement('button');btn.type='button';btn.className='pm-hb';btn.setAttribute('aria-label','Open menu');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','pm-mm');btn.innerHTML='<span></span><span></span><span></span>';
    var nav=document.createElement('nav');nav.className='pm-mm';nav.id='pm-mm';nav.setAttribute('aria-label','Site menu');
    nav.innerHTML=M.menu.map(function(i){return '<a href="'+i.link+'"'+(i.link===here?' aria-current="page"':'')+'><span>'+esc(i.label).replace('®','<sup>&reg;</sup>')+'</span></a>'}).join('');
    /* the two quick buttons, unless this page already shows them in its own bottom bar */
    var qb=((M.quickMenu||{}).buttons||[]).filter(function(b){return (b.link.split('#')[0]||here)!==here});
    if(qb.length)nav.innerHTML+='<div class="pm-mm-b">'+qb.map(function(b){return '<a class="'+(b.style==='gold'?'gold':'line')+'" href="'+b.link+'">'+esc(b.label)+'</a>'}).join('')+'</div>';
    hdr.appendChild(btn);root.appendChild(nav);
    function place(){var h=hdr.closest('header,.bar')||hdr,b=h.getBoundingClientRect().bottom;nav.style.top=Math.max(0,Math.round(b))+'px';nav.style.maxHeight='calc(100vh - '+Math.round(b)+'px - 84px)'}
    function set(o){if(o)place();nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'Close menu':'Open menu')}
    btn.addEventListener('click',function(e){e.stopPropagation();set(!nav.classList.contains('open'))});
    nav.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
    document.addEventListener('click',function(e){if(nav.classList.contains('open')&&!nav.contains(e.target))set(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
    window.addEventListener('resize',function(){if(window.innerWidth>900)set(false)});
    window.addEventListener('scroll',function(){if(nav.classList.contains('open'))place()},{passive:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* ---- enquiry forms: "Sending..." state and an honest message when sending fails ---- */
(function(){
  function sbtn(form){return form.querySelector('button[type="submit"],button:not([type]),input[type="submit"]')}
  window.pmFormFail=function(form){
    try{
      var b=sbtn(form);if(b){b.disabled=false;if(b.getAttribute('data-pm-label')){b.textContent=b.getAttribute('data-pm-label')}}
      var S=window.PM_SITE||{},box=form.querySelector('.pm-err');
      if(!box){box=document.createElement('div');box.className='pm-err';box.setAttribute('role','alert');
        box.style.cssText='margin:14px 0 0;padding:12px 14px;border-radius:12px;background:#FFF1F1;border:1.5px solid #E5A3A3;color:#7A1010;font:600 14.5px/1.45 Inter,"Segoe UI",Roboto,Arial,sans-serif';
        var fl=form.querySelector('.fields')||form;fl.appendChild(box)}
      box.innerHTML='We could not send your details. Please try again, or call <a href="tel:'+(S.phone||'').replace(/[^+\d]/g,'')+'" style="color:inherit;text-decoration:underline">'+(S.phone||'')+'</a> or email <a href="mailto:'+(S.email||'')+'" style="color:inherit;text-decoration:underline">'+(S.email||'')+'</a>.';
      box.style.display='block';
    }catch(e){}
  };
  function init(){
    document.querySelectorAll('.pm form.lead').forEach(function(form){
      form.addEventListener('submit',function(){
        var hp=form.querySelector('.hp input');if(hp&&hp.value)return;
        if(form.checkValidity&&!form.checkValidity())return;
        var old=form.querySelector('.pm-err');if(old)old.style.display='none';
        var b=sbtn(form);if(b&&!b.disabled){b.setAttribute('data-pm-label',b.textContent);b.disabled=true;b.textContent='Sending\u2026'}
      },true); /* capture: runs before the page's own handler, so a quick failure can reset the button */
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* ---- "When should we call you?" : date and time choice on the enquiry and call forms ----
   The two choices are joined into "preferred_time", which goes to the Google Sheet and the alert email. */
(function(){
  var SLOTS=[7,8,9,10,11,12,13,14,15,16,17,18,19];               /* starting hour, India time; each slot is one hour */
  function two(n){return (n<10?'0':'')+n}
  function h12(h){return ((h+11)%12+1)+(h<12?' am':' pm')}
  function india(){return new Date(Date.now()+330*60000)} /* read with getUTC... */
  function init(){
    var st=document.createElement('style');
    st.textContent='.pm .pm-when input,.pm .pm-when select{display:block;width:100%;box-sizing:border-box;min-height:44px;margin-top:6px;font:inherit;font-size:16px}'
      +((window.PM_SITE||{}).bookingUrl?'':'.pm form.lead .ok a.book{display:none!important}');
    document.head.appendChild(st);
    [].slice.call(document.querySelectorAll('form.lead')).forEach(function(form){
      var d=form.querySelector('.pm-date'),t=form.querySelector('.pm-time'),out=form.querySelector('.pm-pt');
      if(!d||!t||!out)return;
      var now=india(),today=now.getUTCFullYear()+'-'+two(now.getUTCMonth()+1)+'-'+two(now.getUTCDate());
      d.min=today;
      var like=form.querySelector('input[name="name"]');if(like){d.className+=' '+like.className;t.className+=' '+like.className}
      function fill(){
        var keep=t.value,hr=india().getUTCHours();
        t.options.length=1;
        SLOTS.forEach(function(h){if(d.value===today&&h<=hr)return;var x=h12(h)+' to '+h12(h+1);t.add(new Option(x,x))});
        t.value=keep;if(t.selectedIndex<0)t.selectedIndex=0;
      }
      function join(){
        var sunday=d.value&&new Date(d.value+'T00:00:00Z').getUTCDay()===0;
        d.setCustomValidity(sunday?'Please choose a day from Monday to Saturday.':'');
        var day=d.value?new Date(d.value+'T00:00:00Z').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}):'';
        out.value=[day,t.value].filter(Boolean).join(', ');
        if(sunday)d.reportValidity();
      }
      d.addEventListener('change',function(){fill();join()});t.addEventListener('change',join);
      fill();
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
