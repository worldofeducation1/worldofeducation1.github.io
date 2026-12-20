/* WORLD OF EDUCATION - Faith choice (Christian / Muslim) + Muslim prayer-time helper.
   Christian: the Islam card is hidden. Muslim: everything, plus a prayer reminder that rings, pauses the game until "Done praying",
   and (if allowed) shows how to turn on the phone's own Focus mode so social media is paused. A website cannot close other apps itself. */
(function(){"use strict";try{
if(window.__faith33)return;window.__faith33=1;
var app=document.getElementById("app");if(!app)return;
function t(e,a){try{return T(e,a)}catch(x){return e}}
var NAMES=[["Fajr","الفجر"],["Dhuhr","الظهر"],["Asr","العصر"],["Maghrib","المغرب"],["Isha","العشاء"]];
function P(){if(!S.prayer)S.prayer={on:false,social:false,asked:false,times:null,lat:null,lon:null,day:"",fired:{d:"",l:[]}};return S.prayer}
function today(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function pn(i){return t(NAMES[i][0],NAMES[i][1])}
function show(h){try{clearTimer()}catch(e){}document.documentElement.dir=(typeof LANG!=="undefined"&&LANG==="ar")?"rtl":"ltr";app.innerHTML=h}

/* ---------- 1. Christian or Muslim ---------- */
window.faithPick=function(){
  show('<div class="logo">'+t("WORLD OF EDUCATION","عالم التعليم")+'</div><div class="sub">'+t("Please choose","الرجاء الاختيار")+'</div>'+
  '<div class="langs"><button class="lang en" onclick="faithSet(\'christian\')">✝️ '+t("Christian","مسيحي")+'</button>'+
  '<button class="lang ar" onclick="faithSet(\'muslim\')">☪️ '+t("Muslim","مسلم")+'</button></div>'+
  (S.faith?'<div class="center"><button class="btn alt" onclick="home()">'+t("Back","رجوع")+'</button></div>':""));
};
window.faithSet=function(f){S.faith=f;save();if(f==="muslim"&&!P().asked)prayerAsk();else home()};

/* ---------- 2. Muslim: permission questions ---------- */
window.prayerAsk=function(){
  P().asked=true;save();
  show('<h1 class="center">🕌 '+t("Prayer time helper","مساعد وقت الصلاة")+'</h1><div class="card"><p>'+
  t("Do you allow World of Education to remind you when prayer starts? When it is time, the game will <b>ring</b> and show a full screen that <b>pauses the game</b> until you press <b>Done praying</b>.",
    "هل تسمح لـ عالم التعليم أن يذكّرك عند بداية الصلاة؟ عند حلول الوقت سيُصدر اللعبة <b>رنيناً</b> وتظهر شاشة كاملة <b>توقف اللعبة</b> حتى تضغط <b>انتهيت من الصلاة</b>.")+
  '</p><p><small>'+t("It only works while the game page is open in your browser.","يعمل فقط عندما تكون صفحة اللعبة مفتوحة في المتصفح.")+'</small></p></div>'+
  '<div class="center"><button class="btn green" onclick="prayerYes()">✅ '+t("Yes, remind me","نعم، ذكّرني")+'</button> <button class="btn red" onclick="prayerNo()">❌ '+t("No, thanks","لا، شكراً")+'</button></div>');
};
window.prayerNo=function(){P().on=false;P().social=false;save();home()};
window.prayerYes=function(){
  P().on=true;save();
  try{if(window.Notification&&Notification.permission==="default")Notification.requestPermission()}catch(e){}
  show('<h1 class="center">📵 '+t("Social media during prayer","وسائل التواصل أثناء الصلاة")+'</h1><div class="card"><p>'+
  t("Do you give permission to help you pause your social media while you pray?","هل تسمح بمساعدتك على إيقاف وسائل التواصل أثناء الصلاة؟")+
  '</p><p><b>'+t("Honest note:","ملاحظة صريحة:")+'</b> '+
  t("a website cannot close other apps or look into your social media. If you say yes, I will show you how to set your phone's own <b>Focus mode</b>, which pauses those apps during prayer. When you press <b>Done praying</b>, I will remind you to turn it off. If you say no, nothing is touched.",
    "الموقع لا يستطيع إغلاق التطبيقات أو الوصول إلى حساباتك. إذا قلت نعم سأريك كيف تضبط <b>وضع التركيز</b> في هاتفك وهو يوقف تلك التطبيقات أثناء الصلاة. عندما تضغط <b>انتهيت من الصلاة</b> سأذكّرك بإيقافه. وإذا قلت لا فلن يُلمس شيء.")+
  '</p></div><div class="center"><button class="btn green" onclick="prayerSocial(true)">✅ '+t("Yes, show me","نعم، أرني")+'</button> <button class="btn red" onclick="prayerSocial(false)">❌ '+t("No","لا")+'</button></div>');
};
window.prayerSocial=function(y){P().social=!!y;save();if(y)focusHelp(true);else prayerTimes()};
window.focusHelp=function(next){
  show('<h1 class="center">📵 '+t("Set up Focus mode","ضبط وضع التركيز")+'</h1><div class="card"><p><b>'+t("Samsung / Android","سامسونغ / أندرويد")+'</b><br>'+
  t("Settings → Digital Wellbeing and parental controls → Focus mode → choose the social media apps → press <b>Turn on now</b> when you pray, or set a schedule for prayer times.",
    "الإعدادات ← الرفاهية الرقمية والرقابة الأبوية ← وضع التركيز ← اختر تطبيقات التواصل ← اضغط <b>تشغيل الآن</b> عند الصلاة أو اضبط جدولاً لأوقات الصلاة.")+
  '</p><p><b>iPhone / iPad</b><br>'+
  t("Settings → Focus → + → Custom, name it Prayer → Apps → silence the social media apps → turn it on when you pray.",
    "الإعدادات ← التركيز ← + ← مخصص، سمّه صلاة ← التطبيقات ← أسكت تطبيقات التواصل ← شغّله عند الصلاة.")+
  '</p><p><small>'+t("A parent can help set this up.","يمكن لولي الأمر مساعدتك في الضبط.")+'</small></p></div>'+
  '<div class="center"><button class="btn" onclick="'+(next?"prayerTimes()":"prayerMenu()")+'">'+t("Continue","متابعة")+'</button></div>');
};

/* ---------- 3. Prayer times ---------- */
function fmt(s){var m=/(\d{1,2}):(\d{2})/.exec(s||"");return m?(m[1].length<2?"0":"")+m[1]+":"+m[2]:""}
function fetchTimes(lat,lon,cb){
  try{fetch("https://api.aladhan.com/v1/timings?latitude="+lat+"&longitude="+lon).then(function(r){return r.json()}).then(function(j){
    var m=j&&j.data&&j.data.timings;if(!m)return cb(false);
    var a=["Fajr","Dhuhr","Asr","Maghrib","Isha"].map(function(k){return fmt(m[k])});
    if(a.some(function(x){return!x}))return cb(false);
    P().times=a;P().lat=lat;P().lon=lon;P().day=today();save();cb(true)}).catch(function(){cb(false)})}catch(e){cb(false)}
}
window.prayerTimes=function(){
  show('<h1 class="center">🕓 '+t("Prayer times","أوقات الصلاة")+'</h1><div class="card"><p>'+
  t("I need today's prayer times. I can find them from your location (your phone will ask permission; a parent should allow it), or you can type them yourself.","أحتاج أوقات صلاة اليوم. يمكنني إيجادها من موقعك (سيطلب هاتفك الإذن، ويفضل أن يوافق ولي الأمر) أو يمكنك كتابتها بنفسك.")+
  '</p><p id="prmsg"></p></div><div class="center"><button class="btn green" onclick="prayerLocate()">📍 '+t("Use my location","استخدم موقعي")+'</button> <button class="btn alt" onclick="prayerManual()">⌨️ '+t("Type the times","اكتب الأوقات")+'</button> <button class="btn" onclick="home()">'+t("Later","لاحقاً")+'</button></div>');
};
window.prayerLocate=function(){
  var m=document.getElementById("prmsg");function say(x){if(m)m.textContent=x}
  if(!navigator.geolocation){say(t("This phone cannot give a location. Please type the times.","هذا الهاتف لا يعطي الموقع. اكتب الأوقات."));return}
  say(t("Finding your location…","جارٍ تحديد موقعك…"));
  navigator.geolocation.getCurrentPosition(function(p){
    fetchTimes(Math.round(p.coords.latitude*100)/100,Math.round(p.coords.longitude*100)/100,function(ok){
      if(ok)prayerMenu();else say(t("Could not get the times (internet?). Please type them.","تعذّر جلب الأوقات (الإنترنت؟). اكتبها بنفسك."))})
  },function(){say(t("Location was not allowed. Please type the times.","لم يُسمح بالموقع. اكتب الأوقات."))},{timeout:15000});
};
window.prayerManual=function(){
  var cur=P().times||["05:00","12:00","15:30","18:00","19:30"];
  show('<h1 class="center">⌨️ '+t("Type the prayer times","اكتب أوقات الصلاة")+'</h1><div class="card">'+NAMES.map(function(n,i){return'<p><b>'+pn(i)+'</b> <input type="time" id="prt'+i+'" value="'+cur[i]+'" style="font-size:20px"></p>'}).join("")+'</div><div class="center"><button class="btn green" onclick="prayerManualSave()">'+t("Save","حفظ")+'</button></div>');
};
window.prayerManualSave=function(){
  var a=NAMES.map(function(n,i){var e=document.getElementById("prt"+i);return fmt(e&&e.value)});
  if(a.some(function(x){return!x}))return;
  P().times=a;P().lat=null;P().lon=null;P().day=today();save();prayerMenu();
};

/* ---------- 4. Prayer menu ---------- */
window.prayerMenu=function(){
  var p=P(),tm=p.times;
  show('<h1 class="center">🕌 '+t("Prayer","الصلاة")+'</h1><div class="card"><p>'+
  (p.on?"✅ "+t("Prayer reminders are ON","تذكير الصلاة مفعّل"):"❌ "+t("Prayer reminders are OFF","تذكير الصلاة متوقف"))+'<br>'+
  (p.social?"📵 "+t("Focus mode help: ON","مساعدة وضع التركيز: مفعّلة"):"📵 "+t("Focus mode help: OFF","مساعدة وضع التركيز: متوقفة"))+'</p>'+
  (tm?'<p>'+NAMES.map(function(n,i){return'<b>'+pn(i)+'</b> '+tm[i]}).join(" · ")+'</p><p><small>'+t("Times come from the internet and can differ a little from your mosque. Please check with a parent.","الأوقات من الإنترنت وقد تختلف قليلاً عن مسجدك. راجعها مع أحد الوالدين.")+'</small></p>':'<p>'+t("No prayer times yet.","لا توجد أوقات بعد.")+'</p>')+'</div>'+
  '<div class="center"><button class="btn green" onclick="prayerToggle()">'+(p.on?t("Turn reminders off","أوقف التذكير"):t("Turn reminders on","شغّل التذكير"))+'</button> '+
  '<button class="btn alt" onclick="prayerTimes()">🕓 '+t("Get / change times","اجلب / غيّر الأوقات")+'</button> '+
  '<button class="btn alt" onclick="prayerSocialToggle()">📵 '+t("Focus mode help","مساعدة وضع التركيز")+'</button> '+
  '<button class="btn" onclick="prayerTest()">🔔 '+t("Test the ring","جرّب الرنين")+'</button> '+
  '<button class="btn alt" onclick="home()">'+t("Back","رجوع")+'</button></div>');
};
window.prayerToggle=function(){var p=P();p.on=!p.on;save();if(p.on)try{if(window.Notification&&Notification.permission==="default")Notification.requestPermission()}catch(e){}prayerMenu()};
window.prayerSocialToggle=function(){var p=P();p.social=true;save();focusHelp(false)};
window.prayerTest=function(){showPrayer(1,true)};

/* ---------- 5. The prayer screen ---------- */
var ringT=null,ringN=0;
function ring(){
  try{var C=window.AudioContext||window.webkitAudioContext,c=new C();[0,0.7,1.4].forEach(function(d){var o=c.createOscillator(),g=c.createGain();o.frequency.value=660;o.connect(g);g.connect(c.destination);
    g.gain.setValueAtTime(0.0001,c.currentTime+d);g.gain.exponentialRampToValueAtTime(0.4,c.currentTime+d+0.05);g.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+d+0.6);o.start(c.currentTime+d);o.stop(c.currentTime+d+0.7)});setTimeout(function(){try{c.close()}catch(e){}},3000)}catch(e){}
  try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}
}
function showPrayer(i,test){
  if(document.getElementById("prayov"))return;
  try{clearTimer()}catch(e){}
  var o=document.createElement("div");o.id="prayov";
  o.style.cssText="position:fixed;inset:0;z-index:99999;background:linear-gradient(160deg,#0b3d2e,#14756b 60%,#1e3a8a);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;font-family:inherit";
  o.innerHTML='<div style="font-size:72px">🕌</div><h1 style="margin:10px 0">'+t("It is time for "+NAMES[i][0]+" prayer","حان وقت صلاة "+NAMES[i][1])+'</h1>'+
  '<p style="font-size:20px;max-width:480px">'+t("Put your phone down and pray. The game is paused.","اترك الهاتف وصلِّ. اللعبة متوقفة.")+'</p>'+
  (P().social?'<p style="font-size:16px;max-width:480px;opacity:.9">📵 '+t("Turn on your phone's Focus mode now so social media is paused.","شغّل وضع التركيز في هاتفك الآن لتوقف وسائل التواصل.")+'</p>':"")+
  '<button id="prdone" style="margin-top:20px;font-size:24px;padding:16px 28px;border:0;border-radius:16px;background:#22c55e;color:#fff">✅ '+t("Done praying","انتهيت من الصلاة")+'</button>';
  document.body.appendChild(o);
  ringN=0;ring();clearInterval(ringT);ringT=setInterval(function(){if(++ringN>8){clearInterval(ringT);return}ring()},30000);
  try{if(window.Notification&&Notification.permission==="granted")new Notification(t("Prayer time","وقت الصلاة"),{body:pn(i)})}catch(e){}
  document.getElementById("prdone").onclick=function(){
    clearInterval(ringT);o.remove();
    if(P().social)try{toast(t("Now turn Focus mode off 📵","الآن أوقف وضع التركيز 📵"))}catch(e){}
    home();
  };
}
window.prayerShow=showPrayer;

/* ---------- 6. The clock ---------- */
function mins(s){var m=/(\d+):(\d+)/.exec(s);return m?(+m[1])*60+(+m[2]):-1}
function check(){
  try{
    if(S.faith!=="muslim")return;var p=P();if(!p.on||!p.times)return;
    var d=today();
    if(p.day!==d&&p.lat!=null&&!check.busy){check.busy=1;fetchTimes(p.lat,p.lon,function(){check.busy=0})}
    if(p.fired.d!==d)p.fired={d:d,l:[]};
    var n=new Date(),nm=n.getHours()*60+n.getMinutes();
    for(var i=0;i<5;i++){var diff=nm-mins(p.times[i]);if(diff>=0&&diff<=10&&p.fired.l.indexOf(i)<0){p.fired.l.push(i);save();showPrayer(i);break}}
  }catch(e){}
}
setInterval(check,15000);
document.addEventListener("visibilitychange",function(){if(!document.hidden)check()});

/* ---------- 7. wiring ---------- */
function hideIslam(){if(S.faith==="christian")document.querySelectorAll(".sj-isl,#islbtn").forEach(function(n){n.remove()})}
new MutationObserver(hideIslam).observe(app,{childList:true,subtree:true});
function buttons(){
  var b=[].slice.call(document.querySelectorAll("#app .btn")).filter(function(x){return/langPick\(\)|shop\(\)/.test(x.getAttribute("onclick")||"")}).pop();
  if(!b||document.getElementById("faithbtn"))return;
  b.insertAdjacentHTML("afterend",'<button class="btn alt" id="faithbtn" onclick="faithPick()">🕊️ '+t("Faith","الدين")+'</button>'+(S.faith==="muslim"?'<button class="btn green" id="prbtn" onclick="prayerMenu()">🕌 '+t("Prayer","الصلاة")+'</button>':""));
}
var _h=window.home;
window.home=function(){
  if(S.lang&&!S.faith){faithPick();return}
  var r=_h.apply(this,arguments);
  try{buttons();hideIslam();check()}catch(e){}
  return r;
};
EDU.faith={P:P,check:check};
}catch(err){console.error("faith33 failed",err)}})();
