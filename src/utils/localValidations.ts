export function validateEmail(email: string): string | null {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) ? null : "Invalid email format.";
}

export function validatePassword(password: string): string | null {
  if (!password || password.length < 6) {
    return "Password must be at least 6 characters long.";
  }
  return null;
}
