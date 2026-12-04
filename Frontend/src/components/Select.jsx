import { neighborhoods } from "../storage/Arrays.js";
import { labelcn, selectcn } from "../storage/Strings.js";
import { useState } from "react";
import { CapFirstLetter } from "../storage/helpers.js";
import { useLocation, useParams } from "react-router-dom";
import useForm from "../storage/FormContext.jsx";

export default function Select({ labelnm, children, onChange, request, member, label }) {
  const [isActive, setIsActive] = useState(false);
  const { pathname } = useLocation();

  const { id } = useParams();
  const { adminData } = useForm();
  const { details } = adminData;
  const { detailsPage } = details;

  let value;

  if (pathname === `/requestdetails${id}`) {
    value = adminData[substate][labelnm];
  }

  let valueLevelOne = "";
  if (member) {
    valueLevelOne = "members";
  }
  if (request) {
    valueLevelOne = "request";
  }

  return (
    <>
      {label && (
        <label className={labelcn} htmlFor={labelnm}>
          {CapFirstLetter(labelnm)}
        </label>
      )}
      <select
        className={selectcn}
        size={isActive ? 10 : 1}
        onFocus={() => setIsActive(true)}
        onChange={e => {
          setIsActive(false);
          onChange(e);
        }}
        onBlur={() => setIsActive(false)}
        value={adminData[valueLevelOne][labelnm]}
        disabled={detailsPage}
      >
        {children}
      </select>
    </>
  );
}
