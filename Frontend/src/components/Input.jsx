import { inputcn } from "../storage/Strings.js";
import { useMatch } from "react-router-dom";
import { useLocation, useParams } from "react-router-dom";
import useForm from "../storage/FormContext.jsx";
import { CapFirstLetter, formatPhone } from "../storage/helpers.js";

function Input({ labelnm, type, placeholder, autocomplete, inputmode, AddMember, checked }) {
  const { adminData, handleAppChange } = useForm();
  const { details } = adminData;
  const { detailsPage } = details;
  const { pathname } = useLocation();
  const { id } = useParams();

  function onChange(e) {
    let value = e.target.value;

    if (pathname === "/makerequest" || pathname === `/requestdetails/${id}`) {
      if (labelnm === "phone") {
        value = value.replace(/\D/g, "");
        if (value.length === 11 && value.startsWith("1")) {
          value = value.slice(1);
          value = value.slice(0, 10);
        }
        formatPhone(value);
        handleAppChange(e, "request", value);
      } else {
        handleAppChange(e, "request", value);
      }

      // Remove the US country code if autocomplete supplies it.
      if (value.length === 10) {
        formatPhone(value);
      }
    } else {
      if (labelnm === "phone") {
        value = value.replace(/\D/g, "");
        if (value.length === 11 && value.startsWith("1")) {
          value = value.slice(1);
          value = value.slice(0, 10);
        }

        formatPhone(value);
        handleAppChange(e, "member", value);
      } else {
        handleAppChange(e, "member", value);
      }
    }
  }

  let value;

  if (pathname === "/makerequest" || pathname === `/requestdetails/${id}`) {
    if (labelnm === "phone") {
      value = formatPhone(adminData.request[labelnm]);
    } else {
      value = adminData.request[labelnm];
    }
  } else {
    if (labelnm === "phone") {
      value = formatPhone(adminData.member[labelnm]);
    } else {
      value = adminData.member[labelnm];
    }
  }

  let inputMode;

  if (type === "tel") {
    inputMode = "tel";
  }
  if (type === "email") {
    inputMode = "email";
  }
  if (labelnm === "zip") {
    inputMode = "numeric";
  } else {
    inputMode = "text";
  }

  return (
    <>
      {AddMember ? <label htmlFor={labelnm}>{CapFirstLetter(labelnm)}</label> : ""}
      <input
        className={inputcn}
        type={type}
        name={labelnm}
        id={labelnm}
        onChange={onChange}
        value={value}
        checked={checked}
        autoComplete={autocomplete}
        placeholder={placeholder}
        readOnly={detailsPage}
        inputMode={inputMode}
      />
    </>
  );
}

export default Input;
