/**
 * @deprecated Inngest background event handlers were previously used for Clerk auth syncing.
 * The application has migrated to native JWT authentication.
 * This stub is kept for backward compatibility and performs no operations.
 */
export const inngest = {
  id: "talent-iq",
  createFunction: () => ({}),
  send: async () => ({ ids: [] }),
};

export const functions = [];