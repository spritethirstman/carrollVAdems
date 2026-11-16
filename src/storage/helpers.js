export function CapFirstLetter(str) {
  if (!str) return "";
  if (str === "zip") {
    return str.toUpperCase() + " Code";
  }
  const firstltr = str.charAt(0).toUpperCase();
  const rest = str.slice(1, str.length);
  return firstltr + rest;
}
export function ArrayRandomizer(num) {
  const length = num.length;
  const coeff = Math.random();
  return Math.floor(length * coeff);
}
