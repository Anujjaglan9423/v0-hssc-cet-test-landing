/** Display corrections only: leave stored titles, IDs, filenames and PDFs intact. */
export function paperDisplayTitle(value: string): string {
  return value.replace(/\bairthmatic\b/gi, "Arithmetic")
}

export function paperSearchText(value: string | number | null | undefined): string {
  return paperDisplayTitle(String(value ?? "")).toLocaleLowerCase()
}

export function paperYearLabel(paper: { paper_type: string; exam_year: number }): string {
  return paper.paper_type === "full" ? String(paper.exam_year) : `Listed year: ${paper.exam_year}`
}
