// What the visitor has already told us in this tab (company name, quiz answers), so nothing has to be typed twice:
// the sketch in the hero, the quiz and the demo form all read and write it. Session storage only, never sent
// anywhere until the visitor submits the form.

import { QUIZ_EVENT, QUIZ_STORAGE_KEY, type QuizAnswers } from "./quiz";

const COMPANY_KEY = "nexen-company";
const THANKS_KEY = "nexen-thanks";
export const COMPANY_EVENT = "nexen:company";

function read(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) window.sessionStorage.removeItem(key);
    else window.sessionStorage.setItem(key, value);
  } catch {
    // storage blocked: the page still works, only without remembering
  }
}

export function readAnswers(): QuizAnswers {
  try {
    return JSON.parse(read(QUIZ_STORAGE_KEY) ?? "{}") as QuizAnswers;
  } catch {
    return {};
  }
}

export function storeAnswers(answers: QuizAnswers) {
  write(QUIZ_STORAGE_KEY, JSON.stringify(answers));
  window.dispatchEvent(new Event(QUIZ_EVENT));
}

export function readCompany(): string {
  return read(COMPANY_KEY) ?? "";
}

export function storeCompany(company: string) {
  write(COMPANY_KEY, company);
  window.dispatchEvent(new Event(COMPANY_EVENT));
}

export interface Thanks {
  name: string;
  company: string;
  email: string;
  /** True only when the confirmation e-mail was really handed over for delivery */
  confirmed: boolean;
}

/** Called after a successful demo request: remembers it for /thank-you and clears the answers. */
export function rememberRequest(thanks: Thanks) {
  write(THANKS_KEY, JSON.stringify(thanks));
  write(QUIZ_STORAGE_KEY, null);
  write(COMPANY_KEY, null);
}

export function readThanks(): Thanks | null {
  try {
    return JSON.parse(read(THANKS_KEY) ?? "null") as Thanks | null;
  } catch {
    return null;
  }
}
