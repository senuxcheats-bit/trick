(function(){
  "use strict";
  if(document.querySelector(".fx-scene")) return;
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine=window.matchMedia("(pointer:fine)").matches;
  var scene=document.createElement("div");scene.className="fx-scene";
  var globe=document.createElement("div");globe.className="fx-globe";
  var core=document.createElement("div");core.className="fx-globe-core";
  for(var i=0;i<6;i++){var m=document.createElement("div");m.className="fx-ring meridian";m.style.setProperty("--i",i);core.appendChild(m);}
  for(var j=0;j<4;j++){var p=document.createElement("div");p.className="fx-ring parallel";p.style.setProperty("--i",j);core.appendChild(p);}
  var spots=[[18,26],[64,20],[78,54],[30,70],[48,42],[86,34]];
  spots.forEach(function(s,k){var n=document.createElement("div");n.className="fx-node";n.style.left=s[0]+"%";n.style.top=s[1]+"%";n.style.animationDelay=(k*.4)+"s";core.appendChild(n);});
  globe.appendChild(core);scene.appendChild(globe);
  for(var o=0;o<2;o++){var orb=document.createElement("div");orb.className="fx-orbit"+(o?" two":"");var sat=document.createElement("div");sat.className="fx-sat";orb.appendChild(sat);scene.appendChild(orb);}
  for(var q=0;q<20;q++){var d=document.createElement("div");d.className="fx-particle";var size=1+Math.random()*2;d.style.width=size+"px";d.style.height=size+"px";d.style.left=(Math.random()*100)+"%";d.style.top=(Math.random()*100)+"%";d.style.animationDelay=(-Math.random()*12)+"s";d.style.opacity=(.2+Math.random()*.5);scene.appendChild(d);}
  document.body.appendChild(scene);
  var hud=document.createElement("div");hud.className="fx-hud";hud.innerHTML="<span class=\"fx-hud-label\">SYS://GEOTRACK // ONLINE</span><span class=\"fx-hud-clock\">UTC 00:00:00</span>";document.body.appendChild(hud);
  var clock=hud.querySelector(".fx-hud-clock");function tick(){var d=new Date();clock.textContent="UTC "+d.toISOString().slice(11,19);}tick();setInterval(tick,1000);
  var scan=document.createElement("div");scan.className="fx-scan";document.body.appendChild(scan);
  var cursor=document.createElement("div");cursor.className="fx-cursor";document.body.appendChild(cursor);
  var selectors=".card,.gen-box,.hit-card,.fund-card,.link-card,.info-card";
  function decorate(root){root.querySelectorAll(selectors).forEach(function(el){if(!el.classList.contains("tilt"))el.classList.add("tilt");});}
  decorate(document);
  if("MutationObserver" in window){new MutationObserver(function(list){list.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1){if(n.matches&&n.matches(selectors))n.classList.add("tilt");decorate(n);}});});}).observe(document.body,{childList:true,subtree:true});}
  if(fine&&!reduce){
    var active=null;
    document.addEventListener("pointermove",function(e){
      var target=e.target.closest?e.target.closest(".tilt"):null;
      if(target!==active){if(active){active.style.setProperty("--rx","0deg");active.style.setProperty("--ry","0deg");}active=target;}
      cursor.style.transform="translate3d("+e.clientX+"px,"+e.clientY+"px,0)";
      if(active){var r=active.getBoundingClientRect();var px=(e.clientX-r.left)/r.width-.5;var py=(e.clientY-r.top)/r.height-.5;active.style.setProperty("--rx",(-py*8).toFixed(2)+"deg");active.style.setProperty("--ry",(px*8).toFixed(2)+"deg");}
    },{passive:true});
  }
  requestAnimationFrame(function(){document.body.classList.add("fx-ready");});
})();
