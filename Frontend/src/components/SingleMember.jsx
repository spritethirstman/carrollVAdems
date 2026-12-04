import { Link, useLocation } from "react-router-dom";
import useForm from "../storage/FormContext.jsx";

import {
  LnameSpan,
  FnameSpan,
  StreetSpan,
  CitySpan,
  ZipSpan,
  PhoneSpan,
  EmailSpan,
  ViewMembersOfficerCN,
  ViewMembersLinkEditButtonCN
} from "../storage/Strings.js";

import { formatPhone } from "../storage/helpers.js";

import "tailwindcss";

export function SingleMember({ member }) {
  const { adminData, handleAppChange, setAdminData } = useForm();
  const { lname, fname, street, city, zip, email, phone, memberid, officer, otitle } = member;
  const values = [
    { value: fname, className: FnameSpan },
    { value: lname, className: LnameSpan },
    { value: street, className: StreetSpan },
    { value: city, className: CitySpan },
    { value: zip, className: ZipSpan },
    { value: phone, className: PhoneSpan, phone: true },
    { value: email, className: EmailSpan }
  ];

  function OnClick(member) {
    setAdminData(prev => ({
      ...prev,
      member: member
    }));
  }
  const location = useLocation();

  return (
    <li className={`flex items-center ${officer && ViewMembersOfficerCN}`}>
      {values.map((field, index) => (
        <span key={index} className={field.className}>
          {field.phone === true ? formatPhone(field.value, "db") : field.value}
        </span>
      ))}
      <Link
        to={`/memberdetails/${memberid}`}
        className={ViewMembersLinkEditButtonCN}
        onClick={() => OnClick(member)}
      >
        View
      </Link>
    </li>
  );
}
