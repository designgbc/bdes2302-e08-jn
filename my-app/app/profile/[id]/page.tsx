import { Suspense } from "react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/utils/supabase/server"
import { cookies } from "next/headers"
import Link from "next/link"
import { notFound } from "next/navigation"

export const instant = false

export default function ImageProfilePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  return (
    <Suspense fallback={<p className="p-4">Loading profile...</p>}>
      <ImageProfile params={params} />
    </Suspense>
  )
}

async function ImageProfile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const { data: image, error } = await supabase
    .from("images")
    .select("id, name, url")
    .eq("id", id)
    .maybeSingle()

  if (error) {
    console.error("Failed to load image profile from Supabase:", error)
    return <p role="alert">Could not load this image profile. Check the server logs and Supabase table permissions.</p>
  }

  if (!image) {
    notFound()
  }

  return (
    <div className="mx-auto w-full p-4 md:w-3xl">
      <h1 className="mb-2 font-bold">{image.name}</h1>
      {image.url ? (
        <img
          className="h-auto w-1/2 mx-auto"
          src={image.url}
          alt={image.name}
        />
      ) : (
        <p role="alert">No image URL is set for {image.name}.</p>
      )}
      <p className="mt-2">Hello world</p>
      <div className="mt-4 flex justify-end">
        <Button
          render={<Link href="/" />}
          variant="outline"
          className="border-orange-500 bg-orange-500 text-white hover:border-orange-600 hover:bg-orange-600 hover:text-white"
        >
          Go back to homepage
        </Button>
      </div>
    </div>
  )
}
