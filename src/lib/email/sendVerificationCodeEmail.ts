// src/lib/email/sendVerificationCodeEmail.ts

import { Resend } from "resend";
import { VerificationCode } from "@/components/VerificationCode";

export const sendVerificationCodeEmail = async (params: { email: string; code: string; referenceCode: string; }) => {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("Missing RESEND_API_KEY in environment variables.");
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const { data, error } = await resend.emails.send({
      from: 'Wilne Clinic <onboarding@resend.dev>',
      to: [params.email],
      subject: "Verification Code",
      react: VerificationCode({ code: params.code, referenceCode: params.referenceCode }),
    });

    if (error) {
      throw new Error(`Resend API Error: ${error.name} - ${error.message}`);
    }

    console.log(`[Email Sent Success] ID: ${data?.id} to ${params.email}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to deliver verification email to ${params.email}. Reason: ${message}`);
  }
};
