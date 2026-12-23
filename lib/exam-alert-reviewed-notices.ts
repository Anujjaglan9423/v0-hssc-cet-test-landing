import type { NoticeDetails } from "./exam-alert-details"

// Source-specific editorial notes. Exact URL matching prevents accidentally
// attaching old facts to a different recruitment or corrigendum.
const uk = "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/"
export const reviewedNotices: Record<string, { details: NoticeDetails; reviewedOn: string; referenceUrl?: string }> = {
  [uk + "20261204656404950.pdf"]: {
    reviewedOn: "2026-12-18",
    referenceUrl: "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/20261117947374675.pdf",
    details: {
      summary: "UKSSSC has increased the upper age limit for Forest Guard and Special Tiger Guard from 25 to 28 years under Advertisement 84/2026. The amendment applies to these two Forest Department posts, not every post in the combined uniformed recruitment. It also specifies a separate online application and correction window.",
      notificationDate: "4 December 2026 (corrigendum); original advertisement issued 17 November 2026.",
      advertisementNumber: "84/UKSSSC/2026; corrigendum reference 2903/2026–27.",
      importantDates: "Age calculation date | 1 July 2026\nApplication opens | 8 December 2026\nApplication closes | 30 December 2026\nCorrection window | 31 December 2026 to 2 January 2027",
      vacancyDetails: "Forest Guard | 171\nSpecial Tiger Guard | 75\nTotal for these two posts | 246",
      ageLimit: "Revised age range: 18–28 years, subject to the age calculation and category rules in the notice and original advertisement. Do not apply the amendment to other posts.",
      eligibility: "Check the original advertisement for educational qualifications, category concessions and physical standards. The corrigendum changes the age range for these two posts; the remaining conditions continue to apply.",
      applicationProcess: "Use the application link on the UKSSSC website for Advertisement 84/2026. Select the relevant post, verify your date of birth and category, submit before the applicable closing date, and check the correction window if changes are required.",
      examinationDetails: "The corrigendum does not announce a new examination date or change the selection scheme. Follow the written and physical-stage instructions in the original advertisement and later commission notices.",
      nextSteps: "Candidates previously excluded only because they were over the former 25-year upper limit should recheck eligibility against the revised rule. Do not assume a new deadline for unrelated posts. Keep the application receipt and monitor UKSSSC for further instructions.",
      faq: "Is the upper age limit of 28 applicable to all uniformed posts? | No, the amendment names Forest Guard and Special Tiger Guard.\nIs the exam date confirmed here? | No. This notice changes age and application dates.",
    },
  },
  [uk + "20261203979874631.pdf"]: {
    reviewedOn: "2026-12-18",
    referenceUrl: "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/10/202610182140488284.pdf",
    details: {
      summary: "UKSSSC has scheduled the written competitive examination for Accountant, Assistant Accountant, Office Assistant Grade III and other Group C posts advertised under Advertisement 79/2026 for 17 January 2027. The earlier November examination was postponed; candidates should plan against the newly announced date.",
      notificationDate: "December 2026 exam-date notice; original advertisement dated 21 July 2026. Consult the signed PDF for the issue date.",
      advertisementNumber: "79/UKSSSC/2026 (21 July 2026).",
      importantDates: "Original advertisement | 21 July 2026\nEarlier proposed examination | 1 November 2026 (postponed)\nRevised written examination | 17 January 2027\nAdmit card release | Not announced in this notice",
      eligibility: "This is an exam-date announcement for candidates under Advertisement 79/2026. It does not introduce new eligibility criteria. Confirm post-specific qualifications and any application requirements from the original advertisement.",
      applicationProcess: "The notice does not invite new applications or reopen registration. Existing applicants should monitor the official UKSSSC website for admit card and candidate instructions.",
      examinationDetails: "The written competitive examination is scheduled for 17 January 2027. Reporting time, centre allocation, admit card release and any exam-day instructions must be checked in later official notices.",
      nextSteps: "Set your revision deadline for 17 January, keep your registration details ready, and verify the admit card and reporting time directly with UKSSSC. Review the original post-specific syllabus rather than guessing the paper pattern from the date notice.",
      faq: "Has the new written exam date been announced? | Yes, 17 January 2027.\nDoes this notice reopen applications? | No new application window is announced.",
    },
  },
  [uk + "202612161817547785.pdf"]: {
    reviewedOn: "2026-12-18",
    details: {
      summary: "UKSSSC has reduced the Secretariat Guard (Sachivalaya Rakshak) vacancies from 54 to 44 under Group C uniformed recruitment. This corrigendum changes the vacancy and reservation table, not the remaining conditions of the original advertisement.",
      notificationDate: "16 December 2026 (corrigendum); original advertisement dated 17 November 2026.",
      advertisementNumber: "84/2026; Secretariat Guard post code 661/451/84/2026. Corrigendum reference 3011/2026–27.",
      importantDates: "Original advertisement | 17 November 2026\nCorrigendum | 16 December 2026\nNew application or exam date | Not announced in this correction",
      vacancyDetails: "Post | Secretariat Guard (Sachivalaya Rakshak)\nOriginal vacancies | 54\nRevised vacancies | 44",
      categoryVacancies: "Unreserved (UR) | 21\nSC | 10\nST | 1\nOBC | 6\nEWS | 6\nTotal | 44",
      faq: "How many Secretariat Guard vacancies are there after the correction? | 44, reduced from 54 in the original advertisement.\nDoes this correction announce a new application deadline? | No. Refer to Advertisement 84/2026 and later official notices.",
      eligibility: "The original advertisement's eligibility conditions remain in force. Revised category totals: SC 10, ST 1, OBC 6, EWS 6 and unreserved 21 (44 overall). Horizontal reservation is shown in the official revised table.",
      applicationProcess: "The correction does not introduce a new application procedure. Follow the instructions and deadlines in Advertisement 84 and any later notices on the commission website.",
      examinationDetails: "No change to the selection or examination scheme is stated in this corrigendum.",
      nextSteps: "If applying for Secretariat Guard, plan using 44 vacancies instead of 54. Check the revised horizontal reservation table for your category, then consult the original advertisement and subsequent notices before taking any application action.",
    },
  },
  ["https://hssc.gov.in/file/ac1f23cd-a1e2-1e66-81a2-7a0502250030/result"]: {
    reviewedOn: "2026-12-18",
    details: {
      summary: "HSSC has provisionally shortlisted additional candidates for the Police Department physical measurement test (PMT) following a High Court order. The PDF contains CET registration numbers and the initial schedule; it is not a final selection result.",
      notificationDate: "15 December 2026",
      advertisementNumber: "01/2026, categories 01, 02 and 03",
      importantDates: "PMT begins 18 December 2026. The annexure covers male candidates for the first seven days; the remaining schedule is to be released separately.",
      eligibility: "The notice concerns reserved-category candidates scoring above the general-category cutoff who are provisionally called. Check your CET registration number in the notice; the original recruitment eligibility requirements still apply.",
      applicationProcess: "No new application is invited. Provisionally shortlisted candidates can obtain the admit card through the advertisement link printed in the notice.",
      examinationDetails: "Physical Measurement Test for constable posts, including general duty and government railway police. Check the particular shift and reporting instructions against your registration number and admit card.",
      nextSteps: "Search the official PDF using your CET registration number, match the relevant category and annexure shift, and download the admit card. If your schedule is not included, monitor subsequent HSSC notices. Shortlisting is provisional.",
    },
  },
  ["https://hssc.gov.in/file/ac1f23cd-a1e2-1e66-81a2-7997e56a002c/publicNotice"]: {
    reviewedOn: "2026-12-18",
    details: {
      summary: "HSSC offered a final opportunity for male Forest Guard PMT candidates who missed their earlier scheduled measurement test. The rescheduled opportunity was on 17 December; this historical notice is not a new recruitment.",
      notificationDate: "15 December 2026",
      advertisementNumber: "04/2026, category 12 (Forest Guard)",
      importantDates: "Original absentee period: 14–16 December 2026. Rescheduled PMT: 17 December 2026. Reporting at 8:00 AM; entry closed at 9:30 AM on that date.",
      eligibility: "Male Forest Guard PMT candidates absent from the original schedule during 14–16 December 2026 only.",
      applicationProcess: "No fresh application or replacement admit card. Candidates were asked to use the existing admit card and carry one identity proof.",
      examinationDetails: "Physical Measurement Test at the venue on the existing admit card. The notice says a further opportunity would not be provided if the rescheduled test was missed.",
      nextSteps: "The stated date has passed. Do not travel based on this archived schedule. Check HSSC for any subsequent correction or outcome, and retain the admit card for your records.",
    },
  },
  ["https://hssc.gov.in/file/ac1f23cd-a1e2-1e66-81a2-65909ded0025/result"]: {
    reviewedOn: "2026-12-18",
    details: {
      summary: "HSSC announced a provisional Forest Guard physical measurement shortlist following a High Court order. The notice lists registration numbers and an initial male-candidate schedule; it does not establish final selection.",
      notificationDate: "11 December 2026",
      advertisementNumber: "04/2026 (Forest Guard)",
      importantDates: "The original annexure scheduled male candidates for 14–16 December 2026. A separate 15 December notice offered eligible male absentees a further opportunity on 17 December. The female schedule was to be issued separately.",
      eligibility: "Reserved-category candidates provisionally called under the notice after exceeding the general-category cutoff. Check the listed CET registration number.",
      applicationProcess: "No new application. Follow the original advertisement and the official admit-card instructions for the PMT.",
      examinationDetails: "Physical Measurement Test; the original annexure allocated shifts by CET registration-number range.",
      nextSteps: "The initial dates have passed. Review any later HSSC PMT notices applicable to your registration number before acting. Keep this PDF for reference rather than treating its schedule as current.",
    },
  },
  ["https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/JE_Telecommunication_tentative_answer%20key_09122026.pdf"]: {
    reviewedOn: "2026-12-18",
    details: {
      summary: "SSC released the provisional answer key and individual response sheets for Junior Engineer 2026 Paper I (Telecommunication). The challenge window is over; this notice relates only to the telecommunication paper.",
      notificationDate: "9 December 2026",
      advertisementNumber: "Notice reference HQ-C-3019/10/2026-C-3; no fresh advertisement in this notice.",
      importantDates: "Computer-based test | 30 November–1 December 2026\nObjection window opens | 9 December 2026, 6 PM\nObjection window closes | 11 December 2026, 6 PM",
      objectionFee: "Fee per challenged question or answer | ₹50\nCurrent objection window | Closed",
      eligibility: "Candidates who attempted the applicable Junior Engineer Telecommunication paper. Challenges could be made in the language in which the candidate attempted the examination.",
      applicationProcess: "During the specified window, candidates could sign in at SSC using registration number and password and lodge an online objection for ₹50 per challenged question or answer. Other submission methods were not accepted.",
      examinationDetails: "Paper I provisional key and response sheets; question and option order in the objection module can differ from examination order. The notice does not announce a new examination date.",
      nextSteps: "The objection window ended on 11 December 2026. Keep any response sheet already saved for personal analysis, and follow the commission for the final answer key or result. Do not pay a third party to reopen the expired objection window.",
    },
  },
  ["https://admitcard.ukssscrecruitment.in/Home/AdmitCard/index/78"]: {
    reviewedOn: "2026-12-18",
    referenceUrl: uk + "202612111233926644.pdf",
    details: {
      summary: "UKSSSC has provided an admit-card download portal for Advertisement 78/2026, associated with Junior Assistant and Stenographer Grade I posts for the Uttarakhand High Court subordinate courts. The portal is linked from the commission website.",
      notificationDate: "Admit-card notice linked by UKSSSC on 11 December 2026; the download portal itself does not state an issue date.",
      advertisementNumber: "78/UKSSSC/2026",
      importantDates: "The portal does not publish an examination date publicly. Check the issued admit card and official notice for the examination and reporting schedule.",
      eligibility: "Applicants for this advertisement whose admit cards are available in the official portal. This is not a fresh application or eligibility determination.",
      applicationProcess: "Use the official portal and choose one of its three search methods: account email/password, application number and date of birth, or name, father's name and date of birth. Do not enter credentials on CET TEST.",
      examinationDetails: "Check your downloaded admit card for the post, date, venue and reporting instructions. The public portal does not show individual examination details.",
      nextSteps: "Open the official portal from this page, download your own admit card and check that the name, applied post and schedule are correct. Retain the official notice and monitor changes on UKSSSC.",
    },
  },
  [uk + "202612011736894850.pdf"]: {
    reviewedOn: "2026-12-19",
    details: {
      summary: "UKSSSC Advertisement 86/2026 invites online applications for 92 graduate-level Group C vacancies across several Uttarakhand departments, including Assistant Review Officer, Assistant Social Welfare Officer, Revenue Sub-Inspector and other posts. Applicants should use the individual post tables, not assume that one qualification or age range applies to all posts.",
      notificationDate: "1 December 2026",
      advertisementNumber: "86/UKSSSC/2026",
      importantDates: "Online application opens | 11 December 2026\nApplication closes and fee deadline | 31 December 2026\nApplication correction | 4–6 January 2027",
      vacancyDetails: "Total advertised vacancies | 92\nSelected posts: Assistant Social Welfare Officer | 30\nRevenue Sub-Inspector (Patwari) | 10\nRevenue Sub-Inspector (Lekhpal) | 3",
      eligibility: "These are graduate-level posts, but requirements vary by department and post. For example, the Assistant Review Officer entry specifies a degree (or recognized equivalent) and additional computer and typing requirements. Check the relevant qualification and age table before applying.",
      applicationProcess: "Open the commission website and find Advertisement 86/2026. Read the instructions, select the eligible post, provide the required documents, submit the application and fee by 31 December, and use the announced correction window if necessary.",
      examinationDetails: "Selection is through a competitive examination; see the post-specific selection method and any applicable typing or physical standards in the official advertisement. Do not rely on an unconfirmed examination date; follow later commission notices.",
      nextSteps: "Compare the individual post requirements and reservation table before choosing a post. Keep the submitted application and payment receipt, check your correction window, and monitor the commission for a confirmed examination schedule.",
      faq: "How many posts are advertised in total? | 92.\nDoes a bachelor's degree alone guarantee eligibility for every post? | No, the post-specific requirements must also be satisfied.",
    },
  },
  [uk + "202612111233926644.pdf"]: {
    reviewedOn: "2026-12-19",
    details: {
      summary: "UKSSSC issued an admit-card notice for the written examination for Junior Assistant and Stenographer Grade I in Uttarakhand subordinate civil and family courts. The scheduled examination was on 13 December 2026, which has passed.",
      notificationDate: "11 December 2026",
      advertisementNumber: "78/UKSSSC/2026; original advertisement dated 1 July 2026",
      importantDates: "Original advertisement | 1 July 2026\nAdmit-card notice | 11 December 2026\nWritten examination | 13 December 2026, 11 AM to 1 PM",
      eligibility: "Applicants for the cited Junior Assistant or Stenographer Grade I recruitment who were issued an admit card. This notice does not alter the original eligibility rules.",
      applicationProcess: "No new application was invited. Candidates were instructed to obtain the admit card from the commission website.",
      examinationDetails: "The written examination was scheduled for 13 December 2026 from 11 AM to 1 PM. This is an archived exam notice, not a rescheduled date.",
      nextSteps: "If you attended, retain your admit card and monitor the official commission for subsequent notices or results. If you missed the examination, do not assume a replacement date unless a later official notice confirms one.",
      faq: "Is this a new recruitment? | No, it is an admit-card notice for Advertisement 78/2026.\nIs the scheduled date still upcoming? | No, 13 December 2026 has passed.",
    },
  },
  ["https://hssc.gov.in/file/ac1f23cd-9fda-137e-81a1-6827b6770011/result"]: {
    reviewedOn: "2026-12-23",
    details: {
      summary: "HSSC declared the final result for Group 25 of Advertisement 08/2024 on 23 October 2026. It covers technical and scientific posts in several Haryana departments. The PDF separates results by post and reservation category, including the last selected marks and a table of changed allocations.",
      notificationDate: "23 October 2026 (final result announcement, PDF page 3).",
      advertisementNumber: "08/2024, Group 25.",
      importantDates: "Final result declaration | 23 October 2026\nNew application or examination schedule | None announced in this result",
      eligibility: "This announcement concerns candidates assessed for the Group 25 posts under Advertisement 08/2024; it does not establish fresh eligibility requirements or invite new applicants.",
      applicationProcess: "No registration form is opened by this result. Open the original HSSC PDF and locate the relevant post number, category and roll number. Check changed allocations on page 3 if you were previously allocated another post.",
      examinationDetails: "The final result lists category-specific last-selected marks. Annexure A records the last selected candidate's date of birth by category; Annexure B contains the marks of candidates who appeared. Neither annexure is a fresh examination notification.",
      selectionProcess: "For example, post 202 (Technical Assistant, Chemical) has a UR cutoff of 69.225; post 203 (Junior Scientific Assistant, Environment Department) has a UR cutoff of 56.55. Post 204 has no UR allocation. Each cutoff applies to its own post and category.",
      nextSteps: "Check the official selected roll-number list rather than treating a cutoff alone as proof of selection. Keep the result for your records and follow HSSC or your allotted department for any further instructions. The result may be corrected and is subject to relevant pending court cases.",
      faq: "Does Group 25 have one common cutoff? | No, the PDF gives separate marks for different posts and categories.\nCan candidates apply now using this result? | No, this is a final result announcement.",
    },
  },
  ["https://hssc.gov.in/file/ac1f23cd-9fda-137e-81a1-64139825000e/result"]: {
    reviewedOn: "2026-12-23",
    details: {
      summary: "HSSC announced the final results for Forest Ranger (post category 102) and Deputy Ranger (post category 295) on 22 October 2026. The Forest Ranger results include category-wise cutoffs and a list of changed post allocations. For the Deputy Ranger entries shown, no candidate was allocated.",
      notificationDate: "22 October 2026 (signed result, PDF page 2).",
      advertisementNumber: "09/2024 (Forest Ranger, category 102) and 11/2024 (Deputy Ranger, category 295).",
      importantDates: "Final result notice | 22 October 2026\nFresh application or test date | None announced",
      eligibility: "The result concerns the earlier Forest Department recruitments for the two specified post categories, not the separate Forest Guard recruitment. Consult the original advertisements for their qualifications and conditions.",
      applicationProcess: "No new application is requested. Use the official PDF to find the relevant post and category, then confirm your own roll number and any change of allocation on page 2.",
      examinationDetails: "This is a final recruitment outcome, not a physical test schedule. The commission provides last-selected marks for Forest Ranger categories and records the category-wise last-selected dates of birth in Annexure A.",
      selectionProcess: "Forest Ranger UR | 61.425\nForest Ranger EWS | 60.45\nForest Ranger SC | 44.85\nForest Ranger BCA | 56.55\nForest Ranger BCB | 58.5\nForest Ranger UR against EWS | 58.5\nDeputy Ranger UR, EWS and BCA ESM | No candidate allocated",
      nextSteps: "Check your roll number and category in the official list and verify any reallocation. Do not treat an unrelated Forest Guard notice as applying to these posts. Follow HSSC for subsequent instructions; the commission may correct the result and notes that pending court cases can affect it.",
      faq: "Is this the Forest Guard result? | No, it covers Forest Ranger and Deputy Ranger only.\nIs a cutoff alone proof of selection? | No, confirm your roll number and category in the published result.",
    },
  },

  "https://hssc.gov.in/file/ac1f23cd-a1e2-1e66-81a2-9d7a26790033/publicNotice": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "HSSC has released the next set of physical measurement appointments for male constable candidates under Police Advertisement 01/2026, categories 01 and 03. Candidates must identify their own appointment from the official registration-number table.",
    "notificationDate": "22 December 2026",
    "advertisementNumber": "01/2026, categories 01 and 03",
    "importantDates": "Scheduled dates | 25, 26, 28, 29, 30 and 31 December 2026; 1 January 2027\nDaily reporting batches | 8 am, 10 am, noon and 2 pm; entry closes 30 minutes after each batch begins",
    "eligibility": "This update is for previously shortlisted male General Duty and Government Railway Police constable candidates. It does not reopen recruitment.",
    "applicationProcess": "Find your registration number in the official schedule and download your admit card via the advertisement-specific link given in the PDF.",
    "examinationDetails": "This is a PMT appointment schedule, not a written examination. Venue and individual instructions should be confirmed from the admit card.",
    "nextSteps": "Check the exact batch, retain the admit card and monitor the commission for revised instructions. Do not assume a batch from another candidate's registration number."
  }
},
  "https://hssc.gov.in/file/ac1f23cd-a1e2-1e66-81a2-331c4689001f/publicNotice": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "HSSC issued a tentative timetable for written and skill assessments across five advertisements, including Group D Phase 1 and several technical and health posts. Shortlisted candidate lists are to follow; the dates may change.",
    "notificationDate": "1 December 2026",
    "advertisementNumber": "12/2024, 02/2026, 03/2026, 04/2026 and 05/2026",
    "importantDates": "JE Horticulture | 16 January 2027\nStaff Nurse/Sister Tutor | 17 January\nJE Civil | 23 January\nMPHW | 24 January\nTGT Physical Education | 30 January\nGroup D Phase 1 | 5–7 February\nRadiographer | 13 February\nMechanics | 14 February\nAssistant Draftsman Civil | 20 February\nDraftsman/Tracer group | 21 February\nFitter/Technical Assistant group | 28 February\nStenography skill tests | 1–20 March 2027",
    "eligibility": "This schedule concerns applicants under the specified advertisements; post-specific eligibility and selection criteria remain those in the original notices.",
    "applicationProcess": "No new application procedure is announced. Monitor the HSSC website for shortlisting and admit-card updates.",
    "examinationDetails": "The timetable distinguishes written examinations from the March stenography skill tests. The April–December 2027 schedule is expected in February 2027 per this announcement.",
    "nextSteps": "Plan revision using the tentative date for your own post and verify the final timetable before making travel arrangements."
  }
},
  "https://hssc.gov.in/file/ac1f23cd-a1e2-1e66-81a2-25d4ea51001b/publicNotice": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "HSSC announced a last physical screening opportunity for female absentee candidates for Deputy Ranger, Forester and Forest Guard. This was limited to candidates who missed the specified previous sessions.",
    "notificationDate": "29 November 2026",
    "advertisementNumber": "13/2024 category 03; 02/2026 category 01; 04/2026 category 12",
    "importantDates": "Previous absentee period | 29–30 November 2026\nAdditional PST | 1 December 2026\nReporting | 7 am; entry closed 8:30 am",
    "eligibility": "Female candidates absent during the specified prior PST period for the listed posts.",
    "applicationProcess": "The existing admit card and an identity document were required; no new admit card or registration was announced.",
    "examinationDetails": "The screening venue was specified on the admit card. The commission described this as the final opportunity for the covered absentees.",
    "nextSteps": "This additional attendance date has passed. Follow any subsequent official updates for your post and candidature."
  }
},
  "https://hssc.gov.in/file/ac1f23cd-a1e2-1e66-81a2-167701160013/publicNotice": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "HSSC announced a last physical screening opportunity for male absentee candidates for Deputy Ranger, Forester and Forest Guard. This was limited to candidates who missed the specified previous sessions.",
    "notificationDate": "26 November 2026",
    "advertisementNumber": "13/2024 category 03; 02/2026 category 01; 04/2026 category 12",
    "importantDates": "Previous absentee period | 23–27 November 2026\nAdditional PST | 28 November 2026\nReporting | 7 am; entry closed 8:30 am",
    "eligibility": "Male candidates absent during the specified prior PST period for the listed posts.",
    "applicationProcess": "The existing admit card and an identity document were required; no new admit card or registration was announced.",
    "examinationDetails": "The screening venue was specified on the admit card. The commission described this as the final opportunity for the covered absentees.",
    "nextSteps": "This additional attendance date has passed. Follow any subsequent official updates for your post and candidature."
  }
},
  "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Corrigendum_English_04122026.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "SSC amended the Grade C Stenographers departmental competitive examination for 2026. For Armed Forces Headquarters Stenographers Service, the approved-service calculation date moves from 1 January to 1 July 2026. SSC also extended online and printed application deadlines.",
    "notificationDate": "4 December 2026; original notice 17 November 2026.",
    "advertisementNumber": "F. No. 4/12/2026-CONF-5.",
    "importantDates": "Online application deadline | 22 December 2026, 11 pm\nPrinted application deadline | 5 January 2027, 6 pm\nPrinted applications from abroad, Andaman and Nicobar Islands or Lakshadweep | 12 January 2027, 6 pm",
    "eligibility": "The revised service calculation date applies specifically to Armed Forces Headquarters Stenographers Service in Annexure I, paragraph 30. Other eligibility rules remain those of the original departmental examination.",
    "applicationProcess": "The online submission window specified here has ended. Applicants who submitted online should arrange the printed application according to the original instructions and the deadline applicable to their location.",
    "examinationDetails": "This amendment changes the eligibility reference date and submission timetable, not the syllabus or test date.",
    "nextSteps": "Do not assume the printed application deadline permits new online registrations. Verify the applicable printed-copy deadline and any later SSC amendment."
  }
},
  "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Writeup_tentative_04122026.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "SSC released provisional Paper II answer keys and individual response sheets for the 2025 Delhi Police and CAPF Sub-Inspector examination, following the computer-based test on 28 November 2026. The challenge window was limited to three days.",
    "notificationDate": "4 December 2026",
    "advertisementNumber": "E/13/2025-C-2 Section",
    "importantDates": "Paper II | 28 November 2026\nChallenge window opens | 4 December 2026, 6 pm\nChallenge window closes | 7 December 2026, 6 pm",
    "eligibility": "Candidates who appeared for Paper II of the 2025 SI examination could access their own responses using their registration details.",
    "applicationProcess": "During the designated window, candidates could sign in through SSC and submit objections in the language used in the examination. The notice specified a charge of ₹50 per challenged question or answer.",
    "examinationDetails": "The challenge interface may display options or questions in a different order from the exam, but records the candidate's selections. The key was provisional, not a final result.",
    "nextSteps": "The stated challenge and response-sheet access period has ended. Follow SSC for the final key and result; saved examination material is for personal analysis only."
  }
},
  "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/notice_02122026.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "SSC Northern Region plans departmental typing and stenographer skill assessments for the 2026 examination cycle in the first week of March 2027. These tests concern departmental increments rather than a general recruitment drive.",
    "notificationDate": "26 November 2026 (signed notice); listed 2 December 2026.",
    "advertisementNumber": "File 1/1/2026-DE (TT/SST-2026).",
    "importantDates": "Departmental applications must reach SSC NR | 31 December 2026, 6 pm\nTentative test | First week of March 2027",
    "eligibility": "Eligible departmental candidates whose offices are in Delhi, Rajasthan or Uttarakhand may apply through Northern Region. Other candidates should approach their respective SSC region.",
    "applicationProcess": "Use the attached form and submit it through the employing department. The department must verify and forward the application to SSC NR within the stipulated window.",
    "examinationDetails": "The typing and stenographer assessments will use computers. Dictation levels are 80, 100 or 120 words per minute. Hindi typing requires Mangal font; the centre cannot be changed after submission.",
    "nextSteps": "Check departmental eligibility, have the form verified before 31 December, and monitor SSC for the confirmed date and individual instructions."
  }
},
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/202612171372033686.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "Document scrutiny for junior cameraman, projectionist, research officer, photographer, artist, cartographer, legal assistant, lineman, psychologist, instructor and tourism officer is scheduled for 23 December.",
    "notificationDate": "16 December 2026 (posted 17 December)",
    "advertisementNumber": "74/2025; notice 388/2026–27",
    "importantDates": "Written exams | 4 October–1 November 2026\nShortlist | 11 December\nScrutiny | 23 December 2026, 9:30 AM",
    "eligibility": "Shortlisted candidates must demonstrate educational, domicile and reservation eligibility.",
    "applicationProcess": "Report with originals, two separate self-attested document sets and six passport photos; government employees need applicable NOC documents.",
    "examinationDetails": "Biometric verification precedes scrutiny; the list is not final selection.",
    "nextSteps": "Check your roll number and subsequent UKSSSC selection notices."
  },
  "referenceUrl": "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/202612112040994247.pdf"
},
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/202612112040994247.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "Provisional document-scrutiny merit list for multi-post Group C recruitment, prepared after objections and revised answer keys.",
    "notificationDate": "11 December 2026",
    "advertisementNumber": "74/2025; notice 359/2026–27",
    "importantDates": "Advertisement | 3 December 2025\nWritten tests | 4 October–1 November 2026\nLater scrutiny | 23 December 2026",
    "eligibility": "Shortlisting is by written marks and category/subcategory vacancy ratios, not final selection.",
    "applicationProcess": "Locate your roll number in the relevant post list; no new registration.",
    "examinationDetails": "Final selection depends on verification of application claims against vacancies.",
    "nextSteps": "Consult the linked scrutiny notice for reporting and documents."
  },
  "referenceUrl": "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/202612171372033686.pdf"
},
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/20261204964131684.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "Commercial Tax Tribunal Personal Assistant post code 830/758/81/2026 is reduced from two vacancies to one SC vacancy; the UR seat is removed.",
    "notificationDate": "3 December 2026 (posted 4 December)",
    "advertisementNumber": "81/2026; original 8 September 2026",
    "importantDates": "Original notice | 8 September 2026\nDepartment letter | 8 October 2026\nCorrection | 3 December 2026",
    "eligibility": "Other original advertisement conditions are unchanged.",
    "applicationProcess": "No fresh application window; applicants should check the amended category.",
    "examinationDetails": "The correction concerns vacancies, not exam dates.",
    "nextSteps": "Do not rely on the original UR seat; check later UKSSSC notices.",
    "vacancyDetails": "Original | 2 (SC 1, UR 1)\nRevised | 1 (SC 1, UR 0)"
  }
},
  "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/notice_03122026.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "SSC scheduled CAG SAS/RA/I/CPD-I, II and III Examination-2 of 2026 as a departmental computer-based examination.",
    "notificationDate": "3 December 2026",
    "advertisementNumber": "SSC HQ-EC033/7/2025-EC",
    "importantDates": "Computer-based examination | 5–9 December 2026",
    "eligibility": "Applies to candidates of the specified CAG departmental examination.",
    "applicationProcess": "The schedule does not invite new applications; use departmental instructions.",
    "examinationDetails": "Computer-based examination scheduled across 5–9 December; individual reporting instructions are separate.",
    "nextSteps": "The period has passed; consult SSC or the department for subsequent results."
  }
},
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/20261203115518962.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "Computer Programmer recommendation for one post following written examination and document scrutiny.",
    "notificationDate": "3 December 2026",
    "advertisementNumber": "74/2025; notice 378/2026–27",
    "importantDates": "Written test | 27 September 2026\nProvisional list | 18 October 2026\nScrutiny | 18 November 2026",
    "eligibility": "Recommendation covers eligible candidates after credential verification.",
    "applicationProcess": "No fresh application; consult the recommendation annexure.",
    "examinationDetails": "Written merit and verified eligibility precede the recommendation.",
    "nextSteps": "Await employing department appointment instructions.",
    "vacancyDetails": "Computer Programmer | 1"
  }
},
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/2026120343779260.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "Adventure Sports Officer selection recommendation after the September written test and November scrutiny.",
    "notificationDate": "3 December 2026",
    "advertisementNumber": "74/2025; notice 377/2026–27",
    "importantDates": "Written test | 20 September 2026\nProvisional list | 18 October 2026\nScrutiny | 18 November 2026",
    "eligibility": "Candidates qualify under the Adventure Sports Officer advertisement and document verification.",
    "applicationProcess": "No new registration; check your own roll number in the annexure.",
    "examinationDetails": "Written merit and scrutiny determine recommended eligibility.",
    "nextSteps": "Follow employing department appointment formalities."
  }
},
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/2026120332585193.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "One Driver/Enforcement Driver candidature was cancelled for absence at document scrutiny, not the whole recruitment.",
    "notificationDate": "2 December 2026",
    "advertisementNumber": "75/2026; notice 375/2026–27",
    "importantDates": "Advertisement | 10 April 2026\nWritten test | 31 May 2026\nRemaining shortlist | 23 September 2026\nScrutiny | 29 September 2026",
    "eligibility": "The notice names one absentee from remaining-vacancy scrutiny.",
    "applicationProcess": "No reapplication is invited; verify affected roll number in the official document.",
    "examinationDetails": "Written and driving proficiency marks, preference and scrutiny informed recommendations.",
    "nextSteps": "Do not treat cancellation as a fresh vacancy advertisement.",
    "vacancyDetails": "Advertised | 75\nPreviously recommended | 68\nRemaining shortlist | 7 (LMV 2, HMV 5)"
  }
},
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/20261130943692816.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "Third-phase Stenographer/Personal Assistant recommendation for remaining vacancies is subject to High Court cases WPSS/1162/2026 and WPSS/1239/2026.",
    "notificationDate": "27 November 2026 (posted 30 November)",
    "advertisementNumber": "61/2024; notice 373/2026–27",
    "importantDates": "Original advertisement | 17 September 2024\nFourth-phase typing/shorthand | 21–23 May 2026\nThird-phase scrutiny | 23 October 2026",
    "eligibility": "Qualifying candidates under Advertisement 61/2024 are covered; recommendation subject to stated court proceedings.",
    "applicationProcess": "No fresh registration; inspect recommendation annexure for your roll number.",
    "examinationDetails": "Written and skill-test merit, scrutiny and department preference determine recommendation.",
    "nextSteps": "Await employing department communication and later court-related updates."
  }
},
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/202612011682249489.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "Scaler physical test candidates facing exam clashes or serious illness may request attendance on the final testing date at their assigned centre, with proof.",
    "notificationDate": "1 December 2026",
    "advertisementNumber": "82/2026; notice 331/2026–27",
    "importantDates": "Advertisement | 15 September 2026\nTests begin | 23 November 2026\nAccommodation notice | 1 December 2026",
    "eligibility": "Exam-clash candidates need competing exam admit card; seriously ill/hospitalized applicants need applicable medical, discharge and fitness certificates.",
    "applicationProcess": "Present proof to the assigned centre nodal officer before final date; attendance is subject to authorization.",
    "examinationDetails": "Limited physical measurement and efficiency test accommodation, not general postponement.",
    "nextSteps": "Confirm the assigned centre's last date and later announcements."
  }
},
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/202611301784057487.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "UKSSSC advertised 186 Group C draftsman, surveyor, cartographer, technical manager and related posts with post-specific criteria.",
    "notificationDate": "30 November 2026",
    "advertisementNumber": "86/2026",
    "importantDates": "Apply | 8 December 2026–7 January 2027\nCorrection | 11–13 January 2027\nTentative written test | 2 May 2027",
    "eligibility": "Forest Surveyor requires a recognized two-year survey diploma or civil engineering diploma. Irrigation draftsman has separate drafting credentials.",
    "applicationProcess": "Apply online; upload both sides of Aadhaar, high-school certificate, relevant reservation and experience documents where required.",
    "examinationDetails": "Offline objective MCQ written examination planned; admit cards online rather than by post.",
    "nextSteps": "Check exact post code, age, fees and qualification clauses in full PDF before submission.",
    "vacancyDetails": "Total | 186\nIrrigation draftsman | 48\nForest surveyor | 31\nPWD cartographer | 29\nRural construction cartographer | 20\nForest cartographer | 17",
    "ageLimit": "Irrigation draftsman 21–42; Forest surveyor 18–42. Other posts and relaxations differ."
  }
},
  "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_for_re-exam_SICPO_2026_27112026.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "SSC cancelled SI Delhi Police/CAPF 2026 Paper I first shift of 26 November due to repeated questions; only attendees of that shift were rescheduled.",
    "notificationDate": "27 November 2026",
    "advertisementNumber": "SSC HQ-EC033/7/2025-EC",
    "importantDates": "Affected shift | 26 November 2026, shift I\nAdmit card/centre | 28 November 2026\nRe-exam | 2 December 2026",
    "eligibility": "Only candidates who attended the affected first shift were eligible.",
    "applicationProcess": "No new registration; use replacement admission certificate from SSC.",
    "examinationDetails": "Replacement Paper I on 2 December, not 2025 Paper II.",
    "nextSteps": "Date has passed; check 2026 Paper I answer-key and result updates."
  }
},
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/202611261020877379.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "Selection recommendations for remaining Stenographer/Personal Assistant posts in 2020 recruitment after second-phase skills and scrutiny.",
    "notificationDate": "26 November 2026",
    "advertisementNumber": "26/2020; notice 366/2026–27",
    "importantDates": "Advertisement | 27 July 2020\nTyping/shorthand | 12–13 September 2026\nProvisional list | 28 September 2026\nScrutiny | 22 October 2026",
    "eligibility": "Second-phase eligible candidates for remaining 45 posts are covered.",
    "applicationProcess": "No new registration; check official annexure and roll number.",
    "examinationDetails": "Written and skill-test scores, document scrutiny and preference informed recommendations.",
    "nextSteps": "Await employing department instructions; distinguish from Advertisement 61/2024.",
    "vacancyDetails": "Remaining posts | 45"
  }
},
  "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Important%20notice%20GD%20Constable%202026_25112026.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "CRPF changed the GD PET/PST centre for Kuki community candidates allotted GC CRPF Langjing, Imphal; not all GD candidates.",
    "notificationDate": "25 November 2026",
    "advertisementNumber": "SSC HQ-C-3007/10/2025-C-3; CRPF A.VI-1/2026-Rectt(SSB)-CT/GD-2026",
    "importantDates": "CBE result | 12 October 2026\nPET/PST begins | 20 November 2026\nReplacement test | 3 December 2026, 6 AM",
    "eligibility": "Applies to male and female candidates of the specified community and centre.",
    "applicationProcess": "Existing downloaded Imphal admit card accepted; no fresh registration.",
    "examinationDetails": "Replacement venue was STC BSF Camp Churachandpur, Manipur.",
    "nextSteps": "Date has passed; retain admission certificate and consult later SSC/CRPF notices."
  }
},
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/202611251036354999.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "UKSSSC advertised 200 uniformed Group C vacancies including Civil Police SI, Intelligence SI, male Platoon Commander, Fire Second Officer and Excise SI.",
    "notificationDate": "25 November 2026",
    "advertisementNumber": "85/2026",
    "importantDates": "Apply | 1–31 December 2026\nCorrection | 4–6 January 2027\nTentative written exam | 18 April 2027",
    "eligibility": "Civil Police/Intelligence SI and Platoon Commander require graduation or recognized equivalent, intermediate for ex-servicemen; other posts have separate requirements.",
    "applicationProcess": "Apply online with both sides of Aadhaar, high-school certificate, applicable reservation and hill-area certificates.",
    "examinationDetails": "Physical standards and efficiency tests followed by written examination; download admit cards online.",
    "nextSteps": "Verify chosen post-specific qualifications, physical standards, fees and age before submitting.",
    "vacancyDetails": "Civil Police SI | 93\nIntelligence SI | 19\nPlatoon Commander | 81\nFire Second Officer | 5\nExcise SI | 2\nTotal | 200",
    "ageLimit": "Platoon Commander 21–35 years; other posts and relaxations have individual clauses."
  }
},
  "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/notice_23112026.pdf": {
  "reviewedOn": "2026-12-23",
  "details": {
    "summary": "SSC announced CHSL 2026 Tier I city, admission certificate and own-scribe entry pass arrangements.",
    "notificationDate": "23 November 2026",
    "advertisementNumber": "SSC HQ-IT018/4/2024-IT (Comp 10517)",
    "importantDates": "Tier I | 3–31 December 2026\nAdmit card | Tentatively 2–3 days before individual exam\nOwn-scribe mapping closes | 28 November 2026, 11 PM",
    "eligibility": "Existing CHSL applicants; own-scribe users must satisfy updated SSC registration and mapping rules.",
    "applicationProcess": "Check exam city in SSC login; download admit card and map valid scribe registration number if applicable.",
    "examinationDetails": "Own-scribe registrations before 5 November 2025 were disposed of; fresh registration uses Aadhaar authentication. See 7 September 2026 instruction notice.",
    "nextSteps": "City slip alone is not admission; verify individual venue/date on the admission certificate."
  }
},
  "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/vacancy_27112026.pdf": {
  "reviewedOn": "2026-12-23",
  "referenceUrl": "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/MTS_2026_updated%20final%20vacancy%20as%20on%2014.12.2026.pdf",
  "details": {
    "summary": "SSC released the final vacancy table for MTS (Non-Technical) and Havaldar (CBIC/CBN) Examination 2025 on 27 November 2026. It was superseded on 14 December 2026: the total decreased from 8,859 to 8,583. Use the revised table, not the original figures, for current allocation reference.",
    "notificationDate": "27 November 2026; updated final vacancies 14 December 2026.",
    "advertisementNumber": "SSC MTS and Havaldar Examination 2025; vacancy statement rather than fresh advertisement.",
    "importantDates": "Original final vacancy table | 27 November 2026\nUpdated final vacancy table | 14 December 2026\nFirst round tentative allocation announcement | 18 December 2026",
    "vacancyDetails": "27 November total (superseded) | 8,859\nRevised MTS age 18–25 | 6,588\nRevised MTS age 18–27 | 977\nRevised Havaldar | 1,018\nRevised total | 8,583",
    "categoryVacancies": "ST | 678\nEWS | 917\nUR | 3,930\nOBC | 2,156\nSC | 902\nTotal | 8,583",
    "eligibility": "The tables split existing MTS 2025 examination vacancies into age groups 18–25 and 18–27 and Havaldar posts. Refer to the original advertisement for eligibility and reservation requirements; horizontal reservation figures are not additional vacancies.",
    "applicationProcess": "No fresh registration is invited by the vacancy statement. Existing candidates should consult SSC allocation and preference notices.",
    "examinationDetails": "The updated PDF revises vacancy totals, not the examination schedule. The separate 18 December first-round tentative allocation notice concerns this examination cycle.",
    "nextSteps": "Check the linked 14 December revised region/state and Havaldar commissionerate tables, and the 18 December allocation notice. Haryana has 25 MTS vacancies in the 18–25 group and Uttarakhand has 70 in that group."
  }
},
}
