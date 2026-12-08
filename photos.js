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
 sequin:["sequin-wall-neon.jpg","Rose-gold sequin wall with Happy Birthday neon and a black and gold balloon garland"],
 goldBlack:["gold-black-balloons.jpg","Close-up of chrome gold and black balloons"],
 curtain:["fairy-light-curtain.jpg","White draped curtain with fairy lights under a pink and ivory floral garland"],
 pinkTable:["blush-table-styling.jpg","Table with white cloth, pink runner, pink organza chair sashes and a floral centrepiece"],
 blueTable:["royal-blue-table.jpg","Table with a royal-blue satin runner, matching chair sashes and a candle centrepiece"]
};
/* placeholder label -> photo */
var FOR={"Balloon Arch":"archGarland","Table & Chair Styling":"pinkTable","Centrepieces":"blueTable",
 "Balloon Garland with Round Frame":"hoop","Arch Backdrop with Balloon Garland":"archLogo",
 "Our brand":"detail","About us":"curtain","Event 1":"sequin","Event 2":"archGarland","Event 3":"hoopNight","Event 4":"pinkTable"};
var PACKAGES=["curtain","archGarland","sequin"]; /* package 1, 2, 3 in order */
var GALLERY=[["archGarland","Balloon Garlands","Arch Backdrops","Birthday Parties"],["hoop","Round Frame Installations","Event Styling"],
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
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

function q(s){return document.querySelector(s)}
function img(k,lazy){var p=PHOTOS[k];return '<img src="'+A+p[0]+'" alt="'+p[1].replace(/"/g,"&quot;")+'"'+(lazy?' loading="lazy"':'')+' decoding="async">'}
function fill(el,k){el.classList.add("has");el.removeAttribute("role");el.removeAttribute("aria-label");el.innerHTML=img(k,true)}
function pkgIndex(label){try{return C.packages.findIndex(function(p){return p.name===label})}catch(e){return -1}}

function placeholders(){
 document.querySelectorAll("#app .ph[aria-label^='Photo placeholder: ']").forEach(function(el){
  var l=el.getAttribute("aria-label").slice(19),k=FOR[l];
  if(!k){var i=pkgIndex(l);if(i>-1)k=PACKAGES[i]}
  if(k&&PHOTOS[k])fill(el,k)});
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
function go(){hero();placeholders();if(location.hash==="#gallery")gallery();
 document.querySelectorAll("#app .sub").forEach(function(h){if(/portfolio of completed events/.test(h.textContent))h.textContent="A few of our recent setups."})}
window.addEventListener("hashchange",go); /* runs after script.js's own router */
go();
})();
