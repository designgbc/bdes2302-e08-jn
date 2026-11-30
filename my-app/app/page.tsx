export const instant = false;

import { createClient } from '@/utils/supabase/server'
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
    <ul className="text-center space-y-5 py-5">
      {images?.map((image) => (
        <li key={image.id}>
          <h1 className="font-bold mb-3">{image.name}</h1>
          {image.url ? (
            <img className="h-30 w-30 object-cover mx-auto" src={image.url} alt={image.name} />
          ) : (
            <p role="alert">No image URL is set for {image.name}.</p>
          )}
        </li>
      ))}
    </ul>
  )
}