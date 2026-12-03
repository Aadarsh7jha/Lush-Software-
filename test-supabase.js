import { createClient } from '@supabase/supabase-js'
import fs from 'fs'

const envPath = '.env'
let url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL
let key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!url || !key) {
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf-8')
    content.split('\n').forEach(line => {
      if (line.startsWith('NEXT_PUBLIC_SUPABASE_URL=')) url = line.split('=')[1].trim()
      if (line.startsWith('VITE_SUPABASE_URL=')) url = line.split('=')[1].trim()
      if (line.startsWith('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=')) key = line.split('=')[1].trim()
      if (line.startsWith('VITE_SUPABASE_ANON_KEY=')) key = line.split('=')[1].trim()
      if (line.startsWith('NEXT_PUBLIC_SUPABASE_ANON_KEY=')) key = line.split('=')[1].trim()
    })
  }
}

if (!url || !key) {
  console.error("Missing Supabase URL or Key in .env")
  process.exit(1)
}

const supabase = createClient(url, key)

async function test() {
  console.log("Connecting to Supabase at", url)
  
  const payload = {
    title: "Test Post",
    slug: "test-post-12345",
    excerpt: "This is a test excerpt.",
    content: "<h1>Test Content</h1>",
    cover_image: "https://example.com/image.jpg",
    tags: ["test"],
    read_time: "5 min",
    status: "draft",
    author: "Test Author",
    meta_title: "Test Meta Title",
    meta_description: "Test Meta Description"
  }

  const { data, error } = await supabase.from('posts').insert(payload).select().single()

  if (error) {
    console.error("SUPABASE ERROR:")
    console.error(error)
  } else {
    console.log("SUCCESS!")
    console.log(data)
  }
}

test()
