import { ref } from 'vue'
import type { Post, PostsResponse } from '@/types/post'

const BASE_URL = 'https://api.oluwasetemi.dev'

export function usePosts() {
  const posts = ref<Post[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchPosts(): Promise<void> {
    loading.value = true
    error.value = null
    try {
      const res = await fetch(`${BASE_URL}/posts`)
      if (!res.ok) throw new Error(`Failed to fetch posts (${res.status})`)
      const json: PostsResponse | Post[] = await res.json()
      // handle both { data: [] } and bare array responses
      posts.value = Array.isArray(json) ? json : (json as PostsResponse).data ?? []
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Unknown error'
    } finally {
      loading.value = false
    }
  }

  return { posts, loading, error, fetchPosts }
}

export function usePost() {
  const post = ref<Post | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchPost(idOrSlug: string): Promise<void> {
    loading.value = true
    error.value = null
    post.value = null
    try {
      const res = await fetch(`${BASE_URL}/posts/${idOrSlug}`)
      if (res.status === 404) throw new Error('Post not found')
      if (!res.ok) throw new Error(`Failed to fetch post (${res.status})`)
      const json = await res.json()
      // handle { data: Post } or bare Post
      post.value = json.data ?? json
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Unknown error'
    } finally {
      loading.value = false
    }
  }

  return { post, loading, error, fetchPost }
}
