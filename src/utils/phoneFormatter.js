/**
 * Phone number formatting rules:
 * - Always prefix +880 before all displayed and used phone numbers.
 * - CSV numbers lack leading zero.
 */
export const formatPhoneNumber = (number) => {
  if (!number) return '';
  const cleaned = number.toString().trim();
  if (!cleaned) return '';
  
  // If it already has +880, return it
  if (cleaned.startsWith('+880')) return cleaned;
  
  // If it starts with 880, just add +
  if (cleaned.startsWith('880')) return `+${cleaned}`;
  
  // If it starts with 0, remove it and add +880
  if (cleaned.startsWith('0')) {
    return `+880${cleaned.substring(1)}`;
  }
  
  // Otherwise just add +880
  return `+880${cleaned}`;
};
