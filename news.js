/* ============================================================
   NAYI KHABAR KAISE JODEIN (sirf isi file me badlav karein)
   NEWS list ke SABSE UPAR (neeche wali "window.NEWS" line ke thik baad)
   ek nayi block jodein:

   { date:"2026-12-20", category:"Exams",
     title:"Khabar ka heading",
     summary:"2-3 line ka chhota saaransh, apne shabdon me.",
     body:"Poori jankari apne shabdon me.\n\nNayi paragraph ke liye ye likhein.",
     source:"https://official-site.gov.in/page", sourceName:"NBEMS" },

   date      : YYYY-MM-DD (saal-mahina-din)
   category  : "Exams", "Admissions", "Results", "Notices" ya "Study Tips"
   body      : optional. Nayi paragraph ke liye \n\n likhein.
   source    : optional. Official website ka link. sourceName uska naam.
   Har block ke aakhir me comma (,) zaroor lagayein.
   (AUTO-NEWS-START/END ke beech wala hissa roz apne aap update hota hai. Apni khabrein uske NEECHE jodein.)
   Khabar copy-paste na karein, apne shabdon me likhein aur source ka link dein.
   ============================================================ */
window.NEWS = [
  /* AUTO-NEWS-START (is hisse ko script roz khud badalti hai; haath se mat badlein) */
  {"date":"2026-12-24","category":"Exams","title":"Vietnam's first medical licensing exam: What doctors face in 2027","summary":"Reported by Báo VietNamNet. Open the link below to read the full story on the publisher's website.","source":"https://news.google.com/rss/articles/CBMipAFBVV95cUxQLUJsN2hMaXNOWDBHeFFFb1FDZ09MMkxXZHdaQ252LXRxakR1TG11LTlHT2lKMlhKTjFPUEdOUl9GNXV0MDQ3dlZWWkh0ekl5Z1dIQjB2c2JON21qZkVXQVZHVnZyaHNMQ1ZmQWZsLWNibE5zWDJGNC0tUVdfVkk3N0JZcWJRNmV2UTdtSlRmLXRBTXM4cWJkbVlnX2NWenFIYjk4Mw?oc=5","sourceName":"Báo VietNamNet","auto":true},
  {"date":"2026-12-24","category":"Notices","title":"AIIMS Project Research Scientist III (Obstetrics and Gynaecology) Recruitment 2026 – Apply Online","summary":"Reported by FreeJobAlert.Com. Open the link below to read the full story on the publisher's website.","source":"https://news.google.com/rss/articles/CBMisAFBVV95cUxNblNPaEZqUFdQZnN5VEpJZmk0dHJGS0hnSng2QVhqWll3d3czWXc4WThoaUtFdWhXcDZjQ1JLUW81ejU2SmgyUTR4azl0RUVrUlZQR2k1azVfcXJDak1EdjJ1SVFyTHJTc3lDSUtoMGxaeG0zRmRWMks0QzcyVmV1MmtZTjlZMEpkZm5mbm03ZnRyOEZjSmo3SHNSbW9jSGEtcmlDNWFOMDdTVXFjdlV6ZQ?oc=5","sourceName":"FreeJobAlert.Com","auto":true},
  {"date":"2026-12-24","category":"Exams","title":"Mission 100 Neet 2027 Physics Faculty Revealed: Know Your PW Mentors","summary":"Reported by PW. Open the link below to read the full story on the publisher's website.","source":"https://news.google.com/rss/articles/CBMigwFBVV95cUxPMHRkTUJqaGhFZUtYNGV1ZnEwbS0zN0ZkQlNOZXJ6VHFtQTlQem1ERjgyOUpZVWM0d25lZmpjOFJhOGlGUGtfOU01OEh4OXJjRXRyMEE5N1JhN0l6TEJFWkpJZGljZUowTVdjY2NsNEctYUgyN19wdXVFd0tjN3BhOG12UQ?oc=5","sourceName":"PW","auto":true},
  {"date":"2026-12-24","category":"Exams","title":"NEET PG vs INI CET vs FMGE: Exam Pattern & Preparation","summary":"Reported by PW. Open the link below to read the full story on the publisher's website.","source":"https://news.google.com/rss/articles/CBMikAFBVV95cUxNbTJ6bUhyVHJ2RDlWa1JBXzJobnVGblhCd0Z4Y2g3aS1PSWZoaDZQUFcxenZHNVpsa2JyWi1SVFFTTkd4NW1sOVQwYmZGRE5QUldFSWw1SVRWRXF4bS1teVJoWVlyX2dzQjlGaUQ0bW9NSlc2QjVMSWtiM05pLVNxV3poSGJ6WXZ4eTllMW43d24?oc=5","sourceName":"PW","auto":true},
  {"date":"2026-12-24","category":"Admissions","title":"From research to publication: Govt Medical College in Amritsar emphasises on ethics","summary":"Reported by The Tribune. Open the link below to read the full story on the publisher's website.","source":"https://news.google.com/rss/articles/CBMi5AFBVV95cUxOdnU0aXlkZ2pOaC1oV20xN1V0OWlLY19mdUNIbXh1Zk5KSVo1Z1B0T294ekZCZV9KTUhGUXAyY1FBa0E5QUZTX212WDYxSG9UeWFzQmdRQXJ6cnVlNGcyUlNXSThvaVZzdnFvWm03UjNLSjFMR2xDNEwtbjZOc0hSZVc0U0F5MTVqcE82dU9WX2t4VGdwdmFxN0RJR2RQWHg5SHVvb3Bva1dOSENaNWtWYW1xanA3NXZoSTlRNTRPZ1Y3SnE5bEFDQVV4cThLWlVYanNRRF9ySzV3WjFZNktQVGZWQUTSAeQBQVVfeXFMTnZ1NGl5ZGdqTmgtaFdtMTdVdDlpS2NfZnVDSG14dWZOSklaNWdQdE9veHpGQmVfSk1IRlFwMmNRQWtBOUFGU19tdlg2MUhvVHlhc0JnUUFyenJ1ZTRnMlJTV0k4b2lWc3Zxb1ptN1IzS0oxTEdsQzRMLW42TnNIUmVXNFNBeTE1anBPNnVPVl9reFRncHZhcTdESUdkUFh4OUh1b29wb2tXTkhDWjVrVmFtcWpwNzV2aEk5UTU0T2dWN0pxOWxBQ0FVeHE4S1pVWGpzUURfcks1d1oxWTZLUFRmVkFE?oc=5","sourceName":"The Tribune","auto":true},
  {"date":"2026-12-24","category":"Admissions","title":"2,498 PG Medical Seats Cleared in 7 States, UTs","summary":"Reported by informeia.com. Open the link below to read the full story on the publisher's website.","source":"https://news.google.com/rss/articles/CBMiV0FVX3lxTE1sRE10YVlGMnBiYnY3bXVrNEt5S3dxNHdub1RqWm9nMjM1YlVBT3V1c3hpNWtIZS1pVktOaWdfQk55bmR2ZzE3akphRThhQmFmbXlHT2pldw?oc=5","sourceName":"informeia.com","auto":true},
  {"date":"2026-12-23","category":"Notices","title":"UB, CLEAR Radiology seal deal to advance medical training, healthcare.","summary":"Reported by The Guardian Post. Open the link below to read the full story on the publisher's website.","source":"https://news.google.com/rss/articles/CBMikgFBVV95cUxNZVN1c2NGb2pHMlY0U1k3UU9yR3RDejRNUTc3RHRQZlo2NmhkMkJ6SmdOd0ZtZGplalJ3enEtWUVGY1p1bjc5aHVaRFlsckhnbXRKSzV5NUtoaEJjdzJSVlNiWTJOV1VsVzBJNTMyQlRSVEl4bWd4cXF0SlNuRkFfdDktQXlFTHRPT0pJU21tZWtqZw?oc=5","sourceName":"The Guardian Post","auto":true},
  {"date":"2026-12-23","category":"Notices","title":"Tripura health department rejects PG NOC applications of three doctors, challenges HC order","summary":"Reported by TRIPURAINFO. Open the link below to read the full story on the publisher's website.","source":"https://news.google.com/rss/articles/CBMi4wFBVV95cUxObmlBNTJTazliOTJfQ01DUjhNcHFuVXlET3BEbEk2dTByM09faGdUTkJmVW1id3VBUnRRMncycmhuVnVaOUlfdW54VTRTbjJBQmtCdDVDVUJTamxxN2xicE5WT1k2NTZnYnQzQnhId0gyMXl1bk9YZUFyblRIT0tvM1pPQ0cycG5HcmNaMUtuY1BBM3ZzVTI2WFlwMXFiSmZVXzA5aFdFeGhTcWhDUndlUmozbkRwYnlkZ1R4YjMwcGx6S0JteGI0OXYtaVc5ell3WEp1WlotWW9YTGVCY2pOUThnQQ?oc=5","sourceName":"TRIPURAINFO","auto":true},
  {"date":"2026-12-23","category":"Notices","title":"Decision after study on Intern Doctors' Stipend Dispute","summary":"Reported by The Rising Nepal. Open the link below to read the full story on the publisher's website.","source":"https://news.google.com/rss/articles/CBMiUEFVX3lxTE91bnpnclFvTkx0dmFFUGNldWlpMk93UVIxOV9wMzFHMjQ2MUY2a2M3eVY5YVNfX1NuNGlFRVBhaUV5QTVVQXA0RWM1RXpWSkJf?oc=5","sourceName":"The Rising Nepal","auto":true},
  {"date":"2026-12-23","category":"Exams","title":"NEET UG 2026 Refund: NTA Has Returned Rs 294.83 Crore to 19.32 Lakh Candidates; Late Requests Are Verified First","summary":"Reported by AglaSem News. Open the link below to read the full story on the publisher's website.","source":"https://news.google.com/rss/articles/CBMic0FVX3lxTE1LQWRMZFdPX0RmWEtEYnpQX2lBbHZSc3c2TDBRUWNZOXRucXVTcl9SVV9kSHY2eEdjTE1WSVBySjVMSDhna29MLXo1NkRkVnRnam9rMWd1NlROZExVcXgwVXpjQW8yVW5Sa1NkRl9QZUVxekE?oc=5","sourceName":"AglaSem News","auto":true},
  /* AUTO-NEWS-END */
  { date:"2026-12-20", category:"Exams",
    title:"NEET PG 2027: schedule not yet announced",
    summary:"NBEMS had not published the NEET PG 2027 notification or exam date in the updates we checked. Keep watching the official site.",
    body:"Reports from October and November 2026 say NBEMS had not yet released the NEET PG 2027 schedule, information bulletin or application dates.\n\nFor reference, the 2026 exam was held on 30 August 2026 and its tentative date was notified on 22 January 2026, so a similar notice may appear in early 2027. This is only a pattern from last year, not an official date.\n\nCheck natboard.edu.in regularly and do not rely on unofficial date tables.",
    source:"https://natboard.edu.in", sourceName:"NBEMS official website" },
  { date:"2026-12-20", category:"Exams",
    title:"NEET UG 2027: date and registration still awaited",
    summary:"NTA had not announced NEET UG 2027 dates in the updates we checked. The application form opens only after the official information bulletin.",
    body:"Reports say NTA's exam calendar released on 16 September 2026 runs only up to March 2027 and does not list NEET UG 2027.\n\nLast year the application window ran from 8 February to 11 March 2026. Treat that only as a guide. The real dates, exam mode and syllabus will be in the NTA information bulletin.\n\nApply only through the official NTA NEET website and ignore messages asking for money to 'reserve' a seat.",
    source:"https://neet.nta.nic.in", sourceName:"NTA NEET official website" },
  { date:"2026-12-20", category:"Exams",
    title:"FMGE December 2026: tentative exam date 9 January 2027",
    summary:"NBEMS lists the FMGE December 2026 session for Saturday, 9 January 2027, as a tentative date.",
    body:"NBEMS notified tentative dates for its 2026 examinations in April 2026, and a later calendar update reported that the FMGE and NEET PG dates were retained.\n\nThe date is tentative, so check the NBEMS website for the admit card, city slip and any change before you travel.",
    source:"https://natboard.edu.in", sourceName:"NBEMS official website" },
  { date:"2026-12-16", category:"Notices",
    title:"NMC opens portal for recognition of foreign medical qualifications",
    summary:"An NMC notice dated 15 December 2026 invites applications through a new portal for recognition of foreign medical qualifications.",
    body:"The NMC Undergraduate Medical Education Board says earlier lists of recognised foreign medical qualifications must be reconsidered, because they do not fully reflect the requirements of the Foreign Medical Graduate Licentiate regulations.\n\nApplications are invited from authorised foreign competent authorities, and foreign universities seeking recognition have to apply through the competent authority of their own country.\n\nStudents planning to study abroad should check a college's recognition status on the NMC website before taking admission.",
    source:"https://medicaldialogues.in/amp/health-news/nmc/nmc-launches-online-portal-for-recognition-of-foreign-medical-qualifications-invites-applications-from-foreign-authorities-185417", sourceName:"Medical Dialogues (NMC notice of 15 Dec 2026)" },
  { date:"2026-12-07", category:"Admissions",
    title:"NMC invites applications for new PG institutions and PG seat increase for 2027-28",
    summary:"The Medical Assessment and Rating Board has invited online applications for new standalone PG institutions and new PG courses or seat increases for AY 2027-28.",
    body:"The public notice dated 7 December 2026 says applications must be made only through the designated NMC MARB online portal, within the notified application period.\n\nThis notice is mainly for medical colleges and institutions, but it affects how many PG seats may be available in the coming academic year.",
    source:"https://nmc.org.in/whats-new/download/1895", sourceName:"NMC public notice, 07-12-2026" },
  { date:"2026-11-05", category:"Notices",
    title:"NMC advisory: verify a medical college before admission or payment",
    summary:"NMC warns that some institutions offer medical and allied courses without approval and asks students and parents to verify recognition first.",
    body:"In an advisory dated 5 November 2026, the National Medical Commission asked students, parents and the public to verify the authenticity and regulatory approval of a medical college before taking admission or making any payment.\n\nA simple habit: check the college on the NMC website and confirm your seat through the official counselling process.",
    source:"https://nmc.org.in/whats-new/download/1885", sourceName:"NMC advisory, 05-11-2026" },
  { date:"2026-12-19", category:"Notices",
    title:"MedEdu Study Hub news section is live",
    summary:"We now share exam updates, notices and study tips for MBBS, Dental and Nursing students in one place.",
    body:"This section will carry updates on entrance exams, counselling, results and university notices, written in simple language.\n\nEvery post links to the official source wherever possible. Please always confirm dates and rules on the official website before acting on them." },
];
