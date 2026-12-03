import { supabase, isSupabaseConfigured } from './supabase'

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage: string
  tags: string[]
  readTime: string
  status: 'draft' | 'published'
  createdAt: string
  updatedAt: string
  author: string
  metaTitle?: string
  metaDescription?: string
  focusKeyword?: string
  canonicalUrl?: string
  robotsIndex?: boolean
  robotsFollow?: boolean
  ogImage?: string
  twitterImage?: string
  categories?: string[]
}

function checkSupabase() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured. Please add your credentials to the .env file.')
  }
}

export async function getBlogPosts(includeDrafts = false): Promise<BlogPost[]> {
  checkSupabase()

  let query = supabase!.from('posts').select('*')
  
  if (!includeDrafts) {
    query = query.eq('status', 'published')
  }
  
  // Order by created_at descending
  query = query.order('created_at', { ascending: false })
  
  const { data, error } = await query
  
  if (error) throw new Error(error.message)
  
  if (data) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return data.map((item: any) => ({
      id: item.id || '',
      title: item.title || '',
      slug: item.slug || '',
      excerpt: item.excerpt || '',
      content: item.content || '',
      coverImage: item.cover_image || '',
      tags: Array.isArray(item.tags) ? item.tags : [],
      readTime: item.read_time || '',
      status: item.status || 'draft',
      createdAt: item.created_at || new Date().toISOString(),
      updatedAt: item.updated_at || new Date().toISOString(),
      author: item.author || '',
      metaTitle: item.meta_title || '',
      metaDescription: item.meta_description || '',
      focusKeyword: item.focus_keyword || '',
      canonicalUrl: item.canonical_url || '',
      robotsIndex: item.robots_index ?? true,
      robotsFollow: item.robots_follow ?? true,
      ogImage: item.og_image || '',
      twitterImage: item.twitter_image || '',
      categories: Array.isArray(item.categories) ? item.categories : []
    }))
  }
  
  return []
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  checkSupabase()

  const { data, error } = await supabase!
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .maybeSingle()
    
  if (error) throw new Error(error.message)
  
  if (data) {
    return {
      id: data.id || '',
      title: data.title || '',
      slug: data.slug || '',
      excerpt: data.excerpt || '',
      content: data.content || '',
      coverImage: data.cover_image || '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      readTime: data.read_time || '',
      status: data.status || 'draft',
      createdAt: data.created_at || new Date().toISOString(),
      updatedAt: data.updated_at || new Date().toISOString(),
      author: data.author || '',
      metaTitle: data.meta_title || '',
      metaDescription: data.meta_description || '',
      focusKeyword: data.focus_keyword || '',
      canonicalUrl: data.canonical_url || '',
      robotsIndex: data.robots_index ?? true,
      robotsFollow: data.robots_follow ?? true,
      ogImage: data.og_image || '',
      twitterImage: data.twitter_image || '',
      categories: Array.isArray(data.categories) ? data.categories : []
    }
  }

  return null
}

export async function createBlogPost(post: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>): Promise<BlogPost> {
  checkSupabase()

  const dbPayload = {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    cover_image: post.coverImage,
    tags: post.tags,
    read_time: post.readTime,
    status: post.status,
    author: post.author,
    meta_title: post.metaTitle || null,
    meta_description: post.metaDescription || null,
    focus_keyword: post.focusKeyword || null,
    canonical_url: post.canonicalUrl || null,
    robots_index: post.robotsIndex ?? true,
    robots_follow: post.robotsFollow ?? true,
    og_image: post.ogImage || null,
    twitter_image: post.twitterImage || null,
    categories: post.categories || []
  }
  
  const { data, error } = await supabase!
    .from('posts')
    .insert(dbPayload)
    .select()
    .single()
    
  if (error) throw new Error(error.message)
  
  if (data) {
    return {
      id: data.id || '',
      title: data.title || '',
      slug: data.slug || '',
      excerpt: data.excerpt || '',
      content: data.content || '',
      coverImage: data.cover_image || '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      readTime: data.read_time || '',
      status: data.status || 'draft',
      createdAt: data.created_at || new Date().toISOString(),
      updatedAt: data.updated_at || new Date().toISOString(),
      author: data.author || '',
      metaTitle: data.meta_title || '',
      metaDescription: data.meta_description || '',
      focusKeyword: data.focus_keyword || '',
      canonicalUrl: data.canonical_url || '',
      robotsIndex: data.robots_index ?? true,
      robotsFollow: data.robots_follow ?? true,
      ogImage: data.og_image || '',
      twitterImage: data.twitter_image || '',
      categories: Array.isArray(data.categories) ? data.categories : []
    }
  }

  throw new Error('Failed to create post: no data returned.')
}

export async function updateBlogPost(id: string, updatedFields: Partial<Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>>): Promise<BlogPost | null> {
  checkSupabase()

  const nowStr = new Date().toISOString()
  
  // Map back to snake_case for Supabase
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const dbPayload: Record<string, any> = {}
  if (updatedFields.title !== undefined) dbPayload.title = updatedFields.title
  if (updatedFields.slug !== undefined) dbPayload.slug = updatedFields.slug
  if (updatedFields.excerpt !== undefined) dbPayload.excerpt = updatedFields.excerpt
  if (updatedFields.content !== undefined) dbPayload.content = updatedFields.content
  if (updatedFields.coverImage !== undefined) dbPayload.cover_image = updatedFields.coverImage
  if (updatedFields.tags !== undefined) dbPayload.tags = updatedFields.tags
  if (updatedFields.readTime !== undefined) dbPayload.read_time = updatedFields.readTime
  if (updatedFields.status !== undefined) dbPayload.status = updatedFields.status
  if (updatedFields.author !== undefined) dbPayload.author = updatedFields.author
  if (updatedFields.metaTitle !== undefined) dbPayload.meta_title = updatedFields.metaTitle
  if (updatedFields.metaDescription !== undefined) dbPayload.meta_description = updatedFields.metaDescription
  if (updatedFields.focusKeyword !== undefined) dbPayload.focus_keyword = updatedFields.focusKeyword
  if (updatedFields.canonicalUrl !== undefined) dbPayload.canonical_url = updatedFields.canonicalUrl
  if (updatedFields.robotsIndex !== undefined) dbPayload.robots_index = updatedFields.robotsIndex
  if (updatedFields.robotsFollow !== undefined) dbPayload.robots_follow = updatedFields.robotsFollow
  if (updatedFields.ogImage !== undefined) dbPayload.og_image = updatedFields.ogImage
  if (updatedFields.twitterImage !== undefined) dbPayload.twitter_image = updatedFields.twitterImage
  if (updatedFields.categories !== undefined) dbPayload.categories = updatedFields.categories
  dbPayload.updated_at = nowStr

  const { data, error } = await supabase!
    .from('posts')
    .update(dbPayload)
    .eq('id', id)
    .select()
    .single()
    
  if (error) throw new Error(error.message)
  
  if (data) {
    return {
      id: data.id || '',
      title: data.title || '',
      slug: data.slug || '',
      excerpt: data.excerpt || '',
      content: data.content || '',
      coverImage: data.cover_image || '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      readTime: data.read_time || '',
      status: data.status || 'draft',
      createdAt: data.created_at || new Date().toISOString(),
      updatedAt: data.updated_at || new Date().toISOString(),
      author: data.author || '',
      metaTitle: data.meta_title || '',
      metaDescription: data.meta_description || '',
      focusKeyword: data.focus_keyword || '',
      canonicalUrl: data.canonical_url || '',
      robotsIndex: data.robots_index ?? true,
      robotsFollow: data.robots_follow ?? true,
      ogImage: data.og_image || '',
      twitterImage: data.twitter_image || '',
      categories: Array.isArray(data.categories) ? data.categories : []
    }
  }

  return null
}

export async function deleteBlogPost(id: string): Promise<boolean> {
  checkSupabase()

  const { error } = await supabase!
    .from('posts')
    .delete()
    .eq('id', id)
    
  if (error) throw new Error(error.message)
  return true
}
