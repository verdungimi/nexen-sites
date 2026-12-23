"use client";

import { useEffect, useState } from "react";
import { QUIZ_EVENT } from "@/lib/quiz";
import { COMPANY_EVENT, readAnswers, readCompany } from "@/lib/visitor";

/** Company name and industry the visitor has given in this tab, kept in step across the page. */
export function useVisitorSketch() {
  const [company, setCompany] = useState("");
  const [industry, setIndustry] = useState<string | undefined>();
  useEffect(() => {
    const update = () => {
      setCompany(readCompany());
      setIndustry(readAnswers().industry);
    };
    update();
    window.addEventListener(COMPANY_EVENT, update);
    window.addEventListener(QUIZ_EVENT, update);
    return () => {
      window.removeEventListener(COMPANY_EVENT, update);
      window.removeEventListener(QUIZ_EVENT, update);
    };
  }, []);
  return { company, industry };
}
