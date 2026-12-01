/** Lower-case words of two letters or more (shared by search and highlighting). */
export const queryWords = (query: string) =>
  [...new Set(query.toLowerCase().split(/\s+/).filter((w) => w.length >= 2))];
