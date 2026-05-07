/**
 * Plan helpers — determine the effective subscription plan for a user.
 *
 * Billing is currently unhooked, so authenticated users receive premium access
 * while existing quota enforcement remains in place.
 */

/**
 * Get the effective subscription plan for a user.
 */
export async function getEffectivePlan(
  _email: string
): Promise<"free" | "premium"> {
  return "premium";
}
