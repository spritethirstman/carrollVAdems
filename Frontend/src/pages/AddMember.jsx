import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import useForm from "../storage/FormContext.jsx";

import Input from "../components/Input.jsx";
import { InputContainer } from "../components/InputContainer.jsx";

import { sendMember } from "../storage/apicomms.js";

import { addmemberheadline, addmembercn, formdiv, submitbuttoncn } from "../storage/Strings.js";

import "./styles.css";
import "tailwindcss";
import { Header } from "../components/Header.jsx";

export function AddMember() {
  const [submitStatus, setSubmitStatus] = useState("");
  const { adminData, resetMember } = useForm();
  const { member } = adminData;
  const { phone } = member;
  console.log(phone);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitStatus("Submitting...");
    try {
      const result = await sendMember(member);
      console.log(result);
      resetMember();
      navigate("/viewmembers");
      setSubmitStatus("Member successfully added!");
    } catch (error) {
      console.error(error);
      setSubmitStatus("Error saving member.");
    }
  }

  return (
    <>
      <Header />
      <main className={addmembercn}>
        <h1 className={addmemberheadline}>Add Member</h1>
        <form onSubmit={handleSubmit}>
          <div className={formdiv}>
            <InputContainer heading="Name">
              <Input labelnm="fname" placeholder="Uncle" autocomplete="given-name" />
              <Input labelnm="lname" placeholder="Sam" autocomplete="family-name" />
            </InputContainer>
            <InputContainer heading="Address">
              <Input
                labelnm="street"
                placeholder="1600 Pennsylvania"
                autocomplete="street-address"
              />
              <Input labelnm="city" placeholder="Washington" autocomplete="address-level2" />
              <Input labelnm="zip" placeholder="20500" type="text" inputmode="numeric" />
            </InputContainer>
            <InputContainer heading="Contact">
              <Input
                type="tel"
                labelnm="phone"
                placeholder="10 digits"
                autocomplete="tel"
                inputmode="tel"
              />
              <Input
                type="email"
                labelnm="email"
                placeholder="user@domain.ext"
                autocomplete="email"
                inputmode="email"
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
