// "kunal@example.com" -> "k***l@example.com"
export function maskEmail(email) {
  const [user, domain] = String(email).split('@');
  if (!user || !domain) return '';
  if (user.length <= 2) return `${user[0]}*@${domain}`;
  return `${user[0]}${'*'.repeat(3)}${user[user.length - 1]}@${domain}`;
}
