import StudyPage from "@/components/batch-one-study-page"
import { pageMetadata } from "@/lib/seo-metadata"
import { batchOneSearch } from "@/lib/batch-one-search"

const path = "/haryana-police-constable-syllabus"
const { title, description } = batchOneSearch[path]
export const metadata = pageMetadata(title, description, path)

export default function Page() {
  return <StudyPage path={path} />
}
