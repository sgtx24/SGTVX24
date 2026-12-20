(function(){
  "use strict";
  function makeButton(label,href,cls){var a=document.createElement("a");a.textContent=label;a.href=href;a.target="_blank";a.rel="noopener noreferrer";if(cls)a.className=cls;return a;}
  function init(){
    document.querySelectorAll("article.story").forEach(function(article){
      if(article.querySelector(".share-tools"))return;
      var title=(article.querySelector("h1,h2,h3")||{}).textContent||document.title;
      var dedicated=article.querySelector(".story-read-more a");
      var url=dedicated?new URL(dedicated.getAttribute("href"),location.href).href:location.href.split("#")[0]+(article.id?"#"+encodeURIComponent(article.id):"");
      var text=title+" — SGTVX24";
      var row=document.createElement("div");row.className="share-tools";row.setAttribute("aria-label","La wadaag warkan");
      var heading=document.createElement("strong");heading.textContent="La wadaag warkan:";row.appendChild(heading);
      var wa=makeButton("WhatsApp","https://wa.me/?text="+encodeURIComponent(text+" "+url));row.appendChild(wa);
      var fb=makeButton("Facebook","https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(url));row.appendChild(fb);
      var tg=makeButton("Telegram","https://t.me/share/url?url="+encodeURIComponent(url)+"&text="+encodeURIComponent(text));row.appendChild(tg);
      var copy=document.createElement("button");copy.type="button";copy.textContent="Koobiyee linkiga";
      copy.addEventListener("click",function(){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(function(){copy.textContent="Linkiga waa la koobiyeeyey";}).catch(function(){window.prompt("Koobiyee linkigan:",url);});}else{window.prompt("Koobiyee linkigan:",url);}});
      row.appendChild(copy);
      var native=document.createElement("button");native.type="button";native.textContent="Share";
      native.addEventListener("click",function(){if(navigator.share){navigator.share({title:title,text:text,url:url}).catch(function(){});}else{window.prompt("Koobiyee linkigan:",url);}});
      row.appendChild(native);
      var target=article.querySelector(".story-read-more")||article.querySelector(".source")||article.lastElementChild;
      if(target&&target.parentNode)target.parentNode.insertBefore(row,target.nextSibling);else article.appendChild(row);
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();