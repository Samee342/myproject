import config from "../config/config.js";
import { Resend } from "resend";

const resend = new Resend(config.resendApiKey);

async function sendEmail(recipient, { subject, body }) {
  const { data, error } = await resend.emails.send({
    from: "<onboarding@resend.dev>",
    to: [recipient],
    subject,
    html: body,
  });

  if (error) {
    return console.error({ error });
  }
  return data;
}

export default sendEmail;
