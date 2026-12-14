/* Real event photos. Load AFTER script.js. Replaces every "Photo placeholder" with a photo.
   To change a photo: edit PHOTOS (file + description) or the FOR / PACKAGES / GALLERY lists below. */
(function(){
var A="assets/";
var PHOTOS={
 archGarland:["blush-arch-garland.jpg","Blush arch backdrop with a pink, peach and rose-gold balloon garland and a pink tulle plinth"],
 archLogo:["arch-backdrop-logo.jpg","Arch backdrop with Style & Bloom lettering and an organic balloon garland"],
 detail:["garland-detail.jpg","Close-up of a balloon garland with gold palm leaves and blossom accents"],
 hoop:["round-hoop-blue-drape.jpg","Gold round hoop with royal-blue drapes, blue and ivory florals and a Let's Celebrate neon sign"],
 hoopNight:["hoop-fairy-lights-night.jpg","The round hoop backdrop at night, glowing with fairy lights and neon"],
    sequin: ["gold-sequin-wall.jpg", "Sequin shimmer wall with a Happy Birthday neon sign, framed by black and gold balloon garlands on both sides","sequin-shimmer-wall-fullres.jpg|gold-sequin-wall.jpg"],
 goldBlack:["gold-black-balloons.jpg","Close-up of chrome gold and black balloons"],
 curtain:["fairy-light-curtain.jpg","White draped curtain with fairy lights under a pink and ivory floral garland"],
 pinkTable:["blush-table-styling.jpg","Table with white cloth, pink runner, pink organza chair sashes and a floral centrepiece"],
 classic:["classic-backdrop.jpg","Arch backdrop with Style & Bloom lettering and a pink, peach and rose-gold balloon garland with gold palm leaves and blossoms","blush-arch-garland.jpg"],
 signatureHoop:["signature-hoop.jpg","Gold round hoop with navy drapes, blue and ivory florals, a Let's Celebrate neon sign and a fairy-light curtain","round-hoop-blue-drape.jpg"],
 pinkHoop:["pink-hoop-drapes.jpg","Gold round hoop with hot-pink and soft-pink draped chiffon, a gold sequin panel and pink and cream florals"],
 blueTable:["royal-blue-table.jpg","Table with a royal-blue satin runner, matching chair sashes and a candle centrepiece"],
 silverShimmer:["silver-black-shimmer.jpg","Silver sequin shimmer wall with a black and silver balloon garland"],
 blushSage:["blush-sage-birthday.jpg","Blush Happy Birthday arch backdrop with a sage and pink balloon garland"],
 daisyArch:["daisy-flower-arch-studio.jpg","Daisy flower balloon arch in rose, sage and pink on a gold frame"]
};
/* placeholder label -> photo */
var FOR={"Custom round hoop":"hoop","Custom arch":"classic","Custom sequin wall":"sequin","Custom curtain":"curtain","Neon Signs":"sequin","Sequin Shimmer Wall":"sequin","Round Hoop with Drapes":"hoop","Draped Curtain with Fairy Lights":"curtain","Blush Arch Backdrop":"archGarland","Balloon Arch":"archGarland","Table & Chair Styling":"pinkTable","Centrepieces":"blueTable",
 "Balloon Garland with Round Frame":"hoop","Arch Backdrop with Balloon Garland":"archLogo",
 "Our brand":"detail","About us":"curtain","Event 1":"sequin","Event 2":"archGarland","Event 3":"hoopNight","Event 4":"pinkTable"};
var PACKAGES=["classic","sequin","signatureHoop"]; /* Classic, Shimmer & Glow, Signature */
var GALLERY=[["daisyArch","Balloon Arches","Birthday Parties"],["blushSage","Arch Backdrops","Balloon Garlands","Birthday Parties"],["silverShimmer","Balloon Garlands","Birthday Parties","Event Styling"],
 ["archGarland","Balloon Garlands","Arch Backdrops","Birthday Parties"],["hoop","Round Frame Installations","Event Styling"],["pinkHoop","Round Frame Installations","Event Styling"],
 ["sequin","Balloon Garlands","Birthday Parties"],["pinkTable","Table Styling","Chair Styling","Centrepieces"],["hoopNight","Round Frame Installations","Event Styling"],
 ["detail","Balloon Garlands"],["curtain","Event Styling","Engagement Celebrations"],["blueTable","Table Styling","Chair Styling","Centrepieces"],
 ["archLogo","Arch Backdrops","Balloon Garlands"],["goldBlack","Balloon Arches","Balloon Garlands","Birthday Parties"]];

var css=".ph.has{background:#1a1614}.ph.has img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}"
 +".ph.has:before{z-index:1;pointer-events:none}.gal .ph.has{aspect-ratio:auto}.gal .ph.has img{position:static;height:auto}"
 +".lb .ph.has{width:min(92vw,1000px);height:min(86vh,1000px);aspect-ratio:auto;background:none;border:0}.lb .ph.has:before{display:none}.lb .ph.has img{object-fit:contain}";
/* Hero: blue hoop photo on a deep navy panel. HERO = "day" or "night" */
var HERO="day";
var HF={day:["hero-day.jpg","14,24,48"],night:["hero-night.jpg","11,14,26"]}[HERO];
css+="#app section.hero.hp{background:linear-gradient(90deg,rgb("+HF[1]+") 0%,rgba("+HF[1]+",.85) 32%,rgba("+HF[1]+",0) 58%),url("+A+HF[0]+") right center/cover no-repeat,rgb("+HF[1]+")!important;min-height:min(88vh,820px)!important;display:flex;align-items:center;padding:72px 0!important;color:#f6efe4}"
 +"#app section.hero.hp:before,#app section.hero.hp:after{display:none!important}"
 +"#app .hero.hp .hero-copy{max-width:560px}"
 +"#app .hero.hp h1{color:#f6efe4!important;font-size:clamp(2.6rem,5vw,4.6rem)!important;line-height:1.04!important;text-shadow:0 2px 24px rgba(0,0,0,.35)}"
 +"#app .hero.hp p{color:#d8d0c4!important;max-width:30rem}"
 +"#app .hero.hp .lab,#app .hero.hp .hero-meta,#app .hero.hp .hero-meta li{color:#d9b36c!important}"
 +"#app .hero.hp .btn{background:#d9b36c!important;border-color:#d9b36c!important;color:#14100c!important}"
 +"#app .hero.hp .btn:hover{background:transparent!important;color:#d9b36c!important}"
 +"#app .hero.hp .btn.o{background:transparent!important;border-color:#f6efe4!important;color:#f6efe4!important}"
 +"#app .hero.hp .btn.o:hover{background:#f6efe4!important;color:#14100c!important}"
 +"@media(max-width:900px){#app section.hero.hp{background:linear-gradient(180deg,rgba("+HF[1]+",.35) 0%,rgba("+HF[1]+",.8) 55%,rgb("+HF[1]+") 100%),url("+A+HF[0]+") 72% center/cover no-repeat,rgb("+HF[1]+")!important;min-height:86vh!important;align-items:flex-end;padding:48px 0 40px!important}}";
css+=".ph.has.nums{background:radial-gradient(circle at 50% 40%,#3a2a1c,#1d1613 72%);align-items:center;justify-content:center}.ph.has.nums b{position:relative;z-index:2;font:italic 500 clamp(2.4rem,8vw,4.2rem) var(--serif);letter-spacing:.16em;color:#f3d28a;text-shadow:0 0 18px rgba(243,210,138,.75),0 0 44px rgba(207,169,95,.5)}";
css+=".ph.has img[src*='sequin-shimmer-wall.jpg']{object-position:center 35%}.ph.has img[src*='classic-backdrop.jpg']{object-position:center 33%}.ph.has img[src*='signature-hoop.jpg']{object-position:center 35%}";
css+=".ph.has.fit{aspect-ratio:3/4;background:#ebe2d3;overflow:hidden}.ph.has.fit:after{content:\"\";position:absolute;inset:-24px;background:var(--bg) center/cover no-repeat;filter:blur(22px) saturate(1.1);opacity:.9;z-index:0}.ph.has.fit img{z-index:1;object-fit:contain}.ph.has.fit:before{z-index:2}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

function q(s){return document.querySelector(s)}
function img(k,lazy){var p=PHOTOS[k];return '<img src="'+A+p[0]+'?v=3" alt="'+p[1].replace(/"/g,"&quot;")+'"'+(p[2]?' data-fb="'+p[2]+'" onerror="var f=(this.dataset.fb||\'\').split(\'|\'),n=f.shift();if(n){this.dataset.fb=f.join(\'|\');this.src=\'assets/\'+n}else{this.onerror=null}"':'')+(lazy?' loading="lazy"':'')+' decoding="async">'}
function fill(el,k,fit){el.classList.add("has");if(fit){el.classList.add("fit");el.style.setProperty("--bg","url(\""+A+PHOTOS[k][0]+"?v=3\")")}el.removeAttribute("role");el.removeAttribute("aria-label");el.innerHTML=img(k,!fit)}
function pkgIndex(label){try{return C.packages.findIndex(function(p){return p.name===label})}catch(e){return -1}}

function placeholders(){
 document.querySelectorAll("#app .ph[aria-label^='Photo placeholder: ']").forEach(function(el){
  var l=el.getAttribute("aria-label").slice(19),k=FOR[l];
  if(l==="Light-up Numbers"){el.classList.add("has","nums");el.setAttribute("aria-label","3ft LED light-up numbers, all digits from 0 to 9");el.innerHTML="<b>0–9</b>";return}
  var fit=false;if(!k){var i=pkgIndex(l);if(i>-1){k=PACKAGES[i];fit=true}}
  if(k&&PHOTOS[k])fill(el,k,fit)});
}
function open(k){var b=q("#lb .ph");b.classList.add("has");b.innerHTML=img(k);q("#lb").classList.add("open");q("#lb button").focus()}
function gallery(){
 var gal=q("#gal"),chips=q("#chips");if(!gal||!chips)return;
 var used={};GALLERY.forEach(function(g){g.slice(1).forEach(function(c){used[c]=1})});
 chips.innerHTML='<button class="chip on" data-c="">All</button>'+Object.keys(used).map(function(c){return '<button class="chip" data-c="'+c+'">'+c+'</button>'}).join("");
 function draw(c){
  gal.innerHTML=GALLERY.filter(function(g){return !c||g.indexOf(c)>0}).map(function(g){
   return '<button type="button" class="ph has" data-k="'+g[0]+'" style="padding:0;cursor:zoom-in;width:100%" aria-label="Enlarge photo: '+PHOTOS[g[0]][1].replace(/"/g,"&quot;")+'">'+img(g[0],true)+'</button>'}).join("");
  gal.querySelectorAll("[data-k]").forEach(function(b){b.onclick=function(){window._lf=b;open(b.dataset.k)}});
 }
 chips.querySelectorAll(".chip").forEach(function(b){b.onclick=function(){chips.querySelectorAll(".chip").forEach(function(x){x.classList.remove("on")});b.classList.add("on");draw(b.dataset.c)}});
 draw("");
 var sub=q(".pagehead .sub");if(sub)sub.textContent="A selection of our recent setups – tap any photo to see it larger.";
}
function hero(){
 var h=q("#app section.hero");if(!h||h.classList.contains("hp"))return;
 h.classList.add("hp");h.classList.remove("lt");h.style.removeProperty("--hero-img");
 var t=h.querySelector(".hero-tag");if(t)t.remove();
}
/* Contact details */
var EMAIL="stylebloomdecor@gmail.com",INSTA="styleandbloomdecor_uk",IG="https://www.instagram.com/"+INSTA+"/";
var FB=""; /* paste your Facebook page address here, e.g. https://www.facebook.com/yourpagename */
var FBL=FB?'<br><a href="'+FB+'" rel="noopener" target="_blank">Facebook: Style and Bloom Decor</a>':"",FBN=FB?' · <a href="'+FB+'" rel="noopener" target="_blank">Facebook</a>':"";
function contact(){
 try{C.email=EMAIL;C.social[0][1]=IG}catch(e){}
 var fc=q("#fc");if(fc&&!fc.dataset.done){fc.dataset.done=1;
  var ph="";try{ph=(real(C.phone)||D)?C.phone+"<br>":""}catch(e){}
  fc.innerHTML=ph+'<a href="https://wa.me/447341006146" rel="noopener" target="_blank">WhatsApp 07341 006146</a><br><a href="mailto:'+EMAIL+'">'+EMAIL+'</a><br><a href="'+IG+'" rel="noopener" target="_blank">Instagram @'+INSTA+'</a>'+FBL;}
 if(location.hash==="#enquire"){var n=[].filter.call(document.querySelectorAll("#app .note"),function(x){return /Contact:/.test(x.textContent)})[0];
  if(n&&!n.dataset.done){n.dataset.done=1;n.innerHTML='<b>Contact:</b> <a href="https://wa.me/447341006146" rel="noopener" target="_blank">WhatsApp 07341 006146</a> · <a href="mailto:'+EMAIL+'">'+EMAIL+'</a> · <a href="'+IG+'" rel="noopener" target="_blank">Instagram @'+INSTA+'</a>'+FBN}}
}
var IGI='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" style="vertical-align:-3px;margin-right:6px"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
var igc=document.createElement("style");
igc.textContent=".igband{text-align:center;padding:64px 0}.igband h2{margin:.2em 0 .4em}.igband .btn{display:inline-flex;align-items:center;gap:4px}";
document.head.appendChild(igc);
function insta(){
 var nav=q("#nav");if(nav&&!nav.querySelector(".igl")){var a=document.createElement("a");a.className="igl";a.href=IG;a.target="_blank";a.rel="noopener";a.innerHTML=IGI+"Instagram";a.setAttribute("aria-label","Style & Bloom on Instagram (opens in a new tab)");nav.appendChild(a)}
 var h=location.hash.slice(1);if(h&&h!=="home")return;
 if(q("#app .igband"))return;
 var b=document.createElement("section");b.className="igband";
 b.innerHTML='<div class="wrap"><span class="lab">Follow along</span><h2>See our latest setups on Instagram</h2><p class="sub">Fresh balloon garlands, backdrops and table styling from recent celebrations.</p><a class="btn" href="'+IG+'" target="_blank" rel="noopener">'+IGI+'@'+INSTA+'</a></div>';
 var secs=document.querySelectorAll("#app > section"),last=secs[secs.length-1];
 if(last)last.parentNode.insertBefore(b,last);else q("#app").appendChild(b);
}
function go(){contact();insta();hero();placeholders();if(location.hash==="#gallery")gallery();
 document.querySelectorAll("#app .sub").forEach(function(h){if(/portfolio of completed events/.test(h.textContent))h.textContent="A few of our recent setups."})}
/* Logo: zoom past the black outer band so the gold ring becomes the outer edge.
   If a little black still shows outside the gold, raise LOGO_ZOOM (e.g. 1.25); if the gold gets cut off, lower it. */
var LOGO_ZOOM=1.62;
var lc=document.createElement("style");
lc.textContent=".lgw{display:inline-flex;border-radius:50%;overflow:hidden;flex:none;box-shadow:0 6px 18px rgba(40,25,10,.16)}"
 +".lgw img{display:block;transform:scale("+LOGO_ZOOM+");border-radius:50%}footer .lgw{box-shadow:none}";
document.head.appendChild(lc);
["#lg","#lg2"].forEach(function(s){var i=q(s);if(!i||i.parentNode.classList.contains("lgw"))return;
 var w=document.createElement("span");w.className="lgw";i.parentNode.insertBefore(w,i);w.appendChild(i)});
window.addEventListener("hashchange",go); /* runs after script.js's own router */
go();
})();
