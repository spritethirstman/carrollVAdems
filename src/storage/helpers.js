import parsePhoneNumber from "libphonenumber-js";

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
export function formatPhone(phone) {
  try {
    const parsed = parsePhoneNumber(phone, "US");
    console.log("parsed: ", parsed);
    return parsed.formatNational();
  } catch {
    console.log("format phone error");

    return phone;
  }
}
