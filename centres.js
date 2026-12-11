/* Verdant Care centre pages. ONE template renders every centre: change the text and image here.
   - Text is written as T('English', 'বাংলা').
   - img: banner photo in assets/ (swap for a new banner any time).
   - accent: the centre's colour (used on the banner, numbers and icons).
   - depts: doctor categories from doctors.js shown as "Our specialists" on this centre page. */
const CENTRE_INFO = {
  urology: { img: 'assets/hero-ct.jpg', pos: '50% 35%', accent: '#0f6e8c',
    tagline: T('Kidney, bladder and prostate care, explained clearly', 'কিডনি, মূত্রথলি ও প্রোস্টেটের চিকিৎসা, সহজ ভাষায়'),
    intro: T('Our urology centre helps men, women and children with kidney stones, urine infections, prostate problems and bladder control. Ultrasound, X-ray and urine tests are done in the same building, so most patients get a diagnosis and a treatment plan in one visit.', 'আমাদের ইউরোলজি সেন্টার কিডনিতে পাথর, প্রস্রাবের সংক্রমণ, প্রোস্টেটের সমস্যা ও প্রস্রাব নিয়ন্ত্রণে নারী, পুরুষ ও শিশুদের সাহায্য করে। আল্ট্রাসাউন্ড, এক্স-রে ও প্রস্রাব পরীক্ষা একই ভবনে হয়, তাই বেশিরভাগ রোগী এক ভিজিটেই রোগনির্ণয় ও চিকিৎসা পরিকল্পনা পান।'),
    services: [T('Kidney stone diagnosis and treatment', 'কিডনিতে পাথর নির্ণয় ও চিকিৎসা'), T('Prostate check-up and PSA test', 'প্রোস্টেট চেকআপ ও পিএসএ টেস্ট'), T('Urine infection and burning treatment', 'প্রস্রাবের সংক্রমণ ও জ্বালাপোড়ার চিকিৎসা'), T('KUB ultrasound and X-ray', 'কেইউবি আল্ট্রাসাউন্ড ও এক্স-রে')],
    conditions: [T('Kidney and ureter stones', 'কিডনি ও মূত্রনালির পাথর'), T('Burning or frequent urination', 'প্রস্রাবে জ্বালাপোড়া বা ঘন ঘন প্রস্রাব'), T('Enlarged prostate', 'প্রোস্টেট বড় হওয়া'), T('Blood in urine', 'প্রস্রাবে রক্ত')],
    depts: ['Medicine'] },
  cancer: { img: 'assets/why-qa.jpg', pos: '60% 40%', accent: '#7a3e9d',
    tagline: T('Early detection saves lives', 'দ্রুত শনাক্তকরণ জীবন বাঁচায়'),
    intro: T('Our cancer centre focuses on early detection and clear guidance. Screening tests, biopsies and tumour markers are processed in our own lab, and our doctors explain every result and the next step with care and honesty.', 'আমাদের ক্যান্সার সেন্টার দ্রুত শনাক্তকরণ ও পরিষ্কার দিকনির্দেশনায় গুরুত্ব দেয়। স্ক্রিনিং টেস্ট, বায়োপসি ও টিউমার মার্কার আমাদের নিজস্ব ল্যাবে হয়, আর আমাদের ডাক্তাররা যত্ন ও সততার সাথে প্রতিটি ফলাফল ও পরবর্তী পদক্ষেপ বুঝিয়ে বলেন।'),
    services: [T('Breast, cervical and colon cancer screening', 'স্তন, জরায়ুমুখ ও কোলন ক্যান্সার স্ক্রিনিং'), T('Biopsy and histopathology', 'বায়োপসি ও হিস্টোপ্যাথলজি'), T('Tumour marker tests', 'টিউমার মার্কার টেস্ট'), T('CT and MRI for staging', 'স্টেজিংয়ের জন্য সিটি ও এমআরআই')],
    conditions: [T('A lump in the breast or body', 'স্তন বা শরীরে চাকা'), T('Unexplained weight loss', 'কারণ ছাড়া ওজন কমা'), T('Bleeding that is not normal', 'অস্বাভাবিক রক্তপাত'), T('Family history of cancer', 'পরিবারে ক্যান্সারের ইতিহাস')],
    depts: ['Medicine'] },
  surgery: { img: 'assets/hero-lab.jpg', pos: '60% 40%', accent: '#16324f',
    tagline: T('Safe surgery starts with the right tests', 'নিরাপদ সার্জারির শুরু সঠিক টেস্টে'),
    intro: T('Our general surgery centre offers surgical consultations for hernia, gallbladder stones, appendix, piles and lumps. We complete your pre-operative tests in one morning and give a clear cost estimate before any procedure.', 'আমাদের জেনারেল সার্জারি সেন্টারে হার্নিয়া, পিত্তথলির পাথর, অ্যাপেন্ডিক্স, পাইলস ও চাকার জন্য সার্জিক্যাল পরামর্শ দেওয়া হয়। এক সকালেই অপারেশনের আগের সব টেস্ট শেষ করি এবং যেকোনো প্রক্রিয়ার আগে খরচের পরিষ্কার ধারণা দিই।'),
    services: [T('Surgical consultation', 'সার্জিক্যাল পরামর্শ'), T('Pre-operative test package', 'অপারেশনের আগের টেস্ট প্যাকেজ'), T('Abdominal ultrasound', 'পেটের আল্ট্রাসাউন্ড'), T('Minor procedures and dressing', 'ছোট প্রক্রিয়া ও ড্রেসিং')],
    conditions: [T('Hernia', 'হার্নিয়া'), T('Gallbladder stones', 'পিত্তথলির পাথর'), T('Piles and fissure', 'পাইলস ও ফিশার'), T('Lumps and cysts', 'চাকা ও সিস্ট')],
    depts: ['Medicine'] },
  kidney: { img: 'assets/hero-baby.jpg', pos: '55% 40%', accent: '#098633',
    tagline: T('Gentle kidney care for children', 'শিশুদের জন্য কোমল কিডনি সেবা'),
    intro: T('Children with swelling, urine problems or high blood pressure need careful, gentle assessment. Our team checks kidney function with child-friendly sampling, ultrasound and regular follow-up, and guides parents on food, fluids and medicines.', 'ফোলা, প্রস্রাবের সমস্যা বা উচ্চ রক্তচাপে ভোগা শিশুদের যত্নশীল ও কোমল মূল্যায়ন দরকার। শিশুবান্ধব নমুনা সংগ্রহ, আল্ট্রাসাউন্ড ও নিয়মিত ফলো-আপের মাধ্যমে আমাদের টিম কিডনির কার্যকারিতা পরীক্ষা করে, এবং খাবার, পানি ও ওষুধ নিয়ে অভিভাবকদের পরামর্শ দেয়।'),
    services: [T('Kidney function tests for children', 'শিশুদের কিডনি ফাংশন টেস্ট'), T('Urine routine and culture', 'প্রস্রাবের রুটিন ও কালচার পরীক্ষা'), T('Kidney ultrasound', 'কিডনির আল্ট্রাসাউন্ড'), T('Nephrotic syndrome follow-up', 'নেফ্রোটিক সিনড্রোম ফলো-আপ')],
    conditions: [T('Swelling of face or legs', 'মুখ বা পা ফোলা'), T('Bedwetting and urine infection', 'বিছানায় প্রস্রাব ও প্রস্রাবের সংক্রমণ'), T('Nephrotic syndrome', 'নেফ্রোটিক সিনড্রোম'), T('High blood pressure in children', 'শিশুদের উচ্চ রক্তচাপ')],
    depts: ['Pediatrics'] },
  dental: { img: 'assets/about-reception.jpg', pos: '50% 50%', accent: '#0f8b8d',
    tagline: T('Healthy smiles for the whole family', 'পুরো পরিবারের জন্য সুস্থ হাসি'),
    intro: T('From a simple check-up to fillings, root canal and braces, our dental unit keeps treatment comfortable and clearly priced. Digital dental X-rays help us find problems early and show you exactly what we see.', 'সাধারণ চেকআপ থেকে ফিলিং, রুট ক্যানেল ও ব্রেস পর্যন্ত আমাদের ডেন্টাল ইউনিটে চিকিৎসা আরামদায়ক এবং মূল্য স্পষ্ট। ডিজিটাল ডেন্টাল এক্স-রে দিয়ে আমরা সমস্যা আগেভাগে খুঁজে পাই এবং আপনাকে ঠিক কী দেখছি তা দেখাই।'),
    services: [T('Dental check-up and scaling', 'ডেন্টাল চেকআপ ও স্কেলিং'), T('Fillings and root canal', 'ফিলিং ও রুট ক্যানেল'), T('Braces and aligners', 'ব্রেস ও অ্যালাইনার'), T('Digital dental X-ray (OPG)', 'ডিজিটাল ডেন্টাল এক্স-রে (ওপিজি)')],
    conditions: [T('Toothache and cavities', 'দাঁতে ব্যথা ও ক্যাভিটি'), T('Bleeding gums', 'মাড়ি থেকে রক্ত পড়া'), T('Crooked teeth', 'আঁকাবাঁকা দাঁত'), T('Missing teeth', 'দাঁত না থাকা')],
    depts: [] },
  ent: { img: 'assets/why-micro.jpg', pos: '45% 45%', accent: '#c25b2a',
    tagline: T('Better hearing, breathing and voice', 'ভালো শোনা, শ্বাস ও কণ্ঠ'),
    intro: T('Our ENT centre treats ear pain and hearing loss, sinus problems, tonsils, snoring and voice changes. Hearing tests and endoscopic examination are available on site, so you get answers without long waits.', 'আমাদের নাক-কান-গলা সেন্টারে কানে ব্যথা ও কম শোনা, সাইনাস, টনসিল, নাক ডাকা ও কণ্ঠ পরিবর্তনের চিকিৎসা হয়। শ্রবণ পরীক্ষা ও এন্ডোস্কোপিক পরীক্ষা এখানেই হয়, তাই দীর্ঘ অপেক্ষা ছাড়াই উত্তর পান।'),
    services: [T('Hearing test (PTA)', 'শ্রবণ পরীক্ষা (পিটিএ)'), T('Sinus and allergy care', 'সাইনাস ও অ্যালার্জির চিকিৎসা'), T('Tonsil and throat problems', 'টনসিল ও গলার সমস্যা'), T('X-ray of the sinuses', 'সাইনাসের এক্স-রে')],
    conditions: [T('Ear pain and discharge', 'কানে ব্যথা ও পুঁজ'), T('Hearing loss', 'কম শোনা'), T('Sinusitis and blocked nose', 'সাইনুসাইটিস ও নাক বন্ধ'), T('Tonsillitis and sore throat', 'টনসিলাইটিস ও গলা ব্যথা')],
    depts: [] },
  executive: { img: 'assets/hero-ct.jpg', pos: '50% 30%', accent: '#b98600',
    tagline: T('A complete health check in one morning', 'এক সকালেই পূর্ণাঙ্গ স্বাস্থ্য পরীক্ষা'),
    intro: T('Busy professionals and families can finish a full health check in a single morning. Blood tests, ECG, chest X-ray and ultrasound are followed by a doctor review the same day, with a simple written summary of what to do next.', 'ব্যস্ত পেশাজীবী ও পরিবার এক সকালেই পূর্ণাঙ্গ স্বাস্থ্য পরীক্ষা শেষ করতে পারেন। রক্ত পরীক্ষা, ইসিজি, বুকের এক্স-রে ও আল্ট্রাসাউন্ডের পর একই দিনে ডাক্তার রিপোর্ট দেখেন, পরবর্তী করণীয়সহ সহজ লিখিত সারাংশ দেন।'),
    services: [T('Basic, standard and premium packages', 'বেসিক, স্ট্যান্ডার্ড ও প্রিমিয়াম প্যাকেজ'), T('Heart screening with ECG and echo', 'ইসিজি ও ইকোসহ হার্ট স্ক্রিনিং'), T('Diabetes and cholesterol check', 'ডায়াবেটিস ও কোলেস্টেরল পরীক্ষা'), T('Same-day doctor review', 'একই দিনে ডাক্তারের পর্যালোচনা')],
    conditions: [T('Diabetes risk', 'ডায়াবেটিসের ঝুঁকি'), T('High cholesterol', 'উচ্চ কোলেস্টেরল'), T('Heart disease risk', 'হৃদরোগের ঝুঁকি'), T('Fatty liver', 'ফ্যাটি লিভার')],
    depts: ['Medicine', 'Cardiology'] },
  ortho: { img: 'assets/hero-ct.jpg', pos: '30% 40%', accent: '#2f6fb3',
    tagline: T('Move without pain again', 'আবার ব্যথা ছাড়া চলাফেরা'),
    intro: T('Back pain, knee pain, sports injuries and fractures are among the most common reasons people miss work. Our orthopedic centre combines digital X-ray, MRI and specialist advice to find the cause and get you moving safely.', 'কোমর ব্যথা, হাঁটু ব্যথা, খেলার আঘাত ও হাড় ভাঙা কাজ বন্ধ হওয়ার সবচেয়ে সাধারণ কারণগুলোর মধ্যে অন্যতম। আমাদের অর্থোপেডিক সেন্টার ডিজিটাল এক্স-রে, এমআরআই ও বিশেষজ্ঞ পরামর্শ একসাথে মিলিয়ে কারণ খুঁজে নিরাপদে আপনাকে আবার চলতে সাহায্য করে।'),
    services: [T('Digital X-ray of bones and joints', 'হাড় ও জয়েন্টের ডিজিটাল এক্স-রে'), T('MRI of the spine and knee', 'মেরুদণ্ড ও হাঁটুর এমআরআই'), T('Bone density test', 'বোন ডেনসিটি টেস্ট'), T('Arthritis and uric acid tests', 'আর্থ্রাইটিস ও ইউরিক অ্যাসিড টেস্ট')],
    conditions: [T('Back and neck pain', 'কোমর ও ঘাড় ব্যথা'), T('Knee pain and arthritis', 'হাঁটু ব্যথা ও আর্থ্রাইটিস'), T('Sports injuries', 'খেলার আঘাত'), T('Fractures', 'হাড় ভাঙা')],
    depts: ['Medicine'] },
  dietary: { img: 'assets/about-reception.jpg', pos: '50% 50%', accent: '#4f8a1d',
    tagline: T('Food plans that fit your life', 'আপনার জীবনের সাথে মানানসই খাদ্য পরিকল্পনা'),
    intro: T('Our nutritionists create simple, local food plans for diabetes, weight control, kidney disease, pregnancy and recovery after illness. Plans are based on your test results and the food your family already eats.', 'আমাদের পুষ্টিবিদরা ডায়াবেটিস, ওজন নিয়ন্ত্রণ, কিডনি রোগ, গর্ভাবস্থা ও অসুস্থতার পর সেরে ওঠার জন্য সহজ, দেশীয় খাদ্য পরিকল্পনা তৈরি করেন। পরিকল্পনা হয় আপনার টেস্টের ফলাফল এবং আপনার পরিবার যা খায় তার ভিত্তিতে।'),
    services: [T('Diabetes diet plan', 'ডায়াবেটিস ডায়েট প্ল্যান'), T('Weight loss and weight gain plans', 'ওজন কমানো ও বাড়ানোর পরিকল্পনা'), T('Pregnancy and child nutrition', 'গর্ভাবস্থা ও শিশুর পুষ্টি'), T('Body composition check', 'বডি কম্পোজিশন পরীক্ষা')],
    conditions: [T('Diabetes', 'ডায়াবেটিস'), T('Overweight and obesity', 'অতিরিক্ত ওজন ও স্থূলতা'), T('Kidney disease', 'কিডনি রোগ'), T('Poor growth in children', 'শিশুর বৃদ্ধি কম')],
    depts: ['Medicine', 'Pediatrics'] },
  female: { img: 'assets/hero-baby.jpg', pos: '60% 40%', accent: '#c23b6b',
    tagline: T('Women’s health, led by women doctors', 'নারী ডাক্তারদের নেতৃত্বে নারীর স্বাস্থ্যসেবা'),
    intro: T('Our women’s health centre offers a private, respectful space for gynaecological check-ups, pregnancy scans and surgical consultations. Female doctors and staff guide you through every step, and all tests are done in the same building.', 'আমাদের নারী স্বাস্থ্য সেন্টারে গাইনি চেকআপ, গর্ভকালীন স্ক্যান ও সার্জিক্যাল পরামর্শের জন্য রয়েছে নিরিবিলি ও সম্মানজনক পরিবেশ। নারী ডাক্তার ও কর্মীরা প্রতিটি ধাপে আপনাকে পথ দেখান, আর সব টেস্ট একই ভবনে হয়।'),
    services: [T('Gynae consultation', 'গাইনি পরামর্শ'), T('Pregnancy and pelvic ultrasound', 'গর্ভকালীন ও পেলভিক আল্ট্রাসাউন্ড'), T('Pap smear and breast check', 'প্যাপ স্মিয়ার ও স্তন পরীক্ষা'), T('Fibroid and cyst assessment', 'ফাইব্রয়েড ও সিস্ট মূল্যায়ন')],
    conditions: [T('Irregular or painful periods', 'অনিয়মিত বা ব্যথাযুক্ত মাসিক'), T('Fibroids and ovarian cysts', 'ফাইব্রয়েড ও ওভারিয়ান সিস্ট'), T('Pregnancy check-ups', 'গর্ভকালীন চেকআপ'), T('White discharge and infection', 'সাদা স্রাব ও সংক্রমণ')],
    depts: ['Gynecology & Obstetrics'] }
};

/* Shared by every centre page */
const CENTRE_WHY = [
  ['lab', T('Tests under one roof', 'এক ছাদের নিচে সব টেস্ট'), T('Lab, X-ray, ultrasound, ECG, CT and MRI in the same building.', 'ল্যাব, এক্স-রে, আল্ট্রাসাউন্ড, ইসিজি, সিটি ও এমআরআই একই ভবনে।')],
  ['users', T('Experienced specialists', 'অভিজ্ঞ বিশেষজ্ঞ'), T('Consultants who take time to listen and explain.', 'কনসালট্যান্টরা সময় নিয়ে শোনেন ও বুঝিয়ে বলেন।')],
  ['clock', T('Same-day reports', 'একই দিনে রিপোর্ট'), T('Most routine reports are ready the same day, with SMS alerts.', 'বেশিরভাগ সাধারণ রিপোর্ট একই দিনে, এসএমএস অ্যালার্টসহ।')],
  ['pay', T('Clear, fair prices', 'স্পষ্ট ও ন্যায্য মূল্য'), T('You know the cost before any test or procedure.', 'যেকোনো টেস্ট বা প্রক্রিয়ার আগেই খরচ জানতে পারবেন।')]
];
const CENTRE_FAQ = [
  [T('Do I need a referral to visit this centre?', 'এই সেন্টারে আসতে কি রেফারেল লাগবে?'), T('No. You can book directly online or by phone. If you have a referral letter or old reports, please bring them.', 'না। অনলাইনে বা ফোনে সরাসরি বুক করতে পারেন। রেফারেল চিঠি বা পুরোনো রিপোর্ট থাকলে সাথে আনুন।')],
  [T('How long does a visit usually take?', 'একটি ভিজিটে সাধারণত কত সময় লাগে?'), T('A consultation takes about 15 to 20 minutes. If tests are needed, plan for one to two hours in total.', 'পরামর্শে প্রায় ১৫ থেকে ২০ মিনিট লাগে। টেস্ট লাগলে মোট এক থেকে দুই ঘণ্টা সময় হাতে রাখুন।')],
  [T('Can I get my reports online?', 'রিপোর্ট কি অনলাইনে পাব?'), T('Yes. We send an SMS when your report is ready, and you can download it with the code on your receipt.', 'হ্যাঁ। রিপোর্ট তৈরি হলে এসএমএস পাঠাই, আর রিসিটের কোড দিয়ে ডাউনলোড করতে পারবেন।')]
];

/* "Preparing for your visit", shown on every centre page */
const CENTRE_PREP = [
  [T('Bring old reports', 'পুরোনো রিপোর্ট আনুন'), T('Previous prescriptions, test reports and X-ray films help the doctor decide faster.', 'আগের প্রেসক্রিপশন, টেস্ট রিপোর্ট ও এক্স-রে ফিল্ম ডাক্তারকে দ্রুত সিদ্ধান্ত নিতে সাহায্য করে।')],
  [T('List your medicines', 'ওষুধের তালিকা করুন'), T('Write down every medicine you take, with the dose.', 'যত ওষুধ খান, মাত্রাসহ লিখে আনুন।')],
  [T('Ask about fasting', 'খালি পেটের নিয়ম জেনে নিন'), T('Some blood tests and scans need an empty stomach. Call us if you are not sure.', 'কিছু রক্ত পরীক্ষা ও স্ক্যানে খালি পেটে আসতে হয়। নিশ্চিত না হলে আমাদের ফোন করুন।')],
  [T('Write your questions', 'প্রশ্নগুলো লিখে আনুন'), T('Note your symptoms and questions so nothing is forgotten during the visit.', 'উপসর্গ ও প্রশ্নগুলো লিখে রাখুন, যাতে ভিজিটের সময় কিছু বাদ না যায়।')]
];
