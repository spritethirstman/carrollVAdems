import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import useForm from "../storage/FormContext.jsx";

import Input from "../components/Input.jsx";
import { InputContainer } from "../components/InputContainer.jsx";

import { sendMember } from "../storage/apicomms.js";

import { addmemberheadline, addmembercn, formdiv, submitbuttoncn } from "../storage/Strings.js";

import { Header } from "../components/Header.jsx";
import { validateSubmit } from "../storage/validation.js";

export function AddMember() {
  const [submitStatus, setSubmitStatus] = useState("");
  const { adminData, resetMember, handleAppChange, setAdminData } = useForm();
  const [validationErrors, setValidationErrors] = useState({});
  const { member } = adminData;
  const { phone } = member;

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    const errors = validateSubmit(member);
    setValidationErrors(errors);
    if (Object.keys(errors).length > 0) {
      setSubmitStatus("Please correct the highlighted fields.");
      console.log("abortion");
      return;
    }
    setSubmitStatus("Submitting...");
    try {
      const result = await sendMember(member);
      resetMember();
      navigate("/");
      setSubmitStatus("Member successfully added!");
    } catch (error) {
      console.error(error);
      setSubmitStatus("Error saving member.");
    }
  }

  useEffect(() => {
    setAdminData(prev => ({
      ...prev,
      details: { ...prev.details, detailsPage: false, editing: false, deletion: false }
    }));
  }, []);

  return (
    <>
      <Header />
      <main className={addmembercn}>
        <h1
          className={
            addmemberheadline + (window.innerWidth < 900 ? " text-2xl m-2" : " text-5xl m-6")
          }
        >
          Add Member
        </h1>
        <form onSubmit={handleSubmit}>
          <div className={formdiv + (window.innerWidth < 900 ? " flex-col" : "")}>
            <InputContainer heading="Name">
              <Input
                labelnm="fname"
                placeholder="Uncle"
                autoComplete="given-name"
                error={validationErrors.fname}
              />
              <Input
                labelnm="lname"
                placeholder="Sam"
                autoComplete="family-name"
                error={validationErrors.lname}
              />
            </InputContainer>
            <InputContainer heading="Address">
              <Input
                labelnm="street"
                placeholder="1600 Pennsylvania"
                autoComplete="street-address"
                error={validationErrors.street}
              />
              <Input
                labelnm="city"
                placeholder="City ONLY, no state"
                autoComplete="address-level2"
                error={validationErrors.city}
              />
              <Input
                labelnm="zip"
                placeholder="20500"
                type="text"
                inputMode="numeric"
                maxLength="5"
                error={validationErrors.zip}
                autoComplete="postal-code"
              />
            </InputContainer>
            <InputContainer heading="Contact">
              <Input
                type="tel"
                labelnm="phone"
                placeholder="10 digits"
                autoComplete="tel"
                inputMode="tel"
                error={validationErrors.phone}
              />
              <Input
                type="email"
                labelnm="email"
                placeholder="user@domain.ext"
                autoComplete="email"
                inputmode="email"
                error={validationErrors.email}
              />
            </InputContainer>
          </div>
          <button className={submitbuttoncn} type="submit">
            Add Member
          </button>

          <p role="status">{submitStatus}</p>
        </form>
      </main>
    </>
  );
}

export default AddMember;
