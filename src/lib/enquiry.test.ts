import { describe, expect, it } from "vitest";
import { buildEnquiryMailto, type Enquiry } from "./enquiry";

const enquiry: Enquiry = {
  mode: "call",
  name: "Asha & Co",
  email: "asha@example.com",
  packageName: "Starter",
  detail: "Weekday morning",
  message: "Launch in May?\nCall me.",
};

function parse(link: string) {
  return new URL(link).searchParams;
}

describe("buildEnquiryMailto", () => {
  it("addresses the recipient and keeps special characters intact", () => {
    const link = buildEnquiryMailto("hello@example.com", enquiry);

    expect(link.startsWith("mailto:hello@example.com?")).toBe(true);
    expect(parse(link).get("subject")).toBe("Discovery call request from Asha & Co");
    expect(parse(link).get("body")).toContain("Launch in May?\nCall me.");
  });

  it("labels the detail as a preferred time for calls", () => {
    expect(parse(buildEnquiryMailto("a@b.co", enquiry)).get("body")).toContain("Preferred time: Weekday morning");
  });

  it("labels the detail as a budget for quotes", () => {
    const link = buildEnquiryMailto("a@b.co", { ...enquiry, mode: "quote", detail: "Not sure yet" });

    expect(parse(link).get("subject")).toContain("Custom quote");
    expect(parse(link).get("body")).toContain("Budget: Not sure yet");
  });
});
