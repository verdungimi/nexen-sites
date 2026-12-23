// Finished client sites shown on the home page and on /portfolio.
//
// Only works the user has named and approved may be added (two clients have contracts, neither is approved yet).
// Add each one here with a desktop and a phone screenshot in public/works/.
// While the list is empty, every "Munkáink" section, menu item and sitemap entry is hidden,
// and /portfolio redirects to the home page. Adding the first work brings all of them back.

export interface Work {
  /** Client or project name as it may be shown publicly */
  name: string;
  /** What the business does, e.g. "Villanyszerelés, Kecskemét" */
  field: string;
  /** Live address without protocol, e.g. "pelda.hu" */
  domain: string;
  /** One sentence on what the site had to do */
  summary: string;
  /** Screenshots in public/, e.g. "/works/pelda-desktop.webp" */
  desktopImage: string;
  mobileImage?: string;
}

export const WORKS: Work[] = [];

export const HAS_WORKS = WORKS.length > 0;
