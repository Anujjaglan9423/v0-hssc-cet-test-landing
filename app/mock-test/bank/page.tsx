import { CategoryPage, metadataFor } from '../category-page'
export const dynamic = 'force-dynamic'
export const metadata = metadataFor('bank')
export default function Page() { return <CategoryPage category="bank"/> }
