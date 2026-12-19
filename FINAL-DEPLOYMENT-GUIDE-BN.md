# Dawate Islami CMS — Final Deployment Guide

## এই প্যাকেজ
- Release: v27 — Step 24 Final Deployment Package
- Base: v26 — Step 23 Final Testing
- Hosting target: GitHub Pages
- Repository: `dawateislami-information/Dawateislami`
- Branch: `main`

## এই ZIP-এ কী আছে
এই ZIP-এ সম্পূর্ণ বর্তমান CMS ফাইলসমূহ রয়েছে। `index.html`, `admin.html`,
`data.json`, `site-sync.js`, `data.schema.json` এবং আগের ধাপের changelog/
audit/report ফাইলগুলো রাখা হয়েছে। বিদ্যমান CMS content data ইচ্ছাকৃতভাবে
পরিবর্তন করা হয়নি।

## Android ফোন থেকে প্রকাশের ধাপ
1. ZIP ফাইলটি Android ফোনে ডাউনলোড করে Extract করুন।
2. GitHub অ্যাপ বা মোবাইল ব্রাউজারে `dawateislami-information/Dawateislami`
   Repository খুলুন।
3. নিশ্চিত করুন Branch `main` নির্বাচিত।
4. ZIP-এর ভেতরের ফাইলগুলো Repository root-এ আপলোড করুন; ZIP ফাইলটিকে
   নিজে Repository-তে upload করলেই ওয়েবসাইট update হবে না।
5. একই নামের পুরোনো ফাইলগুলো replace করুন। `index.html`, `admin.html`,
   `data.json`, `site-sync.js` একসঙ্গে একই release থেকে আপলোড করুন।
6. Commit changes করুন।
7. Repository Settings → Pages-এ গিয়ে বর্তমান Pages source `main` branch
   এবং root folder (`/`) কি না যাচাই করুন। আগে থেকে অন্য source configured
   থাকলে সেটি না বুঝে পরিবর্তন করবেন না।
8. Actions/Pages deployment status সফল হওয়া পর্যন্ত অপেক্ষা করুন।
9. Public site খুলে homepage, navigation এবং কয়েকটি page পরীক্ষা করুন।
10. `https://dawateislami-information.github.io/Dawateislami/admin.html`
    খুলে Admin Panel load হয় কি না পরীক্ষা করুন।

## Rollback
- Deployment-এর আগে Repository-এর বর্তমান অবস্থা/commit history রেখে দিন।
- কোনো সমস্যা হলে GitHub-এ আগের working commit-এ revert করুন।
- `data.json`-এর backup না রেখে Restore/Import পরীক্ষা করবেন না।

## গুরুত্বপূর্ণ নিরাপত্তা
- GitHub Token কখনো public HTML/JavaScript-এ লিখবেন না।
- Token chat, screenshot, issue, public repository বা commit history-তে
  পাঠাবেন না।
- Admin Panel-এ browser-side token entry থাকলেও সেটি server-side secret vault নয়.
- Browser-local role/profile controls প্রকৃত server-enforced authentication নয়.
- Public repository-তে থাকা `data.json` এবং content files public হতে পারে।

## GitHub Pages-এর সীমাবদ্ধতা
GitHub Pages static hosting। এটি নিজে private database, server-side login,
server-enforced roles, secure token vault, visitor form submission backend,
বা reliable scheduled background jobs দেয় না। এগুলোর জন্য পৃথক backend/
serverless service ও নিরাপদ access rules প্রয়োজন হতে পারে।

## Release acceptance checklist
- [ ] Pages deployment status সফল
- [ ] Homepage খোলে
- [ ] Admin Panel খোলে
- [ ] Internal navigation কাজ করে
- [ ] Page preview ঠিক
- [ ] Images এবং fonts load হয়
- [ ] `data.json` fetch সফল
- [ ] Admin-এর GitHub save/publish flow বাস্তব repository-তে যাচাই
- [ ] Mobile screen-এ layout ও controls ব্যবহারযোগ্য
- [ ] Backup download করে JSON file যাচাই

## যাচাইয়ের অবস্থা
এই প্যাকেজ তৈরির সময় local archive, JSON, JSON Schema, JavaScript syntax
এবং HTML parse যাচাই করা হয়েছে। এই execution থেকে GitHub repository-তে
কোনো commit/push করা হয়নি এবং live GitHub Pages deployment-ও নিশ্চিত করা হয়নি।
সুতরাং এটিকে deployment-ready package বলা হচ্ছে; already deployed বলা হচ্ছে না।
