"use client"

import { useState, useEffect, use } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ArrowLeft,
  Save,
  Eye,
  Loader2,
  Upload,
  X,
  Search,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"
import { EXTRACTION_MANUAL, EXTRACTION_PENDING, EXTRACTION_READY, MAX_EDITORIAL_UPLOAD_BYTES, removeExtractionReviewNotes } from "@/lib/exam-alert-extraction-status"
import { editorialState } from "@/lib/exam-alert-editorial-workbench"
import { officialNoticeUrl, REVIEW_TAG } from "@/lib/exam-alert-editorial"
import { noticeTemplate } from "@/lib/exam-alert-details"
import { BlogEditor } from "@/components/admin/blog-editor"

const CATEGORIES = [
  "Exam Alert",
  "CET",
  "Current Affairs",
  "Study Tips",
  "Exam Guide",
  "Mathematics",
  "English",
  "Reasoning",
  "General Knowledge",
  "Haryana GK",
  "SSC",
  "Railway",
]

interface FormErrors {
  title?: string
  slug?: string
  description?: string
}

export default function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [errors, setErrors] = useState<FormErrors>({})

  // Form state
  const [title, setTitle] = useState("")
  const [slug, setSlug] = useState("")
  const [focusKeyword, setFocusKeyword] = useState("")
  const [metaTitle, setMetaTitle] = useState("")
  const [metaDescription, setMetaDescription] = useState("")
  const [category, setCategory] = useState("")
  const [tags, setTags] = useState("")
  const [featuredImage, setFeaturedImage] = useState<File | null>(null)
  const [featuredImagePreview, setFeaturedImagePreview] = useState<string | null>(null)
  const [description, setDescription] = useState("")
  const [editorVersion, setEditorVersion] = useState(0)
  const [status, setStatus] = useState("draft")
  const [original, setOriginal] = useState<{ state: ReturnType<typeof editorialState>; updatedAt: string; source: string | null } | null>(null)
  const [generating, setGenerating] = useState(false)
  const [editorialPdf, setEditorialPdf] = useState<File | null>(null)
  const [candidate, setCandidate] = useState<string | null>(null)
  const [editorialError, setEditorialError] = useState("")
  const [appliedDraft, setAppliedDraft] = useState(false)

  async function generateEditorialDraft(useUpload = false) {
    if (!original || original.state !== "pdf" || generating || loading || officialNoticeUrl(featuredImagePreview) !== original.source) return
    if (useUpload && (!editorialPdf || editorialPdf.size > MAX_EDITORIAL_UPLOAD_BYTES)) {
      setEditorialError("Choose an official PDF of at most 3 MB.")
      return
    }
    if (!window.confirm((useUpload ? "Confirm that the selected file is the exact PDF downloaded from the official URL for this notice. " : "Open and inspect the original PDF first. ") + "Confirm it contains no candidate names, roll numbers or other personal records and may be sent to the configured AI provider. Generate a temporary draft?")) return
    setGenerating(true)
    setEditorialError("")
    setCandidate(null)
    try {
      const payload = { id, expectedUpdatedAt: original.updatedAt, confirmSourceReviewed: true }
      let options: RequestInit = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }
      if (useUpload && editorialPdf) {
        const form = new FormData()
        form.set("id", id)
        form.set("expectedUpdatedAt", original.updatedAt)
        form.set("confirmSourceReviewed", "true")
        form.set("confirmOfficialCopy", "true")
        form.set("pdf", editorialPdf)
        options = { method: "POST", body: form }
      }
      const res = await fetch("/api/exam-alerts/editorial", options)
      const data = await res.json()
      if (!res.ok || typeof data.description !== "string" || data.updatedAt !== original.updatedAt) throw new Error(data.error || "Unable to generate draft")
      setCandidate(data.description)
    } catch (e) {
      setEditorialError(e instanceof Error ? e.message : "Unable to generate draft")
    } finally { setGenerating(false) }
  }

  // Fetch blog data
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(`/api/blogs/${id}`)
        if (response.ok) {
          const data = await response.json()
          const blog = data.blog

          setTitle(blog.title || "")
          setSlug(blog.slug || "")
          setFocusKeyword(blog.focus_keyword || "")
          setMetaTitle(blog.meta_title || "")
          setMetaDescription(blog.meta_description || "")
          setCategory(blog.category || "")
          setTags(blog.tags?.join(", ") || "")
          setFeaturedImagePreview(blog.featured_image_url || null)
          setDescription(blog.description || "")
          setStatus(blog.status || "draft")
          setOriginal({ state: editorialState(blog), updatedAt: blog.updated_at, source: officialNoticeUrl(blog.featured_image_url) })
        }
      } catch (error) {
        console.error("Error fetching blog:", error)
      } finally {
        setFetching(false)
      }
    }

    fetchBlog()
  }, [id])

  // Handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFeaturedImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setFeaturedImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setFeaturedImage(null)
    setFeaturedImagePreview(null)
  }

  // Validation
  const validate = (): boolean => {
    const newErrors: FormErrors = {}

    if (!title.trim()) {
      newErrors.title = "Title is required"
    }

    if (!slug.trim()) {
      newErrors.slug = "Slug is required"
    } else if (!/^[a-z0-9-]+$/.test(slug)) {
      newErrors.slug = "Slug can only contain lowercase letters, numbers, and hyphens"
    }

    if (!description.trim() || description === "<p></p>") {
      newErrors.description = "Description/Content is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (generating || loading) return
    if (appliedDraft && (status !== "publish" || category !== "Exam Alert" || officialNoticeUrl(featuredImagePreview) !== original?.source || !tagList.includes(REVIEW_TAG))) {
      setErrors({ description: "Keep this alert published with the original source and mark the verified draft editorially reviewed before saving." })
      return
    }
    if (!validate()) return

    setLoading(true)

    try {
      let featuredImageUrl = featuredImagePreview

      // Upload new image if present
      if (featuredImage && category !== "Exam Alert") {
        const formData = new FormData()
        formData.append("file", featuredImage)

        const uploadResponse = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        })

        if (uploadResponse.ok) {
          const uploadData = await uploadResponse.json()
          featuredImageUrl = uploadData.url
        }
      }

      // Update blog post
      const response = await fetch(`/api/blogs/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          slug,
          description,
          status,
          meta_title: metaTitle || title,
          meta_description: metaDescription,
          focus_keyword: focusKeyword,
          tags: tags.split(",").map(t => t.trim()).filter(Boolean),
          category,
          featured_image_url: featuredImageUrl,
          ...((original?.state === "pdf" || original?.state === "manual") && status === "publish" && category === "Exam Alert" && original.updatedAt ? { expected_updated_at: original.updatedAt } : {}),
        }),
      })

      if (response.ok) {
        router.push("/admin/blog")
      } else {
        const data = await response.json()
        if (data.error === "Slug already exists") {
          setErrors({ slug: "This slug is already in use" })
        } else {
          setErrors({ description: data.error || "Unable to save post" })
        }
      }
    } catch (error) {
      console.error("Error updating blog:", error)
    } finally {
      setLoading(false)
    }
  }

  // SEO Analysis
  const getSEOScore = () => {
    let score = 0
    const checks = []

    if (title.length >= 30 && title.length <= 60) {
      score += 20
      checks.push({ text: "Title length is optimal (30-60 chars)", passed: true })
    } else {
      checks.push({ text: "Title should be 30-60 characters", passed: false })
    }

    if (metaDescription.length >= 120 && metaDescription.length <= 160) {
      score += 20
      checks.push({ text: "Meta description length is optimal (120-160 chars)", passed: true })
    } else {
      checks.push({ text: "Meta description should be 120-160 characters", passed: false })
    }

    if (focusKeyword && title.toLowerCase().includes(focusKeyword.toLowerCase())) {
      score += 20
      checks.push({ text: "Focus keyword found in title", passed: true })
    } else if (focusKeyword) {
      checks.push({ text: "Add focus keyword to title", passed: false })
    }

    if (focusKeyword && metaDescription.toLowerCase().includes(focusKeyword.toLowerCase())) {
      score += 20
      checks.push({ text: "Focus keyword found in meta description", passed: true })
    } else if (focusKeyword) {
      checks.push({ text: "Add focus keyword to meta description", passed: false })
    }

    if (featuredImagePreview) {
      score += 20
      checks.push({ text: "Featured image added", passed: true })
    } else {
      checks.push({ text: "Add a featured image", passed: false })
    }

    return { score, checks }
  }

  const seoAnalysis = getSEOScore()
  const tagList = tags.split(",").map(tag => tag.trim()).filter(Boolean)
  const isExtractedDraft = tagList.includes(EXTRACTION_READY)
  const isManualDraft = tagList.includes(EXTRACTION_MANUAL)
  const isQueuedDraft = tagList.includes(EXTRACTION_PENDING)
  function markReviewed() {
    if (!window.confirm("Have you checked every section and official link against the original PDF, and corrected missing or inaccurate facts? Internal PDF review notes will be removed.")) return
    setTags([...tagList.filter(tag => ![EXTRACTION_READY, EXTRACTION_MANUAL, EXTRACTION_PENDING, "Editorially reviewed"].includes(tag)), "Editorially reviewed"].join(", "))
    const cleaned = removeExtractionReviewNotes(description)
    if (cleaned !== description) {
      setDescription(cleaned)
      setEditorVersion(v => v + 1)
    }
    // Review state is not persisted until the administrator saves the form.
  }

  if (fetching) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.push("/admin/blog")} className="cursor-pointer">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Edit Blog Post</h1>
            <p className="text-muted-foreground mt-1">Update your blog article</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="publish">Published</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={handleSubmit} disabled={loading || generating} className="cursor-pointer">
            {loading ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Save className="w-4 h-4 mr-2" />
            )}
            Save Changes
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content - Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info */}
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>Update the main details for your blog post</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">
                    Title <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter blog post title"
                    className={errors.title ? "border-destructive" : ""}
                  />
                  {errors.title && (
                    <p className="text-sm text-destructive">{errors.title}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="slug">
                    Slug <span className="text-destructive">*</span>
                  </Label>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground text-sm">{category === "Exam Alert" ? "/exam-alerts/" : "/blog/"}</span>
                    <Input
                      id="slug"
                      value={slug}
                      onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
                      placeholder="blog-post-url"
                      className={errors.slug ? "border-destructive" : ""}
                    />
                  </div>
                  {errors.slug && (
                    <p className="text-sm text-destructive">{errors.slug}</p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORIES.map((cat) => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tags">Tags</Label>
                    <Input
                      id="tags"
                      value={tags}
                      onChange={(e) => setTags(e.target.value)}
                      placeholder="tag1, tag2, tag3"
                    />
                    <p className="text-xs text-muted-foreground">Separate tags with commas. For exam alerts, add Editorially reviewed only after checking the original notice and writing an original summary.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Featured Image */}
            <Card>
              <CardHeader>
                <CardTitle>{category === "Exam Alert" ? "Official source URL" : "Featured Image"}</CardTitle>
                <CardDescription>{category === "Exam Alert" ? "Paste the exact government notification or supported official portal link." : "Upload a cover image for your blog post"}</CardDescription>
              </CardHeader>
              <CardContent>
                {category === "Exam Alert" ? (
                  <Input aria-label="Official source URL" type="url" value={featuredImagePreview ?? ""} placeholder="https://..." onChange={e => { setFeaturedImage(null); setFeaturedImagePreview(e.target.value) }} />
                ) : featuredImagePreview ? (
                  <div className="relative">
                    <img
                      src={featuredImagePreview}
                      alt="Featured preview"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2 cursor-pointer"
                      onClick={removeImage}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                    <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                    <span className="text-sm text-muted-foreground">Click to upload image</span>
                    <span className="text-xs text-muted-foreground mt-1">PNG, JPG, WebP up to 5MB</span>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                  </label>
                )}
              </CardContent>
            </Card>

            {/* Content Editor */}
            <Card>
              <CardHeader>
                <CardTitle>
                  Content <span className="text-destructive">*</span>
                </CardTitle>
                <CardDescription>Write your blog post content using the rich text editor</CardDescription>
              </CardHeader>
              <CardContent>
                {category === "Exam Alert" && (
                  <div className="mb-4 rounded-lg border p-3 text-sm">
                    <p>Check the exact official notice. Fill the eight required headings, using “Not applicable” with a reason when a field does not apply. The extra fee, age, vacancy, selection and official links headings are optional: leave their placeholders or remove them if not applicable. For tables, enter one “Label | Value” per line; for additional official links, use “Link name | https://official-url” per line. Avoid guessing dates or eligibility. Add the Editorially reviewed tag only after checking.</p>
                    {(status === "draft" || (status === "publish" && isExtractedDraft)) && (isExtractedDraft || isManualDraft || isQueuedDraft) && <div className="mt-3 space-y-2 rounded-md bg-muted p-3">
                      <p className="font-semibold">{isExtractedDraft ? "AI draft — review required" : isManualDraft ? "PDF needs manual review" : "PDF extraction queued"}</p>
                      {featuredImagePreview && /^https:\/\//.test(featuredImagePreview) && <a href={featuredImagePreview} target="_blank" rel="noopener noreferrer" className="block text-primary underline">Open original official source</a>}
                      {isExtractedDraft && <p>Compare each section with the PDF page references at the end of this draft. Correct all information before marking reviewed; the internal notes will be removed.</p>}
                      {isManualDraft && description === noticeTemplate && <Button type="button" variant="outline" size="sm" onClick={() => setTags([...tagList.filter(tag => tag !== EXTRACTION_MANUAL && tag !== EXTRACTION_PENDING), EXTRACTION_PENDING].join(", "))}>Requeue PDF extraction (save to apply)</Button>}
                      <Button type="button" variant="outline" size="sm" onClick={markReviewed}>Mark editorially reviewed</Button>
                    </div>}
                    {original && original.state !== "not-applicable" && original.state !== "reviewed" && <div className="mt-3 space-y-3 rounded-md border p-3">
                      <p className="font-semibold">Published notice — editorial review</p>
                      <p>The current public page remains live until you save verified changes. Keep its status Published.</p>
                      {original.source && <a href={original.source} target="_blank" rel="noopener noreferrer" className="block text-primary underline">Open original official source</a>}
                      {original.state === "pdf" && !appliedDraft && <Button type="button" variant="outline" disabled={generating || loading || !original.updatedAt || officialNoticeUrl(featuredImagePreview) !== original.source} onClick={() => generateEditorialDraft()}>{generating ? "Generating draft…" : "Generate PDF review draft"}</Button>}
                      {original.state === "pdf" && !appliedDraft && <div className="space-y-2 rounded-md border p-3">
                        <p className="font-medium">If official PDF retrieval fails</p>
                        <p>Download the exact PDF from the official source above, inspect it and select it here (maximum 3 MB). The file is used temporarily for AI extraction, not stored as a website upload.</p>
                        <Label htmlFor="editorial-pdf">Official PDF copy</Label>
                        <Input id="editorial-pdf" type="file" accept="application/pdf,.pdf" disabled={generating || loading} onChange={e => {
                          const file = e.target.files?.[0] ?? null
                          if (file && file.size > MAX_EDITORIAL_UPLOAD_BYTES) {
                            setEditorialError("Choose a PDF of at most 3 MB.")
                            setEditorialPdf(null)
                            e.target.value = ""
                          } else { setEditorialPdf(file); setEditorialError("") }
                        }} />
                        <Button type="button" variant="outline" disabled={!editorialPdf || generating || loading || !original.updatedAt || officialNoticeUrl(featuredImagePreview) !== original.source} onClick={() => generateEditorialDraft(true)}>Generate from uploaded PDF</Button>
                      </div>}
                      {original.state === "manual" && <p>Review manually; this notice is not eligible for AI extraction.</p>}
                      {editorialError && <p role="alert" className="text-destructive">{editorialError}</p>}
                      {candidate && <div className="space-y-2">
                        <p>Draft ready. Applying it replaces only the current editor text, not the live page.</p>
                        <Button type="button" disabled={loading || generating || status !== "publish" || officialNoticeUrl(featuredImagePreview) !== original.source} onClick={() => {
                          if (!window.confirm("Replace the current editor text (including unsaved edits) with the AI draft? Verify all facts before saving.")) return
                          setDescription(candidate)
                          setEditorVersion(v => v + 1)
                          setTags([...tagList.filter(tag => ![EXTRACTION_READY, EXTRACTION_PENDING, EXTRACTION_MANUAL, REVIEW_TAG].includes(tag)), EXTRACTION_READY].join(", "))
                          setAppliedDraft(true)
                          setCandidate(null)
                        }}>Use draft in editor</Button>
                        <Button type="button" variant="ghost" onClick={() => setCandidate(null)}>Discard draft</Button>
                      </div>}
                      {!isExtractedDraft && <Button type="button" variant="outline" size="sm" onClick={markReviewed}>Mark editorially reviewed</Button>}
                    </div>}
                    <Button type="button" variant="outline" className="mt-3" onClick={() => {
                      if (!description.trim() || window.confirm("Replace the current text with the notification template?")) {
                        setDescription(noticeTemplate)
                        setEditorVersion(v => v + 1)
                      }
                    }}>Insert notification template</Button>
                  </div>
                )}
                <BlogEditor
                  key={editorVersion}
                  content={description}
                  onChange={setDescription}
                  placeholder="Start writing your blog post..."
                />
                {errors.description && (
                  <p className="text-sm text-destructive mt-2">{errors.description}</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Right Column */}
          <div className="space-y-6">
            {/* SEO Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  SEO Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="focusKeyword">Focus Keyword</Label>
                  <Input
                    id="focusKeyword"
                    value={focusKeyword}
                    onChange={(e) => setFocusKeyword(e.target.value)}
                    placeholder="Enter focus keyword"
                  />
                  <p className="text-xs text-muted-foreground">
                    The main keyword you want to rank for
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="metaTitle">
                    Meta Title
                    <span className="text-muted-foreground ml-2">
                      ({metaTitle.length}/60)
                    </span>
                  </Label>
                  <Input
                    id="metaTitle"
                    value={metaTitle}
                    onChange={(e) => setMetaTitle(e.target.value.slice(0, 60))}
                    placeholder="SEO title (defaults to post title)"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="metaDescription">
                    Meta Description
                    <span className="text-muted-foreground ml-2">
                      ({metaDescription.length}/160)
                    </span>
                  </Label>
                  <Textarea
                    id="metaDescription"
                    value={metaDescription}
                    onChange={(e) => setMetaDescription(e.target.value.slice(0, 160))}
                    placeholder="Brief description for search engines"
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Google Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  Google Preview
                </CardTitle>
                <CardDescription>How your post will appear in search results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="p-4 bg-muted/50 rounded-lg space-y-1">
                  <p className="text-primary text-sm truncate">
                    cettest.site/{category === "Exam Alert" ? "exam-alerts" : "blog"}/{slug || "your-post-slug"}
                  </p>
                  <h4 className="text-foreground font-medium truncate">
                    {metaTitle || title || "Your Blog Post Title"}
                  </h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {metaDescription || "Add a meta description to see how it will appear in Google search results..."}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* SEO Score */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4" />
                  SEO Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold ${seoAnalysis.score >= 80 ? "bg-accent/20 text-accent" :
                      seoAnalysis.score >= 50 ? "bg-yellow-500/20 text-yellow-600" :
                        "bg-destructive/20 text-destructive"
                    }`}>
                    {seoAnalysis.score}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      {seoAnalysis.score >= 80 ? "Great!" :
                        seoAnalysis.score >= 50 ? "Good" : "Needs Work"}
                    </p>
                    <p className="text-xs text-muted-foreground">SEO Score</p>
                  </div>
                </div>

                <div className="space-y-2">
                  {seoAnalysis.checks.map((check, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      {check.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                      )}
                      <span className={check.passed ? "text-foreground" : "text-muted-foreground"}>
                        {check.text}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  )
}
