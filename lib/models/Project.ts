export interface Project {
  _id?: string
  title: string
  description: string
  shortDescription: string
  image: string
  category: string
  client: string
  completionDate: Date
  results: string[]
  technologies: string[]
  published: boolean
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

export const projectSchema = {
  title: { type: "string", required: true },
  description: { type: "string", required: true },
  shortDescription: { type: "string", required: true },
  image: { type: "string", required: true },
  category: { type: "string", required: true },
  client: { type: "string", required: true },
  completionDate: { type: "date", required: true },
  results: { type: "array", required: true },
  technologies: { type: "array", required: true },
  published: { type: "boolean", default: true },
  featured: { type: "boolean", default: false },
  createdAt: { type: "date", default: () => new Date() },
  updatedAt: { type: "date", default: () => new Date() },
}
