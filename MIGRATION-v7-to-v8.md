# v7 থেকে v8 Database Migration

## কী পরিবর্তন হয়েছে
- মূল `data.json`-এর v7 কনটেন্ট ও বিদ্যমান root collection রাখা হয়েছে।
- `schemaVersion` 2 থেকে 3 করা হয়েছে।
- নতুন extensible CMS configuration `cms` namespace-এর অধীনে যোগ হয়েছে।
- নতুন module collections শুরুতে খালি রাখা হয়েছে; কোনো অনুমানভিত্তিক কনটেন্ট তৈরি করা হয়নি।
- বিদ্যমান `pages`, `posts`, `navigation`, `media`, `customLinks`, `announcements`-ই তাদের বর্তমান canonical data source।
- পেজের section আগের মতোই `pages[].blocks[]`-এ থাকবে। একই কনটেন্ট দ্বিতীয় জায়গায় কপি করা হয়নি।

## নিরাপদে আপডেট করার নিয়ম
1. Repository-র বর্তমান `data.json`-এর আলাদা ব্যাকআপ রাখুন।
2. ZIP থেকে সব ফাইল repository root-এ আপলোড করুন।
3. GitHub-এ `main` branch-এ commit করুন।
4. ওয়েবসাইট এবং Admin Panel খুলে বিদ্যমান পেজ, মেনু ও কনটেন্ট পরীক্ষা করুন।
5. কোনো সমস্যা হলে আগের `data.json` ফিরিয়ে দিয়ে GitHub commit করুন।

## সামঞ্জস্য
`index.html`, `admin.html` ও `site-sync.js`-এর বর্তমান v7 data access path অক্ষুণ্ণ রাখা হয়েছে। নতুন `cms` object অতিরিক্ত metadata/configuration; বর্তমান frontend এটি উপেক্ষা করলেও বিদ্যমান কনটেন্ট লোড করতে পারবে।

## গুরুত্বপূর্ণ সীমাবদ্ধতা
- Draft local browser storage-এ থাকলে অন্য ডিভাইসে স্বয়ংক্রিয়ভাবে সিঙ্ক হয় না।
- GitHub Pages-এ server-side login, role enforcement বা private database নেই।
- `cms.security.roleDefinitions` হলো ভবিষ্যৎ architecture-এর role description; এটি এখনকার authentication নয়।
- `cms.collections.scheduledJobs` কেবল schema placeholder; schedule চালানোর জন্য পরবর্তীতে GitHub Actions workflow দরকার।
- GitHub repository-তে থাকা JSON ও assets public হতে পারে। গোপন তথ্য, token বা ব্যক্তিগত তথ্য এখানে রাখবেন না।
- v7 Admin-এর GitHub API save workflow এই ধাপে পরিবর্তন করা হয়নি। Public page-এ স্থায়ী token রাখা যাবে না; বাস্তব publish নিরাপত্তা পরবর্তী security step-এ আলাদাভাবে ঠিক করতে হবে।
