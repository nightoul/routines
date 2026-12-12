// Counts and numbers on the site are shown with two digits: 1 → "01".
export const twoDigits = (count: number) => String(count).padStart(2, '0')
