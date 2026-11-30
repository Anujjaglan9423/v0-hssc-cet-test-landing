import { CategoryPage, metadataFor } from '../category-page'
export const dynamic = 'force-dynamic'
export const metadata = metadataFor('ssc')
export default function Page() { return <CategoryPage category="ssc"/> }
