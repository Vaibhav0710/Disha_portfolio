export type EnquiryMode = "call" | "quote";

export type Enquiry = {
  mode: EnquiryMode;
  name: string;
  email: string;
  packageName: string;
  /** Preferred call window or budget, depending on the mode. */
  detail: string;
  message: string;
};

/** Builds a mailto link that opens the visitor's email app with the enquiry filled in. */
export function buildEnquiryMailto(recipient: string, enquiry: Enquiry): string {
  const isCall = enquiry.mode === "call";
  const subject = `${isCall ? "Discovery call" : "Custom quote"} request from ${enquiry.name}`;
  const body = [
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Package: ${enquiry.packageName}`,
    `${isCall ? "Preferred time" : "Budget"}: ${enquiry.detail}`,
    "",
    enquiry.message,
  ].join("\r\n");

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
