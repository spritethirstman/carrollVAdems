import parsePhoneNumber from "libphonenumber-js";
import { Header } from "../components/Header";

export function PhoneExp() {
  const phoneNumber = parsePhoneNumber("2133734253", "US");

  if (phoneNumber) {
    phoneNumber.formatInternational() === "+1 213 373 4253";
    phoneNumber.formatNational() === "(213) 373-4253";
    phoneNumber.getURI() === "tel:+12133734253";
  }

  return (
    <>
      <Header />
      {console.log(phoneNumber.formatNational())}
    </>
  );
}
