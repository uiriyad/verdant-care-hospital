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
  photo: '',
  av: {s:'#b9805a',h:'short',hc:'#151010',sh:'#2c4a6b',g:1,b:1},
  bio: T('Dr. Tanvir Ahmed treats adults with fever, diabetes, high blood pressure, thyroid problems and long-term illnesses. He is known for unhurried consultations, clear explanations and practical treatment plans that fit daily life.',
         'ডা. তানভীর আহমেদ জ্বর, ডায়াবেটিস, উচ্চ রক্তচাপ, থাইরয়েড ও দীর্ঘমেয়াদি রোগে প্রাপ্তবয়স্কদের চিকিৎসা দেন। সময় নিয়ে রোগী দেখা, সহজ ব্যাখ্যা ও দৈনন্দিন জীবনের সাথে মানানসই চিকিৎসা পরিকল্পনার জন্য তিনি পরিচিত।'),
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
  photo: '',
  av: {s:'#c68e64',h:'short',hc:'#2b211b',sh:'#3f6b4f',g:1},
  bio: T('Dr. Kamrul Hasan diagnoses and treats heart disease, from chest pain and palpitations to heart failure. He reads ECG, echocardiography and exercise tests in our own lab, so most patients get answers in one visit.',
         'ডা. কামরুল হাসান বুকে ব্যথা ও বুক ধড়ফড় থেকে হার্ট ফেইলিউর পর্যন্ত হৃদরোগ নির্ণয় ও চিকিৎসা করেন। আমাদের নিজস্ব ল্যাবে তিনি ইসিজি, ইকো ও ইটিটি দেখেন, তাই বেশিরভাগ রোগী এক ভিজিটেই উত্তর পান।'),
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
  photo: '',
  av: {s:'#e8c29e',h:'bun',hc:'#1d1410',sh:'#0b8a3a',g:0},
  bio: T('Dr. Sadia Islam looks after newborns, children and teenagers: fever, cough and asthma, growth and nutrition, vaccines and allergies. Parents value her gentle, child-friendly manner and clear home-care advice.',
         'ডা. সাদিয়া ইসলাম নবজাতক, শিশু ও কিশোরদের চিকিৎসা দেন: জ্বর, কাশি ও হাঁপানি, বৃদ্ধি ও পুষ্টি, টিকা ও অ্যালার্জি। তাঁর কোমল, শিশুবান্ধব আচরণ ও ঘরে যত্নের পরিষ্কার পরামর্শ অভিভাবকদের কাছে প্রিয়।'),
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
