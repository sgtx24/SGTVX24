/* SGTVX24 v2.4 — accessible site-wide live search */
(function(){
  "use strict";
  document.addEventListener("DOMContentLoaded",function(){
    var input=document.getElementById("homepage-news-search");
    var status=document.getElementById("homepage-search-status");
    var host=document.querySelector(".news-search");
    if(!input||!status||!host)return;

    var sources=["news.html","research.html","analysis.html","raad-reeb.html","exchange-rates.html","weather.html","community.html"];
    var index=[];
    var ready=false;
    var active=-1;
    var panel=document.createElement("div");
    panel.className="search-panel";
    panel.id="sgtvx-search-panel";
    panel.hidden=true;
    panel.innerHTML='<div class="search-panel-heading"><span>NATIIJOOYINKA RAADINTA</span><span class="search-count"></span></div><ul class="search-results-list" role="listbox" aria-label="Natiijooyinka raadinta"></ul>';
    var list=panel.querySelector("ul");
    var count=panel.querySelector(".search-count");
    var wrap=document.createElement("div");
    wrap.className="search-input-wrap";
    input.parentNode.insertBefore(wrap,input);
    wrap.appendChild(input);
    var clear=document.createElement("button");
    clear.type="button";clear.className="search-clear";clear.textContent="×";
    clear.setAttribute("aria-label","Nadiifi raadinta");
    wrap.appendChild(clear);
    host.insertBefore(panel,status);
    input.setAttribute("role","combobox");
    input.setAttribute("aria-autocomplete","list");
    input.setAttribute("aria-expanded","false");
    input.setAttribute("aria-controls",panel.id);
    input.setAttribute("aria-haspopup","listbox");

    function norm(s){
      return (s||"").toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\p{L}\p{N}\s]/gu," ").replace(/\s+/g," ").trim();
    }
    function add(entry){
      if(!entry.title||!entry.url)return;
      if(index.some(function(x){return x.url===entry.url;}))return;
      entry.search=norm(entry.title+" "+entry.summary+" "+entry.category);
      index.push(entry);
    }
    function extract(doc,page){
      var base=page;
      doc.querySelectorAll("article.story, .latest-card, .coverage-card, .fact").forEach(function(node){
        var heading=node.querySelector("h1,h2,h3,h4");
        if(!heading)return;
        var title=heading.textContent.trim();
        var link=heading.querySelector("a")||node.querySelector("a[href]");
        var href=link?link.getAttribute("href"):"";
        if(!href||/^https?:/i.test(href))href=node.id?base+"#"+node.id:base;
        else if(href.charAt(0)==="#")href=base+href;
        var summary=Array.from(node.querySelectorAll("p")).map(function(p){return p.textContent.trim();}).filter(Boolean).slice(0,2).join(" ");
        var category=(node.querySelector(".story-tag,.category,.latest-meta")||{}).textContent||"";
        add({title:title,summary:summary,category:category,url:href,page:base});
      });
      if(!index.some(function(x){return x.page===base;})){
        var main=doc.querySelector("main");
        if(main){
          var h=main.querySelector("h1");
          if(h)add({title:h.textContent.trim(),summary:(main.querySelector("p")||{}).textContent||"",category:"QAYBTA MAREEGTA",url:base,page:base});
        }
      }
    }
    function loadIndex(){
      var homeCards=document.querySelectorAll(".latest-grid .latest-card");
      homeCards.forEach(function(card){
        var h=card.querySelector("h3");
        var a=h&&h.querySelector("a");
        if(h&&a)add({title:h.textContent.trim(),summary:(card.querySelector("p")||{}).textContent||"",category:(card.querySelector(".latest-meta")||{}).textContent||"WARARKA UGU DAMBEEYEY",url:a.getAttribute("href"),page:"index.html"});
      });
      return Promise.all(sources.map(function(page){
        return fetch(page,{credentials:"same-origin"}).then(function(response){
          if(!response.ok)throw new Error("Unable to load "+page);
          return response.text();
        }).then(function(html){extract(new DOMParser().parseFromString(html,"text/html"),page);}).catch(function(){});
      })).then(function(){ready=true;});
    }
    function hide(){
      panel.hidden=true;input.setAttribute("aria-expanded","false");active=-1;
    }
    function show(){panel.hidden=false;input.setAttribute("aria-expanded","true");}
    function render(){
      var raw=input.value.trim();
      var q=norm(raw);
      list.innerHTML="";active=-1;
      if(q.length<2){hide();status.textContent=ready?"Ku qor ugu yaraan 2 xaraf si aad u raadiso dhammaan qaybaha mareegta.":"Raadinta mareegta ayaa la diyaarinayaa…";return;}
      if(!ready){show();count.textContent="…";list.innerHTML='<li class="search-empty">Raadinta xogta mareegta…</li>';status.textContent="Raadinta xogta mareegta…";return;}
      var tokens=q.split(" ");
      var results=index.filter(function(item){return tokens.every(function(token){return item.search.indexOf(token)!==-1;});});
      results.sort(function(a,b){
        var at=norm(a.title).indexOf(q)===0?0:(norm(a.title).indexOf(q)!==-1?1:2);
        var bt=norm(b.title).indexOf(q)===0?0:(norm(b.title).indexOf(q)!==-1?1:2);
        return at-bt;
      });
      count.textContent=results.length+" natiijo";
      if(!results.length){
        list.innerHTML='<li class="search-empty"><strong>Natiijo lama helin.</strong><span>Isku day eray ka gaaban ama mowduuc kale.</span></li>';
        status.textContent="Wax natiijo ah looma helin: "+raw;
        show();return;
      }
      results.slice(0,8).forEach(function(item){
        var li=document.createElement("li");
        var a=document.createElement("a");
        a.className="search-result-link";a.href=item.url; a.setAttribute("role","option");
        var title=document.createElement("strong");title.textContent=item.title;
        var meta=document.createElement("span");meta.className="search-result-meta";meta.textContent=item.category||item.page;
        var desc=document.createElement("span");desc.className="search-result-summary";desc.textContent=item.summary;
        a.appendChild(title);a.appendChild(meta);if(item.summary) a.appendChild(desc);
        li.appendChild(a);list.appendChild(li);
      });
      status.textContent=results.length+" natiijo ayaa laga helay qaybaha SGTVX24.";
      show();
    }
    input.addEventListener("input",render);
    input.addEventListener("focus",function(){if(input.value.trim().length>=2)render();});
    input.addEventListener("keydown",function(event){
      var links=Array.from(list.querySelectorAll("a"));
      if(event.key==="Escape"){hide();input.blur();return;}
      if(event.key==="ArrowDown"&&links.length){event.preventDefault();links[0].focus();}
      if(event.key==="Enter"&&links.length&&panel.hidden===false){event.preventDefault();(links[active>=0?active:0]).click();}
    });
    list.addEventListener("keydown",function(event){
      var links=Array.from(list.querySelectorAll("a"));
      var current=links.indexOf(document.activeElement);
      if(event.key==="ArrowDown"){event.preventDefault();links[Math.min(current+1,links.length-1)].focus();}
      if(event.key==="ArrowUp"){event.preventDefault();if(current<=0)input.focus();else links[current-1].focus();}
      if(event.key==="Escape"){event.preventDefault();hide();input.focus();}
    });
    clear.addEventListener("click",function(){input.value="";render();input.focus();});
    document.addEventListener("click",function(event){if(!host.contains(event.target))hide();});
    loadIndex().then(function(){if(input.value.trim().length>=2)render();else status.textContent="Raadi warar, cilmi-baaris, falanqayn iyo qaybaha kale ee SGTVX24.";});
  });
})();