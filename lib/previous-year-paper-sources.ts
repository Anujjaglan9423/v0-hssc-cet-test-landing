import { paperDisplayTitle, paperYearLabel } from "./previous-year-paper-labels"

export const officialPaperSources = {
  hssc: { label: "HSSC official public notices", url: "https://www.hssc.gov.in/index.php/publicNotice" },
  uksssc: { label: "UKSSSC official answer keys", url: "https://sssc.uk.gov.in/answer-keys-online-objection/" },
  ukssscPapers: { label: "UKSSSC old question papers archive", url: "https://sssc.uk.gov.in/document-category/old-question-papers/" },
} as const

export function officialSourceForExam(exam: string) {
  if (/hssc|haryana/i.test(exam)) return officialPaperSources.hssc
  if (/uksssc|uttarakhand|uttrakhand/i.test(exam)) return officialPaperSources.uksssc
  return null
}

export function paperCorrectionMailto(paper: { title: string; exam_name: string; paper_type: string; exam_year: number }) {
  const title = paperDisplayTitle(paper.title)
  const subject = `PYQ correction: ${title}`
  const body = [
    `Paper: ${title}`,
    `Exam: ${paper.exam_name}`,
    paperYearLabel(paper),
    "Page: https://cettest.site/previous-year-papers",
    "",
    "PDF page / question number:",
    "Original exam, date, shift and set (if known):",
    "Answer shown in PDF:",
    "Proposed correction and explanation:",
    "Official source / final answer key URL (if available):",
  ].join("\n")
  return `mailto:cettest.education@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
