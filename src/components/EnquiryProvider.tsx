"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { site } from "@/content/site";

export const ENQUIRY_TOPICS = [...site.packages.items.map((item) => item.name), ...site.enquiry.topics];

type SelectedTopic = { topic: string; setTopic: (topic: string) => void };

const EnquiryContext = createContext<SelectedTopic | null>(null);

/** Shares the chosen topic between the package cards and the contact form. */
export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [topic, setTopic] = useState(ENQUIRY_TOPICS[0]);
  const value = useMemo(() => ({ topic, setTopic }), [topic]);

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useSelectedTopic(): SelectedTopic {
  const context = useContext(EnquiryContext);
  if (!context) throw new Error("useSelectedTopic must be used inside EnquiryProvider");
  return context;
}
