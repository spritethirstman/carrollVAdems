import {
  LnameSpan,
  FnameSpan,
  StreetSpan,
  CitySpan,
  ZipSpan,
  PhoneSpan,
  EmailSpan,
  OTitleSpan,
  ViewMembersOfficerCN
} from "../storage/Strings.js";

import "tailwindcss";

export function SingleMember({ member }) {
  const { lname, fname, street, city, zip, email, phone, memberid, otitle } = member;
  const values = [
    { value: lname, className: LnameSpan },
    { value: fname, className: FnameSpan },
    { value: street, className: StreetSpan },
    { value: city, className: CitySpan },
    { value: zip, className: ZipSpan },
    { value: phone, className: PhoneSpan },
    { value: email, className: EmailSpan },
    { value: otitle, className: OTitleSpan }
  ];
  return (
    <li className={otitle && ViewMembersOfficerCN}>
      {values.map((field, index) => (
        <span key={index} className={field.className}>
          {field.value}
        </span>
      ))}
    </li>
  );
}
