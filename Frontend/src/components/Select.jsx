import { labelcn, selectcn } from "../storage/Strings.js";
import { useState } from "react";
import { CapFirstLetter } from "../storage/helpers.js";
import useForm from "../storage/FormContext.jsx";

export default function Select({
  labelnm,
  children,
  onChange,
  request,
  member,
  label,
  className = selectcn
}) {
  const [isActive, setIsActive] = useState(false);
  const { adminData } = useForm();
  const { detailsPage } = adminData.details;

  const valueLevelOne = request ? "request" : member ? "member" : null;

  return (
    <>
      {label && (
        <label className={labelcn} htmlFor={labelnm}>
          {CapFirstLetter(labelnm)}
        </label>
      )}

      <select
        id={labelnm}
        name={labelnm}
        className={className}
        size={isActive ? 10 : 1}
        onFocus={() => setIsActive(true)}
        onChange={e => {
          setIsActive(false);
          onChange(e);
        }}
        onBlur={() => setIsActive(false)}
        value={adminData[valueLevelOne]?.[labelnm] ?? ""}
        disabled={detailsPage}
      >
        {children}
      </select>
    </>
  );
}
