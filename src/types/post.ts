export interface Post {
  id: string
  title: string
  slug: string
  content: string
  excerpt?: string
  createdAt: string
  updatedAt: string
  published?: boolean
  authorId?: string
}

export interface PostsResponse {
  data: Post[]
  total?: number
  page?: number
  limit?: number
}

export interface ApiError {
  message: string
  statusCode?: number
}
