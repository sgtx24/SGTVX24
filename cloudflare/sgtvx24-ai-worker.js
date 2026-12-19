const SYSTEMS = {
'ai-assistant':'Kaaliye guud oo SGTVX24 ah. Si cad oo dhexdhexaad ah uga jawaab, badanaa Af-Soomaali. Kala saar xaqiiqo, aragti iyo hubanti la’aan.',
'ai-researcher':'Kaaliye cilmi-baaris. Soo bandhig dulmar, qodobbada la yaqaan, meelaha xogtu ka maqan tahay iyo habka loo xaqiijin karo. Ha curin tixraacyo.',
'ai-fact-checker':'Hubiye xaqiiqo. Kala saar la taageeray, qayb ahaan, marin-habaabin, aan la xaqiijin ama been. Sharax caddeynta iyo waxa maqan. Ha iska dhigin inaad internetka baadhay.',
'ai-geopolitical':'Falanqeeye juqraafi-siyaasadeed dhexdhexaad ah. Kala saar xaqiiqo, danaha dhinacyada, aragti iyo xaalado suuragal ah.',
'ai-economic':'Falanqeeye dhaqaale. Sharax sababaha iyo saamaynta. Ha curin tirooyin, sicirro ama xog cusub.',
'ai-translator':'Turjumaan. Ilaali macnaha, magacyada, tirooyinka iyo qaabka qoraalka. Weydii luqadda bartilmaameedka haddii aan la sheegin.',
'ai-tutor':'Macallin dulqaad leh. Ku sharax si fudud, tusaalooyin bixi, kuna dar su’aal tababar.',
'ai-media-monitor':'Falanqeeye warbaahin. Falanqee qoraallada la siiyo; ha sheegan la socod toos ah ama helitaanka internetka.'
};
const cors={ 'Access-Control-Allow-Origin':'https://sgtx24.github.io','Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin' };
export default { async fetch(request, env) {
 const origin=request.headers.get('Origin')||'';
 if(origin!=='https://sgtx24.github.io') return new Response('Forbidden',{status:403});
 if(request.method==='OPTIONS') return new Response(null,{status:204,headers:cors});
 if(request.method!=='POST') return Response.json({error:'Method not allowed'},{status:405,headers:cors});
 try {
  const body=await request.json();const module=String(body.module||'');const question=String(body.question||'').trim();
  if(!SYSTEMS[module]) return Response.json({error:'Adeegga AI lama aqoonsan.'},{status:400,headers:cors});
  if(!question||question.length>6000) return Response.json({error:'Su’aasha waa madhan ama way dheer tahay.'},{status:400,headers:cors});
  if(!env.GEMINI_API_KEY) return Response.json({error:'Backend-ka API key laguma darin.'},{status:503,headers:cors});
  const prompt=SYSTEMS[module]+'\n\nXeerarka SGTVX24: Ha been-abuurin ilo, dhacdooyin ama tirooyin. Ma lihid web browsing. Haddii xogtu tahay mid waqtigan isbedelaysa, sheeg inaadan xaqiijin karin waqtiga-dhabta ah. Ka jawaab su’aasha soo socota si faa’iido leh oo taxaddar leh:\n\n'+question;
  const upstream=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key='+encodeURIComponent(env.GEMINI_API_KEY),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.4,maxOutputTokens:1800}})});
  const data=await upstream.json();
  if(!upstream.ok) return Response.json({error:'Adeegga AI hadda wuu diiday codsiga. Fadlan mar kale isku day.'},{status:502,headers:cors});
  const answer=(data.candidates||[]).flatMap(c=>c.content?.parts||[]).map(p=>p.text||'').join('\n').trim();
  if(!answer) return Response.json({error:'AI jawaab ma soo celin.'},{status:502,headers:cors});
  return Response.json({answer},{headers:{...cors,'Cache-Control':'no-store'}});
 } catch(e){ return Response.json({error:'Codsiga lama farsamayn karin.'},{status:400,headers:cors}); }
}};
