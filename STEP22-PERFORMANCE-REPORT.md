# STEP 22 — PROFESSIONAL PERFORMANCE OPTIMIZATION

## কাজের সারাংশ
বিদ্যমান ডিজাইন, CMS ডেটা, পেজ/পোস্ট এবং প্রকাশনা-প্রবাহ অক্ষত রেখে সীমিত ও নিরাপদ ফ্রন্টএন্ড পারফরম্যান্স উন্নয়ন করা হয়েছে।

## সম্পন্ন কাজ
1. **Static data loading:** `data.json` আনার সময় প্রতিবার timestamp query যোগ করে cache সম্পূর্ণ এড়িয়ে যাওয়া বন্ধ করা হয়েছে। এখন `cache: no-cache` ব্যবহার করে ব্রাউজার প্রয়োজনমতো revalidation করতে পারে।
2. **Image loading:** সাধারণ content image, card image, post image, rich-text image এবং Admin media preview-তে lazy loading ও asynchronous decoding যোগ করা হয়েছে।
3. **Embedded content:** আগের lazy iframe loading অক্ষত রাখা হয়েছে।
4. **Section rendering:** দীর্ঘ পেজে পর্দার বাইরে থাকা section-এর rendering কাজ ব্রাউজারকে প্রয়োজনমতো পিছিয়ে দেওয়ার জন্য `content-visibility: auto` ও intrinsic size hint যোগ করা হয়েছে।
5. **External font:** Hind Siliguri stylesheet-এ আগে থেকেই থাকা `display=swap` ও font preconnect অক্ষত রাখা হয়েছে।
6. **No new dependency:** নতুন কোনো third-party JavaScript library বা build dependency যোগ করা হয়নি।

## গুরুত্বপূর্ণ সংরক্ষণ
- `data.json`-এর কনটেন্ট বা রেকর্ড পরিবর্তন করা হয়নি।
- Admin workflow, GitHub publish API এবং RSS fetch-এর cache policy পরিবর্তন করা হয়নি।
- Hero background image-কে lazy loading-এ নেওয়া হয়নি, কারণ সেটি প্রথম দৃশ্যের অংশ হতে পারে।
- মূল image URL বা media file মুছে/রূপান্তর করা হয়নি।

## পরিবর্তিত ফাইল
- `index.html`
- `site-sync.js`
- `admin.html`
- `README.txt`
- `STEP22-PERFORMANCE-REPORT.md`

## যাচাই
- JavaScript syntax check
- JSON parse ও data preservation check
- HTML parser check
- ZIP integrity check

## পরিমাপ ও সীমাবদ্ধতা
বাস্তব Android device/browser, Lighthouse, PageSpeed Insights বা Web Vitals রান করা হয়নি। তাই কোনো নির্দিষ্ট load-time, LCP, CLS, INP বা Lighthouse score দাবি করা হচ্ছে না। `content-visibility` আধুনিক ব্রাউজারে সমর্থিত; পুরোনো ব্রাউজার এটি উপেক্ষা করতে পারে।
GitHub Pages-এ response cache header এই repository-র static HTML/JS দিয়ে নিয়ন্ত্রণ করা যায় না। `no-cache` ব্রাউজারকে revalidation করতে বলে; এটি server-side cache configuration নয়।
ছবির ফাইলের আকার কমানো হয়নি, কারণ প্রকৃত image assets-এর আকার ও visual quality পরীক্ষা করে compression করা এই ধাপে সম্ভব হয়নি। পরবর্তী সময়ে অনুমোদিত WebP/AVIF variant ও responsive `srcset` যোগ করা যেতে পারে।
