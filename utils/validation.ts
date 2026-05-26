export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function joinValidationErrors(errors: string[]): string {
  return errors.filter(Boolean).join("\n");
}
