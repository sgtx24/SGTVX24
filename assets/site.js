/* SGTVX24 multilingual page translation.
   Somali is the source language; Google Translate renders the selected language
   across all visible page content, including articles, forms and navigation. */
(function(){
  "use strict";
  var supported=["so","en","am","ar"];
  var labels={so:"SO",en:"EN",am:"አማ",ar:"ع"};
  function readLanguage(){
    try{
      var saved=localStorage.getItem("sgtvx24-language");
      if(supported.indexOf(saved)!==-1)return saved;
    }catch(e){}
    var cookie=document.cookie.split(";").map(function(part){return part.trim();}).filter(function(part){return part.indexOf("googtrans=")===0;})[0];
    if(cookie){
      var pieces=cookie.substring("googtrans=".length).split("/");
      if(pieces.length>2&&supported.indexOf(pieces[2])!==-1)return pieces[2];
    }
    return "so";
  }
  function setCookie(lang){
    var value="/so/"+lang;
    document.cookie="googtrans="+value+";path=/;max-age=31536000;SameSite=Lax";
    document.cookie="googtrans="+value+";path=/;domain="+location.hostname+";max-age=31536000;SameSite=Lax";
  }
  function updateButtons(lang){
    document.querySelectorAll("[data-lang]").forEach(function(button){
      var active=button.getAttribute("data-lang")===lang;
      button.classList.toggle("active",active);
      button.setAttribute("aria-pressed",String(active));
      button.setAttribute("aria-label",({so:"Somali",en:"English",am:"Amharic",ar:"Arabic"})[button.getAttribute("data-lang")]);
    });
    document.documentElement.lang=lang;
    document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  }
  function chooseLanguage(lang){
    if(supported.indexOf(lang)===-1)return;
    try{localStorage.setItem("sgtvx24-language",lang);}catch(e){}
    setCookie(lang);
    updateButtons(lang);
    location.reload();
  }
  function installWidget(){
    if(!document.getElementById("google_translate_element")){
      var holder=document.createElement("div");
      holder.id="google_translate_element";
      holder.setAttribute("aria-hidden","true");
      document.body.appendChild(holder);
    }
    if(!document.getElementById("sgtvx24-translate-style")){
      var style=document.createElement("style");
      style.id="sgtvx24-translate-style";
      style.textContent=".goog-te-banner-frame,.skiptranslate,#goog-gt-tt,.goog-te-balloon-frame{display:none!important}body{top:0!important}.goog-te-gadget{height:0!important;overflow:hidden!important}#google_translate_element{display:none!important}html[dir=rtl] body{text-align:inherit}";
      document.head.appendChild(style);
    }
    window.googleTranslateElementInit=function(){
      if(!window.google||!google.translate||!google.translate.TranslateElement)return;
      new google.translate.TranslateElement({pageLanguage:"so",includedLanguages:"en,am,ar",autoDisplay:false}, "google_translate_element");
    };
    if(!document.getElementById("sgtvx24-google-translate")){
      var script=document.createElement("script");
      script.id="sgtvx24-google-translate";
      script.src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async=true;
      script.onerror=function(){
        document.documentElement.setAttribute("data-translation-status","unavailable");
      };
      document.head.appendChild(script);
    }
  }
  document.addEventListener("DOMContentLoaded",function(){
    var lang=readLanguage();
    updateButtons(lang);
    document.querySelectorAll("[data-lang]").forEach(function(button){
      button.addEventListener("click",function(){chooseLanguage(button.getAttribute("data-lang"));});
    });
    installWidget();
  });
})();