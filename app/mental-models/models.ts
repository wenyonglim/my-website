export type MentalModel = {
  /** Stable, URL-friendly identifier for linking directly to an entry. */
  id: string;
  title: string;
  principle: string;
  whenUseful: string;
  reminder: string;
  source?: { label: string; url?: string };
};

// Add entries here in the order they should appear on the page.
// Keep this empty until there are personal notes to share.
export const mentalModels: readonly MentalModel[] = [];
