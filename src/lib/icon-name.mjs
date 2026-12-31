/** Use the same name for the page title and its social preview.
 * @param {string} id
 */
export function iconName(id) {
  return id.replaceAll('-', ' ')
    .replace(/\b(ai|api|cpu|d20|dna|esim|nfc|otp|pdf|qr|ram|sim|tv|usb(?: c)?)\b|^[a-z]/g,
      (part) => part === 'esim' ? 'eSIM' : part.toUpperCase());
}
