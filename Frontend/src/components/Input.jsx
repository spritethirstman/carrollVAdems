import { inputcn } from "../storage/Strings.js";
import { useLocation, useParams } from "react-router-dom";
import useForm from "../storage/FormContext.jsx";
import { CapFirstLetter, formatPhone } from "../storage/helpers.js";

function Input({ labelnm, AddMember, error, ...props }) {
  const { adminData, handleAppChange } = useForm();
  const { detailsPage } = adminData.details;
  const { pathname } = useLocation();
  const { id } = useParams();

  const section =
    pathname === "/makerequest" || pathname === `/requestdetails/${id}` ? "request" : "member";

  function onChange(e) {
    let value = e.target.value;

    if (labelnm === "phone") {
      value = value.replace(/\D/g, "");

      if (value.length === 11 && value.startsWith("1")) {
        value = value.slice(1);
      }

      value = value.slice(0, 10);
    }
    if (labelnm === "city" && value.includes(",")) {
      value = value.split(",")[0].trim();
    }

    handleAppChange(e, section, value);
  }

  const rawValue = adminData[section][labelnm] ?? "";

  const value = labelnm === "phone" ? formatPhone(rawValue) : rawValue;

  return (
    <>
      {AddMember && <label htmlFor={labelnm}>{CapFirstLetter(labelnm)}</label>}

      <input
        className={`${inputcn} ${error ? "border-red-500" : ""}`}
        {...props}
        name={labelnm}
        id={labelnm}
        onChange={onChange}
        value={value}
        readOnly={detailsPage}
      />
    </>
  );
}

export default Input;
