import { Link } from "react-router-dom";
import useForm from "../storage/FormContext.jsx";

import {
  ViewRequestsFullNameSpan,
  HoodSpan,
  PhoneSpan,
  RequestedSpan,
  QueuedSpan,
  CreatedOnSpan,
  ViewRequestsLinkEditButtonCN
} from "../storage/Strings.js";

import { formatPhone, formatDate } from "../storage/helpers.js";

import checkmark from "../assets/checkmark.png";
import "tailwindcss";

export function SingleRequest({ request }) {
  const { adminData, handleAppChange, setAdminData } = useForm();
  const { lname, fname, phone, requestid, requested, hood, queued, createdon } = request;
  const values = [
    { value: fname + " " + lname, className: ViewRequestsFullNameSpan },
    { value: requested, className: RequestedSpan },
    { value: hood, className: HoodSpan },
    { value: phone, className: PhoneSpan, phone: true },
    { value: queued, className: QueuedSpan, queued: true },
    { value: createdon, className: CreatedOnSpan, date: true }
  ];

  function OnClick(request) {
    setAdminData(prev => ({
      ...prev,
      request: request
    }));
  }
  console.log("queued: ", queued, typeof queued);

  return (
    <li className={`flex items-center `}>
      {values.map((field, index) => {
        let value = field.value;

        if (field.phone) {
          value = formatPhone(field.value);
        } else if (field.date) {
          value = formatDate(field.value);
        } else if (!field.value) {
          value = "";
        }

        return (
          <span key={index} className={field.className}>
            {field.queued && field.value ? (
              <img src={checkmark} alt="Queued" className="w-10 h-10" />
            ) : (
              value
            )}
          </span>
        );
      })}
      <Link
        to={`/requestdetails/${requestid}`}
        className={ViewRequestsLinkEditButtonCN}
        onClick={() => OnClick(request)}
      >
        View
      </Link>
    </li>
  );
}
