import { Link } from "react-router-dom";

import {
  LnameSpan,
  FnameSpan,
  StreetSpan,
  CitySpan,
  ZipSpan,
  PhoneSpan,
  EmailSpan,
  OTitleSpan,
  ViewMembersOfficerCN,
  ViewMembersLinkEditButtonCN
} from "../storage/Strings.js";
import parsePhoneNumber from "libphonenumber-js";

import { formatPhone } from "../storage/helpers.js";

import "tailwindcss";

export function SingleMember({ member }) {
  const { lname, fname, street, city, zip, email, phone, memberid, officer, otitle } = member;
  const values = [
    { value: lname, className: LnameSpan },
    { value: fname, className: FnameSpan },
    { value: street, className: StreetSpan },
    { value: city, className: CitySpan },
    { value: zip, className: ZipSpan },
    { value: phone, className: PhoneSpan, phone: true },
    { value: email, className: EmailSpan },
    { value: otitle, className: OTitleSpan }
  ];

  return (
    <li className={`flex items-center ${officer && ViewMembersOfficerCN}`}>
      {values.map((field, index) => (
        <span key={index} className={field.className}>
          {field.phone === true ? formatPhone(field.value) : field.value}
        </span>
      ))}
      <Link to={`/${memberid}`} state={member} className={ViewMembersLinkEditButtonCN}>
        Edit
      </Link>
    </li>
  );
}
