import { createAuthClient } from "better-auth/react";
export const authClient = createAuthClient({
  /** The base url of the server (optional if you're using the same domaine) */
  baseURL: "http://localhost:3000",
});
