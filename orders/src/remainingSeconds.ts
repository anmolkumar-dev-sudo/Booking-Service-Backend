// Return whole seconds left until an order expires. Round positive fractions up and show zero once expired.
export function remainingSeconds(expiresAt: Date, now = new Date()): number {
  const milliseconds = expiresAt.getTime() - now.getTime();
  return Math.max(0, Math.ceil(milliseconds / 1000));
}
