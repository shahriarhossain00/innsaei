"use server";

import { sendContactMessage } from "@/services/api";

export async function submitContactMessage({
  name,
  contact_number,
  email,
  message,
}) {
  return sendContactMessage({ name, contact_number, email, message });
}
