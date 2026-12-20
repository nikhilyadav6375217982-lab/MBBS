/* ============================================================
   NAYA MATERIAL KAISE JODEIN (sirf isi file me badlav karein)
   MATERIALS list me ek nayi line jodein, is format me:

   { year:"First Year", subject:"Anatomy", category:"Papers",
     title:"Anatomy Paper 2023", url:"https://..." },

   year     : "First Year", "Second Year", "Third Year Part 1", "Third Year Part 2"
   category : "Papers", "Videos", "Books" ya "Notes"
   subject  : First Year  -> Anatomy, Physiology, Biochemistry
              Second Year -> Pathology, Pharmacology, Microbiology
              Third Year Part 1 -> Forensic Medicine, Community Medicine, ENT, Ophthalmology
              Third Year Part 2 -> Medicine, Surgery, OBG, Pediatrics, Orthopaedics,
                                   Psychiatry, Dermatology, Radiology, Anaesthesiology
   url      : https:// se shuru hone wala link (Drive / YouTube / apni file)
   Har line ke aakhir me comma (,) zaroor lagayein.
   MCQ (topic-wise) kaise jodein:  category:"Papers" ke saath type:"MCQ", specialty:"Neurology",
   title:"Topic ka naam", n:20 (kitne questions), url:"https://mededustudyhub.in/quiz.html?t=FILE_KA_NAAM"
   (FILE_KA_NAAM = quiz-data folder ki .json file ka naam, bina .json ke)
   ============================================================ */
window.MATERIALS = [
  { year:"First Year", subject:"Anatomy", category:"Notes",
    title:"Anatomy - High-Yield Revision Notes", url:"https://mededustudyhub.in/notes-anatomy.html" },
  { year:"First Year", subject:"Anatomy", category:"Notes",
    title:"Anatomy - 10 Practice MCQs with Answers", url:"https://mededustudyhub.in/notes-anatomy.html#mcqs" },
  { year:"First Year", subject:"Physiology", category:"Notes",
    title:"Physiology - High-Yield Revision Notes", url:"https://mededustudyhub.in/notes-physiology.html" },
  { year:"First Year", subject:"Physiology", category:"Notes",
    title:"Physiology - 10 Practice MCQs with Answers", url:"https://mededustudyhub.in/notes-physiology.html#mcqs" },
  { year:"First Year", subject:"Biochemistry", category:"Notes",
    title:"Biochemistry - High-Yield Revision Notes", url:"https://mededustudyhub.in/notes-biochemistry.html" },
  { year:"First Year", subject:"Biochemistry", category:"Notes",
    title:"Biochemistry - 10 Practice MCQs with Answers", url:"https://mededustudyhub.in/notes-biochemistry.html#mcqs" },
  { year:"Third Year Part 2", subject:"Medicine", category:"Papers",
    title:"Medicine 2019 batch paper-1", url:"https://mededustudyhub.in/papers/Medicine-1.pdf" },
  { year:"Third Year Part 2", subject:"Medicine", category:"Papers",
    title:"Medicine 2019 batch paper-2", url:"https://mededustudyhub.in/papers/Medicine-2.pdf" },
  
  { year:"Third Year Part 2", subject:"Surgery", category:"Papers",
    title:"Surgery 2019 batch paper-1", url:"https://mededustudyhub.in/papers/Surgery-1.pdf" },
  { year:"Third Year Part 2", subject:"Surgery", category:"Papers",
    title:"Surgery 2019 batch paper-2", url:"https://mededustudyhub.in/papers/Surgery-2.pdf" },
  { year:"Third Year Part 2", subject:"OBG", category:"Papers",
    title:"OBG 2019 batch paper-1", url:"https://mededustudyhub.in/papers/Obg-1.pdf" },
  { year:"Third Year Part 2", subject:"OBG", category:"Papers",
    title:"OBG 2019 batch paper-2", url:"https://mededustudyhub.in/papers/Obg-2.pdf" },
  { year:"Third Year Part 2", subject:"Surgery", category:"Papers",
    title:"Surgery 2021 batch paper-1", url:"https://mededustudyhub.in/papers/Surgery-2021-1.pdf" },
  { year:"Third Year Part 2", subject:"Surgery", category:"Papers",
    title:"Surgery 2021 batch paper-2", url:"https://mededustudyhub.in/papers/Surgery-2021-2.pdf" },
  { year:"Third Year Part 2", subject:"Medicine", category:"Papers",
    title:"Medicine 2021 batch paper-1", url:"https://mededustudyhub.in/papers/Medicine-2021-1.pdf" },
  { year:"Third Year Part 2", subject:"Medicine", category:"Papers",
    title:"Medicine 2021 batch paper-2", url:"https://mededustudyhub.in/papers/Medicine-2021-2.pdf" },
  { year:"Third Year Part 2", subject:"OBG", category:"Papers",
   title:"OBG 2021 batch paper-1", url:"https://mededustudyhub.in/papers/Obg-2021-1.pdf" },
  { year:"Third Year Part 2", subject:"OBG", category:"Papers",
    title:"OBG 2021 batch paper-2", url:"https://mededustudyhub.in/papers/Obg-2021-2.pdf" },
  { year:"Third Year Part 2", subject:"Pediatrics", category:"Papers",
   title:"Pediatrics 2019 batch ", url:"https://mededustudyhub.in/papers/Pediatrics-2019.pdf" },
  { year:"Third Year Part 2", subject:"Pediatrics", category:"Papers",
   title:"Pediatrics 2021 batch", url:"https://mededustudyhub.in/papers/Pedia-2021.pdf" },
   // Paste these lines inside window.MATERIALS = [ ... ]  (after the last existing entry, keep the commas)
  { course: "MBBS", year: "Third Year Part 2", subject: "Medicine", category: "Papers", title: "Medicine Paper 1 — 2021 Batch (Jun 2026, Supp)", url: "https://mededustudyhub.in/papers/medicine-paper1-jun2026-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Medicine", category: "Papers", title: "Medicine Paper 1 — 2020 Batch (May 2025, Supp)", url: "https://mededustudyhub.in/papers/medicine-paper1-may2025-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Medicine", category: "Papers", title: "Medicine Paper 2 — 2020 Batch (May 2025, Supp)", url: "https://mededustudyhub.in/papers/medicine-paper2-may2025-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Medicine", category: "Papers", title: "Medicine Paper 1 — 2019 Batch (May 2024, Supp)", url: "https://mededustudyhub.in/papers/medicine-paper1-may2024-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Medicine", category: "Papers", title: "Medicine Paper 2 — 2019 Batch (May 2024, Supp)", url: "https://mededustudyhub.in/papers/medicine-paper2-may2024-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Medicine", category: "Papers", title: "Medicine Paper 1 — 2018 Batch (May 2023, Supp)", url: "https://mededustudyhub.in/papers/medicine-paper1-may2023-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Medicine", category: "Papers", title: "Medicine Paper 2 — 2018 Batch (May 2023, Supp)", url: "https://mededustudyhub.in/papers/medicine-paper2-may2023-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Medicine", category: "Papers", title: "Medicine Paper 1 — 2018 Batch (Jan 2023, Main)", url: "https://mededustudyhub.in/papers/medicine-paper1-jan2023-main.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Medicine", category: "Papers", title: "Medicine Paper 2 — 2018 Batch (Jan 2023, Main)", url: "https://mededustudyhub.in/papers/medicine-paper2-jan2023-main.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Surgery", category: "Papers", title: "Surgery Paper 1 — 2021 Batch (Jun 2026, Supp)", url: "https://mededustudyhub.in/papers/surgery-paper1-jun2026-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Surgery", category: "Papers", title: "Surgery Paper 2 — 2021 Batch (Jun 2026, Supp)", url: "https://mededustudyhub.in/papers/surgery-paper2-jun2026-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Surgery", category: "Papers", title: "Surgery Paper 1 — 2020 Batch (May 2025, Supp)", url: "https://mededustudyhub.in/papers/surgery-paper1-may2025-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Surgery", category: "Papers", title: "Surgery Paper 2 — 2020 Batch (May 2025, Supp)", url: "https://mededustudyhub.in/papers/surgery-paper2-may2025-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Surgery", category: "Papers", title: "Surgery Paper 1 — 2019 Batch (May 2024, Supp)", url: "https://mededustudyhub.in/papers/surgery-paper1-may2024-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Surgery", category: "Papers", title: "Surgery Paper 2 — 2019 Batch (May 2024, Supp)", url: "https://mededustudyhub.in/papers/surgery-paper2-may2024-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Surgery", category: "Papers", title: "Surgery Paper 1 — 2018 Batch (May 2023, Supp)", url: "https://mededustudyhub.in/papers/surgery-paper1-may2023-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Surgery", category: "Papers", title: "Surgery Paper 2 — 2018 Batch (May 2023, Supp)", url: "https://mededustudyhub.in/papers/surgery-paper2-may2023-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Surgery", category: "Papers", title: "Surgery Paper 1 — 2018 Batch (Jan 2023, Main)", url: "https://mededustudyhub.in/papers/surgery-paper1-jan2023-main.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Surgery", category: "Papers", title: "Surgery Paper 2 — 2018 Batch (Jan 2023, Main)", url: "https://mededustudyhub.in/papers/surgery-paper2-jan2023-main.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "OBG", category: "Papers", title: "OBG Paper 1 — 2021 Batch (Jun 2026, Supp)", url: "https://mededustudyhub.in/papers/obg-paper1-jun2026-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "OBG", category: "Papers", title: "OBG Paper 2 — 2021 Batch (Jun 2026, Supp)", url: "https://mededustudyhub.in/papers/obg-paper2-jun2026-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "OBG", category: "Papers", title: "OBG Paper 1 — 2020 Batch (May 2025, Supp)", url: "https://mededustudyhub.in/papers/obg-paper1-may2025-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "OBG", category: "Papers", title: "OBG Paper 2 — 2020 Batch (May 2025, Supp)", url: "https://mededustudyhub.in/papers/obg-paper2-may2025-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "OBG", category: "Papers", title: "OBG Paper 1 — 2019 Batch (May 2024, Supp)", url: "https://mededustudyhub.in/papers/obg-paper1-may2024-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "OBG", category: "Papers", title: "OBG Paper 2 — 2019 Batch (May 2024, Supp)", url: "https://mededustudyhub.in/papers/obg-paper2-may2024-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "OBG", category: "Papers", title: "OBG Paper 1 — 2018 Batch (May 2023, Supp)", url: "https://mededustudyhub.in/papers/obg-paper1-may2023-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "OBG", category: "Papers", title: "OBG Paper 2 — 2018 Batch (May 2023, Supp)", url: "https://mededustudyhub.in/papers/obg-paper2-may2023-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "OBG", category: "Papers", title: "OBG Paper 1 — 2018 Batch (Jan 2023, Main)", url: "https://mededustudyhub.in/papers/obg-paper1-jan2023-main.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "OBG", category: "Papers", title: "OBG Paper 2 — 2018 Batch (Jan 2023, Main)", url: "https://mededustudyhub.in/papers/obg-paper2-jan2023-main.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Pediatrics", category: "Papers", title: "Pediatrics Paper 1 — 2021 Batch (Jun 2026, Supp)", url: "https://mededustudyhub.in/papers/pediatrics-paper1-jun2026-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Pediatrics", category: "Papers", title: "Pediatrics Paper 1 — 2020 Batch (May 2025, Supp)", url: "https://mededustudyhub.in/papers/pediatrics-paper1-may2025-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Pediatrics", category: "Papers", title: "Pediatrics Paper 1 — 2019 Batch (May 2024, Supp)", url: "https://mededustudyhub.in/papers/pediatrics-paper1-may2024-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Pediatrics", category: "Papers", title: "Pediatrics Paper 1 — 2018 Batch (May 2023, Supp)", url: "https://mededustudyhub.in/papers/pediatrics-paper1-may2023-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 2", subject: "Pediatrics", category: "Papers", title: "Pediatrics Paper 1 — 2018 Batch (Jan 2023, Main)", url: "https://mededustudyhub.in/papers/pediatrics-paper1-jan2023-main.pdf" },
  { course: "MBBS", year: "Third Year Part 1", subject: "ENT", category: "Papers", title: "ENT Paper 1 — 2021 Batch (Jun 2026, Supp)", url: "https://mededustudyhub.in/papers/ent-paper1-jun2026-supp.pdf" },
  { course: "MBBS", year: "Third Year Part 1", subject: "Ophthalmology", category: "Papers", title: "Ophthalmology Paper 1 — 2021 Batch (Jun 2026, Supp)", url: "https://mededustudyhub.in/papers/ophthalmology-paper1-jun2026-supp.pdf" },


  /* ---- Neurology topic-wise clinical MCQs ---- */
  { year:"Third Year Part 2", subject:"Medicine", category:"Papers", type:"MCQ", specialty:"Neurology", n:20,
    title:"Frontal Lobe", url:"https://mededustudyhub.in/quiz.html?t=neuro_98_frontal_lobe" },
  { year:"Third Year Part 2", subject:"Medicine", category:"Papers", type:"MCQ", specialty:"Neurology", n:20,
    title:"Praxicons (Apraxia)", url:"https://mededustudyhub.in/quiz.html?t=neuro_99_praxicons" },
  { year:"Third Year Part 2", subject:"Medicine", category:"Papers", type:"MCQ", specialty:"Neurology", n:20,
    title:"Temporal and Occipital Lobe", url:"https://mededustudyhub.in/quiz.html?t=neuro_100_temporal_occipital_lobe" },
  { year:"Third Year Part 2", subject:"Medicine", category:"Papers", type:"MCQ", specialty:"Neurology", n:20,
    title:"Language v/s Speech", url:"https://mededustudyhub.in/quiz.html?t=neuro_101_language_vs_speech" },
  { year:"Third Year Part 2", subject:"Medicine", category:"Papers", type:"MCQ", specialty:"Neurology", n:20,
    title:"Memory", url:"https://mededustudyhub.in/quiz.html?t=neuro_102_memory" },
  { year:"Third Year Part 2", subject:"Medicine", category:"Papers", type:"MCQ", specialty:"Neurology", n:20,
    title:"Seizure semiology", url:"https://mededustudyhub.in/quiz.html?t=neuro_107_seizure_semiology" },
  { year:"Third Year Part 2", subject:"Medicine", category:"Papers", type:"MCQ", specialty:"Neurology", n:20,
    title:"Dementia", url:"https://mededustudyhub.in/quiz.html?t=neuro_103_dementia_part_1" },
  { year:"Third Year Part 2", subject:"Medicine", category:"Papers", type:"MCQ", specialty:"Neurology", n:20,
    title:"Generalised tonic clonic seizure", url:"https://mededustudyhub.in/quiz.html?t=neuro_108_generalised_tonic_clonic_seizure" },
  { year:"Third Year Part 2", subject:"Medicine", category:"Papers", type:"MCQ", specialty:"Neurology", n:20,
    title:"Cns infection", url:"https://mededustudyhub.in/quiz.html?t=neuro_109_cns_infections" },
  { year:"Third Year Part 2", subject:"Medicine", category:"Papers", type:"MCQ", specialty:"Neurology", n:20,
    title:"Brainstem stroke", url:"https://mededustudyhub.in/quiz.html?t=neuro_124_brainstem_stroke" },
];

