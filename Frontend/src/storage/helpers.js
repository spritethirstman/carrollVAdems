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
export function formatPhone(phone, db, user) {
  try {
    const eleven = phone.replace(/\D/g, "");

    if (eleven.length === 11 && eleven.startsWith("1")) {
      const national = eleven.slice(1);
      console.log(national);

      const parsed = parsePhoneNumber(national.slice(0, 10));
      return parsed.formatNational();
    } else {
      const parsed = parsePhoneNumber(eleven, "US");
      return parsed.formatNational();
    }
  } catch {
    return phone;
  }
}
export function formatDate(date) {
  if (!date) return "";

  const [year, month, longday] = date.split("-");
  const day = longday.split("T");
  const lasttwo = year.split("0");

  return `${month}-${day[0]}-${lasttwo[1]}`;
}
