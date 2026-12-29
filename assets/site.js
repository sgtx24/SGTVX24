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
