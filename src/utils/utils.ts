/**
 * Lowercases only the first character of the given string.
 *
 * @param name - The input string.
 * @returns The same string but with the first character in lowercase.
 *
 * @example
 * lowercaseFirst("AccommodationPricing"); // "accommodationPricing"
 * lowercaseFirst("User");                 // "user"
 * lowercaseFirst("xValue");               // "xValue"
 */
export function lowercaseFirst(name: string): string {
	 console.log("lowercaseFirst version corrigée utilisée");
  if (!name) return "";
  return name.charAt(0).toLowerCase() + name.slice(1);
}
