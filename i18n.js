/* Bangla / English language layer for Verdant Care Hospital.
   English stays in the page templates; this file swaps visible text to Bangla
   and back, including text that appears later (forms, lists, dialogs). */
(function () {
  const BN = {
    'Centres': 'সেন্টারসমূহ', 'Specialists': 'বিশেষজ্ঞ', 'Key services': 'প্রধান সেবা', 'Days a week': 'সপ্তাহে দিন', 'Same day': 'একই দিনে', 'Most reports': 'বেশিরভাগ রিপোর্ট',
    'Overview': 'সংক্ষিপ্ত পরিচিতি', 'Our services': 'আমাদের সেবা', 'Why choose us': 'কেন আমাদের বেছে নেবেন', 'Care you can trust': 'যে সেবায় ভরসা রাখা যায়', 'Your visit': 'আপনার ভিজিট', 'How it works': 'যেভাবে কাজ করে',
    'Our team': 'আমাদের টিম', 'Our specialists': 'আমাদের বিশেষজ্ঞগণ', 'Our patient coordinators will match you with the right consultant for this centre.': 'আমাদের পেশেন্ট কো-অর্ডিনেটর এই সেন্টারের জন্য সঠিক কনসালট্যান্ট খুঁজে দেবেন।',
    'Browse all doctors': 'সব ডাক্তার দেখুন', 'Need help choosing the right test or doctor?': 'সঠিক টেস্ট বা ডাক্তার বাছাইয়ে সাহায্য লাগবে?', 'Call our hotline or book online. We will guide you step by step.': 'হটলাইনে কল করুন বা অনলাইনে বুক করুন। আমরা ধাপে ধাপে আপনাকে সাহায্য করব।',
    'Explore': 'আরও দেখুন', 'Other centres': 'অন্যান্য সেন্টার', 'Dietary and Patient Nutrition Centre': 'ডায়েটারি ও পেশেন্ট নিউট্রিশন সেন্টার', 'Female Surgery Centre': 'ফিমেল সার্জারি সেন্টার',
    'About us': 'আমাদের সম্পর্কে', 'Accurate diagnosis, specialist care and a kind word for every patient': 'নির্ভুল রোগনির্ণয়, বিশেষজ্ঞ চিকিৎসা আর প্রত্যেক রোগীর জন্য আন্তরিক যত্ন',
    'Verdant Care brings modern laboratory and imaging, experienced specialist doctors and a patient-first team together under one roof in Riverside.': 'ভার্ড্যান্ট কেয়ার রিভারসাইডে এক ছাদের নিচে এনেছে আধুনিক ল্যাব ও ইমেজিং, অভিজ্ঞ বিশেষজ্ঞ ডাক্তার এবং রোগীকে প্রাধান্য দেওয়া একটি টিম।',
    'Who we are': 'আমরা কারা', 'We combine modern diagnostics, specialist doctors and patient-centred care to give every family accuracy, comfort and trust, with a commitment to excellence.': 'আধুনিক রোগনির্ণয়, বিশেষজ্ঞ ডাক্তার ও রোগীকেন্দ্রিক সেবা একসাথে মিলিয়ে আমরা প্রতিটি পরিবারকে দিই নির্ভুলতা, স্বস্তি ও আস্থা, শ্রেষ্ঠত্বের অঙ্গীকারে।',
    'Verdant Care started with a simple idea: a family should not have to travel from one lab to another chamber to get answers. Today our pathology lab, digital X-ray, ultrasound, ECG, echo, CT and MRI work side by side with daily specialist chambers.': 'ভার্ড্যান্ট কেয়ারের শুরু একটি সহজ ভাবনা থেকে: উত্তর পেতে কোনো পরিবারকে এক ল্যাব থেকে আরেক চেম্বারে ছুটতে হবে না। আজ আমাদের প্যাথলজি ল্যাব, ডিজিটাল এক্স-রে, আল্ট্রাসাউন্ড, ইসিজি, ইকো, সিটি ও এমআরআই প্রতিদিনের বিশেষজ্ঞ চেম্বারের পাশাপাশি কাজ করে।',
    'Every report is checked by qualified pathologists and radiologists, and every patient is greeted by name. Accuracy, comfort and peace of mind for you and your family: at Verdant Care, your care comes first.': 'প্রতিটি রিপোর্ট যোগ্য প্যাথলজিস্ট ও রেডিওলজিস্ট যাচাই করেন, আর প্রত্যেক রোগীকে নাম ধরে স্বাগত জানানো হয়। আপনার ও আপনার পরিবারের জন্য নির্ভুলতা, স্বস্তি ও নিশ্চিন্ত মন: ভার্ড্যান্ট কেয়ারে আপনার যত্নই প্রথম।',
    'Committed to helping patients and families stay healthy': 'রোগী ও পরিবারকে সুস্থ রাখতে আমরা অঙ্গীকারবদ্ধ',
    'From a routine blood test to a full health check-up, we make each step simple: clear prices, short waiting times, reports on SMS and doctors who take time to explain. Our home sample collection brings the lab to elderly and busy patients.': 'সাধারণ রক্ত পরীক্ষা থেকে পূর্ণাঙ্গ হেলথ চেকআপ পর্যন্ত প্রতিটি ধাপ আমরা সহজ করি: স্পষ্ট মূল্য, কম অপেক্ষা, এসএমএসে রিপোর্ট এবং সময় নিয়ে বুঝিয়ে বলা ডাক্তার। হোম স্যাম্পল কালেকশনের মাধ্যমে বয়স্ক ও ব্যস্ত রোগীদের কাছে আমরা ল্যাব পৌঁছে দিই।',
    'Tests available': 'টেস্ট সুবিধা', 'Patients a year': 'বছরে রোগী', '300+': '৩০০+', 'Our purpose': 'আমাদের লক্ষ্য', 'Mission': 'মিশন', 'Vision': 'ভিশন', 'Values': 'মূল্যবোধ',
    'To provide precise diagnostics and expert consultation through advanced technology and caring people, setting new standards of quality in our community.': 'আধুনিক প্রযুক্তি ও যত্নশীল মানুষের মাধ্যমে নির্ভুল রোগনির্ণয় ও বিশেষজ্ঞ পরামর্শ দেওয়া, এবং আমাদের এলাকায় মানের নতুন মানদণ্ড তৈরি করা।',
    'To be the most trusted diagnostic and consultation centre in the region, where every patient feels safe, heard and well cared for.': 'অঞ্চলের সবচেয়ে আস্থাভাজন ডায়াগনস্টিক ও কনসালটেশন সেন্টার হওয়া, যেখানে প্রত্যেক রোগী নিরাপদ বোধ করেন, তাঁর কথা শোনা হয় এবং যত্ন পান।',
    'Accuracy, honesty, kindness and responsibility. We educate and empower patients to make better decisions about their health.': 'নির্ভুলতা, সততা, সহমর্মিতা ও দায়িত্ববোধ। স্বাস্থ্য নিয়ে ভালো সিদ্ধান্ত নিতে আমরা রোগীদের জানাই ও সক্ষম করি।',
    'Why us': 'কেন আমরা', 'Why families choose Verdant Care': 'পরিবারগুলো কেন ভার্ড্যান্ট কেয়ার বেছে নেয়', 'Patient-centred': 'রোগীকেন্দ্রিক',
    'Friendly front desk, clean waiting areas and help for elderly patients at every step.': 'আন্তরিক ফ্রন্ট ডেস্ক, পরিচ্ছন্ন অপেক্ষার স্থান এবং প্রতিটি ধাপে বয়স্ক রোগীদের সহায়তা।',
    'Accurate reports': 'নির্ভুল রিপোর্ট', 'Automated analysers, daily quality control and reports verified by specialists.': 'স্বয়ংক্রিয় অ্যানালাইজার, প্রতিদিনের মান নিয়ন্ত্রণ এবং বিশেষজ্ঞদের যাচাই করা রিপোর্ট।',
    'Specialist chambers': 'বিশেষজ্ঞ চেম্বার', 'Experienced consultants see patients every morning and evening, with tests in the same building.': 'অভিজ্ঞ কনসালট্যান্টরা প্রতিদিন সকাল ও সন্ধ্যায় রোগী দেখেন, টেস্টও একই ভবনে।',
    'Fast and convenient': 'দ্রুত ও সুবিধাজনক', 'Same-day reports for most tests, SMS alerts and home sample collection.': 'বেশিরভাগ টেস্টের রিপোর্ট একই দিনে, এসএমএস অ্যালার্ট ও বাসা থেকে নমুনা সংগ্রহ।',
    'Leadership speaks': 'নেতৃত্বের কথা', 'Messages from our leadership': 'আমাদের নেতৃত্বের বার্তা', 'Dear patients, families and partners': 'প্রিয় রোগী, পরিবার ও সহযোগীবৃন্দ',
    'When we opened Verdant Care, we promised our community that accurate diagnosis and specialist advice would be close to home, affordable and delivered with respect. Every day our doctors, technologists and staff keep that promise.': 'ভার্ড্যান্ট কেয়ার শুরুর সময় আমরা এলাকাবাসীকে কথা দিয়েছিলাম, নির্ভুল রোগনির্ণয় ও বিশেষজ্ঞ পরামর্শ হবে বাড়ির কাছে, সাশ্রয়ী এবং সম্মানের সাথে। প্রতিদিন আমাদের ডাক্তার, টেকনোলজিস্ট ও কর্মীরা সেই কথা রাখছেন।',
    'Medicine changes quickly, but the human side of care does not. We see not only the symptoms a patient brings, but also their worries and their family. Thank you for trusting us with your health.': 'চিকিৎসাবিজ্ঞান দ্রুত বদলায়, কিন্তু সেবার মানবিক দিকটি বদলায় না। আমরা রোগীর শুধু উপসর্গ নয়, তাঁর দুশ্চিন্তা ও পরিবারকেও দেখি। আপনার স্বাস্থ্যের দায়িত্ব আমাদের দেওয়ার জন্য ধন্যবাদ।',
    'Dr. Mahbub Rahman (sample)': 'ডা. মাহবুব রহমান (নমুনা)', 'Chairman, Verdant Care': 'চেয়ারম্যান, ভার্ড্যান্ট কেয়ার', 'To our doctors and team': 'আমাদের ডাক্তার ও টিমের প্রতি',
    'Your expertise and dedication are the backbone of Verdant Care. Our goals for the coming years are clear: better diagnostics with modern technology, stronger support for mothers and children, more specialist chambers, and health education that helps families make informed choices.': 'আপনাদের দক্ষতা ও নিষ্ঠাই ভার্ড্যান্ট কেয়ারের মেরুদণ্ড। আগামী বছরগুলোর জন্য আমাদের লক্ষ্য স্পষ্ট: আধুনিক প্রযুক্তিতে আরও ভালো রোগনির্ণয়, মা ও শিশুর জন্য আরও শক্তিশালী সহায়তা, আরও বিশেষজ্ঞ চেম্বার, এবং এমন স্বাস্থ্যশিক্ষা যা পরিবারকে জেনে-বুঝে সিদ্ধান্ত নিতে সাহায্য করে।',
    'Together we will keep raising our standards and make every visit to Verdant Care a little easier for the people we serve.': 'একসাথে আমরা আমাদের মান আরও উঁচুতে নিয়ে যাব এবং যাঁদের সেবা করি তাঁদের প্রতিটি ভিজিট আরও একটু সহজ করব।',
    'Farzana Haque (sample)': 'ফারজানা হক (নমুনা)', 'Managing Director, Verdant Care': 'ব্যবস্থাপনা পরিচালক, ভার্ড্যান্ট কেয়ার',
    'Leadership names are placeholders; replace them with your own team and photos.': 'নেতৃত্বের নামগুলো নমুনা; আপনার নিজের টিমের নাম ও ছবি দিয়ে বদলে নিন।',
    'We are always looking for doctors, nurses, technologists and front-desk staff who share our values. Send your CV through the': 'আমাদের মূল্যবোধে বিশ্বাসী ডাক্তার, নার্স, টেকনোলজিস্ট ও ফ্রন্ট-ডেস্ক কর্মী আমরা সবসময় খুঁজি। আপনার সিভি পাঠান',
    'Send your CV': 'সিভি পাঠান',
    'Book now': 'এখনই বুক করুন',
    'Conditions': 'রোগসমূহ', 'Conditions treated': 'যেসব রোগের চিকিৎসা করেন', 'Tests available in our centre': 'আমাদের সেন্টারে যেসব টেস্ট হয়', 'See all tests and prices': 'সব টেস্ট ও মূল্য দেখুন',
    'What to expect at your visit': 'ভিজিটে কী কী হবে', 'In an emergency, such as severe chest pain or difficulty breathing, go to the nearest hospital emergency immediately.': 'জরুরি অবস্থায়, যেমন তীব্র বুকে ব্যথা বা শ্বাসকষ্টে, অবিলম্বে নিকটস্থ হাসপাতালের জরুরি বিভাগে যান।',
    'All specialists': 'সকল বিশেষজ্ঞ', 'Years experience': 'বছরের অভিজ্ঞতা', 'Patients treated': 'রোগী দেখেছেন', 'Patient rating': 'রোগীদের রেটিং',
    'Book appointment': 'অ্যাপয়েন্টমেন্ট বুক করুন', 'Call hotline': 'হটলাইনে কল করুন', 'Chamber schedule': 'চেম্বারের সময়সূচি', 'Days': 'দিন', 'Time': 'সময়', 'Location': 'অবস্থান',
    'Consultation fee': 'পরামর্শ ফি', 'Languages': 'ভাষা', 'Bangla': 'বাংলা', 'English': 'ইংরেজি', 'About': 'পরিচিতি', 'Education': 'শিক্ষাগত যোগ্যতা', 'Experience': 'অভিজ্ঞতা',
    'Awards': 'পুরস্কার', 'Gallery': 'গ্যালারি', 'Reviews': 'রিভিউ', 'FAQ': 'সাধারণ প্রশ্ন', 'Areas of expertise': 'বিশেষ দক্ষতার ক্ষেত্র', 'Awards & memberships': 'পুরস্কার ও সদস্যপদ',
    'Patient reviews': 'রোগীদের রিভিউ', 'out of 5': '৫-এর মধ্যে', 'Frequently asked questions': 'সাধারণ জিজ্ঞাসা', 'Doctors': 'ডাক্তারগণ',
    'Sample reviews shown for layout; replace with real, consented patient reviews.': 'লেআউটের জন্য নমুনা রিভিউ দেখানো হয়েছে; রোগীদের সম্মতিসহ আসল রিভিউ দিয়ে বদলে নিন।',
    'Filter by specialty or search by name, then open a profile to book.': 'বিশেষত্ব দিয়ে ফিল্টার করুন বা নাম লিখে খুঁজুন, তারপর প্রোফাইল খুলে বুক করুন।',
    "Can\u2019t find your answer? Call our hotline and our team will help you.": 'উত্তর খুঁজে পাচ্ছেন না? আমাদের হটলাইনে কল করুন, আমাদের টিম আপনাকে সাহায্য করবে।',
    'Ask a question': 'প্রশ্ন করুন',
    'Do I need an appointment for tests?': 'টেস্টের জন্য কি অ্যাপয়েন্টমেন্ট লাগবে?', 'No. Most blood tests, X-ray and ECG are walk-in. Ultrasound, CT and MRI are faster with a booked time.': 'না। বেশিরভাগ রক্ত পরীক্ষা, এক্স-রে ও ইসিজি সরাসরি এসে করানো যায়। আল্ট্রাসাউন্ড, সিটি ও এমআরআই আগে সময় নিলে দ্রুত হয়।',
    'When will my report be ready?': 'রিপোর্ট কখন পাব?', 'Most routine blood reports are ready the same day. Imaging reports usually take 2 to 24 hours. We send an SMS when your report is ready.': 'বেশিরভাগ সাধারণ রক্তের রিপোর্ট একই দিনে পাওয়া যায়। ইমেজিং রিপোর্টে সাধারণত ২ থেকে ২৪ ঘণ্টা লাগে। রিপোর্ট তৈরি হলে আমরা এসএমএস পাঠাই।',
    'Can I collect reports online?': 'অনলাইনে কি রিপোর্ট নেওয়া যায়?', 'Yes. Use the code on your money receipt to download your report, or ask us to email it to you.': 'হ্যাঁ। মানি রিসিটের কোড দিয়ে রিপোর্ট ডাউনলোড করুন, অথবা ইমেইলে পাঠাতে বলুন।',
    'Do you collect samples from home?': 'বাসা থেকে কি নমুনা সংগ্রহ করেন?', 'Yes. Book home sample collection by phone. A trained technologist visits your home at the time you choose.': 'হ্যাঁ। ফোনে হোম স্যাম্পল কালেকশন বুক করুন। আপনার পছন্দের সময়ে একজন প্রশিক্ষিত টেকনোলজিস্ট বাসায় যাবেন।',
    'What are the doctor chamber hours?': 'ডাক্তারদের চেম্বারের সময় কখন?', "Specialist chambers run every day in the morning and evening. Each doctor\u2019s profile shows their days and times.": 'বিশেষজ্ঞদের চেম্বার প্রতিদিন সকাল ও সন্ধ্যায় চলে। প্রত্যেক ডাক্তারের প্রোফাইলে তাঁর দিন ও সময় দেওয়া আছে।',
    'Which payment methods do you accept?': 'কী কী মাধ্যমে পেমেন্ট করা যায়?', 'Cash, cards and mobile banking are all accepted at the front desk.': 'ফ্রন্ট ডেস্কে নগদ, কার্ড ও মোবাইল ব্যাংকিং সব গ্রহণ করা হয়।',
    'Why patients choose us': 'রোগীরা কেন আমাদের বেছে নেন', 'Find the right specialist centre': 'আপনার প্রয়োজনের বিশেষায়িত সেন্টার খুঁজুন',
    'Meet our specialist doctors': 'আমাদের বিশেষজ্ঞ ডাক্তারদের সাথে পরিচিত হন', 'What our patients say': 'রোগীরা যা বলেন', 'Our partners': 'আমাদের অংশীদার',
    'Tests and services we offer': 'আমাদের পরীক্ষা ও সেবাসমূহ', 'Get the Verdant Care app': 'ভার্ড্যান্ট কেয়ার অ্যাপ ডাউনলোড করুন',
    'Modern Lab': 'আধুনিক ল্যাব', '& Imaging': 'ও ইমেজিং', 'Automated lab, digital X-ray, ultrasound, CT and MRI under one roof.': 'এক ছাদের নিচে স্বয়ংক্রিয় ল্যাব, ডিজিটাল এক্স-রে, আল্ট্রাসাউন্ড, সিটি ও এমআরআই।',
    'Specialist Doctors': 'বিশেষজ্ঞ ডাক্তার', 'Experienced consultants see patients in our daily evening chambers.': 'অভিজ্ঞ কনসালট্যান্টরা প্রতিদিন সন্ধ্যায় আমাদের চেম্বারে রোগী দেখেন।',
    'About Verdant Care': 'ভার্ড্যান্ট কেয়ার সম্পর্কে', 'Trusted diagnostics, delivered with care': 'যত্নের সাথে নির্ভরযোগ্য রোগনির্ণয়',
    'Verdant Care is a modern diagnostic centre and specialist chamber in Riverside. Our automated lab, digital imaging and experienced doctors work together so every patient gets accurate results, clear explanations and a calm, friendly visit.': 'ভার্ড্যান্ট কেয়ার রিভারসাইডের একটি আধুনিক ডায়াগনস্টিক সেন্টার ও বিশেষজ্ঞ চেম্বার। আমাদের স্বয়ংক্রিয় ল্যাব, ডিজিটাল ইমেজিং আর অভিজ্ঞ ডাক্তাররা একসাথে কাজ করেন, যাতে প্রতিটি রোগী পান নির্ভুল ফলাফল, স্পষ্ট ব্যাখ্যা আর শান্ত, আন্তরিক পরিবেশ।',
    'Fully automated, quality-controlled laboratory': 'সম্পূর্ণ স্বয়ংক্রিয় ও মাননিয়ন্ত্রিত ল্যাবরেটরি', 'Digital X-ray, ultrasound, CT and MRI under one roof': 'এক ছাদের নিচে ডিজিটাল এক্স-রে, আল্ট্রাসাউন্ড, সিটি ও এমআরআই',
    'Daily specialist doctor chambers': 'প্রতিদিন বিশেষজ্ঞ ডাক্তারের চেম্বার', 'Online reports and home sample collection': 'অনলাইন রিপোর্ট ও বাসা থেকে নমুনা সংগ্রহ',
    '10+': '১০+', '40+': '৪০+',
    'Years of service': 'বছরের সেবা', 'Specialist doctors': 'বিশেষজ্ঞ ডাক্তার', 'More about us': 'আমাদের সম্পর্কে আরও জানুন',
    'Open every day': 'প্রতিদিন খোলা', '8 AM – 10 PM': 'সকাল ৮টা – রাত ১০টা',
    'Accurate reports, peace of mind. Your health is our promise.': 'নির্ভুল রিপোর্ট, নিশ্চিন্ত মন। আপনার সুস্থতাই আমাদের অঙ্গীকার।',
    'Check out our lab tests and packages.': 'আমাদের ল্যাব টেস্ট ও হেলথ প্যাকেজ দেখুন।',
    'Choose by name, specialty and more.': 'নাম, বিশেষত্ব ও আরও অনেক কিছু দিয়ে খুঁজুন।',
    'World-class specialized care centers.': 'বিশ্বমানের বিশেষায়িত সেবাকেন্দ্র।',
    'Schedule your visit online easily.': 'সহজেই অনলাইনে ভিজিটের সময় ঠিক করুন।',
    'Get answers to your medical questions.': 'আপনার চিকিৎসা-সংক্রান্ত প্রশ্নের উত্তর পান।', 'Quick actions': 'দ্রুত সেবা',
    'Trusted diagnostic care with advanced technology and expert support': 'আধুনিক প্রযুক্তি আর বিশেষজ্ঞের সহায়তায় আস্থার ডায়াগনস্টিক সেবা',
    'Verdant Care is a diagnostic centre in Riverside with an automated lab, modern imaging and specialist doctor chambers, so you get accurate reports and clear advice in one visit.': 'ভার্ড্যান্ট কেয়ার রিভারসাইডের একটি ডায়াগনস্টিক সেন্টার। স্বয়ংক্রিয় ল্যাব, আধুনিক ইমেজিং আর বিশেষজ্ঞ ডাক্তারের চেম্বার, এক ভিজিটেই নির্ভুল রিপোর্ট ও স্পষ্ট পরামর্শ।',
    'Choose a specialist doctor for your health needs.': 'আপনার প্রয়োজন অনুযায়ী বিশেষজ্ঞ ডাক্তার বেছে নিন।', 'Make an appointment online in a minute.': 'এক মিনিটেই অনলাইনে অ্যাপয়েন্টমেন্ট নিন।',
    'Patient portal': 'পেশেন্ট পোর্টাল', 'Your appointments and reports in one place.': 'আপনার অ্যাপয়েন্টমেন্ট ও রিপোর্ট এক জায়গায়।',
    'Home sample collection': 'বাসা থেকে নমুনা সংগ্রহ', 'Give samples from home or ask us any query.': 'বাসা থেকে নমুনা দিন বা যেকোনো প্রশ্ন করুন।',
    'Lab tests': 'ল্যাব টেস্ট', 'Check out our lab tests.': 'আমাদের ল্যাব টেস্টগুলো দেখুন।',
    'Trusted & proven': 'বিশ্বস্ত ও পরীক্ষিত', 'Happy Patients': 'সন্তুষ্ট রোগী', 'Years of Excellence': 'বছরের অভিজ্ঞতা', 'Tests Delivered': 'সম্পন্ন পরীক্ষা', '50k+': '৫০,০০০+',
    'Service': 'সেবা', 'Our Diagnostic Services': 'আমাদের ডায়াগনস্টিক সেবাসমূহ',
    'Complete blood count, sugar, lipid, liver and kidney panels from a fully automated lab, with same-day reports.': 'সম্পূর্ণ স্বয়ংক্রিয় ল্যাবে সিবিসি, সুগার, লিপিড, লিভার ও কিডনি পরীক্ষা, একই দিনে রিপোর্ট।',
    'Low-dose digital X-ray of chest, bones and joints, read by experienced radiologists.': 'বুক, হাড় ও জয়েন্টের লো-ডোজ ডিজিটাল এক্স-রে, অভিজ্ঞ রেডিওলজিস্টের রিপোর্টসহ।',
    'Whole abdomen, pregnancy and Doppler scans on modern 4D machines, with female sonologists available.': 'আধুনিক ৪ডি মেশিনে হোল অ্যাবডোমেন, প্রেগন্যান্সি ও ডপলার স্ক্যান, নারী সনোলজিস্টের সুবিধাসহ।',
    'Heart checks including ECG, echo and stress tests, reviewed by cardiologists.': 'ইসিজি, ইকো ও স্ট্রেস টেস্টসহ হৃদ্‌যন্ত্রের পরীক্ষা, কার্ডিওলজিস্টের পর্যালোচনায়।',
    'High-resolution CT and MRI imaging for accurate diagnosis of the brain, spine and body.': 'মস্তিষ্ক, মেরুদণ্ড ও শরীরের নির্ভুল রোগনির্ণয়ে উচ্চ রেজোলিউশনের সিটি ও এমআরআই।',
    'Affordable full-body packages for adults, seniors, women and corporate teams.': 'প্রাপ্তবয়স্ক, প্রবীণ, নারী ও প্রতিষ্ঠানের জন্য সাশ্রয়ী ফুল-বডি চেকআপ প্যাকেজ।',
    'Consult medicine, gynae, child, heart and diabetes specialists in daily evening chambers.': 'মেডিসিন, গাইনি, শিশু, হৃদ্‌রোগ ও ডায়াবেটিস বিশেষজ্ঞের সাথে প্রতিদিন সন্ধ্যায় চেম্বারে পরামর্শ।',
    'Book online and our trained phlebotomist collects your sample at home, with reports by email.': 'অনলাইনে বুক করুন, প্রশিক্ষিত টেকনোলজিস্ট বাসায় এসে নমুনা নেবেন, রিপোর্ট পাবেন ইমেইলে।',
    'Explore our': 'আমাদের', 'diagnostic services': 'ডায়াগনস্টিক সেবাসমূহ', 'View All': 'সব দেখুন',
    'Accurate tests, modern imaging and experienced specialist chambers under one roof, with reports you can trust and doctors who explain them.': 'নির্ভুল পরীক্ষা, আধুনিক ইমেজিং আর অভিজ্ঞ বিশেষজ্ঞ ডাক্তারের চেম্বার, সবকিছু এক ছাদের নিচে। নির্ভরযোগ্য রিপোর্ট, আর ডাক্তার নিজেই বুঝিয়ে দেবেন।',
    'Pathology & Blood Tests': 'প্যাথলজি ও রক্ত পরীক্ষা', 'Digital X-ray': 'ডিজিটাল এক্স-রে', 'Ultrasonography': 'আল্ট্রাসনোগ্রাফি',
    'ECG & Echocardiography': 'ইসিজি ও ইকোকার্ডিওগ্রাফি', 'CT Scan & MRI': 'সিটি স্ক্যান ও এমআরআই', 'Health Check-up Packages': 'হেলথ চেকআপ প্যাকেজ',
    'Specialist Doctor Chambers': 'বিশেষজ্ঞ ডাক্তারের চেম্বার', 'Hormone & Thyroid Tests': 'হরমোন ও থাইরয়েড পরীক্ষা', 'Home Sample Collection': 'বাসা থেকে নমুনা সংগ্রহ',
    // brand & navigation
    'HOSPITAL': 'হাসপাতাল', 'Main': 'প্রধান মেনু', 'Departments': 'বিভাগসমূহ', 'Centres of Excellence': 'সেন্টার অব এক্সিলেন্স',
    'Visitors': 'দর্শনার্থী', 'Visiting hours & guidelines': 'দর্শনের সময় ও নির্দেশিকা', 'Find a doctor': 'ডাক্তার খুঁজুন',
    'Book an appointment': 'অ্যাপয়েন্টমেন্ট নিন', 'Patient stories': 'রোগীদের গল্প', 'About': 'আমাদের সম্পর্কে',
    'About the hospital': 'হাসপাতাল সম্পর্কে', 'Partners': 'অংশীদার', 'Locations & contact': 'ঠিকানা ও যোগাযোগ',
    'Contact us': 'যোগাযোগ', 'Emergency': 'জরুরি', 'Open menu': 'মেনু খুলুন', 'Home': 'হোম', 'All departments →': 'সব বিভাগ →',
    'Verdant Care Hospital home': 'ভার্ড্যান্ট কেয়ার হাসপাতাল হোম', 'Verdant Care Hospital': 'ভার্ড্যান্ট কেয়ার হাসপাতাল',
    'Specialist Treatment &': 'রিভারসাইডে বিশেষজ্ঞ', 'Diagnosis in Riverside': 'চিকিৎসা ও রোগনির্ণয়',
    'Get expert-led consultations, clear diagnosis, and actionable next steps – all in one place.': 'বিশেষজ্ঞের পরামর্শ, সুস্পষ্ট রোগনির্ণয় আর পরবর্তী করণীয় – সবকিছু এক জায়গায়।',
    'Book My Appointment': 'অ্যাপয়েন্টমেন্ট বুক করুন', 'Emergency 555-0100': 'জরুরি ৫৫৫-০১০০', 'All centres →': 'সব সেন্টার →',
    // hero
    'World-Class Expertise & Patient-Centered Care': 'বিশ্বমানের দক্ষতা ও রোগীকেন্দ্রিক সেবা',
    'Get expert-led consultations, clear diagnosis, and actionable next steps, all in one place.': 'বিশেষজ্ঞ পরামর্শ, সুস্পষ্ট রোগনির্ণয় আর পরবর্তী করণীয়, সবকিছু এক জায়গায়।',
    'Book Your Appointment': 'অ্যাপয়েন্টমেন্ট নিন', 'The Verdant Care Hospital main entrance on a sunny day': 'রৌদ্রোজ্জ্বল দিনে ভার্ড্যান্ট কেয়ার হাসপাতালের প্রধান প্রবেশপথ',
    'Accreditations': 'স্বীকৃতি', 'Accreditation badges are placeholders. Replace them with the bodies that accredit your hospital.': 'স্বীকৃতির ব্যাজগুলো নমুনা। আপনার হাসপাতালের প্রকৃত স্বীকৃতিদাতা প্রতিষ্ঠান দিয়ে বদলে নিন।',
    'National Patient Safety Council (placeholder)': 'ন্যাশনাল পেশেন্ট সেফটি কাউন্সিল (নমুনা)', 'Clinical Excellence Board (placeholder)': 'ক্লিনিক্যাল এক্সিলেন্স বোর্ড (নমুনা)',
    'Allied Health Quality Commission (placeholder)': 'অ্যালাইড হেলথ কোয়ালিটি কমিশন (নমুনা)', 'Medical Imaging Society (placeholder)': 'মেডিকেল ইমেজিং সোসাইটি (নমুনা)',
    'Green Hospitals Network (placeholder)': 'গ্রিন হসপিটালস নেটওয়ার্ক (নমুনা)',
    // why
    'Why choose Verdant Care': 'কেন ভার্ড্যান্ট কেয়ার', 'Trusted Expertise, Advanced Care,': 'আস্থার দক্ষতা, উন্নত চিকিৎসা,', 'Better Patient Outcomes': 'রোগীর জন্য ভালো ফলাফল',
    '98%': '৯৮%', 'Patient Satisfaction': 'রোগী সন্তুষ্টি', 'Verdant Care delivers clinical excellence paired with outstanding personal care.': 'ভার্ড্যান্ট কেয়ার দেয় উৎকৃষ্ট চিকিৎসা, সাথে আন্তরিক ব্যক্তিগত যত্ন।',
    '400+': '৪০০+', 'Bed Campus': 'শয্যার ক্যাম্পাস', 'Spanning over 600,000 square feet with modern, bridge-connected facilities.': '৬,০০,০০০ বর্গফুটেরও বেশি জায়গা জুড়ে, সেতু-সংযুক্ত আধুনিক সুবিধাসহ।',
    '300+': '৩০০+', 'Global Doctors': 'আন্তর্জাতিক মানের ডাক্তার', 'Specialists trained across the USA, UK, Singapore, Australia, and top medical centers.': 'যুক্তরাষ্ট্র, যুক্তরাজ্য, সিঙ্গাপুর, অস্ট্রেলিয়া ও শীর্ষ চিকিৎসাকেন্দ্রে প্রশিক্ষিত বিশেষজ্ঞ।',
    // centres
    'Centres of excellence': 'সেন্টার অব এক্সিলেন্স', 'Explore Our Specialized Centres of': 'আমাদের বিশেষায়িত', 'Healthcare Excellence': 'স্বাস্থ্যসেবা কেন্দ্রগুলো দেখুন',
    'All Centres of Excellence': 'সব সেন্টার দেখুন', 'Advanced Urology Centre': 'অ্যাডভান্সড ইউরোলজি সেন্টার', 'Cancer Centre': 'ক্যান্সার সেন্টার',
    'General Surgery Centre': 'জেনারেল সার্জারি সেন্টার', 'Children Kidney & Dialysis Centre': 'শিশু কিডনি ও ডায়ালাইসিস সেন্টার',
    'Dental & Maxillofacial Care': 'ডেন্টাল ও ম্যাক্সিলোফেসিয়াল কেয়ার', 'ENT & Head Neck Surgery Centre': 'নাক-কান-গলা ও হেড-নেক সার্জারি সেন্টার',
    'Executive Health & Well Being Centre': 'এক্সিকিউটিভ হেলথ ও ওয়েলবিয়িং সেন্টার', 'Orthopedics & Trauma Centre': 'অর্থোপেডিকস ও ট্রমা সেন্টার',
    'Dietary and Patient Nutrition Centre': 'খাদ্য ও রোগী পুষ্টি সেন্টার', 'Female Surgery Centre': 'নারী সার্জারি সেন্টার',
    'Ten specialist centres, each with its own team, clinics and pathways.': 'দশটি বিশেষায়িত সেন্টার, প্রতিটির নিজস্ব দল, ক্লিনিক ও চিকিৎসা-পথ।',
    'Kidney stones, prostate care and minimally invasive urological surgery with laser lithotripsy.': 'কিডনির পাথর, প্রোস্টেট চিকিৎসা এবং লেজার লিথোট্রিপসিসহ ন্যূনতম কাটাছেঁড়ার ইউরোলজিক্যাল সার্জারি।',
    'Medical, radiation and surgical oncology with a multidisciplinary tumour board for every patient.': 'মেডিকেল, রেডিয়েশন ও সার্জিক্যাল অনকোলজি, প্রতিটি রোগীর জন্য বহুবিভাগীয় টিউমার বোর্ড।',
    'Laparoscopic and robotic-assisted surgery with enhanced recovery pathways.': 'ল্যাপারোস্কোপিক ও রোবট-সহায়ক সার্জারি, দ্রুত সেরে ওঠার পরিকল্পনাসহ।',
    'Paediatric nephrology, dialysis and transplant follow-up in a child-friendly unit.': 'শিশুবান্ধব ইউনিটে শিশু নেফ্রোলজি, ডায়ালাইসিস ও প্রতিস্থাপন-পরবর্তী ফলো-আপ।',
    'Restorative dentistry, implants, orthodontics and facial trauma surgery.': 'দাঁতের পুনর্গঠন, ইমপ্ল্যান্ট, অর্থোডন্টিকস ও মুখের আঘাতজনিত সার্জারি।',
    'Hearing, sinus, voice and head and neck surgery, including cochlear implant assessment.': 'শ্রবণ, সাইনাস, কণ্ঠস্বর এবং হেড-নেক সার্জারি, ককলিয়ার ইমপ্ল্যান্ট মূল্যায়নসহ।',
    'Same-day health checks with cardiac screening, labs and a doctor review.': 'একই দিনে স্বাস্থ্য পরীক্ষা: হৃদ্‌রোগ স্ক্রিনিং, ল্যাব টেস্ট ও ডাক্তারের পর্যালোচনা।',
    'Joint replacement, sports injuries, spine care and 24-hour trauma cover.': 'জয়েন্ট প্রতিস্থাপন, খেলাধুলাজনিত আঘাত, মেরুদণ্ডের চিকিৎসা ও ২৪ ঘণ্টা ট্রমা সেবা।',
    'Clinical nutrition plans for diabetes, kidney disease, pregnancy and recovery.': 'ডায়াবেটিস, কিডনি রোগ, গর্ভাবস্থা ও আরোগ্যের জন্য ক্লিনিক্যাল পুষ্টি পরিকল্পনা।',
    "Gynaecological surgery and women's health led by specialist women surgeons.": 'নারী বিশেষজ্ঞ সার্জনদের নেতৃত্বে স্ত্রীরোগ সার্জারি ও নারী স্বাস্থ্যসেবা।',
    'Centres': 'সেন্টার', 'What we offer': 'আমরা যা দিই', 'Specialist outpatient clinics six days a week': 'সপ্তাহে ছয় দিন বিশেষজ্ঞ বহির্বিভাগ',
    'Same-day diagnostics and imaging': 'একই দিনে রোগনির্ণয় ও ইমেজিং', 'Dedicated nursing team and patient coordinator': 'নিবেদিত নার্সিং দল ও রোগী সমন্বয়কারী',
    'Clear cost estimates before treatment': 'চিকিৎসার আগেই খরচের স্পষ্ট হিসাব', 'Specialists': 'বিশেষজ্ঞ', 'Book with this centre': 'এই সেন্টারে অ্যাপয়েন্টমেন্ট',
    'Pick a time online, or call the careline on 555-0100.': 'অনলাইনে সময় বেছে নিন, অথবা কেয়ারলাইনে কল করুন: ৫৫৫-০১০০।',
    'Our coordinators will match you with the right consultant.': 'আমাদের সমন্বয়কারীরা আপনাকে সঠিক কনসালট্যান্টের সাথে যুক্ত করবেন।', 'Browse all doctors': 'সব ডাক্তার দেখুন',
    'Book Appointment': 'অ্যাপয়েন্টমেন্ট নিন',
    // app
    'Download the Verdant Care App for Easy Care': 'সহজ সেবার জন্য ভার্ড্যান্ট কেয়ার অ্যাপ ডাউনলোড করুন',
    'Instant online OPD appointment booking': 'তাৎক্ষণিক অনলাইন ওপিডি অ্যাপয়েন্টমেন্ট', 'Access prescriptions and diagnostic reports': 'প্রেসক্রিপশন ও ডায়াগনস্টিক রিপোর্ট দেখুন',
    "Manage your whole family's medical history": 'পুরো পরিবারের চিকিৎসা-ইতিহাস এক জায়গায়', 'Me & Family': 'আমি ও পরিবার', 'My Doctor': 'আমার ডাক্তার',
    'Records': 'রেকর্ড', 'Appointments': 'অ্যাপয়েন্টমেন্ট', 'Reports': 'রিপোর্ট', 'Payments': 'পেমেন্ট', 'Careline 555-0100': 'কেয়ারলাইন ৫৫৫-০১০০',
    'Appointment confirmed': 'অ্যাপয়েন্টমেন্ট নিশ্চিত', 'Tomorrow, 10:30': 'আগামীকাল, ১০:৩০', 'Lab report ready': 'ল্যাব রিপোর্ট প্রস্তুত', 'Tap to view': 'দেখতে চাপুন',
    'Download on the': 'ডাউনলোড করুন', 'GET IT ON': 'ডাউনলোড করুন', 'App download code': 'অ্যাপ ডাউনলোড কোড',
    // doctors
    'Medical experts': 'চিকিৎসা বিশেষজ্ঞ', 'Meet Our World-Class Medical Specialists': 'পরিচিত হোন আমাদের বিশ্বমানের', 'and Consultants': 'বিশেষজ্ঞ ও কনসালট্যান্টদের সাথে',
    'See All Doctors': 'সব ডাক্তার দেখুন', 'Find a Doctor': 'ডাক্তার খুঁজুন', 'Search by name or specialty, then book directly.': 'নাম বা বিশেষত্ব দিয়ে খুঁজুন, তারপর সরাসরি অ্যাপয়েন্টমেন্ট নিন।',
    'Search': 'খুঁজুন', 'Name or specialty': 'নাম বা বিশেষত্ব', 'Specialty': 'বিশেষত্ব', 'All': 'সব', 'No doctors match.': 'কোনো ডাক্তার পাওয়া যায়নি।', 'Clear search': 'খোঁজ মুছুন',
    'Doctors': 'ডাক্তার', 'About': 'আমাদের সম্পর্কে', 'Clinic hours': 'চেম্বারের সময়', 'Days': 'দিন', 'Time': 'সময়', 'Evening clinic (Tue)': 'সান্ধ্য চেম্বার (মঙ্গল)',
    '9:00 – 13:00': '৯:০০ – ১৩:০০', '17:00 – 20:00': '১৭:০০ – ২০:০০', 'All doctors': 'সব ডাক্তার',
    'Dr. Amara Okafor': 'ডা. আমারা ওকাফোর', 'Dr. Leila Haddad': 'ডা. লায়লা হাদ্দাদ', 'Dr. Daniel Reyes': 'ডা. ড্যানিয়েল রেয়েস', 'Dr. Priya Raman': 'ডা. প্রিয়া রমন',
    'Dr. Kenji Watanabe': 'ডা. কেনজি ওয়াতানাবে', 'Dr. Sofia Lindqvist': 'ডা. সোফিয়া লিন্ডকভিস্ট', 'Dr. Yusuf Karim': 'ডা. ইউসুফ করিম', 'Dr. Mei Chen': 'ডা. মেই চেন',
    'Dr. Tomás Alvarez': 'ডা. তোমাস আলভারেজ', 'Dr. Hannah Brooks': 'ডা. হান্না ব্রুকস', 'Dr. Rahul Menon': 'ডা. রাহুল মেনন', 'Dr. Elena Petrova': 'ডা. এলেনা পেত্রোভা',
    'Consultant Neonatologist': 'কনসালট্যান্ট নিওনেটোলজিস্ট', 'Senior Consultant': 'সিনিয়র কনসালট্যান্ট', 'Consultant Surgeon': 'কনসালট্যান্ট সার্জন',
    'Associate Consultant': 'অ্যাসোসিয়েট কনসালট্যান্ট', 'Interventional Cardiologist': 'ইন্টারভেনশনাল কার্ডিওলজিস্ট', 'Consultant Neurologist': 'কনসালট্যান্ট নিউরোলজিস্ট',
    'Joint Replacement Surgeon': 'জয়েন্ট রিপ্লেসমেন্ট সার্জন', 'Medical Oncologist': 'মেডিকেল অনকোলজিস্ট', 'Consultant Urologist': 'কনসালট্যান্ট ইউরোলজিস্ট',
    'Consultant Dermatologist': 'কনসালট্যান্ট ডার্মাটোলজিস্ট', 'Consultant Pulmonologist': 'কনসালট্যান্ট পালমোনোলজিস্ট', 'Retina Specialist': 'রেটিনা বিশেষজ্ঞ',
    'English': 'ইংরেজি', 'French': 'ফরাসি', 'Arabic': 'আরবি', 'Spanish': 'স্প্যানিশ', 'Tamil': 'তামিল', 'Japanese': 'জাপানি', 'Swedish': 'সুইডিশ',
    'Bengali': 'বাংলা', 'Mandarin': 'ম্যান্ডারিন', 'Malayalam': 'মালয়ালম', 'Hindi': 'হিন্দি', 'Russian': 'রুশ',
    'Sun–Thu': 'রবি–বৃহস্পতি', 'Sat–Wed': 'শনি–বুধ', 'Mon–Fri': 'সোম–শুক্র', 'Sun–Wed': 'রবি–বুধ', 'Mon–Thu': 'সোম–বৃহস্পতি', 'Tue–Sat': 'মঙ্গল–শনি',
    // departments
    'Cardiology': 'কার্ডিওলজি', 'Neurology': 'নিউরোলজি', 'Pediatrics & Neonatology': 'শিশুরোগ ও নবজাতক', 'Obstetrics & Gynecology': 'প্রসূতি ও স্ত্রীরোগ',
    'Pulmonology': 'পালমোনোলজি', 'Ophthalmology': 'চক্ষুরোগ', 'Dermatology': 'চর্মরোগ', 'Orthopedics': 'অর্থোপেডিকস', 'Urology': 'ইউরোলজি', 'Oncology': 'অনকোলজি',
    'Laboratory Medicine': 'ল্যাবরেটরি মেডিসিন', 'Radiology & Imaging': 'রেডিওলজি ও ইমেজিং', 'Emergency Medicine': 'জরুরি চিকিৎসা', 'Laparoscopic Surgery': 'ল্যাপারোস্কোপিক সার্জারি',
    'Nephrology': 'নেফ্রোলজি', 'Dental': 'ডেন্টাল',
    'Every department, with its consultants and booking in one place.': 'সব বিভাগ, তাদের কনসালট্যান্ট ও অ্যাপয়েন্টমেন্ট, এক জায়গায়।', 'View doctors →': 'ডাক্তার দেখুন →',
    'Heart checks, ECG, echo, angiography and cardiac rehabilitation.': 'হৃদ্‌পরীক্ষা, ইসিজি, ইকো, এনজিওগ্রাফি ও কার্ডিয়াক রিহ্যাবিলিটেশন।',
    'Stroke care, epilepsy, headache and nerve conduction studies.': 'স্ট্রোক, মৃগী, মাথাব্যথা ও নার্ভ কন্ডাকশন পরীক্ষা।',
    "Newborn intensive care and children's medicine.": 'নবজাতকের নিবিড় পরিচর্যা ও শিশুরোগ চিকিৎসা।',
    'Antenatal care, delivery suites and gynaecology clinics.': 'প্রসবপূর্ব সেবা, ডেলিভারি স্যুট ও স্ত্রীরোগ ক্লিনিক।',
    'Asthma, COPD, sleep studies and bronchoscopy.': 'হাঁপানি, সিওপিডি, স্লিপ স্টাডি ও ব্রঙ্কোস্কোপি।', 'Cataract, retina and glaucoma services.': 'ছানি, রেটিনা ও গ্লুকোমা সেবা।',
    'Skin, hair and nail conditions, plus laser treatments.': 'ত্বক, চুল ও নখের সমস্যা, সাথে লেজার চিকিৎসা।', 'Bones, joints, spine and sports medicine.': 'হাড়, জয়েন্ট, মেরুদণ্ড ও স্পোর্টস মেডিসিন।',
    'Kidney, bladder and prostate care.': 'কিডনি, মূত্রথলি ও প্রোস্টেটের চিকিৎসা।', 'Chemotherapy, radiotherapy and cancer surgery.': 'কেমোথেরাপি, রেডিওথেরাপি ও ক্যান্সার সার্জারি।',
    'Accredited pathology lab, open 24 hours.': 'স্বীকৃত প্যাথলজি ল্যাব, ২৪ ঘণ্টা খোলা।', 'MRI, CT, ultrasound, mammography and X-ray.': 'এমআরআই, সিটি, আল্ট্রাসাউন্ড, ম্যামোগ্রাফি ও এক্স-রে।',
    '24/7 emergency department and ambulance service.': '২৪/৭ জরুরি বিভাগ ও অ্যাম্বুলেন্স সেবা।', 'Keyhole surgery for gallbladder, hernia and more.': 'পিত্তথলি, হার্নিয়াসহ নানা রোগে কিহোল সার্জারি।',
    'Kidney disease management and dialysis.': 'কিডনি রোগের ব্যবস্থাপনা ও ডায়ালাইসিস।', 'General and specialist dental care.': 'সাধারণ ও বিশেষায়িত দন্তচিকিৎসা।',
    // stories
    'Success stories': 'সাফল্যের গল্প', 'Trusted Healthcare Experience': 'রোগীদের মুখে', 'Shared by Our Patients': 'আস্থার চিকিৎসা-অভিজ্ঞতা',
    'Successful heart bypass surgery': 'সফল হার্ট বাইপাস সার্জারি', 'Smooth, safe delivery': 'নিরাপদ ও স্বাভাবিক প্রসব', 'Gallstone removal surgery': 'পিত্তথলির পাথর অপসারণ',
    'Mr. A. (sample)': 'জনাব এ. (নমুনা)', 'Mrs. R. (sample)': 'মিসেস আর. (নমুনা)', 'Mr. K. (sample)': 'জনাব কে. (নমুনা)',
    "Sample stories shown for layout; replace with your patients' consented stories.": 'নকশার জন্য নমুনা গল্প দেখানো হয়েছে; রোগীদের সম্মতিসহ প্রকৃত গল্প দিয়ে বদলে নিন।',
    'See All Success Stories': 'সব সাফল্যের গল্প', 'Patient Stories': 'রোগীদের গল্প', 'Experiences shared by people we have cared for.': 'যাঁদের আমরা সেবা দিয়েছি, তাঁদের অভিজ্ঞতা।',
    'Patient story': 'রোগীর গল্প', 'Sample story. Add your video or a consented patient quote here.': 'নমুনা গল্প। এখানে আপনার ভিডিও বা রোগীর সম্মতিসহ উক্তি যোগ করুন।',
    '“From the first consultation to discharge, the cardiac team explained every step. I was walking the corridor on day three.”': '“প্রথম পরামর্শ থেকে ছুটি পর্যন্ত কার্ডিয়াক টিম প্রতিটি ধাপ বুঝিয়ে দিয়েছে। তৃতীয় দিনেই আমি করিডোরে হাঁটছিলাম।”',
    '“The midwives and doctors made me feel calm and cared for. Our daughter and I went home healthy after two days.”': '“মিডওয়াইফ আর ডাক্তাররা আমাকে নিশ্চিন্ত রেখেছেন, যত্ন নিয়েছেন। দুই দিন পর আমি আর আমাদের মেয়ে সুস্থভাবে বাড়ি ফিরেছি।”',
    '“Keyhole surgery in the morning, home the next day. The follow-up call from the nurse was a lovely touch.”': '“সকালে কিহোল সার্জারি, পরদিনই বাড়ি। নার্সের ফলো-আপ ফোনটা সত্যিই ভালো লেগেছে।”',
    // partners
    'Affiliated partners': 'সহযোগী প্রতিষ্ঠান', 'World-Class Medical Partnerships and': 'বিশ্বমানের চিকিৎসা অংশীদারিত্ব ও', 'Strategic Global Alliances': 'কৌশলগত আন্তর্জাতিক জোট',
    'Northbridge Health': 'নর্থব্রিজ হেলথ', 'Lakeside Medical': 'লেকসাইড মেডিকেল', 'Meridian Institute': 'মেরিডিয়ান ইনস্টিটিউট', "Harbor Children's": 'হারবার চিলড্রেনস',
    'Medical partnerships and alliances': 'চিকিৎসা অংশীদারিত্ব ও জোট', 'Partner names are placeholders.': 'অংশীদারদের নাম নমুনা।',
    // booking
    'Book an Appointment': 'অ্যাপয়েন্টমেন্ট নিন', 'Book appointment': 'অ্যাপয়েন্টমেন্ট', 'Choose a specialty, doctor and time. We confirm by phone within two working hours.': 'বিশেষত্ব, ডাক্তার ও সময় বেছে নিন। দুই কর্মঘণ্টার মধ্যে আমরা ফোনে নিশ্চিত করব।',
    'Appointment details': 'অ্যাপয়েন্টমেন্টের তথ্য', 'Choose a specialty': 'বিশেষত্ব বেছে নিন', 'Doctor': 'ডাক্তার', 'Any available doctor': 'যেকোনো উপলব্ধ ডাক্তার', 'Date': 'তারিখ',
    'Patient name': 'রোগীর নাম', 'Mobile number': 'মোবাইল নম্বর', 'Reason for visit (optional)': 'আসার কারণ (ঐচ্ছিক)',
    'Briefly describe your symptoms or the reason for your visit': 'আপনার উপসর্গ বা আসার কারণ সংক্ষেপে লিখুন', 'I agree to be contacted about this appointment.': 'এই অ্যাপয়েন্টমেন্টের বিষয়ে আমার সাথে যোগাযোগে আমি সম্মত।',
    'Request appointment': 'অ্যাপয়েন্টমেন্টের অনুরোধ পাঠান', 'Need help now?': 'এখনই সাহায্য দরকার?',
    'For chest pain, breathing difficulty, heavy bleeding or loss of consciousness, call the emergency line': 'বুকে ব্যথা, শ্বাসকষ্ট, অতিরিক্ত রক্তপাত বা অচেতন হলে জরুরি নম্বরে কল করুন:',
    'or your local emergency number. Do not book online.': 'অথবা আপনার এলাকার জরুরি নম্বরে। অনলাইনে বুক করবেন না।', '555-0100': '৫৫৫-০১০০',
    'My appointments': 'আমার অ্যাপয়েন্টমেন্ট', 'No requests yet. Requests you make here are kept on this device.': 'এখনো কোনো অনুরোধ নেই। এখানে করা অনুরোধ এই ডিভাইসেই সংরক্ষিত থাকে।',
    'Please choose a specialty.': 'অনুগ্রহ করে বিশেষত্ব বেছে নিন।', 'Please choose today or a later date.': 'আজ বা পরের কোনো তারিখ বেছে নিন।', 'Please choose a time.': 'অনুগ্রহ করে সময় বেছে নিন।',
    "Please enter the patient's name.": 'রোগীর নাম লিখুন।', 'Please enter a valid mobile number.': 'সঠিক মোবাইল নম্বর লিখুন।', 'Please agree so we can contact you.': 'যোগাযোগের জন্য সম্মতি দিন।',
    'Request received': 'অনুরোধ গৃহীত হয়েছে', 'Reference': 'রেফারেন্স', 'Book another': 'আরেকটি বুক করুন', 'Back to home': 'হোমে ফিরুন', 'Cancel': 'বাতিল',
    'This demo keeps requests on your device. Connect the form to your booking system to receive them.': 'এই ডেমো অনুরোধগুলো আপনার ডিভাইসে রাখে। অনুরোধ পেতে ফর্মটি আপনার বুকিং সিস্টেমের সাথে যুক্ত করুন।',
    // visitors
    'Visitors & Patients': 'দর্শনার্থী ও রোগী', 'Visiting hours, what to bring and how to find us.': 'দর্শনের সময়, কী আনবেন এবং কীভাবে আসবেন।', 'Visiting hours': 'দর্শনের সময়',
    'Area': 'এলাকা', 'Hours': 'সময়', 'General wards': 'সাধারণ ওয়ার্ড', 'Intensive care': 'নিবিড় পরিচর্যা', 'Maternity': 'মাতৃসেবা', "Children's ward": 'শিশু ওয়ার্ড',
    '10:00 – 13:00, 16:00 – 20:00': '১০:০০ – ১৩:০০, ১৬:০০ – ২০:০০', '11:00 – 12:00, 18:00 – 19:00': '১১:০০ – ১২:০০, ১৮:০০ – ১৯:০০',
    '10:00 – 20:00 (partners anytime)': '১০:০০ – ২০:০০ (সঙ্গী যেকোনো সময়)', 'Parents anytime': 'মা-বাবা যেকোনো সময়', 'Guidelines': 'নির্দেশিকা',
    'Two visitors per patient at a time': 'একসাথে প্রতি রোগীর কাছে দুজন দর্শনার্থী', 'Clean your hands on the way in and out': 'ঢোকা ও বের হওয়ার সময় হাত পরিষ্কার করুন',
    'Children under 12 visit with an adult': '১২ বছরের কম শিশুরা প্রাপ্তবয়স্কের সাথে আসবে', 'Please keep phones on silent in clinical areas': 'চিকিৎসা এলাকায় ফোন সাইলেন্ট রাখুন',
    'Flowers are not allowed in intensive care': 'নিবিড় পরিচর্যা কক্ষে ফুল আনা নিষেধ', 'Before your appointment': 'অ্যাপয়েন্টমেন্টের আগে',
    'Bring photo ID and any previous reports': 'ছবিসহ পরিচয়পত্র ও আগের রিপোর্ট আনুন', 'Arrive 15 minutes early for registration': 'নিবন্ধনের জন্য ১৫ মিনিট আগে আসুন',
    'Bring a list of your current medicines': 'বর্তমানে খাওয়া ওষুধের তালিকা আনুন', 'Check in at the main reception on the ground floor': 'নিচতলার প্রধান অভ্যর্থনায় চেক-ইন করুন',
    // about
    'About Verdant Care': 'ভার্ড্যান্ট কেয়ার সম্পর্কে', 'A tertiary-care hospital with 400+ beds, 300+ specialists and a 24-hour emergency department.': '৪০০+ শয্যা, ৩০০+ বিশেষজ্ঞ ও ২৪ ঘণ্টার জরুরি বিভাগসহ একটি টারশিয়ারি কেয়ার হাসপাতাল।',
    'Our story': 'আমাদের গল্প', 'Verdant Care opened with one promise: hospital care that is as kind as it is expert. Today our campus brings ten centres of excellence, an accredited laboratory and full imaging under one roof.': 'ভার্ড্যান্ট কেয়ারের যাত্রা শুরু একটি অঙ্গীকারে: দক্ষতার সাথে সমান আন্তরিক চিকিৎসা। আজ আমাদের ক্যাম্পাসে এক ছাদের নিচে দশটি সেন্টার অব এক্সিলেন্স, স্বীকৃত ল্যাবরেটরি ও পূর্ণাঙ্গ ইমেজিং।',
    'At a glance': 'এক নজরে', 'Beds': 'শয্যা', 'Consultation rooms': 'পরামর্শ কক্ষ', 'Staff': 'কর্মী', '150': '১৫০', '3000+': '৩০০০+', 'Careers': 'ক্যারিয়ার',
    'We are always looking for nurses, allied health professionals and doctors who share our values. Send your CV through the': 'আমাদের মূল্যবোধে বিশ্বাসী নার্স, স্বাস্থ্যকর্মী ও ডাক্তারদের আমরা সবসময় খুঁজি। আপনার সিভি পাঠান',
    'contact form': 'যোগাযোগ ফর্মের মাধ্যমে',
    // contact
    'Contact & Locations': 'যোগাযোগ ও ঠিকানা', 'Contact': 'যোগাযোগ', 'We usually reply within one working day.': 'সাধারণত এক কর্মদিবসের মধ্যে উত্তর দিই।', 'Send a message': 'বার্তা পাঠান',
    'Full name': 'পূর্ণ নাম', 'Email': 'ইমেইল', 'Subject': 'বিষয়', 'General enquiry': 'সাধারণ জিজ্ঞাসা', 'Billing': 'বিল', 'Feedback': 'মতামত', 'Message': 'বার্তা',
    'Send message': 'বার্তা পাঠান', 'Main campus': 'প্রধান ক্যাম্পাস', '100 Greenway Avenue, Riverside': '১০০ গ্রিনওয়ে অ্যাভিনিউ, রিভারসাইড',
    'Outpatients: Sat–Thu, 8:00 – 21:00': 'বহির্বিভাগ: শনি–বৃহস্পতি, ৮:০০ – ২১:০০', 'Emergency: 24/7, 555-0100': 'জরুরি: ২৪/৭, ৫৫৫-০১০০',
    'Map showing the campus location': 'ক্যাম্পাসের অবস্থান দেখানো মানচিত্র',
    'Please enter your name.': 'আপনার নাম লিখুন।', 'Please enter a valid email.': 'সঠিক ইমেইল লিখুন।', 'Please write a little more (10+ characters).': 'আরেকটু বিস্তারিত লিখুন (কমপক্ষে ১০ অক্ষর)।',
    'Your message is ready. This demo site has no inbox connected yet, so nothing was sent; connect the form to your email service before going live.': 'আপনার বার্তা প্রস্তুত। এই ডেমো সাইটে এখনো কোনো ইনবক্স যুক্ত নেই, তাই কিছু পাঠানো হয়নি; চালু করার আগে ফর্মটি আপনার ইমেইল সেবার সাথে যুক্ত করুন।',
    'Write another': 'আরেকটি লিখুন',
    // emergency
    'Emergency & Ambulance': 'জরুরি ও অ্যাম্বুলেন্স', 'Our emergency department is open 24 hours a day, 7 days a week.': 'আমাদের জরুরি বিভাগ সপ্তাহে ৭ দিন, ২৪ ঘণ্টা খোলা।', 'Call 555-0100': 'কল করুন ৫৫৫-০১০০',
    'Placeholder hotline for this demo site. In a real emergency, call your local emergency number straight away.': 'এটি ডেমো সাইটের নমুনা হটলাইন। প্রকৃত জরুরি অবস্থায় সঙ্গে সঙ্গে আপনার এলাকার জরুরি নম্বরে কল করুন।',
    'Chest pain or pressure': 'বুকে ব্যথা বা চাপ', 'Difficulty breathing': 'শ্বাসকষ্ট', 'Sudden weakness, face droop or slurred speech': 'হঠাৎ দুর্বলতা, মুখ বেঁকে যাওয়া বা কথা জড়িয়ে যাওয়া',
    'Severe bleeding or injury': 'গুরুতর রক্তপাত বা আঘাত', 'Loss of consciousness': 'অচেতন হয়ে পড়া', 'What happens when you arrive': 'আসার পর যা হবে',
    'A triage nurse sees you within minutes': 'কয়েক মিনিটের মধ্যে ট্রায়াজ নার্স আপনাকে দেখবেন', 'The most urgent cases are treated first': 'সবচেয়ে জরুরি রোগীর চিকিৎসা আগে হয়',
    'A family member can stay with you': 'পরিবারের একজন সদস্য আপনার সাথে থাকতে পারবেন', 'We contact your regular doctor if you are admitted': 'ভর্তি হলে আমরা আপনার নিয়মিত ডাক্তারকে জানাই',
    // misc & footer
    'Page not found': 'পাতাটি পাওয়া যায়নি', 'That page does not exist.': 'এই পাতাটির অস্তিত্ব নেই।', 'Not found': 'পাওয়া যায়নি',
    'Advanced tertiary care backed by experienced specialists, modern facilities, and patient-focused services.': 'অভিজ্ঞ বিশেষজ্ঞ, আধুনিক সুবিধা ও রোগীকেন্দ্রিক সেবায় উন্নত টারশিয়ারি চিকিৎসা।',
    'Video channel': 'ভিডিও চ্যানেল', 'Professional network': 'পেশাজীবী নেটওয়ার্ক', 'Social page': 'সোশ্যাল পেজ', 'Photo feed': 'ছবির ফিড', 'Hospital': 'হাসপাতাল',
    'About us': 'আমাদের সম্পর্কে', 'Locations': 'ঠিকানা', 'Patient care': 'রোগীসেবা', 'Visitors & patients': 'দর্শনার্থী ও রোগী', 'Close': 'বন্ধ করুন',
    '. All rights reserved. Fictional hospital; names, numbers and people are placeholders.': '। সর্বস্বত্ব সংরক্ষিত। কাল্পনিক হাসপাতাল; নাম, নম্বর ও ব্যক্তিরা নমুনা।',
    'Previous slide': 'আগের স্লাইড', 'Next slide': 'পরের স্লাইড'
  };
  const DIG = '০১২৩৪৫৬৭৮৯';
  const num = s => s.replace(/\d/g, d => DIG[d]);
  Object.assign(BN, window.BN_EXTRA || {});
  const lower = {}; for (const k in BN) lower[k.toLowerCase()] = BN[k];
  const look = s => BN[s] ?? lower[s.toLowerCase()];
  const shortName = s => { for (const k in BN) if (k.startsWith('Dr. ') && k.split(' ').slice(0, 2).join(' ') === s) return BN[k].split(' ').slice(0, 2).join(' '); return null; };
  const RULES = [
    [/^About the (.+)$/, m => `${tr(m[1]) || m[1]} সম্পর্কে`],
    [/^(.+) in Riverside · Verdant Care Hospital$/, m => `রিভারসাইডে ${tr(m[1]) || m[1]} · ভার্ড্যান্ট কেয়ার হাসপাতাল`],
    [/^When should you see a (.+) specialist\?$/, m => `কখন ${tr(m[1]) || m[1]} বিশেষজ্ঞ দেখাবেন?`],
    [/^(Dr\. .+) treats a wide range of (.+) conditions\. These are the most common reasons patients visit\.$/, m => `${tr(m[1]) || m[1]} ${tr(m[2]) || m[2]} বিষয়ক নানা রোগের চিকিৎসা করেন। রোগীরা সাধারণত যেসব কারণে আসেন তা নিচে দেওয়া হলো।`],
    [/^[\d.,+%:\s–-]+$/, m => num(m[0])],
    [/^(\d{4}) – now$/, m => `${num(m[1])} – বর্তমান`],
    [/^About (Dr\. .+)$/, m => `${tr(m[1]) || m[1]}-এর পরিচিতি`],
    [/^More (.+) specialists$/, m => `আরও ${tr(m[1]) || m[1]} বিশেষজ্ঞ`],
    [/^Book a consultation with (Dr\. .+)$/, m => `${tr(m[1]) || m[1]}-এর সাথে পরামর্শ বুক করুন`],
    [/^(\d+) years experience$/, m => `${num(m[1])} বছরের অভিজ্ঞতা`],
    [/^Clinics (.+)$/, m => `চেম্বার ${tr(m[1]) || m[1]}`],
    [/^Book with (Dr\. \S+ \S+)$/, m => `${shortName(m[1]) || m[1]}-এর অ্যাপয়েন্টমেন্ট নিন`],
    [/^Thanks, (.+)$/, m => `ধন্যবাদ, ${m[1]}`],
    [/^Read story: (.+)$/, m => `গল্প পড়ুন: ${tr(m[1]) || m[1]}`],
    [/^(.+) \(first available\)$/, m => `${tr(m[1]) || m[1]} (প্রথম ফাঁকা সময়)`],
    [/^(\d{4}-\d\d-\d\d) at (\d\d:\d\d)$/, m => `${num(m[1])}, ${num(m[2])}`],
    [/^Ref (\S+) · (.+)$/, m => `রেফ ${m[1]} · ${m[2]}`],
    [/^(\d{1,2}:\d\d)$/, m => num(m[1])],
    [/^(\d+) of (\d+)$/, m => `${num(m[2])}-এর ${num(m[1])}`],
    [/^\/ (.+)$/, m => `/ ${tr(m[1]) || m[1]}`],
    [/^(.+) · Verdant Care Hospital$/, m => `${tr(m[1]) || m[1]} · ভার্ড্যান্ট কেয়ার হাসপাতাল`],
    [/^(\S+) leads (.+) clinics at Verdant Care, with a focus on clear explanations and shared decisions\. Sample profile text: replace with the doctor's own biography\.$/,
      m => `ভার্ড্যান্ট কেয়ারে ${tr(m[2]) || m[2]} ক্লিনিকের নেতৃত্বে আছেন তিনি; সহজ ব্যাখ্যা ও যৌথ সিদ্ধান্তে বিশ্বাসী। নমুনা প্রোফাইল: ডাক্তারের নিজস্ব জীবনী দিয়ে বদলে নিন।`]
  ];
  function tr(s) {
    const v = look(s); if (v != null) return v;
    for (const [re, f] of RULES) { const m = s.match(re); if (m) return f(m); }
    for (const sep of [' · ', ', ']) if (s.includes(sep)) { const parts = s.split(sep).map(p => look(p)); if (parts.every(p => p != null)) return parts.join(sep === ', ' ? ', ' : ' · '); }
    return null;
  }
  let lang = 'bn';
  try { lang = localStorage.getItem('verdantcare-lang') || 'bn'; } catch (e) {}
  const ATTRS = ['placeholder', 'aria-label', 'title'];
  function apply(root) {
    if (lang !== 'bn') return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement && n.parentElement.closest('script,style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; let n; while ((n = w.nextNode())) nodes.push(n);
    for (const t of nodes) {
      const raw = t.data, key = raw.replace(/\s+/g, ' ').trim(); if (!key || !/[A-Za-z0-9]/.test(key)) continue;
      const v = tr(key); if (v == null) continue;
      if (t.__en == null) t.__en = raw;
      t.data = raw.replace(/\S[\s\S]*\S|\S/, () => v);
    }
    const els = root.nodeType === 1 ? [root, ...root.querySelectorAll('[placeholder],[aria-label],[title]')] : [];
    for (const el of els) for (const a of ATTRS) { const val = el.getAttribute && el.getAttribute(a); if (!val) continue; const v = tr(val.trim()); if (v != null) { el.__en = el.__en || {}; if (!(a in el.__en)) el.__en[a] = val; el.setAttribute(a, v); } }
  }
  function restore() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) if (n.__en != null) { n.data = n.__en; n.__en = null; }
    for (const el of document.querySelectorAll('[placeholder],[aria-label],[title]')) if (el.__en) { for (const a in el.__en) el.setAttribute(a, el.__en[a]); el.__en = null; }
  }
  function setTitle() { if (lang === 'bn') { const v = tr(document.title); if (v) document.title = v; } }
  function setLang(l) {
    lang = l; try { localStorage.setItem('verdantcare-lang', l); } catch (e) {}
    document.documentElement.lang = l === 'bn' ? 'bn' : 'en';
    const b = document.getElementById('langBtn'); if (b) { b.textContent = l === 'bn' ? 'EN' : 'বাংলা'; b.setAttribute('aria-label', l === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'); }
    if (l === 'bn') { apply(document.body); setTitle(); } else { restore(); window.dispatchEvent(new HashChangeEvent('hashchange')); }
  }
  const mo = new MutationObserver(ms => {
    if (lang !== 'bn') return;
    for (const m of ms) {
      if (m.type === 'childList') m.addedNodes.forEach(nd => { if (nd.nodeType === 3) { const p = nd.parentElement; if (p) apply(p); } else if (nd.nodeType === 1) apply(nd); });
    }
  });
  mo.observe(document.body, { childList: true, subtree: true });
  new MutationObserver(setTitle).observe(document.querySelector('title'), { childList: true });
  document.getElementById('langBtn').addEventListener('click', () => setLang(lang === 'bn' ? 'en' : 'bn'));
  setLang(lang);
})();
