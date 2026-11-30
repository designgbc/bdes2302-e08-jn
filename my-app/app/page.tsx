export const instant = false;

import { createClient } from '@/utils/supabase/server'
import { Button } from "@/components/ui/button"

import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const { data: images, error } = await supabase
    .from('images')
    .select('id, name, url')

  if (error) {
    console.error('Failed to load images from Supabase:', error)
    return <p role="alert">Could not load images. Check the server logs and Supabase table permissions.</p>
  }

  if (!images?.length) {
    return <p>No images found. Check that the images table has rows and allows SELECT access.</p>
  }

  return (
    <div className="mx-auto max-w-7xl space-y-4 p-4">
      <div className="grid grid-cols-4 gap-4 border-b px-2 py-3 text-sm font-medium">
        <div>Name</div>
        <div className="text-center">Image</div>
        <div>ID</div>
        <div className="text-center">Action</div>
      </div>
      {images.map((image) => (
        <div
          key={image.id}
          className="grid grid-cols-4 items-center gap-4 border-b px-2 py-3"
        >
          <div className="min-w-0 break-words font-medium">{image.name}</div>
          <div>
            {image.url ? (
              <img
                className="mx-auto h-30 w-30 object-cover"
                src={image.url}
                alt={image.name}
              />
            ) : (
              <span>No image</span>
            )}
          </div>
          <div className="min-w-0 break-all">{image.id}</div>
          <div className="text-center">
            <Button
              render={<a href={`/profile/${encodeURIComponent(image.id)}`} />}
              variant="outline"
              className="border-orange-500 bg-orange-500 text-white hover:border-orange-600 hover:bg-orange-600 hover:text-white"
            >
              View Profile
            </Button>
          </div>
        </div>
      ))}
      <div className="pt-2 text-center text-sm text-muted-foreground">
        A list of images and their authors.
      </div>
    </div>
  )
}