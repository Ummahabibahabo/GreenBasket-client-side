

import { EmailTemplate } from "@/app/components/email-template";
import { resend } from "./action/resend";

interface SendEmailProps {
  to: string;
  firstName: string;
  resetUrl: string;
}

export const sendResetPasswordEmail = async ({
  to,
  firstName,
  resetUrl,
}: SendEmailProps) => {
  const { data, error } = await resend.emails.send({
    from: "GreenBasket <onboarding@resend.dev>",
    to: [to],
    subject: "GreenBasket - Reset Password",

    react: (
      <EmailTemplate
        firstName={firstName}
        resetUrl={resetUrl}
      />
    ),
  });

  if (error) {
    console.log(error);
    throw new Error("Email sending failed");
  }

  return data;
};