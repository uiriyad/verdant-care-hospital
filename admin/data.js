/* Verdant Care Admin · demo data
   Everything here is SAMPLE data for a fictional diagnostic centre. It is generated fresh for "today"
   (relative to the viewer's clock) and saved in this browser (localStorage), so a demo always looks live.
   A real install replaces this file with an API. */
(function(){
const KEY='vc_admin_v4';
const now=Date.now(),H=3600e3,M=60e3,D=24*H;
let seed=20261211;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
const pick=a=>a[Math.floor(rnd()*a.length)];
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1));

const BRANCHES=['Riverside Main','Lakeview','North Park'];

const STAFF=[
 {id:'u1',name:'Rafiq Hossain',role:'Owner',shift:'—',c:'#16324f'},
 {id:'u2',name:'Mitu Akter',role:'Manager',shift:'08:00–16:00',c:'#098633'},
 {id:'u3',name:'Sabbir Ahmed',role:'Front desk',shift:'08:00–16:00',counter:'Counter 1',c:'#2f6db5'},
 {id:'u4',name:'Jannat Ara',role:'Front desk',shift:'08:00–16:00',counter:'Counter 2',c:'#b4508a'},
 {id:'u5',name:'Habib Ullah',role:'Front desk',shift:'16:00–23:00',counter:'Counter 1',c:'#7a5600'},
 {id:'u6',name:'Nasrin Sultana',role:'Lab',shift:'08:00–16:00',c:'#066a28'},
 {id:'u7',name:'Arif Billah',role:'Lab',shift:'14:00–22:00',c:'#3c4a59'},
 {id:'u8',name:'Tanjila Islam',role:'Imaging',shift:'09:00–17:00',c:'#a82424'},
 {id:'u9',name:'Kawsar Mia',role:'Collector',shift:'07:00–13:00',c:'#2f6db5'},
 {id:'u10',name:'Ruma Begum',role:'Collector',shift:'07:00–13:00',c:'#b97800'},
 {id:'u11',name:'Shahin Alam',role:'Accounts',shift:'10:00–18:00',c:'#16324f'}
];

const DOCTORS=[
 {id:'tanvir-ahmed',name:'Dr. Tanvir Ahmed',dept:'Medicine',deg:'MBBS, FCPS (Medicine)',fee:800,days:'Sat–Thu',time:'5:00 PM – 9:00 PM',room:'Chamber 204',limit:30,photo:'../assets/doctors/tanvir-ahmed.jpg',status:'on',late:0,web:true,builtin:true,bn:'ডা. তানভীর আহমেদ',title:'Consultant, Internal Medicine'},
 {id:'kamrul-hasan',name:'Dr. Kamrul Hasan',dept:'Cardiology',deg:'MBBS, MD (Cardiology)',fee:1000,days:'Sun–Thu',time:'6:00 PM – 10:00 PM',room:'Chamber 301',limit:25,photo:'../assets/doctors/kamrul-hasan.jpg',status:'late',late:40,web:true,builtin:true,bn:'ডা. কামরুল হাসান',title:'Consultant, Cardiology'},
 {id:'nusrat-jahan',name:'Dr. Nusrat Jahan',dept:'Gynecology & Obstetrics',deg:'MBBS, FCPS (Gynae & Obs)',fee:1000,days:'Sat–Wed',time:'4:00 PM – 8:00 PM',room:'Chamber 206',limit:25,photo:'',status:'on',late:0,web:true,builtin:true,bn:'ডা. নুসরাত জাহান',title:'Consultant, Gynecology & Obstetrics'},
 {id:'sadia-islam',name:'Dr. Sadia Islam',dept:'Pediatrics',deg:'MBBS, DCH, FCPS (Paed)',fee:800,days:'Sat–Thu',time:'10:00 AM – 1:00 PM',room:'Chamber 105',limit:30,photo:'../assets/doctors/sadia-islam.jpg',status:'on',late:0,web:true,builtin:true,bn:'ডা. সাদিয়া ইসলাম',title:'Consultant, Pediatrics'},
 {id:'farhana-rahman',name:'Dr. Farhana Rahman',dept:'Radiology & Imaging',deg:'MBBS, MD (Radiology)',fee:0,days:'Sat–Thu',time:'9:00 AM – 5:00 PM',room:'Imaging 2',limit:0,photo:'',status:'on',late:0,signs:'Imaging',web:false,bn:'ডা. ফারহানা রহমান',title:'Consultant Radiologist & Sonologist'},
 {id:'mahmud-hasan',name:'Dr. Mahmud Hasan',dept:'Pathology',deg:'MBBS, M.Phil (Pathology)',fee:0,days:'Sat–Thu',time:'9:00 AM – 6:00 PM',room:'Lab',limit:0,photo:'',status:'on',late:0,signs:'Lab',web:false,bn:'ডা. মাহমুদ হাসান',title:'Consultant Pathologist'},
 {id:'rezaul-karim',name:'Dr. Rezaul Karim',dept:'Orthopedics',deg:'MBBS, MS (Ortho)',fee:1000,days:'Sun, Tue, Thu',time:'7:00 PM – 10:00 PM',room:'Chamber 302',limit:20,photo:'',status:'leave',late:0,leaveNote:'Out of town until Sunday',web:false,bn:'ডা. রেজাউল করিম',title:'Consultant, Orthopedics & Trauma'},
 {id:'shirin-akter',name:'Dr. Shirin Akter',dept:'Dermatology',deg:'MBBS, DDV',fee:800,days:'Sat, Mon, Wed',time:'5:00 PM – 8:00 PM',room:'Chamber 207',limit:20,photo:'',status:'on',late:0,web:false,bn:'ডা. শিরিন আক্তার',title:'Consultant, Dermatology & Venereology'}
];

/* code, name, category, price (BDT), sample, fasting, report time (hours), department */
const TESTS=[
 ['CBC','Complete Blood Count (CBC)','Haematology',400,'Blood (EDTA)','No',6,'Lab'],
 ['ESR','ESR','Haematology',200,'Blood (EDTA)','No',4,'Lab'],
 ['BG','Blood Group & Rh','Haematology',200,'Blood (EDTA)','No',2,'Lab'],
 ['FBS','Fasting Blood Sugar','Biochemistry',150,'Blood (Fluoride)','8–10 hours',3,'Lab'],
 ['RBS','Random Blood Sugar','Biochemistry',150,'Blood (Fluoride)','No',2,'Lab'],
 ['HBA1C','HbA1c','Biochemistry',1200,'Blood (EDTA)','No',24,'Lab'],
 ['LIPID','Lipid Profile','Biochemistry',1200,'Blood (Serum)','10–12 hours',8,'Lab'],
 ['CREA','Serum Creatinine','Biochemistry',400,'Blood (Serum)','No',6,'Lab'],
 ['SGPT','SGPT (ALT)','Biochemistry',400,'Blood (Serum)','No',6,'Lab'],
 ['URIC','Serum Uric Acid','Biochemistry',450,'Blood (Serum)','No',6,'Lab'],
 ['ELEC','Serum Electrolytes','Biochemistry',900,'Blood (Serum)','No',6,'Lab'],
 ['TSH','TSH','Hormone',800,'Blood (Serum)','No',24,'Lab'],
 ['FT4','Free T4','Hormone',900,'Blood (Serum)','No',24,'Lab'],
 ['VITD','Vitamin D (25-OH)','Hormone',2500,'Blood (Serum)','No',48,'Lab'],
 ['BHCG','Serum Beta hCG','Hormone',1000,'Blood (Serum)','No',12,'Lab'],
 ['TROP','Troponin I','Cardiac',1500,'Blood (Serum)','No',2,'Lab'],
 ['NS1','Dengue NS1 Antigen','Serology',300,'Blood (Serum)','No',4,'Lab'],
 ['WIDAL','Widal Test','Serology',350,'Blood (Serum)','No',6,'Lab'],
 ['CRP','CRP','Serology',600,'Blood (Serum)','No',6,'Lab'],
 ['HBSAG','HBsAg','Serology',500,'Blood (Serum)','No',6,'Lab'],
 ['URE','Urine Routine Examination','Clinical Pathology',250,'Urine','Morning sample',4,'Lab'],
 ['URCS','Urine Culture & Sensitivity','Microbiology',900,'Urine (sterile)','Morning sample',72,'Lab'],
 ['STOOL','Stool Routine Examination','Clinical Pathology',250,'Stool','No',4,'Lab'],
 ['XCHEST','X-ray Chest P/A View','Imaging',500,'—','No',4,'Imaging'],
 ['XKNEE','X-ray Knee B/V','Imaging',800,'—','No',4,'Imaging'],
 ['USGWA','USG Whole Abdomen','Imaging',2000,'—','Full bladder',2,'Imaging'],
 ['USGPR','USG Pregnancy Profile','Imaging',1800,'—','Full bladder',2,'Imaging'],
 ['ECG','ECG (12 lead)','Cardiac',400,'—','No',1,'Imaging'],
 ['ECHO','Echocardiogram (2D & Doppler)','Cardiac',3000,'—','No',2,'Imaging'],
 ['CTB','CT Scan Brain (Plain)','Imaging',4500,'—','No',6,'Imaging'],
 ['MRIL','MRI Lumbar Spine','Imaging',8000,'—','No',24,'Imaging']
].map(t=>({code:t[0],name:t[1],cat:t[2],price:t[3],disc:0,sample:t[4],fast:t[5],tat:t[6],dept:t[7],web:true,next:null}));

const PACKAGES=[
 {id:'pk1',name:'Diabetes Check',tests:['FBS','HBA1C','CREA','URE','LIPID'],price:2600,ends:now+12*D,web:true,sold:41},
 {id:'pk2',name:'Healthy Heart',tests:['LIPID','ECG','TROP','ECHO','CREA'],price:4900,ends:now+20*D,web:true,sold:18},
 {id:'pk3',name:'Fever Panel (Dengue season)',tests:['CBC','NS1','WIDAL','CRP','URE'],price:1500,ends:now+5*D,web:true,sold:96},
 {id:'pk4',name:'Women’s Wellness',tests:['CBC','TSH','VITD','USGWA','URE'],price:5200,ends:now+30*D,web:false,sold:9}
];

const REFS=[
 {id:'r1',name:'Dr. Anisur Rahman',type:'Doctor',org:'Popular Clinic, Riverside',rate:20,phone:'01711-3xx-210'},
 {id:'r2',name:'Dr. Selina Parvin',type:'Doctor',org:'Mother & Child Care',rate:20,phone:'01819-4xx-118'},
 {id:'r3',name:'Hasan Pharmacy',type:'Agent',org:'Station Road',rate:10,phone:'01912-5xx-640'},
 {id:'r4',name:'Dr. Moniruzzaman',type:'Doctor',org:'Upazila Health Complex',rate:15,phone:'01552-6xx-071'},
 {id:'r5',name:'Lifeline Clinic',type:'Clinic',org:'Lakeview',rate:12,phone:'01615-7xx-334'},
 {id:'r6',name:'Karim Medical Hall',type:'Agent',org:'Bazar Road',rate:10,phone:'01710-8xx-905'}
];

const FN=['Abdul','Rahima','Shafiq','Nazma','Monir','Sharmin','Jamal','Rokeya','Imran','Taslima','Mizan','Farzana','Sohel','Ayesha','Kamal','Lipi','Belal','Nupur','Rashed','Shilpi','Arman','Mousumi','Hanif','Parvin','Sakib','Tania','Nayeem','Bithi','Jahid','Rina'];
const LN=['Hossain','Begum','Islam','Akter','Rahman','Khatun','Uddin','Sultana','Mia','Chowdhury','Sarkar','Khan','Ali','Das','Haque'];
const PAT=[];
for(let i=0;i<48;i++){const f=pick(FN),l=pick(LN);PAT.push({id:'VC-'+(240100+i*7),name:f+' '+l,age:ri(3,78),sex:/a$|i$|in$|ma$|na$|pi$|ur$/.test(f)?'F':'M',phone:'01'+pick(['7','8','9','5','6','3'])+ri(10,99)+'-'+ri(100,999)+'-'+ri(100,999),visits:ri(1,9),since:now-ri(20,900)*D,area:pick(['Riverside','Lakeview','Station Road','North Park','College Para','Bazar Road'])})}

const SPAN=Math.max(300,Math.min(480,Math.round((now-new Date(now).setHours(7,30,0,0))/M)));
const METH=['Cash','Cash','Cash','bKash','bKash','Nagad','Card'];
const LABCODES=TESTS.filter(t=>t.dept==='Lab').map(t=>t.code), IMGCODES=TESTS.filter(t=>t.dept==='Imaging').map(t=>t.code);
const INV=[];let invNo=58210;
for(let i=0;i<52;i++){
 const p=pick(PAT),n=ri(1,4),items=[];
 while(items.length<n){const c=rnd()<.75?pick(LABCODES):pick(IMGCODES);if(!items.includes(c))items.push(c)}
 const gross=items.reduce((s,c)=>s+TESTS.find(t=>t.code===c).price,0);
 const ref=rnd()<.45?pick(REFS).id:null;
 const disc=rnd()<.35?Math.round(gross*pick([.05,.1,.1,.15,.2])/10)*10:0;
 const net=gross-disc;const due=rnd()<.18?Math.round(net*pick([.3,.5,1])/10)*10:0;
 const by=pick(['u3','u3','u4','u4','u5']);
 INV.push({no:'INV-'+(invNo++),pid:p.id,items,gross,disc,net,paid:net-due,method:pick(METH),ref,by,t:now-ri(5,SPAN)*M,refund:0,discBy:disc?(disc/gross>.1?'u2':by):null});
}
INV.sort((a,b)=>b.t-a.t);
const DUES_OLD=[
 {no:'INV-57934',pid:PAT[3].id,items:['MRIL'],gross:8000,disc:0,net:8000,paid:5000,method:'Cash',ref:'r4',by:'u3',t:now-3*D,refund:0},
 {no:'INV-57712',pid:PAT[9].id,items:['ECHO','LIPID'],gross:4200,disc:200,net:4000,paid:2000,method:'bKash',ref:null,by:'u4',t:now-6*D,refund:0},
 {no:'INV-57455',pid:PAT[14].id,items:['CTB'],gross:4500,disc:0,net:4500,paid:3000,method:'Cash',ref:'r1',by:'u5',t:now-11*D,refund:0}
];

/* Sample tracking: stages 0 collected · 1 in lab · 2 processing · 3 awaiting sign-off · 4 delivered */
const STAGES=['Collected','Received in lab','Processing','Awaiting sign-off','Delivered'];
const SAMPLES=[];let bc=884100;
INV.forEach(inv=>{inv.items.forEach(code=>{const t=TESTS.find(x=>x.code===code);
 const age=(now-inv.t)/H;let st=age>t.tat?pick([3,4,4,4]):age>t.tat*.6?pick([2,3]):age>t.tat*.25?pick([1,2]):0;
 if(t.dept==='Imaging')st=age>t.tat?4:age>.5?3:age>.2?2:0;
 const times=[inv.t];for(let k=1;k<=st;k++)times.push(Math.min(now-M,times[k-1]+ri(8,50)*M));
 SAMPLES.push({id:'VC'+(bc++),inv:inv.no,pid:inv.pid,code,stage:st,times,by:['u6','u6','u7','u6','u3'].slice(0,st+1),due:inv.t+t.tat*H,stat:rnd()<.08,crit:false,vals:null,reprints:0});
})});
/* force a few that need attention for the demo */
const late=SAMPLES.filter(s=>s.stage<3).slice(0,3);late.forEach(s=>{s.due=now-ri(20,90)*M});
const cr=SAMPLES.find(s=>s.code==='CBC'&&s.stage===3)||SAMPLES.find(s=>s.stage===3);if(cr){cr.crit=true}

/* Doctor serial queues for today */
const SER={};
DOCTORS.filter(d=>d.limit).forEach(d=>{
 const booked=d.status==='leave'?ri(4,8):ri(Math.round(d.limit*.55),d.limit-2);
 const served=d.status==='on'?ri(3,Math.min(14,booked-3)):0;const list=[];
 for(let n=1;n<=booked;n++){const p=pick(PAT);list.push({n,pid:p.id,name:p.name,phone:p.phone,src:pick(['Online','Online','Phone','Phone','Walk-in']),st:n<served?(rnd()<.08?'abs':'done'):n===served?'now':'wait',paid:rnd()<.7,t:now-ri(30,2000)*M})}
 SER[d.id]=list;
});

const HOME=[
 {id:'H-1021',pid:PAT[5].id,addr:'House 12, Road 3, Lakeview',slot:'07:30–08:30',tests:['FBS','LIPID','HBA1C'],who:'u9',st:'Collected',t:now-5*H},
 {id:'H-1022',pid:PAT[11].id,addr:'Flat 4B, College Para',slot:'08:00–09:00',tests:['CBC','CREA'],who:'u10',st:'Delivered to lab',t:now-4*H},
 {id:'H-1023',pid:PAT[17].id,addr:'Station Road, near mosque',slot:'09:00–10:00',tests:['TSH','FT4'],who:'u9',st:'On the way',t:now-1*H},
 {id:'H-1024',pid:PAT[21].id,addr:'North Park, Block C',slot:'10:00–11:00',tests:['URE','URCS'],who:null,st:'New',t:now-35*M},
 {id:'H-1025',pid:PAT[26].id,addr:'Bazar Road, 2nd lane',slot:'Tomorrow 07:00–08:00',tests:['FBS','LIPID'],who:null,st:'New',t:now-12*M},
 {id:'H-1026',pid:PAT[30].id,addr:'Riverside, Ward 5',slot:'Tomorrow 08:00–09:00',tests:['VITD','CBC'],who:'u10',st:'Assigned',t:now-2*H}
];

const INVEN=[
 {id:'i1',name:'CBC reagent pack (Diluent)',unit:'packs',stock:3,min:6,use:'CBC',per:120,exp:now+70*D,vendor:'MedSupply BD'},
 {id:'i2',name:'Glucose reagent kit',unit:'kits',stock:9,min:4,use:'FBS, RBS',per:200,exp:now+120*D,vendor:'LabLine Traders'},
 {id:'i3',name:'Dengue NS1 rapid kit',unit:'tests',stock:38,min:100,use:'NS1',per:1,exp:now+40*D,vendor:'DiagKit Ltd'},
 {id:'i4',name:'HbA1c cartridge',unit:'tests',stock:140,min:60,use:'HbA1c',per:1,exp:now+9*D,vendor:'MedSupply BD'},
 {id:'i5',name:'X-ray film 14×17',unit:'sheets',stock:220,min:150,use:'X-ray',per:1,exp:now+300*D,vendor:'Imaging House'},
 {id:'i6',name:'EDTA vacutainer (purple)',unit:'tubes',stock:1450,min:800,use:'Blood collection',per:1,exp:now+400*D,vendor:'MedSupply BD'},
 {id:'i7',name:'ECG paper roll',unit:'rolls',stock:14,min:10,use:'ECG',per:30,exp:null,vendor:'Cardio Care'},
 {id:'i8',name:'Lipid profile reagent set',unit:'sets',stock:5,min:3,use:'Lipid',per:150,exp:now+22*D,vendor:'LabLine Traders'},
 {id:'i9',name:'Ultrasound gel 5L',unit:'cans',stock:2,min:3,use:'USG',per:80,exp:null,vendor:'Imaging House'},
 {id:'i10',name:'TSH ELISA kit',unit:'kits',stock:4,min:2,use:'TSH',per:96,exp:now+15*D,vendor:'DiagKit Ltd'}
];

const MACH=[
 {id:'m1',name:'Haematology analyser',model:'5-part diff, 60 tests/hr',room:'Lab 1',status:'Running',lastCal:now-12*D,nextCal:now+18*D,lastQC:now-3*H,tests:'CBC, ESR'},
 {id:'m2',name:'Biochemistry analyser',model:'Fully automated, 200 tests/hr',room:'Lab 1',status:'Running',lastCal:now-27*D,nextCal:now+3*D,lastQC:now-4*H,tests:'Sugar, Lipid, Kidney, Liver'},
 {id:'m3',name:'Immunoassay analyser',model:'Hormone & cardiac markers',room:'Lab 2',status:'QC failed',lastCal:now-40*D,nextCal:now-2*D,lastQC:now-50*M,tests:'TSH, FT4, Vit D, Troponin'},
 {id:'m4',name:'Digital X-ray',model:'DR system 500 mA',room:'Imaging 1',status:'Running',lastCal:now-60*D,nextCal:now+120*D,lastQC:now-1*D,tests:'All X-ray'},
 {id:'m5',name:'Ultrasound (colour Doppler)',model:'4 probes',room:'Imaging 2',status:'Running',lastCal:now-80*D,nextCal:now+100*D,lastQC:now-1*D,tests:'USG, Doppler'},
 {id:'m6',name:'CT scanner',model:'16-slice',room:'Imaging 3',status:'Service due',lastCal:now-170*D,nextCal:now+10*D,lastQC:now-1*D,tests:'CT'},
 {id:'m7',name:'ECG machine',model:'12 lead',room:'Chamber floor',status:'Running',lastCal:now-30*D,nextCal:now+150*D,lastQC:now-2*D,tests:'ECG'}
];
const BREAKS=[{mid:'m3',t:now-50*M,note:'Internal QC out of range (Level 2). Hormone tests on hold.',by:'u6',open:true},{mid:'m4',t:now-19*D,note:'Detector error. Engineer fixed in 3 hours.',by:'u8',open:false}];

const TICKETS=[
 {id:'C-311',pid:PAT[2].id,ch:'Website',cat:'Waiting time',text:'Waited 2 hours for Dr. Kamrul, nobody told us he was late.',rating:2,st:'Open',owner:'u2',t:now-2*H},
 {id:'C-310',pid:PAT[7].id,ch:'SMS',cat:'Report delay',text:'Thyroid report promised at 5 PM, still not ready.',rating:2,st:'In progress',owner:'u6',t:now-5*H},
 {id:'C-309',pid:PAT[13].id,ch:'Front desk',cat:'Billing',text:'Charged for ESR twice on the invoice.',rating:1,st:'Resolved',owner:'u11',t:now-1*D,fix:'Refunded ৳200, invoice corrected.'},
 {id:'C-308',pid:PAT[19].id,ch:'Website',cat:'Staff',text:'Sample collector was very polite and on time.',rating:5,st:'Resolved',owner:'u2',t:now-1*D},
 {id:'C-307',pid:PAT[24].id,ch:'Phone',cat:'Cleanliness',text:'Washroom on 2nd floor needs cleaning.',rating:3,st:'Open',owner:null,t:now-7*H}
];

const COMPLY=[
 {id:'k1',name:'DGHS diagnostic centre licence',by:'DGHS',exp:now+26*D,doc:true},
 {id:'k2',name:'Trade licence',by:'City Corporation',exp:now+140*D,doc:true},
 {id:'k3',name:'Environment clearance',by:'Dept. of Environment',exp:now+210*D,doc:true},
 {id:'k4',name:'Radiation safety licence (X-ray, CT)',by:'BAERA',exp:now-4*D,doc:false},
 {id:'k5',name:'Fire safety certificate',by:'Fire Service & Civil Defence',exp:now+75*D,doc:true},
 {id:'k6',name:'Medical waste disposal contract',by:'Waste contractor',exp:now+12*D,doc:true}
];
const WASTE=[{d:now-0*D,kg:14.5,by:'u6'},{d:now-1*D,kg:16.2,by:'u7'},{d:now-2*D,kg:13.8,by:'u6'}];

/* 30-day history for analytics (sample numbers) */
const HIST=[];for(let i=29;i>=0;i--){const dow=new Date(now-i*D).getDay();const base=dow===5?52000:118000;HIST.push({d:now-i*D,rev:Math.round((base+rnd()*42000)/100)*100,pts:Math.round((dow===5?60:140)+rnd()*40)})}

const SMS=[];
const ACT=[
 {t:now-3*M,u:'u6',a:'moved sample VC884104 to Processing'},
 {t:now-9*M,u:'u3',a:'created invoice '+INV[0].no},
 {t:now-14*M,u:'u2',a:'marked Dr. Kamrul Hasan late by 40 min and notified 17 patients'},
 {t:now-26*M,u:'u4',a:'gave 10% discount on '+INV[3].no},
 {t:now-41*M,u:'u6',a:'flagged Immunoassay analyser: QC failed'},
 {t:now-58*M,u:'u2',a:'updated price of Vitamin D (25-OH) on the website'}
];

const SITE={notice:{on:true,tone:'y',text:'Dengue NS1 test now ৳300 · Fever Panel ৳1,500 till this month end',bn:'ডেঙ্গু NS1 টেস্ট এখন ৳৩০০ · ফিভার প্যানেল ৳১,৫০০ এই মাস পর্যন্ত'},showRates:true,showPackages:true,showLive:true,hotline:'09600-000000',hours:'Sat–Thu 7:00 AM – 11:00 PM · Fri 3:00 PM – 10:00 PM'};

const TEMPL={
 serial:'প্রিয় {name}, {doctor}-এর সিরিয়াল নম্বর {n}। আনুমানিক সময় {time}। ভার্ড্যান্ট কেয়ার',
 late:'দুঃখিত, {doctor} আজ {min} মিনিট দেরিতে আসবেন। আপনার সিরিয়াল {n}, নতুন সময় আনুমানিক {time}।',
 leave:'দুঃখিত, {doctor} আজ চেম্বারে থাকবেন না। আপনার সিরিয়াল পরের দিনে নিতে 09600-000000 এ কল করুন।',
 ready:'প্রিয় {name}, আপনার রিপোর্ট প্রস্তুত। ডাউনলোড: vc.example/r/{code} কোড: {pin}। ভার্ড্যান্ট কেয়ার',
 fasting:'আগামীকাল {test} টেস্টের জন্য রাত ১০টার পর কিছু খাবেন না (পানি খেতে পারবেন)।',
 due:'প্রিয় {name}, ইনভয়েস {inv}-এ ৳{amt} বকেয়া আছে। রিপোর্ট নেওয়ার সময় পরিশোধ করুন।',
 followup:'প্রিয় {name}, আপনার ৩ মাসের HbA1c চেকআপের সময় হয়েছে। ডায়াবেটিস চেক প্যাকেজে ১৫% ছাড়।'
};
const AUTO={serial:true,late:true,ready:true,fasting:true,due:false,followup:true};

const ROLES={
 'Owner':['dash','serials','doctors','billing','cash','patients','samples','reports','home','rates','referrals','inventory','machines','staff','feedback','website','sms','compliance','analytics'],
 'Manager':['dash','serials','doctors','billing','cash','patients','samples','reports','home','rates','referrals','inventory','machines','staff','feedback','website','sms','compliance','analytics'],
 'Front desk':['dash','serials','doctors','billing','cash','patients','home','reports'],
 'Lab':['dash','samples','reports','inventory','machines'],
 'Doctor':['dash','serials','patients','reports'],
 'Accounts':['dash','billing','cash','referrals','analytics']
};
const DISC_LIMIT={'Owner':100,'Manager':25,'Front desk':10,'Lab':0,'Doctor':0,'Accounts':10};

function fresh(){return{v:4,WEB:JSON.parse(JSON.stringify(window.VC_WEB_DEFAULTS||{})),day:new Date().toDateString(),branch:0,user:null,STAFF,DOCTORS,TESTS,PACKAGES,REFS,PAT,INV:INV.concat(DUES_OLD),SAMPLES,SER,HOME,INVEN,MACH,BREAKS,TICKETS,COMPLY,WASTE,HIST,SMS,ACT,SITE,TEMPL,AUTO,CASH:{counted:{},closed:{}},PAID:{}}}

let S;
try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){S=null}
if(!S||S.v!==4||S.day!==new Date().toDateString()){const old=S&&S.v===4?S:null,u=S&&S.user;S=fresh();if(u)S.user=u;
 /* a new day refreshes the demo numbers but keeps everything the centre set up: website, prices, doctors, templates */
 if(old){['WEB','SITE','TESTS','PACKAGES','TEMPL','AUTO','REFS','STAFF','branch','WEBAT','HELPOFF','BIG'].forEach(k=>{if(old[k]!=null)S[k]=old[k]});S.DOCTORS=old.DOCTORS.map(d=>Object.assign({},d,{status:d.status==='late'?'on':d.status,late:0}));S.DOCTORS.forEach(d=>{if(!S.SER[d.id])S.SER[d.id]=[]})}}
if(!S.WEB)S.WEB=JSON.parse(JSON.stringify(window.VC_WEB_DEFAULTS||{}));
window.S=S;window.STAGES=STAGES;window.BRANCHES=BRANCHES;window.ROLES=ROLES;window.DISC_LIMIT=DISC_LIMIT;
/* save(): keeps this browser's copy. When anything the website shows has changed, it stamps the time
   (S.WEBAT) and fires "vc-site-change" so cloud.js can publish it. save(true) saves without publishing. */
let lastSig=null;
const siteSig=o=>JSON.stringify(Object.assign({},o,{at:0}));
window.save=(quiet)=>{let out=buildSite();const sig=siteSig(out);const changed=lastSig!==null&&sig!==lastSig;lastSig=sig;
 if(changed&&!quiet){S.WEBAT=Date.now();out.at=S.WEBAT}
 try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
 try{localStorage.setItem('vc_site',JSON.stringify(out))}catch(e){}
 window.__siteOut=out;
 if(changed&&!quiet)dispatchEvent(new Event('vc-site-change'))};
window.resetDemo=(all)=>{const u=S.user,keep=all?null:{WEB:S.WEB,SITE:S.SITE,DOCTORS:S.DOCTORS,TESTS:S.TESTS,PACKAGES:S.PACKAGES,WEBAT:S.WEBAT};localStorage.removeItem(KEY);S=fresh();S.user=u;if(keep){Object.assign(S,keep);S.DOCTORS.forEach(d=>{if(!S.SER[d.id])S.SER[d.id]=[]})}window.S=S;save()};

/* What the public website reads (same browser): notice bar, rate list, packages, doctor status, hotline */
function buildSite(){const s=window.S;const out={at:s.WEBAT||0,notice:s.SITE.notice,hotline:s.SITE.hotline,hours:s.SITE.hours,showRates:s.SITE.showRates,
 rates:s.SITE.showRates?s.TESTS.filter(t=>t.web).map(t=>({code:t.code,name:t.name,cat:t.cat,price:t.price,disc:t.disc,fast:t.fast,tat:t.tat,sample:t.sample})):[],
 packages:s.SITE.showPackages?s.PACKAGES.filter(p=>p.web&&p.ends>Date.now()).map(p=>({name:p.name,price:p.price,tests:p.tests.map(c=>(s.TESTS.find(t=>t.code===c)||{}).name),ends:p.ends,was:p.tests.reduce((a,c)=>a+((s.TESTS.find(t=>t.code===c)||{}).price||0),0)})):[],
 web:s.WEB,
 webDocs:s.DOCTORS.map(d=>({id:d.id,builtin:!!d.builtin,web:!!d.web,name:d.name,bn:d.bn||'',dept:d.dept,deg:d.deg||'',title:d.title||'',fee:d.fee,days:d.days,time:d.time,room:d.room,photo:(d.photo||'').replace(/^\.\.\//,''),about:d.about||'',aboutBn:d.aboutBn||'',exp:d.exp||''})),
 doctors:Object.fromEntries(s.DOCTORS.map(d=>{const q=(s.SER[d.id]||[]);const now=q.find(x=>x.st==='now');return[d.id,{status:d.status,late:d.late,note:d.leaveNote||'',serving:now?now.n:0,booked:q.length,limit:d.limit}]}))};
 return out}
{const o=buildSite();lastSig=siteSig(o);window.__siteOut=o;try{localStorage.setItem('vc_site',JSON.stringify(o))}catch(e){}}
window.buildSite=buildSite;
})();
