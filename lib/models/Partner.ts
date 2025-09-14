export interface Partner {
  _id?: string
  name: string
  logo: string
  website?: string
  description?: string
  category: string
  published: boolean
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

export const partnerSchema = {
  name: { type: "string", required: true },
  logo: { type: "string", required: true },
  website: { type: "string" },
  description: { type: "string" },
  category: { type: "string", required: true },
  published: { type: "boolean", default: true },
  featured: { type: "boolean", default: false },
  createdAt: { type: "date", default: () => new Date() },
  updatedAt: { type: "date", default: () => new Date() },
}
