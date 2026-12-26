/* SGTVX24 Version 2.1 — homepage story search */
(function(){
  "use strict";
  document.addEventListener("DOMContentLoaded",function(){
    var input=document.getElementById("homepage-news-search");
    var status=document.getElementById("homepage-search-status");
    var cards=Array.prototype.slice.call(document.querySelectorAll(".latest-grid .latest-card"));
    if(!input||!status||!cards.length)return;
    function search(){
      var term=input.value.trim().toLocaleLowerCase();
      var shown=0;
      cards.forEach(function(card){
        var match=!term||card.textContent.toLocaleLowerCase().indexOf(term)!==-1;
        card.hidden=!match;
        if(match)shown++;
      });
      status.textContent=term
        ? (shown+" warbixin ayaa ku habboon raadintaada.")
        : "Raadintu waxay ka dhex shaqaynaysaa wararka ku qoran boggan.";
      var grid=document.querySelector(".latest-grid");
      if(grid)grid.setAttribute("aria-label",term?"Natiijooyinka raadinta":"Wararkii ugu dambeeyay");
    }
    input.addEventListener("input",search);
    input.addEventListener("keydown",function(event){
      if(event.key==="Escape"){input.value="";search();}
    });
  });
})();