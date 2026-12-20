/* WORLD OF EDUCATION - Dua page: adds a blue "Read out loud" button that reads the title and the meaning aloud. */
(function(){"use strict";try{
if(window.__dua36)return;window.__dua36=1;
var AR=function(){return (typeof LANG!=="undefined"&&LANG==="ar")};
var o=window.duaOpen;if(typeof o!=="function")return;
function stop(){try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}}
window.duaRead=function(){
 try{window.islStopL&&window.islStopL()}catch(e){}try{window.araSayStop&&window.araSayStop()}catch(e){}
 try{var ss=window.speechSynthesis;if(!ss)return;if(ss.speaking){ss.cancel();return}
  var ar=AR(),t=document.getElementById("dua-rd-txt"),u=new SpeechSynthesisUtterance(t?t.getAttribute("data-t"):"");
  u.lang=ar?"ar-SA":"en-US";u.rate=.9;
  var v=ss.getVoices().filter(function(x){return x.lang&&x.lang.toLowerCase().indexOf(ar?"ar":"en")===0})[0];if(v)u.voice=v;
  ss.speak(u)}catch(e){}};
window.duaOpen=function(i){
 stop();o(i);
 try{var b=document.querySelector("button[onclick^='duaHear(']");if(!b||document.getElementById("dua-rd"))return;
  var box=b.parentNode,h2=document.querySelector(".is h2"),ms=box.querySelectorAll(".is-s"),m=ms[ms.length-1];
  var txt=(h2?h2.textContent.replace(/^[^A-Za-z\u0600-ۿ]+/,""):"")+". "+(m?m.textContent:"");
  var s=document.createElement("span");s.id="dua-rd-txt";s.setAttribute("data-t",txt);s.style.display="none";box.appendChild(s);
  var r=document.createElement("button");r.id="dua-rd";r.className="btn alt";r.setAttribute("onclick","duaRead()");
  r.textContent="📢 "+(AR()?"اقرأ بصوت عال":"Read out loud");
  box.appendChild(document.createTextNode(" "));box.appendChild(r)}catch(e){}};
var oh=window.duaHome;if(typeof oh==="function")window.duaHome=function(){stop();oh()};
}catch(e){console.error("dua36",e)}})();
