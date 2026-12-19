দাওয়াতে ইসলামী — Professional No-Code CMS
Release: v26 / Step 23 Final Testing Package

মূল ফাইল:
- index.html: Public website
- admin.html: বাংলা Admin Panel
- data.json: Website ও CMS data
- site-sync.js: Public website data/rendering logic
- data.schema.json: JSON Schema specification

এই প্যাকেজটি Step 22-এর v25 ZIP থেকে তৈরি। Step 23-এ বিদ্যমান
কোড ও ডেটার static validation, structure checks এবং regression review করা হয়েছে।
কোনো CMS content record পরিবর্তন করা হয়নি। README আগের release-এর পুরোনো
বর্ণনা থেকে বর্তমান package-এর সঙ্গে সামঞ্জস্যপূর্ণ করা হয়েছে।

স্থানীয়ভাবে যাচাইকৃত:
- ZIP integrity
- data.json ও data.schema.json JSON parsing
- JSON Schema Draft 2020-12 validation
- index.html, admin.html structure parsing
- admin.html-এর inline JavaScript syntax
- site-sync.js JavaScript syntax
- HTML id duplicate check
- Page ID ও slug duplicate check
- Navigation page reference check
- Data preservation: 13 pages, 0 posts, 0 media records

গুরুত্বপূর্ণ সীমাবদ্ধতা:
- এই রান-এ বাস্তব Chromium browser session চালু করা যায়নি; local navigation
  environment দ্বারা blocked হয়েছে। তাই interactive UI, responsive layout,
  actual button workflows এবং browser console runtime behavior PASS বলা হচ্ছে না।
- GitHub API commit/publish, GitHub Pages live deployment, real token permissions,
  remote assets, external links, RSS/API integrations পরীক্ষা করা হয়নি।
- Lighthouse, PageSpeed Insights এবং Core Web Vitals পরিমাপ করা হয়নি।
- GitHub Pages static hosting নিজে server-side authentication, secure role
  enforcement, private database বা scheduled server jobs দেয় না।
- Local Access Profiles প্রকৃত নিরাপদ multi-user authentication নয়।
- data.json ও repository-র public assets public repository-তে দৃশ্যমান হতে পারে।

Android-এ ব্যবহার:
1. ZIP extract করে প্রয়োজনীয় ফাইলগুলো GitHub repository root-এ আপলোড করুন।
2. main branch-এ commit করুন।
3. GitHub Pages deployment শেষ হলে website এবং /admin.html খুলুন।
4. প্রথমে শুধু read-only পরীক্ষা করুন; publish বা restore করার আগে JSON backup রাখুন।
5. Admin-এ পরিবর্তন করলে GitHub publish workflow আলাদাভাবে পরীক্ষা করুন।

পরবর্তী ধাপ:
Step 24 — Final Deployment (ব্যবহারকারীর অনুমোদনের পর)।
