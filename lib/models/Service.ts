export interface Service {
  _id?: string
  title: string
  description: string
  shortDescription: string
  icon: string
  features: string[]
  published: boolean
  createdAt: Date
  updatedAt: Date
}

export const serviceSchema = {
  title: { type: "string", required: true },
  description: { type: "string", required: true },
  shortDescription: { type: "string", required: true },
  icon: { type: "string", required: true },
  features: { type: "array", required: true },
  published: { type: "boolean", default: true },
  createdAt: { type: "date", default: () => new Date() },
  updatedAt: { type: "date", default: () => new Date() },
}
