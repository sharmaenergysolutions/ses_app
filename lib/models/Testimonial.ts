export interface Testimonial {
  _id?: string
  name: string
  position: string
  company: string
  content: string
  rating: number
  image?: string
  published: boolean
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

export const testimonialSchema = {
  name: { type: "string", required: true },
  position: { type: "string", required: true },
  company: { type: "string", required: true },
  content: { type: "string", required: true },
  rating: { type: "number", required: true, min: 1, max: 5 },
  image: { type: "string" },
  published: { type: "boolean", default: true },
  featured: { type: "boolean", default: false },
  createdAt: { type: "date", default: () => new Date() },
  updatedAt: { type: "date", default: () => new Date() },
}
