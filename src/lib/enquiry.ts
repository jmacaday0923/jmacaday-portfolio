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
  const body = new FormData();
  if (accessKey) body.set("access_key", accessKey);
  body.set("subject", `New project enquiry from ${name}`);
  body.set("name", name);
  body.set("email", read(data, "email"));
  body.set("website", read(data, "website"));
  body.set("needs", data.getAll("needs").join(", "));
  body.set("budget", read(data, "budget"));
  body.set("timeline", read(data, "timeline"));
  body.set("message", read(data, "message"));

  // FormData with no custom headers avoids a CORS preflight.
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return response.ok;
  } catch {
    return false;
  }
}
