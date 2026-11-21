import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Header } from "../components/Header.jsx";
import {
  MemberDetailsDivCN,
  MemberDetailsHeadlineCN,
  MemberDetailsInfoDivCN,
  MemberDetailsSectionCN,
  MemberDetailsSectionLabelCN
} from "../storage/Strings.js";
import parsePhoneNumber from "libphonenumber-js";
import { formatPhone } from "../storage/helpers.js";

export function MemberDetails({}) {
  const location = useLocation();
  const state = location.state;
  const { memberid, fname, lname, street, city, zip, phone, email, officer, otitle } = state;
  if (!state) {
    return (
      <>
        <Header />
        <h1 className="text-center">Website error. Contact developer.</h1>;
      </>
    );
  }

  return (
    <>
      <Header />
      <div className={MemberDetailsDivCN}>
        <h1 className={MemberDetailsHeadlineCN}>Member Details</h1>
        <div className={MemberDetailsInfoDivCN}>
          <div className={MemberDetailsSectionCN}>
            <label className={MemberDetailsSectionLabelCN}>Name</label>
            <p>{fname}</p>
            <p>{lname}</p>
          </div>
          <div className={MemberDetailsSectionCN}>
            <label className={MemberDetailsSectionLabelCN}>Address</label>
            <div className="flex left-align">
              <p>{street}</p>
              <p>
                {city}, {zip}
              </p>
            </div>
          </div>
          <div className={MemberDetailsSectionCN}>
            <label className={MemberDetailsSectionLabelCN}>Contact</label>
            <p>{formatPhone(phone)}</p>
            <p>{email}</p>
          </div>
        </div>{" "}
      </div>
    </>
  );
}
