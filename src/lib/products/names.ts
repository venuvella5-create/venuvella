/**
 * Marketplace titles are long ("[Dual Voltage] Brand 6 in 1 Hot Air Styler,
 * High-Speed Negative Ionic Hair Dryer with Auto Curlers, ..."). This keeps
 * the part that names the product, for cards and tiles. The full name still
 * shows on the product page itself.
 */
export function shortProductName(name: string, max = 64): string {
  let text = name
    .replace(/^\s*[[(][^\])]{1,30}[\])]\s*/, "")
    .replace(/\s+/g, " ")
    .trim();

  const separators = [" - ", " – ", " | ", ", ", ": ", " with ", " for ", " ("];

  let cut = -1;

  for (const separator of separators) {
    const index = text.indexOf(separator);

    // Only cut when what's left is long enough to still be a real name.
    if (index >= 18 && (cut === -1 || index < cut)) {
      cut = index;
    }
  }

  if (cut !== -1) {
    text = text.slice(0, cut);
  }

  if (text.length > max) {
    text = `${text.slice(0, max).replace(/\s+\S*$/, "")}…`;
  }

  return text || name;
}
