/* SGTVX24 manual language system — no machine translation services. */
(function () {
  "use strict";
  var supported = ["so", "en", "ar", "am"];
  var names = {so:"Af-Soomaali", en:"English", ar:"العربية", am:"አማርኛ"};
  var translations = {
    en: {
      navHome:"Home",navNews:"News",navResearch:"Research",navAnalysis:"Analysis",navStandards:"Editorial Standards",navAbout:"About Us",
      eyebrow:"INDEPENDENT MEDIA",heroTitle:"Reliable information. In-depth analysis. Independent perspectives.",
      heroText:"SGTVX24 is an independent media platform focused on news, research and analysis from the Horn of Africa and around the world.",
      readNews:"Read the News",ourStandards:"Our Standards",coverageTitle:"What We Cover",allCoverage:"All Sections →",
      newsTitle:"News and Events",newsText:"Verified reports and clearly presented information.",
      researchTitle:"Research",researchText:"Studies, documents and information based on verifiable sources.",
      analysisTitle:"Analysis",analysisText:"Analysis that distinguishes facts, perspectives and context.",
      latestTitle:"Latest News",viewArchive:"View Archive →",
      verificationText:"Information that has not yet been verified is not presented as established fact. We distinguish confirmed reporting, pending verification and analysis.",
      learnMore:"Learn More",aboutTitle:"Media serving information and the public interest.",
      aboutText:"Our mission is to provide the public with accurate, impartial and responsibly reported information, while promoting research and deeper understanding.",
      aboutDetail:"We cover the Horn of Africa, Africa and the world, prioritising the public interest, verified facts and community voices. We clearly distinguish confirmed reporting, information still under review and analysis.",
      aboutCommitment:"SGTVX24 is committed to editorial independence, protecting sources, correcting errors and avoiding the publication of unsupported claims. Our aim is to give readers understandable information to assess events responsibly.",
      principlesLink:"Read our editorial principles →",corrections:"Corrections",privacy:"Privacy",rights:"All rights reserved.",disclaimer:"Independent media platform."
    },
    ar: {
      navHome:"الرئيسية",navNews:"الأخبار",navResearch:"البحوث",navAnalysis:"تحليلات",navStandards:"المعايير التحريرية",navAbout:"من نحن",
      eyebrow:"وسيلة إعلام مستقلة",heroTitle:"معلومات موثوقة. تحليل معمّق. وجهات نظر مستقلة.",
      heroText:"SGTVX24 منصة إعلامية مستقلة تركز على الأخبار والبحوث والتحليلات من القرن الأفريقي ومن أنحاء العالم.",
      readNews:"اقرأ الأخبار",ourStandards:"معاييرنا",coverageTitle:"مجالات التغطية",allCoverage:"جميع الأقسام ←",
      newsTitle:"الأخبار والأحداث",newsText:"تقارير متحقَّق منها ومعلومات معروضة بوضوح.",
      researchTitle:"البحوث",researchText:"دراسات ووثائق ومعلومات تستند إلى مصادر يمكن التحقق منها.",
      analysisTitle:"التحليلات",analysisText:"تحليل يميّز بين الحقائق ووجهات النظر والسياق العام.",
      latestTitle:"أحدث الأخبار",viewArchive:"عرض الأرشيف ←",
      verificationText:"لا نعرض المعلومات التي لم يتم التحقق منها على أنها حقائق مؤكدة. ونميّز بين الأخبار المؤكدة والمعلومات قيد التحقق والتحليل.",
      learnMore:"اعرف المزيد",aboutTitle:"إعلام يخدم المعرفة والمصلحة العامة.",
      aboutText:"تتمثل رسالتنا في إيصال معلومات دقيقة ومحايدة ومسؤولة إلى الجمهور، وتعزيز البحث والفهم المتعمق.",
      aboutDetail:"نغطي القرن الأفريقي وأفريقيا والعالم، مع إعطاء الأولوية للمصلحة العامة والحقائق المتحقق منها وأصوات المجتمع. ونوضح الفرق بين الأخبار المؤكدة والمعلومات قيد المراجعة والتحليل.",
      aboutCommitment:"تلتزم SGTVX24 بالاستقلال التحريري وحماية المصادر وتصحيح الأخطاء وعدم نشر ادعاءات بلا أدلة كافية. وهدفنا تزويد القراء بمعلومات واضحة تساعدهم على تقييم الأحداث بمسؤولية.",
      principlesLink:"اقرأ مبادئنا التحريرية ←",corrections:"التصحيحات",privacy:"الخصوصية",rights:"جميع الحقوق محفوظة.",disclaimer:"منصة إعلامية مستقلة."
    },
    am: {
      navHome:"መነሻ ገጽ",navNews:"ዜና",navResearch:"ምርምር",navAnalysis:"ትንታኔ",navStandards:"የአርትዖት መስፈርቶች",navAbout:"ስለ እኛ",
      eyebrow:"ገለልተኛ ሚዲያ",heroTitle:"የታመነ መረጃ። ጥልቅ ትንታኔ። ገለልተኛ አመለካከት።",
      heroText:"SGTVX24 በአፍሪካ ቀንድና በዓለም ዙሪያ ባሉ ዜናዎች፣ ምርምርና ትንታኔዎች ላይ የሚያተኩር ገለልተኛ የሚዲያ መድረክ ነው።",
      readNews:"ዜናዎችን ያንብቡ",ourStandards:"የእኛ መርሆዎች",coverageTitle:"የምንዘግባቸው ዘርፎች",allCoverage:"ሁሉም ዘርፎች →",
      newsTitle:"ዜናዎችና ክስተቶች",newsText:"የተረጋገጡ ዘገባዎችና በግልጽ የቀረቡ መረጃዎች።",
      researchTitle:"ምርምር",researchText:"በሚረጋገጡ ምንጮች ላይ የተመሰረቱ ጥናቶች፣ ሰነዶችና መረጃዎች።",
      analysisTitle:"ትንታኔ",analysisText:"እውነታዎችን፣ አመለካከቶችንና አውድን የሚለይ ትንታኔ።",
      latestTitle:"የቅርብ ጊዜ ዜናዎች",viewArchive:"ማህደሩን ይመልከቱ →",
      verificationText:"ገና ያልተረጋገጠ መረጃ እንደ የተረጋገጠ እውነታ አናቀርብም። የተረጋገጡ ዘገባዎችን፣ ማረጋገጫ ላይ ያሉ መረጃዎችንና ትንታኔን እንለያለን።",
      learnMore:"ተጨማሪ ይወቁ",aboutTitle:"ለመረጃና ለሕዝብ ጥቅም የሚሰራ ሚዲያ።",
      aboutText:"ተልዕኳችን ትክክለኛ፣ ገለልተኛና በኃላፊነት የተዘጋጀ መረጃ ለሕዝብ ማቅረብ እና ምርምርንና ጥልቅ ግንዛቤን ማበረታታት ነው።",
      aboutDetail:"የሕዝብ ጥቅምን፣ የተረጋገጡ እውነታዎችንና የማኅበረሰቡን ድምፅ በማስቀደም ስለ አፍሪካ ቀንድ፣ አፍሪካና ዓለም እንዘግባለን። የተረጋገጡ ዜናዎችን፣ በምርመራ ላይ ያሉ መረጃዎችንና ትንታኔን በግልጽ እንለያለን።",
      aboutCommitment:"SGTVX24 የአርትዖት ነፃነትን ለመጠበቅ፣ የመረጃ ምንጮችን ለመጠበቅ፣ ስህተቶችን ለማረምና በቂ ማስረጃ የሌላቸውን ክሶች ከማተም ለመቆጠብ ቁርጠኛ ነው።",
      principlesLink:"የአርትዖት መርሆዎቻችንን ያንብቡ →",corrections:"ማስተካከያዎች",privacy:"ግላዊነት",rights:"መብቱ በሕግ የተጠበቀ ነው።",disclaimer:"ገለልተኛ የሚዲያ መድረክ።"
    }
  };
  function currentLanguage() {
    try { var v=localStorage.getItem("sgtvx24-language"); if(supported.indexOf(v)!==-1)return v; } catch(e){}
    return "so";
  }
  function apply(lang) {
    var dict=translations[lang]||{};
    document.documentElement.lang=lang;
    document.documentElement.dir=lang==="ar"?"rtl":"ltr";
    document.querySelectorAll("[data-i18n]").forEach(function(el){
      var key=el.getAttribute("data-i18n");
      if(dict[key]) el.textContent=dict[key];
    });
    document.querySelectorAll("[data-lang]").forEach(function(btn){
      var chosen=btn.getAttribute("data-lang")===lang;
      btn.classList.toggle("active",chosen);
      btn.setAttribute("aria-pressed",String(chosen));
      btn.setAttribute("aria-label",names[btn.getAttribute("data-lang")]||"Language");
    });
    document.querySelectorAll(".languages").forEach(function(el){el.setAttribute("translate","no");});
  }
  document.addEventListener("DOMContentLoaded",function(){
    /* Remove the old Google Translate preference cookie. */
    document.cookie="googtrans=; path=/; max-age=0; SameSite=Lax";
    var lang=currentLanguage();
    apply(lang);
    document.querySelectorAll("[data-lang]").forEach(function(btn){
      btn.addEventListener("click",function(){
        var next=btn.getAttribute("data-lang");
        if(supported.indexOf(next)===-1)return;
        try{localStorage.setItem("sgtvx24-language",next);}catch(e){}
        apply(next);
      });
    });
  });
})();

/* Hide failed image assets site-wide without leaving broken-image icons or empty image frames. */
(function () {
  "use strict";
  function removeFailedImage(img) {
    if (!img || img.dataset.imageFailed === "true") return;
    img.dataset.imageFailed = "true";
    img.hidden = true;
    var visual = img.closest("figure.story-visual, figure.story-card-visual, .story-card-image");
    if (visual) visual.hidden = true;
  }
  document.addEventListener("error", function (event) {
    if (event.target && event.target.tagName === "IMG") removeFailedImage(event.target);
  }, true);
  function scanFailedImages() {
    document.querySelectorAll("img").forEach(function (img) {
      if (img.complete && img.naturalWidth === 0) removeFailedImage(img);
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scanFailedImages, { once: true });
  } else {
    scanFailedImages();
  }
})();


/* SGTVX24 2.2 — lightweight accessibility and reading utilities */
(function(){
  "use strict";
  function ready(fn){
    if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",fn,{once:true});
    else fn();
  }
  ready(function(){
    /* Improve keyboard state for language controls. */
    document.querySelectorAll("[data-lang]").forEach(function(button){
      if(!button.hasAttribute("type")) button.type="button";
      if(!button.hasAttribute("aria-pressed")) button.setAttribute("aria-pressed",String(button.classList.contains("active")));
    });

    /* Add lazy loading to editorial images without changing their source URLs. */
    document.querySelectorAll("img").forEach(function(img){
      if(!img.hasAttribute("loading") && !img.closest(".hero")) img.loading="lazy";
      if(!img.hasAttribute("decoding")) img.decoding="async";
    });

    /* External links open safely in a new tab only when the author requested it. */
    document.querySelectorAll('a[target="_blank"]').forEach(function(link){
      var rel=(link.getAttribute("rel")||"").split(/\s+/).filter(Boolean);
      ["noopener","noreferrer"].forEach(function(value){if(rel.indexOf(value)===-1)rel.push(value);});
      link.setAttribute("rel",rel.join(" "));
    });

    /* Current year in any footer element explicitly marked for it. */
    document.querySelectorAll("[data-current-year]").forEach(function(node){
      node.textContent=String(new Date().getFullYear());
    });

    /* Reading progress for long articles; inserted only on article pages. */
    var article=document.querySelector(".article-wrap,article.story,main article");
    if(article){
      var progress=document.createElement("div");
      progress.className="reading-progress";
      progress.setAttribute("role","progressbar");
      progress.setAttribute("aria-label","Reading progress");
      progress.setAttribute("aria-valuemin","0");
      progress.setAttribute("aria-valuemax","100");
      progress.setAttribute("aria-valuenow","0");
      progress.innerHTML='<span></span>';
      document.body.appendChild(progress);
      var fill=progress.firstElementChild;
      var ticking=false;
      function updateProgress(){
        var rect=article.getBoundingClientRect();
        var total=Math.max(1,article.offsetHeight-window.innerHeight);
        var amount=Math.max(0,Math.min(100,(-rect.top/total)*100));
        fill.style.width=amount.toFixed(1)+"%";
        progress.setAttribute("aria-valuenow",String(Math.round(amount)));
        ticking=false;
      }
      window.addEventListener("scroll",function(){
        if(!ticking){window.requestAnimationFrame(updateProgress);ticking=true;}
      },{passive:true});
      window.addEventListener("resize",updateProgress,{passive:true});
      updateProgress();
    }

    /* Back-to-top control appears after the reader scrolls down. */
    var topButton=document.createElement("button");
    topButton.type="button";
    topButton.className="back-to-top";
    topButton.textContent="↑";
    topButton.setAttribute("aria-label","Back to top");
    topButton.hidden=true;
    document.body.appendChild(topButton);
    topButton.addEventListener("click",function(){
      window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
    });
    var scrollTick=false;
    function toggleTopButton(){
      topButton.hidden=window.scrollY<500;
      scrollTick=false;
    }
    window.addEventListener("scroll",function(){
      if(!scrollTick){window.requestAnimationFrame(toggleTopButton);scrollTick=true;}
    },{passive:true});
    toggleTopButton();
  });
})();


/* SGTVX24 2.3 — reader preferences and locally saved stories */
(function(){
 "use strict";
 var KEY="sgtvx24-saved-stories",THEME="sgtvx24-reader-theme";
 function readSaved(){try{var v=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(v)?v:[]}catch(e){return[]}}
 function writeSaved(items){try{localStorage.setItem(KEY,JSON.stringify(items))}catch(e){}}
 function ready(fn){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn,{once:true});else fn()}
 ready(function(){
  var root=document.documentElement,tools=document.querySelector(".header-tools"),theme="light";
  try{theme=localStorage.getItem(THEME)||"light"}catch(e){}
  if(theme!=="dark")theme="light";
  root.setAttribute("data-reader-theme",theme);
  var themeBtn=null,savedBtn=null;
  function refresh(){if(themeBtn)themeBtn.textContent=root.getAttribute("data-reader-theme")==="dark"?"☀ Iftiinka":"◐ Muuqaal madow";if(savedBtn)savedBtn.textContent="Kaydsan ("+readSaved().length+")"}
  function showSaved(){
   var old=document.querySelector(".saved-stories-panel");if(old){old.remove();return}
   var panel=document.createElement("section");panel.className="saved-stories-panel";panel.setAttribute("aria-label","Wararka kaydsan");
   var heading=document.createElement("h2");heading.textContent="Wararka aan kaydsaday";panel.appendChild(heading);
   var items=readSaved();
   if(!items.length){var empty=document.createElement("p");empty.textContent="Weli ma kaydsan warar.";panel.appendChild(empty)}
   items.forEach(function(item){
    var row=document.createElement("div"),link=document.createElement("a"),remove=document.createElement("button");
    link.href=item.href;link.textContent=item.title||"War la kaydiyey";row.appendChild(link);
    remove.type="button";remove.className="reader-tool";remove.textContent="Ka saar";
    remove.addEventListener("click",function(){writeSaved(readSaved().filter(function(x){return x.href!==item.href}));panel.remove();showSaved();refresh()});
    row.appendChild(remove);panel.appendChild(row);
   });
   var close=document.createElement("button");close.type="button";close.className="reader-tool";close.textContent="Xir";close.addEventListener("click",function(){panel.remove()});panel.appendChild(close);
   document.body.appendChild(panel);
  }
  if(tools){
   var bar=document.createElement("div");bar.className="reader-tools";
   themeBtn=document.createElement("button");themeBtn.type="button";themeBtn.className="reader-tool";
   savedBtn=document.createElement("button");savedBtn.type="button";savedBtn.className="reader-tool";
   themeBtn.addEventListener("click",function(){var next=root.getAttribute("data-reader-theme")==="dark"?"light":"dark";root.setAttribute("data-reader-theme",next);try{localStorage.setItem(THEME,next)}catch(e){}refresh()});
   savedBtn.addEventListener("click",showSaved);
   bar.appendChild(themeBtn);bar.appendChild(savedBtn);tools.appendChild(bar);refresh();
  }
  document.querySelectorAll(".latest-card").forEach(function(card){
   var link=card.matches("a")?card:card.querySelector("a[href]");if(!link)return;
   var href=link.getAttribute("href");if(!href)return;
   var title=(card.querySelector("h3")||link).textContent.trim();
   var button=document.createElement("button");button.type="button";button.className="story-save";
   function update(){var found=readSaved().some(function(x){return x.href===href});button.textContent=found?"✓ Waa la kaydiyey":"＋ Kaydi warkan";button.setAttribute("aria-pressed",String(found))}
   button.addEventListener("click",function(){var items=readSaved(),i=items.findIndex(function(x){return x.href===href});if(i>=0)items.splice(i,1);else items.unshift({title:title,href:href});writeSaved(items);update();refresh()});
   card.appendChild(button);update();
  });
 });
})();


/* SGTVX24 multilingual navigation support — shared across every page. */
(function () {
  "use strict";
  var labels = {
    so: {home:"Bogga hore",news:"Wararka",research:"Cilmi-baaris",analysis:"Falanqayn",library:"Raad-Reeb",about:"Nagu saabsan",standards:"Heerarka tifaftirka",independence:"Xeerka madaxbannaanida",community:"Bulshada",weather:"Cimilada Qabridahar",rates:"Sarifka lacagaha",vision:"Himilada",search:"Raadi",contact:"Xiriir",corrections:"Sixitaanno",privacy:"Asturnaanta",agriculture:"Beeraha iyo xoolaha",aviation:"Duulimaad iyo gaadiid",economy:"Ganacsi iyo dhaqaale",climate:"Cimilo iyo deegaan",culture:"Dhaqan iyo taariikh",briefing:"Warbixin kooban",education:"Waxbarasho iyo dhalinyaro",energy:"Tamarta iyo kaabayaasha",factcheck:"Xaqiijinta xogta",health:"Caafimaadka dadweynaha",humanitarian:"Arrimaha bani'aadamnimo",relations:"Xiriirka caalamiga",science:"Saynis iyo tiknoolaji",tobacco:"Tubaako iyo caafimaadka",notice:"Ogeysiis: qoraalka maqaalka waxaa lagu soo bandhigayaa luuqaddii asalka ahayd haddii aan nuqul turjuman oo la hubiyey jirin."},
    en: {home:"Home",news:"News",research:"Research",analysis:"Analysis",library:"Archive",about:"About",standards:"Editorial Standards",independence:"Editorial Independence",community:"Community",weather:"Qabridahar Weather",rates:"Exchange Rates",vision:"Our Vision",search:"Search",contact:"Contact",corrections:"Corrections",privacy:"Privacy",agriculture:"Agriculture & Livestock",aviation:"Aviation & Transport",economy:"Business & Economy",climate:"Climate & Environment",culture:"Culture & History",briefing:"Daily Briefing",education:"Education & Youth",energy:"Energy & Infrastructure",factcheck:"Fact-checking",health:"Public Health",humanitarian:"Humanitarian Affairs",relations:"International Relations",science:"Science & Technology",tobacco:"Tobacco & Public Health",notice:"Notice: article text remains in its original publication language unless a reviewed translated edition is available."},
    am: {home:"መነሻ",news:"ዜና",research:"ምርምር",analysis:"ትንታኔ",library:"ታሪክ ማህደር",about:"ስለ እኛ",standards:"የአርትዖት መስፈርቶች",independence:"የአርትዖት ነፃነት",community:"ማህበረሰብ",weather:"የቀብሪደሃር የአየር ሁኔታ",rates:"የምንዛሬ ተመኖች",vision:"ራዕያችን",search:"ፈልግ",contact:"ያግኙን",corrections:"ማስተካከያዎች",privacy:"ግላዊነት",agriculture:"ግብርናና እንስሳት",aviation:"አቪዬሽንና ትራንስፖርት",economy:"ንግድና ኢኮኖሚ",climate:"የአየር ንብረትና አካባቢ",culture:"ባህልና ታሪክ",briefing:"ዕለታዊ ማጠቃለያ",education:"ትምህርትና ወጣቶች",energy:"ኃይልና መሠረተ ልማት",factcheck:"የእውነታ ማረጋገጫ",health:"የሕዝብ ጤና",humanitarian:"ሰብአዊ ጉዳዮች",relations:"ዓለም አቀፍ ግንኙነት",science:"ሳይንስና ቴክኖሎጂ",tobacco:"ትምባሆና የሕዝብ ጤና",notice:"ማስታወሻ፦ የተገመገመ ትርጉም ካልተዘጋጀ የጽሑፉ ዋና ቋንቋ ይጠበቃል።"},
    ar: {home:"الرئيسية",news:"الأخبار",research:"البحوث",analysis:"التحليل",library:"الأرشيف",about:"من نحن",standards:"المعايير التحريرية",independence:"الاستقلال التحريري",community:"المجتمع",weather:"طقس قَبْرِدَهَار",rates:"أسعار الصرف",vision:"رؤيتنا",search:"بحث",contact:"اتصل بنا",corrections:"التصحيحات",privacy:"الخصوصية",agriculture:"الزراعة والثروة الحيوانية",aviation:"الطيران والنقل",economy:"الأعمال والاقتصاد",climate:"المناخ والبيئة",culture:"الثقافة والتاريخ",briefing:"موجز يومي",education:"التعليم والشباب",energy:"الطاقة والبنية التحتية",factcheck:"التحقق من المعلومات",health:"الصحة العامة",humanitarian:"الشؤون الإنسانية",relations:"العلاقات الدولية",science:"العلوم والتكنولوجيا",tobacco:"التبغ والصحة العامة",notice:"تنبيه: يبقى نص المقال بلغته الأصلية ما لم تتوفر نسخة مترجمة ومراجعة."}
  };
  var hrefKeys = {
    "index.html":"home","news.html":"news","research.html":"research","analysis.html":"analysis",
    "raad-reeb.html":"library","about.html":"about","editorial-policy.html":"standards",
    "editorial-independence.html":"independence","community.html":"community","weather.html":"weather",
    "exchange-rates.html":"rates","vision.html":"vision","corrections.html":"corrections","privacy.html":"privacy",
    "agriculture-livestock.html":"agriculture","aviation-transport.html":"aviation","business-economy.html":"economy",
    "climate-environment.html":"climate","culture-history.html":"culture","daily-briefing.html":"briefing",
    "education-youth.html":"education","energy-infrastructure.html":"energy","fact-check.html":"factcheck",
    "health-public.html":"health","humanitarian-affairs.html":"humanitarian","international-relations.html":"relations",
    "science-technology.html":"science","tobacco-public-health.html":"tobacco"
  };
  function selected() {
    try { var value=localStorage.getItem("sgtvx24-language"); if(labels[value]) return value; } catch(e) {}
    return "so";
  }
  function applySharedLanguage(lang) {
    var dict=labels[lang]||labels.so;
    document.querySelectorAll(".main-nav a, .footer-links a, .mobile-nav a, .bottom-nav a").forEach(function(a) {
      var href=(a.getAttribute("href")||"").split("#")[0].replace(/^.*\//,"");
      var key=hrefKeys[href];
      if (key && dict[key]) a.textContent=dict[key];
      else if ((a.getAttribute("href")||"").indexOf("#homepage-news-search")===0) a.textContent=dict.search;
      else if ((a.getAttribute("href")||"").indexOf("#contact")!==-1) a.textContent=dict.contact;
    });
    var notice=document.getElementById("sgtvx24-language-notice");
    if(!notice) {
      notice=document.createElement("aside");
      notice.id="sgtvx24-language-notice";
      notice.setAttribute("role","note");
      notice.style.cssText="max-width:1180px;margin:10px auto;padding:9px 14px;border:1px solid rgba(180,145,70,.35);border-radius:8px;font-size:13px;line-height:1.5;color:inherit;background:rgba(180,145,70,.07)";
      var header=document.querySelector(".site-header");
      if(header && header.parentNode) header.parentNode.insertBefore(notice,header.nextSibling);
      else document.body.insertBefore(notice,document.body.firstChild);
    }
    notice.textContent=dict.notice;
    notice.lang=lang;
    notice.dir=lang==="ar"?"rtl":"ltr";
  }
  document.addEventListener("DOMContentLoaded",function(){
    var lang=selected();
    if(!document.querySelector(".languages")) {
      var header=document.querySelector(".header-inner, .site-header .container");
      if(header) {
        var group=document.createElement("div");
        group.className="languages";
        group.setAttribute("aria-label","Choose language");
        [["so","SO"],["en","EN"],["am","አማ"],["ar","ع"]].forEach(function(item){
          var button=document.createElement("button");
          button.type="button"; button.className="lang"; button.dataset.lang=item[0]; button.textContent=item[1];
          group.appendChild(button);
        });
        header.appendChild(group);
      }
    }
    applySharedLanguage(lang);
    document.querySelectorAll("[data-lang]").forEach(function(button){
      button.addEventListener("click",function(){
        var next=button.getAttribute("data-lang");
        if(!labels[next]) return;
        try { localStorage.setItem("sgtvx24-language",next); } catch(e) {}
        applySharedLanguage(next);
      });
    });
  });
})();
