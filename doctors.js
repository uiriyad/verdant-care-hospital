/* Verdant Care doctor profiles.
   ONE template renders every doctor: to add a doctor, copy one block below and change the content.
   - Text is written as T('English', 'বাংলা'); both languages stay side by side.
   - photo: put the doctor's own portrait in assets/doctors/ (e.g. 'assets/doctors/tanvir-ahmed.jpg').
     While photo is empty, an illustrated placeholder (av) is shown.
   - gallery: the doctor's own photos (chamber, conferences, with patients only with written consent).
   - reviews: only real, consented patient reviews. The ones below are SAMPLE text for layout.
   All names, degrees, awards and reviews below are SAMPLE content for a fictional centre. */
window.BN_EXTRA = window.BN_EXTRA || {};
const T = (en, bn) => { if (bn) window.BN_EXTRA[en] = bn; return en; };

/* The categories shown as filter chips, in this order */
const DOC_CATS = [
  T('Medicine', 'মেডিসিন'),
  T('Cardiology', 'কার্ডিওলজি'),
  T('Gynecology & Obstetrics', 'গাইনি ও প্রসূতি'),
  T('Pediatrics', 'শিশু রোগ')
];

const DOCTORS = [
{
  id: 'tanvir-ahmed',
  name: T('Dr. Tanvir Ahmed', 'ডা. তানভীর আহমেদ'),
  dept: 'Medicine',
  title: T('Consultant, Internal Medicine', 'কনসালট্যান্ট, ইন্টারনাল মেডিসিন'),
  degrees: T('MBBS, FCPS (Medicine)', 'এমবিবিএস, এফসিপিএস (মেডিসিন)'),
  exp: 14, patients: '12,000+', rating: 4.8,
  langs: ['Bangla', 'English'],
  days: T('Sat – Thu', 'শনি – বৃহস্পতি'), time: T('5:00 PM – 9:00 PM', 'বিকেল ৫টা – রাত ৯টা'), room: T('Chamber 204, 2nd floor', 'চেম্বার ২০৪, ২য় তলা'), fee: 800,
  photo: 'assets/doctors/tanvir-ahmed.jpg',
  av: {s:'#b9805a',h:'short',hc:'#151010',sh:'#2c4a6b',g:1,b:1},
  bio: T('Dr. Tanvir Ahmed treats adults with fever, diabetes, high blood pressure, thyroid problems and long-term illnesses. He is known for unhurried consultations, clear explanations and practical treatment plans that fit daily life.',
         'ডা. তানভীর আহমেদ জ্বর, ডায়াবেটিস, উচ্চ রক্তচাপ, থাইরয়েড ও দীর্ঘমেয়াদি রোগে প্রাপ্তবয়স্কদের চিকিৎসা দেন। সময় নিয়ে রোগী দেখা, সহজ ব্যাখ্যা ও দৈনন্দিন জীবনের সাথে মানানসই চিকিৎসা পরিকল্পনার জন্য তিনি পরিচিত।'),
  about: [
    T('Dr. Tanvir Ahmed is a consultant in internal medicine at Verdant Care, Riverside. For more than 14 years he has looked after adults whose problems do not fit neatly into one box: a fever that will not settle, tiredness with no clear reason, or several long-term conditions that need to be managed together. Many patients come to him first, and he is often the doctor who puts all the pieces of a health picture together.', 'ডা. তানভীর আহমেদ রিভারসাইডের ভার্ড্যান্ট কেয়ারে ইন্টারনাল মেডিসিনের কনসালট্যান্ট। ১৪ বছরেরও বেশি সময় ধরে তিনি এমন প্রাপ্তবয়স্ক রোগীদের দেখছেন যাদের সমস্যা একটি নির্দিষ্ট ঘরে পড়ে না: যে জ্বর কমছে না, কারণ ছাড়া ক্লান্তি, কিংবা একসাথে কয়েকটি দীর্ঘমেয়াদি রোগ। অনেক রোগী প্রথমে তাঁর কাছেই আসেন, আর স্বাস্থ্যের পুরো চিত্রটি মিলিয়ে দেখার কাজটি প্রায়ই তিনিই করেন।'),
    T('His daily work covers diabetes, high blood pressure, thyroid disease, high cholesterol, asthma and COPD, gastric and liver problems, and infections such as dengue, typhoid and urinary infections. Because our pathology lab, X-ray, ultrasound and ECG are in the same building, he can usually order the right tests, review the results and adjust treatment in a single evening.', 'তাঁর প্রতিদিনের কাজের মধ্যে আছে ডায়াবেটিস, উচ্চ রক্তচাপ, থাইরয়েড, উচ্চ কোলেস্টেরল, হাঁপানি ও সিওপিডি, গ্যাস্ট্রিক ও লিভারের সমস্যা, এবং ডেঙ্গু, টাইফয়েড ও প্রস্রাবের সংক্রমণের মতো রোগ। আমাদের প্যাথলজি ল্যাব, এক্স-রে, আল্ট্রাসাউন্ড ও ইসিজি একই ভবনে থাকায় তিনি সাধারণত এক সন্ধ্যাতেই সঠিক টেস্ট দেওয়া, রিপোর্ট দেখা ও চিকিৎসা ঠিক করে দিতে পারেন।'),
    T('Patients describe him as calm and practical. He prefers to explain what a report means in everyday words, avoids tests that will not change the treatment, and writes plans that fit real life, including food, work hours and budget. When a specialist opinion is needed, he refers within our team and stays involved in the follow-up.', 'রোগীরা তাঁকে শান্ত ও বাস্তববাদী বলে বর্ণনা করেন। রিপোর্টের অর্থ তিনি সাধারণ ভাষায় বুঝিয়ে বলেন, চিকিৎসায় পরিবর্তন আনবে না এমন টেস্ট এড়িয়ে চলেন, এবং খাবার, কাজের সময় ও খরচ মাথায় রেখে বাস্তবসম্মত পরিকল্পনা দেন। বিশেষজ্ঞের মতামত দরকার হলে তিনি আমাদের টিমের ভেতরেই রেফার করেন এবং ফলো-আপে যুক্ত থাকেন।')
  ],
  approach: T('“Most illnesses get better faster when the patient understands them. I try to leave every patient with three things: what is happening, what we will do, and what they can do at home.”', '“রোগী যখন নিজের অসুখটা বোঝেন, তখন বেশিরভাগ অসুখই দ্রুত ভালো হয়। আমি চেষ্টা করি প্রত্যেক রোগী যেন তিনটি বিষয় জেনে যান: কী হচ্ছে, আমরা কী করব, আর ঘরে তিনি নিজে কী করতে পারেন।”'),
  focus: [T('Diabetes & thyroid', 'ডায়াবেটিস ও থাইরয়েড'), T('High blood pressure', 'উচ্চ রক্তচাপ'), T('Fever & infections', 'জ্বর ও সংক্রমণ'), T('Gastric & liver problems', 'গ্যাস্ট্রিক ও লিভারের সমস্যা')],
  education: [
    ['2012', T('FCPS (Medicine)', 'এফসিপিএস (মেডিসিন)'), T('College of Physicians & Surgeons', 'কলেজ অব ফিজিশিয়ানস অ্যান্ড সার্জনস')],
    ['2006', T('MBBS', 'এমবিবিএস'), T('Riverside Medical College', 'রিভারসাইড মেডিকেল কলেজ')]
  ],
  experience: [
    ['2018 – now', T('Consultant, Internal Medicine', 'কনসালট্যান্ট, ইন্টারনাল মেডিসিন'), T('Verdant Care Diagnostic & Consultation', 'ভার্ড্যান্ট কেয়ার ডায়াগনস্টিক অ্যান্ড কনসালটেশন')],
    ['2012 – 2018', T('Registrar, Department of Medicine', 'রেজিস্ট্রার, মেডিসিন বিভাগ'), T('Riverside General Hospital', 'রিভারসাইড জেনারেল হাসপাতাল')]
  ],
  awards: [
    ['2021', T('Best Clinician Award', 'সেরা চিকিৎসক পুরস্কার'), T('Riverside Medical Society (sample)', 'রিভারসাইড মেডিকেল সোসাইটি (নমুনা)')]
  ],
  memberships: [T('Member, Riverside Medical Society (sample)', 'সদস্য, রিভারসাইড মেডিকেল সোসাইটি (নমুনা)')],
  gallery: [['assets/about-reception.jpg', T('Our reception and waiting area', 'আমাদের রিসেপশন ও অপেক্ষার স্থান')], ['assets/why-micro.jpg', T('In-house pathology lab', 'নিজস্ব প্যাথলজি ল্যাব')]],
  reviews: [
    [T('Sample review', 'নমুনা রিভিউ'), 5, T('He listened patiently and explained my sugar report in simple words. My diabetes is under control now.', 'তিনি ধৈর্য নিয়ে শুনেছেন এবং আমার সুগার রিপোর্ট সহজ ভাষায় বুঝিয়েছেন। এখন আমার ডায়াবেটিস নিয়ন্ত্রণে আছে।')],
    [T('Sample review', 'নমুনা রিভিউ'), 5, T('Clear advice and no unnecessary tests. Highly recommended for the whole family.', 'পরিষ্কার পরামর্শ, অপ্রয়োজনীয় কোনো টেস্ট নেই। পুরো পরিবারের জন্য সুপারিশ করছি।')]
  ]
},
{
  id: 'kamrul-hasan',
  name: T('Dr. Kamrul Hasan', 'ডা. কামরুল হাসান'),
  dept: 'Cardiology',
  title: T('Consultant Cardiologist', 'কনসালট্যান্ট কার্ডিওলজিস্ট'),
  degrees: T('MBBS, MD (Cardiology)', 'এমবিবিএস, এমডি (কার্ডিওলজি)'),
  exp: 18, patients: '15,000+', rating: 4.9,
  langs: ['Bangla', 'English'],
  days: T('Sun – Thu', 'রবি – বৃহস্পতি'), time: T('6:00 PM – 10:00 PM', 'সন্ধ্যা ৬টা – রাত ১০টা'), room: T('Chamber 301, 3rd floor', 'চেম্বার ৩০১, ৩য় তলা'), fee: 1000,
  photo: 'assets/doctors/kamrul-hasan.jpg',
  av: {s:'#c68e64',h:'short',hc:'#2b211b',sh:'#3f6b4f',g:1},
  bio: T('Dr. Kamrul Hasan diagnoses and treats heart disease, from chest pain and palpitations to heart failure. He reads ECG, echocardiography and exercise tests in our own lab, so most patients get answers in one visit.',
         'ডা. কামরুল হাসান বুকে ব্যথা ও বুক ধড়ফড় থেকে হার্ট ফেইলিউর পর্যন্ত হৃদরোগ নির্ণয় ও চিকিৎসা করেন। আমাদের নিজস্ব ল্যাবে তিনি ইসিজি, ইকো ও ইটিটি দেখেন, তাই বেশিরভাগ রোগী এক ভিজিটেই উত্তর পান।'),
  about: [
    T('Dr. Kamrul Hasan is a consultant cardiologist at Verdant Care, Riverside, with 18 years of experience in diagnosing and treating heart disease. He sees patients with chest pain, breathlessness, palpitations, high blood pressure and high cholesterol, as well as people recovering from a heart attack, stenting or bypass surgery.', 'ডা. কামরুল হাসান রিভারসাইডের ভার্ড্যান্ট কেয়ারে কনসালট্যান্ট কার্ডিওলজিস্ট, হৃদরোগ নির্ণয় ও চিকিৎসায় তাঁর অভিজ্ঞতা ১৮ বছরের। বুকে ব্যথা, শ্বাসকষ্ট, বুক ধড়ফড়, উচ্চ রক্তচাপ ও উচ্চ কোলেস্টেরলের রোগী এবং হার্ট অ্যাটাক, রিং পরানো বা বাইপাস সার্জারির পর সেরে ওঠা রোগীদের তিনি দেখেন।'),
    T('He personally reviews ECG, echocardiography (echo), exercise tolerance tests (ETT) and Holter recordings in our cardiac unit. Having the tests and the consultation under one roof means most patients leave with a clear answer on the same day, instead of travelling between labs and chambers.', 'আমাদের কার্ডিয়াক ইউনিটে তিনি নিজে ইসিজি, ইকোকার্ডিওগ্রাফি (ইকো), ইটিটি ও হল্টার রিপোর্ট দেখেন। টেস্ট ও পরামর্শ এক ছাদের নিচে হওয়ায় বেশিরভাগ রোগী ল্যাব আর চেম্বারের মধ্যে ছোটাছুটি না করে একই দিনে পরিষ্কার উত্তর নিয়ে ফেরেন।'),
    T('Heart disease often runs in families and is closely linked to diabetes, smoking and stress. Dr. Kamrul spends time on prevention: understanding each patient’s risk, setting clear targets for blood pressure and cholesterol, and helping families make changes they can keep. When a procedure such as angiogram is needed, he explains the options openly and coordinates referral.', 'হৃদরোগ প্রায়ই পারিবারিক এবং ডায়াবেটিস, ধূমপান ও মানসিক চাপের সাথে গভীরভাবে যুক্ত। ডা. কামরুল প্রতিরোধে সময় দেন: প্রত্যেক রোগীর ঝুঁকি বোঝা, রক্তচাপ ও কোলেস্টেরলের পরিষ্কার লক্ষ্য ঠিক করা, এবং পরিবারকে টেকসই পরিবর্তনে সাহায্য করা। এনজিওগ্রামের মতো প্রক্রিয়া দরকার হলে তিনি খোলাখুলি বিকল্পগুলো বুঝিয়ে রেফারের ব্যবস্থা করেন।')
  ],
  approach: T('“A heart patient should never leave confused or frightened. I want every family to know the numbers that matter, the warning signs, and exactly when to come back.”', '“হৃদরোগী কখনো বিভ্রান্ত বা ভীত হয়ে ফিরবেন না। আমি চাই প্রত্যেক পরিবার গুরুত্বপূর্ণ সংখ্যাগুলো, সতর্ক সংকেত, এবং ঠিক কখন আবার আসতে হবে তা জেনে যাক।”'),
  focus: [T('Chest pain & heart attack follow-up', 'বুকে ব্যথা ও হার্ট অ্যাটাক পরবর্তী ফলো-আপ'), T('Echocardiography', 'ইকোকার্ডিওগ্রাফি'), T('Heart failure', 'হার্ট ফেইলিউর'), T('Blood pressure & cholesterol', 'রক্তচাপ ও কোলেস্টেরল')],
  education: [
    ['2010', T('MD (Cardiology)', 'এমডি (কার্ডিওলজি)'), T('Riverside Institute of Cardiovascular Diseases', 'রিভারসাইড ইনস্টিটিউট অব কার্ডিওভাসকুলার ডিজিজেস')],
    ['2002', T('MBBS', 'এমবিবিএস'), T('Riverside Medical College', 'রিভারসাইড মেডিকেল কলেজ')]
  ],
  experience: [
    ['2016 – now', T('Consultant Cardiologist', 'কনসালট্যান্ট কার্ডিওলজিস্ট'), T('Verdant Care Diagnostic & Consultation', 'ভার্ড্যান্ট কেয়ার ডায়াগনস্টিক অ্যান্ড কনসালটেশন')],
    ['2010 – 2016', T('Assistant Registrar, Cardiology', 'সহকারী রেজিস্ট্রার, কার্ডিওলজি'), T('Riverside Heart Hospital', 'রিভারসাইড হার্ট হাসপাতাল')]
  ],
  awards: [
    ['2019', T('Excellence in Cardiac Care', 'হৃদরোগ চিকিৎসায় শ্রেষ্ঠত্ব'), T('Riverside Cardiac Society (sample)', 'রিভারসাইড কার্ডিয়াক সোসাইটি (নমুনা)')],
    ['2014', T('Best Research Paper', 'সেরা গবেষণাপত্র'), T('National Cardiology Conference (sample)', 'জাতীয় কার্ডিওলজি সম্মেলন (নমুনা)')]
  ],
  memberships: [T('Member, Riverside Cardiac Society (sample)', 'সদস্য, রিভারসাইড কার্ডিয়াক সোসাইটি (নমুনা)')],
  gallery: [['assets/hero-ct.jpg', T('Imaging suite', 'ইমেজিং স্যুট')], ['assets/about-reception.jpg', T('Our reception and waiting area', 'আমাদের রিসেপশন ও অপেক্ষার স্থান')]],
  reviews: [
    [T('Sample review', 'নমুনা রিভিউ'), 5, T('My echo and consultation were done the same evening. He explained everything calmly.', 'একই সন্ধ্যায় আমার ইকো ও পরামর্শ হয়ে গেছে। তিনি শান্তভাবে সব বুঝিয়েছেন।')],
    [T('Sample review', 'নমুনা রিভিউ'), 5, T('After my father’s heart attack, his follow-up care gave our family real confidence.', 'বাবার হার্ট অ্যাটাকের পর তাঁর ফলো-আপ চিকিৎসা আমাদের পরিবারকে সত্যিকারের ভরসা দিয়েছে।')]
  ]
},
{
  id: 'nusrat-jahan',
  name: T('Dr. Nusrat Jahan', 'ডা. নুসরাত জাহান'),
  dept: 'Gynecology & Obstetrics',
  title: T('Senior Consultant, Gynecology & Obstetrics', 'সিনিয়র কনসালট্যান্ট, গাইনি ও প্রসূতি'),
  degrees: T('MBBS, FCPS (Obs & Gynae), MS', 'এমবিবিএস, এফসিপিএস (গাইনি), এমএস'),
  exp: 16, patients: '10,000+', rating: 4.9,
  langs: ['Bangla', 'English'],
  days: T('Sat – Wed', 'শনি – বুধ'), time: T('4:00 PM – 8:00 PM', 'বিকেল ৪টা – রাত ৮টা'), room: T('Chamber 206, 2nd floor', 'চেম্বার ২০৬, ২য় তলা'), fee: 1000,
  photo: '',
  av: {s:'#d9a77f',h:'hijab',hc:'#0b7a3a',sh:'#f2e6e6',g:1},
  bio: T('Dr. Nusrat Jahan cares for women through pregnancy, menstrual problems, infertility and menopause. She runs our antenatal check-up programme together with the ultrasound team, so mothers get scans and advice in one place.',
         'ডা. নুসরাত জাহান গর্ভাবস্থা, মাসিকের সমস্যা, বন্ধ্যাত্ব ও মেনোপজে নারীদের চিকিৎসা দেন। আল্ট্রাসাউন্ড টিমের সাথে তিনি আমাদের গর্ভকালীন চেকআপ প্রোগ্রাম পরিচালনা করেন, যাতে মায়েরা এক জায়গায় স্ক্যান ও পরামর্শ পান।'),
  about: [
    T('Dr. Nusrat Jahan is a senior consultant in gynecology and obstetrics at Verdant Care, Riverside. Over 16 years she has cared for thousands of women, from teenagers with their first period problems to mothers expecting their first baby and women going through menopause.', 'ডা. নুসরাত জাহান রিভারসাইডের ভার্ড্যান্ট কেয়ারে গাইনি ও প্রসূতি বিভাগের সিনিয়র কনসালট্যান্ট। ১৬ বছরে তিনি হাজারো নারীর চিকিৎসা করেছেন, প্রথম মাসিকের সমস্যায় ভোগা কিশোরী থেকে প্রথম সন্তানের অপেক্ষায় থাকা মা এবং মেনোপজের সময় পার করা নারী পর্যন্ত।'),
    T('She leads our antenatal care programme, working closely with the ultrasound team so that check-ups, scans and blood tests happen in one visit. She also treats irregular or painful periods, PCOS, white discharge, fibroids and ovarian cysts, and supports couples who are trying to conceive.', 'আমাদের গর্ভকালীন সেবা প্রোগ্রামের নেতৃত্বে আছেন তিনি। আল্ট্রাসাউন্ড টিমের সাথে মিলে কাজ করেন, যাতে চেকআপ, স্ক্যান ও রক্ত পরীক্ষা এক ভিজিটেই হয়। এছাড়া অনিয়মিত বা ব্যথাযুক্ত মাসিক, পিসিওএস, সাদা স্রাব, ফাইব্রয়েড ও ওভারিয়ান সিস্টের চিকিৎসা করেন এবং সন্তান নিতে চাওয়া দম্পতিদের সহায়তা দেন।'),
    T('Many women delay seeing a gynecologist because of shyness or worry. Dr. Nusrat’s chamber is a private, unhurried space where questions are welcome and a female assistant is always present. She explains each step of an examination before it happens and involves the patient, and her family if she wishes, in every decision.', 'লজ্জা বা দুশ্চিন্তার কারণে অনেক নারী গাইনি ডাক্তারের কাছে যেতে দেরি করেন। ডা. নুসরাতের চেম্বার একটি নিরিবিলি, তাড়াহুড়োহীন জায়গা, যেখানে প্রশ্ন করতে উৎসাহ দেওয়া হয় এবং সবসময় একজন নারী সহকারী উপস্থিত থাকেন। পরীক্ষার প্রতিটি ধাপ তিনি আগে বুঝিয়ে বলেন, এবং প্রতিটি সিদ্ধান্তে রোগী ও চাইলে তাঁর পরিবারকে যুক্ত করেন।')
  ],
  approach: T('“Every woman deserves to be listened to without judgement. When a mother feels safe and informed, pregnancy becomes a time of joy, not fear.”', '“প্রত্যেক নারীর অধিকার আছে কোনো বিচার ছাড়াই শোনার। একজন মা যখন নিরাপদ বোধ করেন এবং সব জানেন, তখন গর্ভাবস্থা ভয়ের নয়, আনন্দের সময় হয়ে ওঠে।”'),
  focus: [T('Pregnancy care (ANC)', 'গর্ভকালীন সেবা (এএনসি)'), T('Menstrual problems & PCOS', 'মাসিকের সমস্যা ও পিসিওএস'), T('Infertility', 'বন্ধ্যাত্ব'), T('Menopause care', 'মেনোপজ সেবা')],
  education: [
    ['2011', T('MS (Obstetrics & Gynecology)', 'এমএস (গাইনি ও প্রসূতি)'), T('Riverside Medical University', 'রিভারসাইড মেডিকেল বিশ্ববিদ্যালয়')],
    ['2009', T('FCPS (Obs & Gynae)', 'এফসিপিএস (গাইনি)'), T('College of Physicians & Surgeons', 'কলেজ অব ফিজিশিয়ানস অ্যান্ড সার্জনস')],
    ['2003', T('MBBS', 'এমবিবিএস'), T('Riverside Medical College', 'রিভারসাইড মেডিকেল কলেজ')]
  ],
  experience: [
    ['2015 – now', T('Senior Consultant, Gynecology & Obstetrics', 'সিনিয়র কনসালট্যান্ট, গাইনি ও প্রসূতি'), T('Verdant Care Diagnostic & Consultation', 'ভার্ড্যান্ট কেয়ার ডায়াগনস্টিক অ্যান্ড কনসালটেশন')],
    ['2009 – 2015', T('Consultant, Obstetrics', 'কনসালট্যান্ট, প্রসূতি'), T('Riverside Mother & Child Hospital', 'রিভারসাইড মা ও শিশু হাসপাতাল')]
  ],
  awards: [
    ['2020', T('Safe Motherhood Award', 'নিরাপদ মাতৃত্ব পুরস্কার'), T('Riverside Women’s Health Forum (sample)', 'রিভারসাইড নারী স্বাস্থ্য ফোরাম (নমুনা)')]
  ],
  memberships: [T('Member, Riverside Obstetrical Society (sample)', 'সদস্য, রিভারসাইড অবস্টেট্রিক্যাল সোসাইটি (নমুনা)')],
  gallery: [['assets/hero-baby.jpg', T('Caring for mothers and newborns', 'মা ও নবজাতকের যত্ন')], ['assets/about-reception.jpg', T('Our reception and waiting area', 'আমাদের রিসেপশন ও অপেক্ষার স্থান')]],
  reviews: [
    [T('Sample review', 'নমুনা রিভিউ'), 5, T('She guided me through my whole pregnancy with patience. I always felt safe.', 'পুরো গর্ভাবস্থায় তিনি ধৈর্য নিয়ে আমাকে পথ দেখিয়েছেন। সবসময় নিরাপদ বোধ করেছি।')],
    [T('Sample review', 'নমুনা রিভিউ'), 4, T('Very caring doctor. Scans and consultation in the same building saved us a lot of time.', 'খুবই যত্নশীল ডাক্তার। একই ভবনে স্ক্যান ও পরামর্শ হওয়ায় আমাদের অনেক সময় বেঁচেছে।')]
  ]
},
{
  id: 'sadia-islam',
  name: T('Dr. Sadia Islam', 'ডা. সাদিয়া ইসলাম'),
  dept: 'Pediatrics',
  title: T('Consultant, Child Health', 'কনসালট্যান্ট, শিশু স্বাস্থ্য'),
  degrees: T('MBBS, DCH, FCPS (Paediatrics)', 'এমবিবিএস, ডিসিএইচ, এফসিপিএস (শিশু)'),
  exp: 11, patients: '9,000+', rating: 4.8,
  langs: ['Bangla', 'English'],
  days: T('Sat – Thu', 'শনি – বৃহস্পতি'), time: T('10:00 AM – 1:00 PM', 'সকাল ১০টা – দুপুর ১টা'), room: T('Chamber 105, 1st floor', 'চেম্বার ১০৫, ১ম তলা'), fee: 800,
  photo: 'assets/doctors/sadia-islam.jpg',
  av: {s:'#e8c29e',h:'bun',hc:'#1d1410',sh:'#0b8a3a',g:0},
  bio: T('Dr. Sadia Islam looks after newborns, children and teenagers: fever, cough and asthma, growth and nutrition, vaccines and allergies. Parents value her gentle, child-friendly manner and clear home-care advice.',
         'ডা. সাদিয়া ইসলাম নবজাতক, শিশু ও কিশোরদের চিকিৎসা দেন: জ্বর, কাশি ও হাঁপানি, বৃদ্ধি ও পুষ্টি, টিকা ও অ্যালার্জি। তাঁর কোমল, শিশুবান্ধব আচরণ ও ঘরে যত্নের পরিষ্কার পরামর্শ অভিভাবকদের কাছে প্রিয়।'),
  about: [
    T('Dr. Sadia Islam is a consultant in child health at Verdant Care, Riverside. For 11 years she has cared for newborns, toddlers, school children and teenagers, treating everyday illnesses and guiding parents through growth, feeding and vaccination.', 'ডা. সাদিয়া ইসলাম রিভারসাইডের ভার্ড্যান্ট কেয়ারে শিশু স্বাস্থ্যের কনসালট্যান্ট। ১১ বছর ধরে তিনি নবজাতক, ছোট শিশু, স্কুলপড়ুয়া ও কিশোরদের চিকিৎসা করছেন, সাধারণ অসুখ সারানোর পাশাপাশি বৃদ্ধি, খাওয়ানো ও টিকা নিয়ে অভিভাবকদের পথ দেখাচ্ছেন।'),
    T('Common reasons families visit her include fever, cough and cold, pneumonia, asthma and wheezing, diarrhoea, skin allergies, poor weight gain and picky eating. She also checks newborn jaundice and runs well-baby check-ups, tracking each child’s height, weight and milestones on a growth chart.', 'জ্বর, সর্দি-কাশি, নিউমোনিয়া, হাঁপানি ও শ্বাসে বাঁশির মতো শব্দ, ডায়রিয়া, ত্বকের অ্যালার্জি, ওজন না বাড়া ও খেতে না চাওয়া — এসব কারণেই পরিবারগুলো সাধারণত তাঁর কাছে আসে। নবজাতকের জন্ডিস পরীক্ষা ও সুস্থ শিশুর নিয়মিত চেকআপও করেন, গ্রোথ চার্টে প্রত্যেক শিশুর উচ্চতা, ওজন ও বিকাশ মেপে রাখেন।'),
    T('Children feel at ease in her chamber. She takes time to play, examines gently, and uses blood tests only when they will really help. Parents leave with simple written advice on medicine doses, food and warning signs, so they know exactly what to watch for at home.', 'তাঁর চেম্বারে শিশুরা স্বস্তি বোধ করে। তিনি খেলায় সময় দেন, কোমলভাবে পরীক্ষা করেন, আর রক্ত পরীক্ষা দেন কেবল সত্যিই দরকার হলে। ওষুধের মাত্রা, খাবার ও সতর্ক সংকেত নিয়ে সহজ লিখিত পরামর্শ নিয়ে অভিভাবকরা ফেরেন, তাই ঘরে কী খেয়াল রাখতে হবে তা ঠিকঠাক জানেন।')
  ],
  approach: T('“A calm child is easier to examine and a calm parent makes better decisions. My job is to make both feel safe.”', '“শান্ত শিশুকে পরীক্ষা করা সহজ, আর শান্ত অভিভাবক ভালো সিদ্ধান্ত নেন। আমার কাজ দুজনকেই নিরাপদ বোধ করানো।”'),
  focus: [T('Newborn care', 'নবজাতকের যত্ন'), T('Fever, cough & asthma', 'জ্বর, কাশি ও হাঁপানি'), T('Growth & nutrition', 'বৃদ্ধি ও পুষ্টি'), T('Vaccination', 'টিকা')],
  education: [
    ['2016', T('FCPS (Paediatrics)', 'এফসিপিএস (শিশু)'), T('College of Physicians & Surgeons', 'কলেজ অব ফিজিশিয়ানস অ্যান্ড সার্জনস')],
    ['2012', T('DCH (Child Health)', 'ডিসিএইচ (শিশু স্বাস্থ্য)'), T('Riverside Institute of Child Health', 'রিভারসাইড ইনস্টিটিউট অব চাইল্ড হেলথ')],
    ['2009', T('MBBS', 'এমবিবিএস'), T('Riverside Medical College', 'রিভারসাইড মেডিকেল কলেজ')]
  ],
  experience: [
    ['2019 – now', T('Consultant, Child Health', 'কনসালট্যান্ট, শিশু স্বাস্থ্য'), T('Verdant Care Diagnostic & Consultation', 'ভার্ড্যান্ট কেয়ার ডায়াগনস্টিক অ্যান্ড কনসালটেশন')],
    ['2013 – 2019', T('Medical Officer, Paediatrics', 'মেডিকেল অফিসার, শিশু বিভাগ'), T('Riverside Children’s Hospital', 'রিভারসাইড শিশু হাসপাতাল')]
  ],
  awards: [
    ['2022', T('Young Paediatrician Award', 'তরুণ শিশু বিশেষজ্ঞ পুরস্কার'), T('Riverside Paediatric Society (sample)', 'রিভারসাইড পেডিয়াট্রিক সোসাইটি (নমুনা)')]
  ],
  memberships: [T('Member, Riverside Paediatric Society (sample)', 'সদস্য, রিভারসাইড পেডিয়াট্রিক সোসাইটি (নমুনা)')],
  gallery: [['assets/hero-baby.jpg', T('Gentle care for little ones', 'ছোটদের জন্য কোমল যত্ন')], ['assets/why-qa.jpg', T('Quick, accurate lab tests', 'দ্রুত ও নির্ভুল ল্যাব টেস্ট')]],
  reviews: [
    [T('Sample review', 'নমুনা রিভিউ'), 5, T('My son is usually scared of doctors, but he smiled through the whole visit.', 'আমার ছেলে সাধারণত ডাক্তারকে ভয় পায়, কিন্তু পুরো ভিজিটে সে হাসছিল।')],
    [T('Sample review', 'নমুনা রিভিউ'), 5, T('Clear advice on food and vaccines. We finally understood what our baby needs.', 'খাবার ও টিকা নিয়ে পরিষ্কার পরামর্শ। অবশেষে বুঝলাম আমাদের বাচ্চার কী দরকার।')]
  ]
}
];

/* Questions shown on every doctor profile (the doctor's name is filled in) */
const DOC_FAQ = [
  [T('How do I book an appointment with this doctor?', 'এই ডাক্তারের অ্যাপয়েন্টমেন্ট কীভাবে নেব?'), T('Tap “Book appointment” on this page or call our hotline. We confirm your serial by phone or SMS.', 'এই পেজে “অ্যাপয়েন্টমেন্ট বুক করুন” চাপুন অথবা আমাদের হটলাইনে কল করুন। ফোন বা এসএমএসে আপনার সিরিয়াল নিশ্চিত করা হবে।')],
  [T('What should I bring to the consultation?', 'পরামর্শের সময় কী সাথে আনব?'), T('Bring previous prescriptions, test reports and a list of the medicines you take.', 'আগের প্রেসক্রিপশন, টেস্ট রিপোর্ট এবং যে ওষুধগুলো খান তার তালিকা সাথে আনুন।')],
  [T('Can I do my tests on the same day?', 'একই দিনে কি টেস্ট করাতে পারব?'), T('Yes. Our lab and imaging are in the same building, and most reports are ready the same day.', 'হ্যাঁ। আমাদের ল্যাব ও ইমেজিং একই ভবনে, এবং বেশিরভাগ রিপোর্ট একই দিনে পাওয়া যায়।')],
  [T('Is there a follow-up fee?', 'ফলো-আপ ফি কত?'), T('A follow-up visit within 14 days with the report is charged at half the consultation fee.', 'রিপোর্টসহ ১৪ দিনের মধ্যে ফলো-আপ ভিজিটে পরামর্শ ফির অর্ধেক নেওয়া হয়।')]
];

/* Content shared by every doctor in a category: written once, shown on each profile in that category */
const DOC_CAT_INFO = {
  'Medicine': {
    conditions: [
      [T('Diabetes', 'ডায়াবেটিস'), T('Diagnosis, HbA1c monitoring, tablets and insulin plans, and screening for eye, kidney and foot problems.', 'রোগ নির্ণয়, এইচবিএওয়ানসি পর্যবেক্ষণ, ট্যাবলেট ও ইনসুলিন পরিকল্পনা, এবং চোখ, কিডনি ও পায়ের জটিলতার স্ক্রিনিং।')],
      [T('High blood pressure', 'উচ্চ রক্তচাপ'), T('Accurate diagnosis, the right medicine and regular checks to protect the heart, brain and kidneys.', 'সঠিক নির্ণয়, উপযুক্ত ওষুধ ও নিয়মিত চেকআপ, যাতে হার্ট, মস্তিষ্ক ও কিডনি সুরক্ষিত থাকে।')],
      [T('Thyroid disorders', 'থাইরয়েডের সমস্যা'), T('Under- and over-active thyroid, goitre and thyroid problems in pregnancy.', 'থাইরয়েড কম বা বেশি কাজ করা, গলগণ্ড এবং গর্ভাবস্থায় থাইরয়েডের সমস্যা।')],
      [T('Fever & infections', 'জ্বর ও সংক্রমণ'), T('Dengue, typhoid, urinary and chest infections, with same-day blood tests.', 'ডেঙ্গু, টাইফয়েড, প্রস্রাব ও বুকের সংক্রমণ, একই দিনে রক্ত পরীক্ষাসহ।')],
      [T('Gastric & liver problems', 'গ্যাস্ট্রিক ও লিভারের সমস্যা'), T('Acidity, ulcers, IBS, fatty liver and hepatitis B and C.', 'অ্যাসিডিটি, আলসার, আইবিএস, ফ্যাটি লিভার এবং হেপাটাইটিস বি ও সি।')],
      [T('Asthma & COPD', 'হাঁপানি ও সিওপিডি'), T('Breathing tests, inhaler training and long-term control plans.', 'শ্বাস পরীক্ষা, ইনহেলার ব্যবহারের প্রশিক্ষণ ও দীর্ঘমেয়াদি নিয়ন্ত্রণ পরিকল্পনা।')]
    ],
    tests: [T('Complete blood count (CBC)', 'সিবিসি'), T('Blood sugar & HbA1c', 'ব্লাড সুগার ও এইচবিএওয়ানসি'), T('Lipid profile', 'লিপিড প্রোফাইল'), T('Thyroid (TSH, FT4)', 'থাইরয়েড (টিএসএইচ, এফটি৪)'), T('Liver & kidney function', 'লিভার ও কিডনি ফাংশন'), T('Dengue NS1 & Widal', 'ডেঙ্গু এনএস১ ও উইডাল'), T('Chest X-ray', 'বুকের এক্স-রে'), T('Ultrasound of the abdomen', 'পেটের আল্ট্রাসাউন্ড')],
    when: [T('A fever lasting more than three days', 'তিন দিনের বেশি জ্বর'), T('Feeling very thirsty, passing urine often or losing weight without trying', 'খুব পিপাসা, ঘন ঘন প্রস্রাব বা চেষ্টা ছাড়াই ওজন কমা'), T('Headache, dizziness or a blood pressure reading above 140/90', 'মাথাব্যথা, মাথা ঘোরা বা রক্তচাপ ১৪০/৯০-এর বেশি'), T('Tiredness, weakness or swelling that does not go away', 'ক্লান্তি, দুর্বলতা বা ফোলা যা কমছে না'), T('Burning in the stomach, poor appetite or yellow eyes', 'পেটে জ্বালা, খাবারে অরুচি বা চোখ হলুদ হওয়া'), T('A yearly health check after the age of 35', '৩৫ বছর বয়সের পর বছরে একবার স্বাস্থ্য পরীক্ষা')]
  },
  'Cardiology': {
    conditions: [
      [T('Chest pain & angina', 'বুকে ব্যথা ও অ্যানজাইনা'), T('Finding the cause of chest pain quickly with ECG, echo and ETT, and starting the right treatment.', 'ইসিজি, ইকো ও ইটিটির মাধ্যমে দ্রুত বুকে ব্যথার কারণ খুঁজে সঠিক চিকিৎসা শুরু।')],
      [T('After a heart attack', 'হার্ট অ্যাটাকের পর'), T('Follow-up after stenting or bypass, medicines, cardiac rehabilitation advice and risk control.', 'রিং বা বাইপাসের পর ফলো-আপ, ওষুধ, কার্ডিয়াক রিহ্যাবিলিটেশন পরামর্শ ও ঝুঁকি নিয়ন্ত্রণ।')],
      [T('Heart failure', 'হার্ট ফেইলিউর'), T('Breathlessness and leg swelling caused by a weak heart, managed with medicines and regular echo.', 'দুর্বল হার্টের কারণে শ্বাসকষ্ট ও পা ফোলা, ওষুধ ও নিয়মিত ইকোর মাধ্যমে নিয়ন্ত্রণ।')],
      [T('Palpitations & arrhythmia', 'বুক ধড়ফড় ও অনিয়মিত হৃৎস্পন্দন'), T('Irregular or fast heartbeat, investigated with ECG and 24-hour Holter monitoring.', 'অনিয়মিত বা দ্রুত হৃৎস্পন্দন, ইসিজি ও ২৪ ঘণ্টার হল্টার মনিটরিংয়ে পরীক্ষা।')],
      [T('High blood pressure', 'উচ্চ রক্তচাপ'), T('Difficult-to-control blood pressure and its effects on the heart.', 'নিয়ন্ত্রণে আসছে না এমন রক্তচাপ এবং হার্টের উপর এর প্রভাব।')],
      [T('Valve & congenital heart disease', 'ভাল্ভ ও জন্মগত হৃদরোগ'), T('Heart murmurs, valve narrowing or leakage, and holes in the heart, assessed by echo.', 'হার্টে মারমার, ভাল্ভ সরু বা লিক হওয়া, এবং হার্টে ছিদ্র, ইকোর মাধ্যমে মূল্যায়ন।')]
    ],
    tests: [T('ECG', 'ইসিজি'), T('Echocardiography (2D & colour Doppler)', 'ইকোকার্ডিওগ্রাফি (২ডি ও কালার ডপলার)'), T('Exercise tolerance test (ETT)', 'ইটিটি (ট্রেডমিল টেস্ট)'), T('24-hour Holter monitoring', '২৪ ঘণ্টার হল্টার মনিটরিং'), T('Troponin I', 'ট্রপোনিন আই'), T('Lipid profile', 'লিপিড প্রোফাইল'), T('Chest X-ray', 'বুকের এক্স-রে')],
    when: [T('Chest pain, pressure or tightness, especially on walking or climbing stairs', 'বুকে ব্যথা, চাপ বা আঁটসাঁট ভাব, বিশেষ করে হাঁটা বা সিঁড়ি ভাঙার সময়'), T('Breathlessness when lying flat or with light work', 'শুয়ে থাকলে বা হালকা কাজে শ্বাসকষ্ট'), T('A racing, pounding or irregular heartbeat', 'দ্রুত, জোরে বা অনিয়মিত হৃৎস্পন্দন'), T('Swelling of the feet and ankles', 'পা ও গোড়ালি ফোলা'), T('Fainting or near-fainting', 'অজ্ঞান হওয়া বা অজ্ঞান হওয়ার মতো অনুভূতি'), T('Diabetes, smoking or a family history of heart disease', 'ডায়াবেটিস, ধূমপান বা পরিবারে হৃদরোগের ইতিহাস')]
  },
  'Gynecology & Obstetrics': {
    conditions: [
      [T('Pregnancy care', 'গর্ভকালীন সেবা'), T('Regular antenatal check-ups, scans, blood tests and advice from the first month to delivery.', 'প্রথম মাস থেকে প্রসব পর্যন্ত নিয়মিত চেকআপ, স্ক্যান, রক্ত পরীক্ষা ও পরামর্শ।')],
      [T('High-risk pregnancy', 'ঝুঁকিপূর্ণ গর্ভাবস্থা'), T('Pregnancy with diabetes, high blood pressure, thyroid disease or previous complications.', 'ডায়াবেটিস, উচ্চ রক্তচাপ, থাইরয়েড বা আগের জটিলতাসহ গর্ভাবস্থা।')],
      [T('Menstrual problems', 'মাসিকের সমস্যা'), T('Irregular, heavy or painful periods and bleeding between periods.', 'অনিয়মিত, অতিরিক্ত বা ব্যথাযুক্ত মাসিক এবং মাসিকের মাঝে রক্তপাত।')],
      [T('PCOS', 'পিসিওএস'), T('Weight, acne, excess hair and irregular cycles, with long-term care plans.', 'ওজন, ব্রণ, অতিরিক্ত লোম ও অনিয়মিত মাসিক, দীর্ঘমেয়াদি পরিকল্পনাসহ।')],
      [T('Infertility', 'বন্ধ্যাত্ব'), T('Tests for both partners, ovulation tracking and treatment options explained clearly.', 'দুজনেরই পরীক্ষা, ডিম্বস্ফোটন পর্যবেক্ষণ এবং চিকিৎসার বিকল্প পরিষ্কারভাবে ব্যাখ্যা।')],
      [T('Fibroids, cysts & menopause', 'ফাইব্রয়েড, সিস্ট ও মেনোপজ'), T('Diagnosis by ultrasound, treatment choices and support through menopause.', 'আল্ট্রাসাউন্ডে নির্ণয়, চিকিৎসার বিকল্প এবং মেনোপজের সময় সহায়তা।')]
    ],
    tests: [T('Pregnancy ultrasound (TVS & anomaly scan)', 'গর্ভকালীন আল্ট্রাসাউন্ড (টিভিএস ও অ্যানোমালি স্ক্যান)'), T('Pelvic ultrasound', 'পেলভিক আল্ট্রাসাউন্ড'), T('Hormone tests (FSH, LH, prolactin, AMH)', 'হরমোন পরীক্ষা (এফএসএইচ, এলএইচ, প্রোল্যাকটিন, এএমএইচ)'), T('Blood grouping & CBC', 'ব্লাড গ্রুপ ও সিবিসি'), T('OGTT for pregnancy diabetes', 'গর্ভকালীন ডায়াবেটিসের জন্য ওজিটিটি'), T('Pap smear', 'প্যাপ স্মিয়ার'), T('Urine tests', 'প্রস্রাব পরীক্ষা')],
    when: [T('As soon as you know you are pregnant', 'গর্ভধারণের খবর জানার সাথে সাথে'), T('Periods that are irregular, very heavy or very painful', 'মাসিক অনিয়মিত, খুব বেশি বা খুব ব্যথাযুক্ত হলে'), T('Bleeding after sex or after menopause', 'সহবাসের পর বা মেনোপজের পর রক্তপাত'), T('Trying to conceive for a year without success', 'এক বছর চেষ্টার পরও সন্তান না হলে'), T('Lower abdominal pain or unusual discharge', 'তলপেটে ব্যথা বা অস্বাভাবিক স্রাব'), T('Hot flushes, mood changes or sleep problems around menopause', 'মেনোপজের সময় গরম লাগা, মেজাজ পরিবর্তন বা ঘুমের সমস্যা')]
  },
  'Pediatrics': {
    conditions: [
      [T('Newborn care', 'নবজাতকের যত্ন'), T('First check-ups, jaundice, feeding and weight gain in the first weeks.', 'প্রথম চেকআপ, জন্ডিস, খাওয়ানো এবং প্রথম সপ্তাহগুলোতে ওজন বাড়া।')],
      [T('Fever & infections', 'জ্বর ও সংক্রমণ'), T('Cold, flu, ear and throat infections, pneumonia, dengue and typhoid in children.', 'শিশুদের সর্দি, ফ্লু, কান ও গলার সংক্রমণ, নিউমোনিয়া, ডেঙ্গু ও টাইফয়েড।')],
      [T('Asthma & allergies', 'হাঁপানি ও অ্যালার্জি'), T('Wheezing, recurrent cough, skin and food allergies, with inhaler training for children.', 'শ্বাসে বাঁশির শব্দ, বারবার কাশি, ত্বক ও খাবারে অ্যালার্জি, শিশুদের ইনহেলার প্রশিক্ষণসহ।')],
      [T('Growth & nutrition', 'বৃদ্ধি ও পুষ্টি'), T('Poor weight gain, short height, picky eating and anaemia.', 'ওজন না বাড়া, উচ্চতা কম, খেতে না চাওয়া ও রক্তস্বল্পতা।')],
      [T('Diarrhoea & tummy problems', 'ডায়রিয়া ও পেটের সমস্যা'), T('Loose motions, vomiting, constipation and worm infestation.', 'পাতলা পায়খানা, বমি, কোষ্ঠকাঠিন্য ও কৃমি।')],
      [T('Vaccination & development', 'টিকা ও বিকাশ'), T('EPI and optional vaccines, plus checks on speech, movement and learning milestones.', 'ইপিআই ও ঐচ্ছিক টিকা, এবং কথা বলা, চলাফেরা ও শেখার বিকাশ পরীক্ষা।')]
    ],
    tests: [T('Complete blood count (CBC)', 'সিবিসি'), T('CRP', 'সিআরপি'), T('Serum bilirubin (newborn jaundice)', 'সিরাম বিলিরুবিন (নবজাতকের জন্ডিস)'), T('Dengue NS1', 'ডেঙ্গু এনএস১'), T('Urine & stool tests', 'প্রস্রাব ও মল পরীক্ষা'), T('Chest X-ray', 'বুকের এক্স-রে'), T('Home sample collection for children', 'শিশুদের জন্য বাসা থেকে নমুনা সংগ্রহ')],
    when: [T('Fever above 102°F or fever for more than two days', '১০২° ফারেনহাইটের বেশি জ্বর বা দুই দিনের বেশি জ্বর'), T('Fast or difficult breathing, or chest drawing in', 'দ্রুত বা কষ্ট করে শ্বাস নেওয়া, বা বুক দেবে যাওয়া'), T('Not feeding well, very sleepy or unusually irritable', 'ঠিকমতো না খাওয়া, খুব ঘুমঘুম ভাব বা অস্বাভাবিক খিটখিটে'), T('Yellow skin or eyes in a newborn', 'নবজাতকের ত্বক বা চোখ হলুদ'), T('Loose motions with fewer wet nappies', 'পাতলা পায়খানার সাথে প্রস্রাব কমে যাওয়া'), T('Routine vaccines and growth check-ups', 'নিয়মিত টিকা ও বৃদ্ধি পরীক্ষা')]
  }
};

/* "What to expect at your visit", shown on every profile */
const DOC_VISIT = [
  [T('Book your serial', 'সিরিয়াল নিন'), T('Book online or call the hotline. You get an SMS with your serial number and time.', 'অনলাইনে বা হটলাইনে কল করে বুক করুন। সিরিয়াল নম্বর ও সময়সহ এসএমএস পাবেন।')],
  [T('Arrive 15 minutes early', '১৫ মিনিট আগে আসুন'), T('Check in at reception. A nurse records your weight, blood pressure and temperature.', 'রিসেপশনে চেক-ইন করুন। একজন নার্স আপনার ওজন, রক্তচাপ ও তাপমাত্রা মাপবেন।')],
  [T('Meet the doctor', 'ডাক্তারের সাথে সাক্ষাৎ'), T('Share your problem and old reports. The doctor examines you and explains the plan.', 'আপনার সমস্যা ও পুরোনো রিপোর্ট দেখান। ডাক্তার পরীক্ষা করে পরিকল্পনা বুঝিয়ে বলবেন।')],
  [T('Tests and follow-up', 'টেস্ট ও ফলো-আপ'), T('Do any tests in the same building. Show the reports within 14 days at half the fee.', 'একই ভবনে টেস্ট করান। ১৪ দিনের মধ্যে অর্ধেক ফিতে রিপোর্ট দেখান।')]
];
