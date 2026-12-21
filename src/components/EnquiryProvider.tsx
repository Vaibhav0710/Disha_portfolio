"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { site } from "@/content/site";

type SelectedPackage = { packageName: string; setPackageName: (name: string) => void };

const EnquiryContext = createContext<SelectedPackage | null>(null);

/** Shares the chosen package between the package cards and the contact form. */
export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [packageName, setPackageName] = useState(site.packages.items[0].name);
  const value = useMemo(() => ({ packageName, setPackageName }), [packageName]);

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useSelectedPackage(): SelectedPackage {
  const context = useContext(EnquiryContext);
  if (!context) throw new Error("useSelectedPackage must be used inside EnquiryProvider");
  return context;
}
