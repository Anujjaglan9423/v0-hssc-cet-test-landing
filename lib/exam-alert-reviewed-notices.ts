import type { NoticeDetails } from "./exam-alert-details"

// Source-specific editorial notes. Exact URL matching prevents accidentally
// attaching old facts to a different recruitment or corrigendum.
const uk = "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/"
export const reviewedNotices: Record<string, { details: NoticeDetails; reviewedOn: string; referenceUrl?: string }> = {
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
}
