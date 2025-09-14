export interface Inquiry {
  _id?: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  company?: string
  message: string
  source: string
  status: "new" | "contacted" | "qualified" | "closed"
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export const inquirySchema = {
  firstName: { type: "string", required: true },
  lastName: { type: "string", required: true },
  email: { type: "string", required: true },
  phone: { type: "string" },
  company: { type: "string" },
  message: { type: "string", required: true },
  source: { type: "string", default: "website" },
  status: { type: "string", enum: ["new", "contacted", "qualified", "closed"], default: "new" },
  notes: { type: "string" },
  createdAt: { type: "date", default: () => new Date() },
  updatedAt: { type: "date", default: () => new Date() },
}
