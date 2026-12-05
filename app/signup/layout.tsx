import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Create an account | CET TEST",
  description: "Create a CET TEST account to save your practice progress and access your study dashboard.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://cettest.site/signup" },
  openGraph: {
    title: "Create an account | CET TEST",
    description: "Save your practice progress and access your CET TEST study dashboard.",
    url: "https://cettest.site/signup",
    type: "website",
  },
}

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
