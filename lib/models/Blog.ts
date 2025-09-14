export interface BlogPost {
  _id?: string
  title: string
  slug: string
  content: string
  excerpt: string
  featuredImage: string
  author: string
  category: string
  tags: string[]
  published: boolean
  featured: boolean
  seo: {
    metaTitle: string
    metaDescription: string
    keywords: string[]
  }
  createdAt: Date
  updatedAt: Date
  publishedAt?: Date
}

export const blogSchema = {
  title: { type: "string", required: true },
  slug: { type: "string", required: true, unique: true },
  content: { type: "string", required: true },
  excerpt: { type: "string", required: true },
  featuredImage: { type: "string", required: true },
  author: { type: "string", required: true },
  category: { type: "string", required: true },
  tags: { type: "array", required: true },
  published: { type: "boolean", default: false },
  featured: { type: "boolean", default: false },
  seo: {
    metaTitle: { type: "string", required: true },
    metaDescription: { type: "string", required: true },
    keywords: { type: "array", required: true },
  },
  createdAt: { type: "date", default: () => new Date() },
  updatedAt: { type: "date", default: () => new Date() },
  publishedAt: { type: "date" },
}
