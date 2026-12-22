// Both translations share an essay reference. Keep only the number of
// finishes needed for the illustration, without dates or scroll positions.
const prefix = "garden:read:";
const maxWear = 4;

export function readings(reference: string) {
  try {
    return Number(localStorage.getItem(prefix + reference)) || 0;
  } catch {
    return 0;
  }
}

export function finish(reference: string) {
  const count = readings(reference);
  if (count >= maxWear) return;
  try {
    localStorage.setItem(prefix + reference, String(count + 1));
  } catch {
    // The illustrations can stay in their initial state without storage.
  }
}

export function keyHolder() {
  try {
    const essays = Object.keys(localStorage).filter((key) =>
      key.startsWith(prefix),
    );
    if (essays.length > 1) return "bird";
    if (essays.length === 1) return "lobster";
  } catch {
    // Storage is optional.
  }
  return "water";
}
