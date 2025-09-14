export interface ContactFormData {
  firstName: string
  lastName: string
  email: string
  phone?: string
  company?: string
  message: string
}

export interface ValidationError {
  field: string
  message: string
}

export function validateContactForm(data: ContactFormData): ValidationError[] {
  const errors: ValidationError[] = []

  // Required field validation
  if (!data.firstName?.trim()) {
    errors.push({ field: "firstName", message: "First name is required" })
  }

  if (!data.lastName?.trim()) {
    errors.push({ field: "lastName", message: "Last name is required" })
  }

  if (!data.email?.trim()) {
    errors.push({ field: "email", message: "Email is required" })
  } else {
    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      errors.push({ field: "email", message: "Please enter a valid email address" })
    }
  }

  if (!data.message?.trim()) {
    errors.push({ field: "message", message: "Message is required" })
  } else if (data.message.trim().length < 10) {
    errors.push({ field: "message", message: "Message must be at least 10 characters long" })
  }

  // Optional field validation
  if (data.phone && data.phone.trim()) {
    const phoneRegex = /^[+]?[1-9][\d]{0,15}$/
    if (!phoneRegex.test(data.phone.replace(/[\s\-$$$$]/g, ""))) {
      errors.push({ field: "phone", message: "Please enter a valid phone number" })
    }
  }

  return errors
}

export function sanitizeInput(input: string): string {
  return input.trim().replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
}
