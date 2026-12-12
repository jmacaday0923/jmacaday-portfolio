export type EnquiryField = "name" | "email" | "website" | "message";
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEBSITE_PATTERN = /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i;
const TIMEOUT_MS = 15_000;

function read(data: FormData, key: string) {
  return String(data.get(key) ?? "").trim();
}

export function validateEnquiry(data: FormData): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const email = read(data, "email");
  const website = read(data, "website");

  if (!read(data, "name")) errors.name = "Please add your name.";

  if (!email) {
    errors.email = "Please add your email so I can reply.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "That email doesn't look right. Try name@example.com.";
  }

  if (website && !WEBSITE_PATTERN.test(website)) {
    errors.website = "That address doesn't look right. Try example.com.";
  }

  if (!read(data, "message")) {
    errors.message = "Please tell me a little about the project.";
  }

  return errors;
}

export async function sendEnquiry(data: FormData): Promise<boolean> {
  // Real visitors never see this field, so a value means a bot.
  if (read(data, "botcheck")) return true;

  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
  const accessKey = process.env.NEXT_PUBLIC_FORM_ACCESS_KEY;

  if (!endpoint) {
    console.error("NEXT_PUBLIC_FORM_ENDPOINT is not set.");
    return false;
  }

  const name = read(data, "name");
  const payload = {
    ...(accessKey && { access_key: accessKey }),
    subject: `New project enquiry from ${name}`,
    name,
    email: read(data, "email"),
    website: read(data, "website"),
    needs: data.getAll("needs").join(", "),
    budget: read(data, "budget"),
    timeline: read(data, "timeline"),
    message: read(data, "message"),
  };

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return response.ok;
  } catch {
    return false;
  }
}
