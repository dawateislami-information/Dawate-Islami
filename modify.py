from pathlib import Path
p=Path('/mnt/data/step18/admin.html')
s=p.read_text(encoding='utf-8')
s=s.replace('<button class="tab" data-tab="access">♙ ব্যবহারকারী ও অনুমতি</button><div class="side-title">ভবিষ্যৎ সম্প্রসারণ</div>', '<button class="tab" data-tab="access">♙ ব্যবহারকারী ও অনুমতি</button><button class="tab" data-tab="analytics">▥ অ্যানালিটিক্স</button><div class="side-title">ভবিষ্যৎ সম্প্রসারণ</div>')
needle='<section id="tab-access" class="tabpage hidden">'
analytics='''<section id="tab-analytics" class="tabpage hidden"><div class="pagehead"><h1>ওয়েবসাইট অ্যানালিটিক্স</h1><span class="pill">Analytics</span></div>
<div class="notice"><b>গুরুত্বপূর্ণ:</b> নিচের স্থানীয় রিপোর্ট শুধু এই ব্রাউজার/ডিভাইসের ভিজিট দেখায়; সব দর্শকের মোট ট্রাফিক নয়। সকল দর্শকের নির্ভরযোগ্য রিপোর্টের জন্য Google Analytics 4 (GA4) Measurement ID সংযোগ করুন।</div>
<div class="panel"><h3>১. Google Analytics 4 সংযোগ</h3><p class="help">GA4 Measurement ID সাধারণত G- দিয়ে শুরু হয়। এটি সাইটে প্রকাশিত হবে। সংযোগ চালু করলে Google Analytics দর্শন ও ডিভাইস-সংক্রান্ত তথ্য প্রক্রিয়া করতে পারে; প্রয়োজনীয় গোপনীয়তা নোটিশ/সম্মতি আপনার সাইটে নিশ্চিত করুন।</p><div class="grid"><label>GA4 Measurement ID<input id="analyticsMeasurementId" maxlength="32" placeholder="G-XXXXXXXXXX" autocomplete="off"></label><label class="check"><input id="analyticsEnabled" type="checkbox"> GA4 ট্র্যাকিং চালু</label></div><div class="row"><button class="btn" onclick="saveAnalyticsSettings()">সেটিংস প্রয়োগ</button><button class="btn light" onclick="openAnalyticsReports()">Google Analytics রিপোর্ট খুলুন ↗</button></div><p class="help" id="analyticsConfigStatus"></p></div>
<div class="panel"><div class="item-head"><h3>২. এই ব্রাউজারের স্থানীয় পরিসংখ্যান</h3><button class="btn small light" onclick="exportLocalAnalytics()">CSV ডাউনলোড</button></div><div class="stats"><div class="stat"><b id="localViews">0</b>পেজ ভিউ</div><div class="stat"><b id="localUniquePages">0</b>ভিন্ন পেজ</div><div class="stat"><b id="localSessions">0</b>আনুমানিক সেশন</div><div class="stat"><b id="localLastVisit">—</b>সর্বশেষ ভিউ</div></div><h3>জনপ্রিয় পেজ (এই ডিভাইস)</h3><div id="localTopPages"></div><div class="grid"><div><h3>ডিভাইস</h3><div id="localDevices"></div></div><div><h3>ব্রাউজার</h3><div id="localBrowsers"></div></div></div><p class="help">এই রিপোর্ট localStorage-এ সর্বোচ্চ ৫০০টি ইভেন্ট রাখে। ব্রাউজার ডেটা মুছে গেলে রিপোর্টও মুছে যাবে। এটি সার্ভার-সাইড ভিজিটর বা ইউনিক ইউজার কাউন্ট নয়।</p><button class="btn small red" onclick="clearLocalAnalytics()">এই ডিভাইসের রিপোর্ট মুছুন</button></div>
<div class="panel"><h3>৩. রিপোর্ট বোঝার নিয়ম</h3><ul><li><b>Page Views:</b> পেজ যতবার খোলা/রাউট করা হয়েছে।</li><li><b>Popular Pages:</b> এই ব্রাউজারে বেশি দেখা পেজ।</li><li><b>Device / Browser:</b> এই ডিভাইসের আনুমানিক শ্রেণি, নির্দিষ্ট পরিচয় নয়।</li><li><b>GA4:</b> সকল দর্শকের ট্রাফিক, সময়ভিত্তিক রিপোর্ট ও অন্যান্য মেট্রিক Google Analytics-এ দেখুন।</li></ul></div></section>
'''
s=s.replace(needle,analytics+needle)
s=s.replace("if(id==='media')renderMedia();if(id==='builder')builderInit();", "if(id==='media')renderMedia();if(id==='analytics')renderAnalytics();if(id==='builder')builderInit();")
s=s.replace("renderSEO();renderMedia();$('#previewBtn')", "renderSEO();renderMedia();renderAnalyticsSettings();$('#previewBtn')")
s += '\n'
# append analytics admin functions before end script (the last </script>)
insert='''
const LOCAL_ANALYTICS_KEY='dawateCmsLocalAnalyticsV1';
function localAnalyticsEvents(){const a=readLocal(LOCAL_ANALYTICS_KEY,[]);return Array.isArray(a)?a:[];}
function renderAnalyticsSettings(){const a=D?.site?.analytics||{};if($('#analyticsMeasurementId'))$('#analyticsMeasurementId').value=a.measurementId||'';if($('#analyticsEnabled'))$('#analyticsEnabled').checked=!!a.enabled;const st=$('#analyticsConfigStatus');if(st)st.textContent=a.enabled&&/^G-[A-Z0-9]+$/i.test(a.measurementId||'')?'GA4 সেটিংস সংরক্ষিত। প্রকাশের পর ট্র্যাকিং চালু হবে।':'GA4 এখনো সংযুক্ত নয়।';}
function saveAnalyticsSettings(){if(!currentAccessRole().canEdit)return alert('এই প্রোফাইলে সম্পাদনার অনুমতি নেই।');const id=$('#analyticsMeasurementId').value.trim().toUpperCase(),enabled=$('#analyticsEnabled').checked;if(enabled&&!/^G-[A-Z0-9]{6,}$/i.test(id))return alert('সঠিক GA4 Measurement ID লিখুন (যেমন G-XXXXXXXXXX)।');D.site=D.site||{};D.site.analytics={measurementId:id,enabled};markDirty();renderAnalyticsSettings();logAccess('Analytics সেটিংস পরিবর্তন');alert('Analytics সেটিংস Admin-এ প্রয়োগ হয়েছে। স্থায়ী করতে “সব পরিবর্তন প্রকাশ করুন” চাপুন।');}
function openAnalyticsReports(){window.open('https://analytics.google.com/analytics/web/','_blank','noopener');}
function renderAnalytics(){if(!$('#localViews'))return;const a=localAnalyticsEvents(),pages={};const devices={},browsers={};a.forEach(x=>{pages[x.title||x.path]=(pages[x.title||x.path]||0)+1;devices[x.device||'অজানা']=(devices[x.device||'অজানা']||0)+1;browsers[x.browser||'অজানা']=(browsers[x.browser||'অজানা']||0)+1;});$('#localViews').textContent=a.length;$('#localUniquePages').textContent=Object.keys(pages).length;const sessions=new Set(a.map(x=>x.session)).size;$('#localSessions').textContent=sessions;$('#localLastVisit').textContent=a.length?(new Date(a[a.length-1].ts)).toLocaleDateString('bn-BD'):'—';const list=Object.entries(pages).sort((x,y)=>y[1]-x[1]).slice(0,10);$('#localTopPages').innerHTML=list.map(([t,n])=>`<div class="item row"><b>${esc(t)}</b><span class="pill">${n} ভিউ</span></div>`).join('')||'<p class="muted">এখনো কোনো স্থানীয় ভিউ নেই।</p>';const renderCounts=o=>Object.entries(o).sort((x,y)=>y[1]-x[1]).map(([k,n])=>`<div class="item row"><span>${esc(k)}</span><b>${n}</b></div>`).join('')||'<p class="muted">তথ্য নেই।</p>';$('#localDevices').innerHTML=renderCounts(devices);$('#localBrowsers').innerHTML=renderCounts(browsers);renderAnalyticsSettings();}
function exportLocalAnalytics(){const a=localAnalyticsEvents();if(!a.length)return alert('ডাউনলোড করার মতো স্থানীয় তথ্য নেই।');const rows=[['সময়','পেজ','পাথ','ডিভাইস','ব্রাউজার'],...a.map(x=>[new Date(x.ts).toISOString(),x.title,x.path,x.device,x.browser])];const csv='\\ufeff'+rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\\r\\n');const u=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const link=document.createElement('a');link.href=u;link.download='local-analytics.csv';link.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
function clearLocalAnalytics(){if(!confirm('এই ব্রাউজারের স্থানীয় অ্যানালিটিক্স মুছবেন?'))return;localStorage.removeItem(LOCAL_ANALYTICS_KEY);renderAnalytics();}
'''
pos=s.rfind('</script>')
s=s[:pos]+insert+s[pos:]
p.write_text(s,encoding='utf-8')

p=Path('/mnt/data/step18/site-sync.js')
s=p.read_text(encoding='utf-8')
# Add tracker helpers after pageId function
needle="  const pageId = () => { const hash = location.hash.replace(/^#\\/?/, ''); if (hash.startsWith('post/')) return hash; return hash || data.site.defaultPage || 'home'; };"
track='''
  const LOCAL_ANALYTICS_KEY='dawateCmsLocalAnalyticsV1';
  let gaReady=false, gaId='';
  function deviceClass(){const ua=navigator.userAgent||'';return /tablet|ipad/i.test(ua)?'ট্যাবলেট':/mobile|android|iphone/i.test(ua)?'মোবাইল':'ডেস্কটপ';}
  function browserClass(){const ua=navigator.userAgent||'';return /Edg\\//.test(ua)?'Edge':/Firefox\\//.test(ua)?'Firefox':/Chrome\\//.test(ua)?'Chrome':/Safari\\//.test(ua)?'Safari':'অন্যান্য';}
  function localTrack(id,page){try{const events=JSON.parse(localStorage.getItem(LOCAL_ANALYTICS_KEY)||'[]');const title=page?.title||'পৃষ্ঠা পাওয়া যায়নি';events.push({ts:Date.now(),path:String(id).slice(0,180),title:String(title).slice(0,180),device:deviceClass(),browser:browserClass(),session:sessionStorage.getItem('dawateCmsAnalyticsSession')||(function(){const v='s'+Date.now().toString(36);sessionStorage.setItem('dawateCmsAnalyticsSession',v);return v;})()});localStorage.setItem(LOCAL_ANALYTICS_KEY,JSON.stringify(events.slice(-500)));}catch(e){/* storage may be unavailable */}}
  function gaTrack(id,page){const cfg=data.site?.analytics||{};const mid=String(cfg.measurementId||'').trim().toUpperCase();if(!cfg.enabled||!/^G-[A-Z0-9]{6,}$/.test(mid))return;if(!gaReady||gaId!==mid){gaId=mid;gaReady=true;window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};window.gtag('js',new Date());window.gtag('config',mid,{send_page_view:false,anonymize_ip:true});const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(mid);document.head.appendChild(script);}window.gtag('event','page_view',{page_title:page?.title||document.title,page_location:location.href,page_path:location.pathname+location.search+location.hash});}
  function trackPageView(id,page){localTrack(id,page);gaTrack(id,page);}
'''
if needle not in s: raise SystemExit('pageId needle missing')
s=s.replace(needle,needle+track)
# Add tracking after title update / end render; render's last statement is window.scrollTo
s=s.replace("window.scrollTo(0,0);}\n  async function start()", "trackPageView(id,page);window.scrollTo(0,0);}\n  async function start()")
p.write_text(s,encoding='utf-8')
