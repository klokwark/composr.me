"use server";

import { saveWaitlistSignup } from "@/lib/waitlist";

export type WaitlistState =
  | { status: "idle" | "success" }
  | { status: "error"; message: string; email: string; invalid: boolean };

export async function joinWaitlist(_previous: WaitlistState, form: FormData): Promise<WaitlistState> {
  if (form.get("website")) return { status: "success" };

  const input = form.get("email");
  const email = typeof input === "string" ? input.trim().toLowerCase().slice(0, 255) : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "Enter a valid email address.", email, invalid: true };
  }

  try {
    await saveWaitlistSignup(email);
    return { status: "success" };
  } catch (error) {
    console.error("Could not save waitlist signup:", error instanceof Error ? error.message : "unknown error");
    return {
      status: "error",
      message: "We couldn’t save your spot. Please try again.",
      email,
      invalid: false,
    };
  }
}
