STEP 10 — PROFESSIONAL MENU & NAVIGATION MANAGER
=================================================
ভিত্তি: Step 9 / v12 ZIP। আগের ফাইল ও ডেটা সংরক্ষণ করা হয়েছে।

উন্নয়ন:
- বিদ্যমান মেনু ব্যবস্থাপনায় Header/Footer অবস্থান নির্বাচন যোগ।
- মোট মেনু আইটেম, প্রধান মেনু, উপ-মেনু এবং Footer আইটেমের সারাংশ।
- প্রধান/উপ-মেনু, পেজ সংযোগ, বাহ্যিক URL, দৃশ্যমানতা ও ক্রম নিয়ন্ত্রণ আগের মতো বহাল।
- Header navigation-এ Header-এর আইটেম এবং Footer navigation-এ Footer-এর আইটেম দেখানো হয়।
- URL যাচাই: HTTPS অথবা / দিয়ে শুরু হওয়া internal path।
- মেনুর নাম ফাঁকা রাখা যাবে না।

সীমাবদ্ধতা:
- বর্তমান drag-and-drop নয়; Android-এ নির্ভরযোগ্য ↑/↓ reorder control বহাল।
- এক স্তরের submenu-ই সমর্থিত।
- GitHub Pages-এ পরিবর্তন প্রকাশ করতে Admin Panel-এর প্রকাশনা ব্যবস্থা ব্যবহার করতে হবে।
- বাস্তব Android/desktop browser interaction test করা হয়নি।
