import { redirect } from 'next/navigation'
import { CategoryPage, metadataFor } from './category-page'
import { keys, type TabKey } from './category-seo'
export const dynamic = 'force-dynamic'
export const metadata = metadataFor()
export default async function Page({searchParams}: {searchParams: Promise<{category?: string | string[]}>}) {
 const value=(await searchParams).category
 if(typeof value==='string') {
 const aliases: Record<string,TabKey>={hssc:'haryana',uksssc:'uttarakhand',rrb:'railway',banking:'bank',ibps:'bank',sbi:'bank',rbi:'bank'}
 const normalized=value.toLowerCase().trim()
 const key=Object.hasOwn(aliases,normalized)?aliases[normalized]:normalized
 if(keys.includes(key as TabKey)) redirect(`/mock-test/${key}`)
 }
 return <CategoryPage/>
}
