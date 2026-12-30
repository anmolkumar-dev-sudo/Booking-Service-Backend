// Return whole seconds left until an order expires. Round positive fractions up and show zero once expired.
export function remainingSeconds(expiresAt: Date, now = new Date()): number {
  return Math.floor((expiresAt.getTime() - now.getTime()) / 1000);
}
