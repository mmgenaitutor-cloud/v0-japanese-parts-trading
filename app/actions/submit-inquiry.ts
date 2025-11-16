"use server"

import { createAdminClient } from "@/lib/supabase/admin"

export async function submitInquiry(formData: {
  name: string
  email: string
  phone?: string
  company?: string
  country: string
  category: string
  makers?: string[]
  models?: string[]
  years?: string[]
  partName?: string
  partNumber?: string
  quantity?: number
  condition?: string
  otherDetails?: string
  message?: string
}) {
  try {
    const supabase = createAdminClient()

    let partName = ""
    let partNumber = formData.partNumber || null
    let quantity = 1
    let conditionPreference = null
    let message = formData.message || ""

    if (formData.category === "car") {
      const makersStr = formData.makers?.join(", ") || ""
      const modelsStr = formData.models?.join(", ") || ""
      const yearsStr = formData.years?.join(", ") || ""

      partName = `${makersStr} - ${modelsStr} (${yearsStr})`
      partNumber = null
      message = `Car Inquiry:\nMakers: ${makersStr}\nModels: ${modelsStr}\nYears: ${yearsStr}\n\n${message}`
    } else if (formData.category === "spare") {
      partName = formData.partName || ""
      partNumber = formData.partNumber || null
      quantity = formData.quantity || 1
      conditionPreference = formData.condition || null
    } else if (formData.category === "other") {
      partName = "Other Inquiry"
      message = `${formData.otherDetails}\n\n${message}`
    }

    // Map form data to database columns
    const inquiryData = {
      customer_name: formData.name,
      customer_email: formData.email,
      customer_phone: formData.phone || null,
      company_name: formData.company || null,
      country: formData.country,
      part_name: partName,
      part_number: partNumber,
      quantity: quantity,
      condition_preference: conditionPreference,
      message: message || null,
      status: "New",
      urgency: "Standard",
      preferred_contact_method: "email",
    }

    const { data, error } = await supabase.from("inquiries").insert([inquiryData]).select()

    if (error) {
      console.error("[v0] Server: Error submitting inquiry:", error)
      return { success: false, error: error.message }
    }

    return { success: true, data }
  } catch (error) {
    console.error("[v0] Server: Unexpected error:", error)
    return { success: false, error: "An unexpected error occurred" }
  }
}
