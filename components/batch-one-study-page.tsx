import Score from "@/components/batch-one-score"
import Link from "next/link"
import Navbar from "@/components/footer-link-navbar"
import Footer from "@/components/footer-link-footer"
import Guide from "@/components/batch-one-search-guide"
import { batchOneSearch } from "@/lib/batch-one-search"
import { canonicalUrl, jsonLd, WEBSITE_ID } from "@/lib/seo-metadata"
import districts from "@/lib/haryana-census-districts.json"

function DistrictTable() {
  return (
    <section>
      <h2 id="districts" className="mb-3 text-xl font-bold">Census 2011 · <span lang="hi">जनगणना 2011</span></h2>
      <div role="region" aria-labelledby="districts" tabIndex={0} className="overflow-x-auto rounded-xl border">
        <table className="w-full text-left tabular-nums">
          <caption className="p-3 text-left">Haryana district boundaries in 2011 · <span lang="hi">2011 की जिला सीमाएँ</span></caption>
          <thead className="bg-muted"><tr>
            {["District|जिला", "Area (km²)|क्षेत्रफल", "Population|जनसंख्या", "Sex ratio|लिंगानुपात"].map(label => (
              <th className="p-3" scope="col" key={label}>{label.split("|")[0]}<br/><span lang="hi">{label.split("|")[1]}</span></th>
            ))}
          </tr></thead>
          <tbody>{districts.map(([name, area, population, ratio, hindi]) => (
            <tr key={name} className="border-t">
              <th className="p-3 font-medium" scope="row">{name} <span lang="hi">{hindi}</span></th>
              <td className="p-3">{area}</td><td className="p-3">{population}</td><td className="p-3">{ratio}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  )
}

export default function StudyPage({ path }: { path: string }) {
  const item = batchOneSearch[path]
  const parent = path.startsWith("/haryana-gk/") ? "/haryana-gk" : "/exams"
  const crumbs = [["Home", "/"], [parent === "/exams" ? "Exams" : "Haryana GK", parent], [item.title, path]]
  const url = canonicalUrl(path)
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": url + "#webpage", url, name: item.title,
        description: item.description, inLanguage: ["en-IN", "hi-IN"],
        isPartOf: { "@id": WEBSITE_ID }, breadcrumb: { "@id": url + "#breadcrumb" } },
      { "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
        itemListElement: crumbs.map(([name, href], index) => ({
          "@type": "ListItem", position: index + 1, name, item: canonicalUrl(href)
        })) }
    ]
  }
  return (
    <>
      <a href="#study" className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:z-[60] focus:bg-background focus:p-4">Skip to study guide</a>
      <Navbar />
      <main id="study" tabIndex={-1} className="min-w-0 scroll-mt-24 pt-16 pb-10">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
        <header className="border-b bg-primary/5">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <nav aria-label="Breadcrumb"><ol className="flex flex-wrap gap-3 text-sm">
              {crumbs.map(([name, href]) => <li key={href}>{href === path
                ? <span aria-current="page">{name}</span>
                : <Link className="underline" href={href}>{name}</Link>}</li>)}
            </ol></nav>
            <h1 className="my-5 max-w-4xl text-3xl font-bold tracking-tight sm:text-4xl">{item.title}</h1>
            <p className="max-w-3xl leading-7">{item.description}</p>
            <div className="mt-5 flex flex-wrap gap-4">
              <a className="rounded-lg bg-primary px-4 py-3 text-primary-foreground" href="#sources">Read source documents</a>
              <Link className="py-3 underline" href={item.links[0].href}>{item.links[0].label}</Link>
            </div>
          </div>
        </header>
        <Guide path={path}><Score key={path} path={path} />{path === "/haryana-gk/district-profile" && <DistrictTable />}</Guide>
      </main>
      <Footer />
    </>
  )
}
