(() => {
"use strict";
const $ = (s, root=document) => root.querySelector(s);
const el = (tag, cls, text) => { const n=document.createElement(tag); if(cls)n.className=cls; if(text!==undefined)n.textContent=text; return n; };
const safeUrl = value => { try { const u=new URL(value,location.href); return ["http:","https:"].includes(u.protocol) ? u.href : (String(value).startsWith("#") ? String(value) : "#"); } catch { return "#"; } };
let siteData = {};
const text = (id,value) => { const n=document.getElementById(id); if(n && value!==undefined && value!==null)n.textContent=String(value); };
const paragraphs = (id,value) => { const n=document.getElementById(id); if(!n)return; n.replaceChildren(); String(value||"").split(/\n\s*\n/).forEach(part=>{if(part.trim())n.append(el("p","",part.trim()));}); };
const link = (node,url,label) => { if(!node)return; node.href=safeUrl(url||"#"); if(label!==undefined)node.textContent=label; };
function cards(id,items,feature=false){const root=document.getElementById(id);if(!root)return;root.replaceChildren();(Array.isArray(items)?items:[]).forEach(item=>{const card=el("article","card");const ico=el("div","ico",item.icon||"✦");const body=feature?el("div"):card;const h=el("h3","",item.title||item.name||"");const p=el("p","",item.desc||item.sub||"");if(feature){card.classList.add("feature-card");card.append(ico,body);body.append(h,p);}else card.append(ico,h,p);if(item.meta)card.append(el("span","meta",item.meta));root.append(card);});}
function renderList(id,items,type){const root=document.getElementById(id);if(!root)return;root.replaceChildren();(Array.isArray(items)?items:[]).forEach(item=>{let node;if(type==="timeline"){node=el("article","event");node.append(el("b","",item.date||""),el("h3","",item.title||""),el("p","",item.desc||""));}else if(type==="dept"){node=el("div","dept");node.append(el("b","",item.name||""),el("small","",item.sub||""));}else if(type==="stat"){node=el("div","stat-card");node.append(el("b","",item.value||""),el("span","",item.label||""));}else if(type==="gallery"){node=el("div","gallery-item");if(item.bg)node.style.background=item.bg;node.append(el("span","gallery-icon",item.icon||"۞"),el("span","",item.title||""));}root.append(node);});}
function setTheme(){const saved=localStorage.getItem("di-theme");if(saved==="dark"||(saved!=="light"&&siteData.defaultDark===true))document.body.classList.add("dark");}
function render(data){
siteData=data||{};
const c=data.colors||{};Object.entries(c).forEach(([k,v])=>{if(/^(green|green2|emerald|gold|cream|paper|ink)$/.test(k)&&typeof v==="string")document.documentElement.style.setProperty("--"+k,v);});
if(data.radius)document.documentElement.style.setProperty("--radius",Math.max(0,Math.min(48,Number(data.radius)))+"px");
if(data.fontSize)document.body.style.fontSize=Math.max(14,Math.min(24,Number(data.fontSize)))+"px";
if(data.fontFamily)document.body.style.fontFamily='"'+String(data.fontFamily).replace(/[";]/g,"")+'", "Hind Siliguri", sans-serif';
if(data.heroBg) $(".hero").style.background=data.heroBg;if(data.toplineBg)$(".topline").style.background=data.toplineBg;if(data.footerBg)$(".footer").style.background=data.footerBg;
document.title=data.siteTitle||"দাওয়াতে ইসলামী";
["siteTitle","brandSub","toplineLeft","toplineRight","heroEyebrow","heroTitle","heroDesc","heroArabic","heroArchTitle","heroArchSub","aboutKicker","aboutHeading","aboutSub","aboutPanelTitle","aboutPanelText","publishedStatsNote","founderKicker","founderHeading","founderTitle","founderName","founderQuote","founderQuoteArabic","historyKicker","historyHeading","historySub","aimsKicker","aimsHeading","activitiesKicker","activitiesHeading","educationKicker","educationHeading","departmentsKicker","departmentsHeading","welfareKicker","welfareHeading","leadershipKicker","leadershipHeading","successorName","successorTitle","galleryKicker","galleryHeading","donationTitle","donationBody","footerTitle","footerAbout","contactAddress","contactPhone","contactEmail","copyrightText"].forEach(k=>text(k,data[k]));
paragraphs("aboutBody",data.aboutBody);paragraphs("founderBody",data.founderBody);paragraphs("successorBody",data.successorBody);
renderList("heroStats",data.heroStats,"stat");renderList("publishedStats",data.publishedStats,"stat");renderList("historyList",data.history,"timeline");renderList("departmentsList",data.departments,"dept");renderList("galleryList",data.gallery,"gallery");
cards("aimsList",data.aims);cards("activitiesList",data.activities);cards("educationList",data.education);cards("welfareList",data.welfare);cards("internationalList",data.international,true);
const founderImg=$("#founderImage");if(founderImg){founderImg.src=safeUrl(data.founderImage);founderImg.alt=data.founderName||"প্রতিষ্ঠাতা";}
const successorImg=$("#successorImage");if(successorImg){successorImg.src=safeUrl(data.successorImage);successorImg.alt=data.successorName||"উত্তরসূরি";}
link($("#founderLink"),data.founderLink);link($("#successorLink"),data.successorLink);link($("#donationButton"),data.donationUrl,data.donationButton||"অফিসিয়াল তথ্য দেখুন");link($("#contactWebsite"),data.contactWebsite,data.contactWebsite||"ওয়েবসাইট");
const pills=$("#aboutPills");if(pills){pills.replaceChildren();(data.aboutPills||[]).forEach(v=>pills.append(el("span","pill",v)));}
const nav=[["হোম","home"],["পরিচিতি","about"],["পরিসংখ্যান","stats"],["প্রতিষ্ঠাতা","founder"],["ইতিহাস","history"],["লক্ষ্য","aims"],["কার্যক্রম","activities"],["শিক্ষা","education"],["বিভাগ","departments"],["সেবা","welfare"],["আন্তর্জাতিক","international"],["নেতৃত্ব","leadership"],["গ্যালারি","gallery"]];
["desktopNav","mobilemenu"].forEach(id=>{const root=document.getElementById(id);if(!root)return;root.replaceChildren();nav.forEach(([label,href])=>{const a=el("a","",label);a.href="#"+href;root.append(a);});});
const fl=$("#footerLinks");if(fl){fl.replaceChildren();(data.footerLinks||[]).forEach(item=>{const a=el("a","",item.label||"লিংক");a.href=safeUrl(item.url);fl.append(a);});}
const visibility=data.sections||{};Object.entries(visibility).forEach(([id,show])=>{const node=document.getElementById(id);if(node)node.hidden=show===false;});
setTheme();bindInteractions();
}
function bindInteractions(){
const body=document.body;const toggle=()=>{body.classList.toggle("dark");localStorage.setItem("di-theme",body.classList.contains("dark")?"dark":"light");};
$("#themeToggle")?.addEventListener("click",toggle);$("#readingTheme")?.addEventListener("click",toggle);
$("#hamb")?.addEventListener("click",()=>$("#mobilemenu")?.classList.toggle("open"));
$("#mobilemenu")?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("#mobilemenu").classList.remove("open")));
$("#searchJump")?.addEventListener("click",()=>$("#search")?.scrollIntoView({behavior:"smooth"}));
$("#topBtn")?.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
let size=Number(siteData.fontSize)||17;
$("#fontUp")?.addEventListener("click",()=>{size=Math.min(24,size+1);body.style.fontSize=size+"px";});
$("#fontDown")?.addEventListener("click",()=>{size=Math.max(14,size-1);body.style.fontSize=size+"px";});
const searchable=[];const add=(arr,section)=>{(arr||[]).forEach(x=>searchable.push({title:x.title||x.name||"",desc:x.desc||x.sub||"",section}));};
add(siteData.aims,"aims");add(siteData.activities,"activities");add(siteData.education,"education");add(siteData.departments,"departments");add(siteData.welfare,"welfare");add(siteData.international,"international");add(siteData.history,"history");
searchable.push({title:"দাওয়াতে ইসলামী",desc:siteData.aboutBody||"",section:"about"},{title:siteData.founderName||"প্রতিষ্ঠাতা",desc:siteData.founderBody||"",section:"founder"});
const search=()=>{const q=($("#searchInput")?.value||"").trim().toLocaleLowerCase("bn");const out=$("#searchResults");if(!out)return;out.replaceChildren();if(!q){out.append(el("div","empty","অনুসন্ধানের জন্য একটি শব্দ লিখুন।"));return;}const hits=searchable.filter(x=>(x.title+" "+x.desc).toLocaleLowerCase("bn").includes(q));if(!hits.length){out.append(el("div","empty","মিল পাওয়া যায়নি। অন্য শব্দ দিয়ে চেষ্টা করুন।"));return;}hits.slice(0,30).forEach(x=>{const a=el("a","result");a.href="#"+x.section;a.append(el("b","",x.title),el("span","", " — "+x.desc));out.append(a);});};
$("#searchBtn")?.addEventListener("click",search);$("#searchInput")?.addEventListener("keydown",e=>{if(e.key==="Enter")search();});
}
fetch("./data.json?v="+Date.now(),{cache:"no-store"}).then(r=>{if(!r.ok)throw new Error("data.json পাওয়া যায়নি");return r.json();}).then(render).catch(err=>{console.error(err);document.body.insertAdjacentHTML("afterbegin",'<p style="padding:12px;text-align:center;background:#fff0e8;color:#922">ওয়েবসাইটের তথ্য লোড করা যায়নি। data.json ফাইলটি একই ফোল্ডারে আছে কি না দেখুন।</p>');});
})();