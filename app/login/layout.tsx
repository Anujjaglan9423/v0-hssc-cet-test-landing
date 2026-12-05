import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sign in | CET TEST",
  description: "Sign in to access your CET TEST study dashboard and saved practice progress.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://cettest.site/login" },
  openGraph: {
    title: "Sign in | CET TEST",
    description: "Access your CET TEST study dashboard and saved practice progress.",
    url: "https://cettest.site/login",
    type: "website",
  },
}

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
