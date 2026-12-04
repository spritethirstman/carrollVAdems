import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import useForm from "../storage/FormContext.jsx";

import Input from "../components/Input.jsx";
import { InputContainer } from "../components/InputContainer.jsx";
import Select from "../components/Select.jsx";

import { makeRequest } from "../storage/apicomms.js";

import {
  addmemberheadline,
  addmembercn,
  formdiv,
  submitbuttoncn,
  MemberDetailsOfficerChangeDivCN
} from "../storage/Strings.js";

import { neighborhoods, requestitems } from "../storage/Arrays.js";

import "./styles.css";
import "tailwindcss";
import { Header } from "../components/Header.jsx";

export function MakeRequest() {
  const { adminData, setAdminData, resetRequest } = useForm();
  const { member, request } = adminData;
  const { mailinglist } = request;

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const result = await makeRequest(request);
      navigate("/viewrequests");
      resetRequest();
    } catch (error) {
      console.log("makerequest.jsx handlesubmit");
    }
  }

  function mailinglistTrue(params) {
    setAdminData(prev => ({
      ...prev,
      request: {
        ...prev.request,
        mailinglist: true
      }
    }));
  }
  function mailinglistFalse(params) {
    setAdminData(prev => ({
      ...prev,
      request: {
        ...prev.request,
        mailinglist: false
      }
    }));
  }

  function setHood(e) {
    setAdminData(prev => ({
      ...prev,
      request: {
        ...prev.request,
        hood: e.target.value
      }
    }));
  }
  function setRequest(e) {
    setAdminData(prev => ({
      ...prev,
      request: {
        ...prev.request,
        requested: e.target.value
      }
    }));
  }

  useEffect(() => {
    setAdminData(prev => ({
      ...prev,
      details: { detailsPage: false, editing: false, deletion: false }
    }));
    resetRequest();
  }, []);

  return (
    <>
      <Header />
      <main className={addmembercn}>
        <h1 className={addmemberheadline}>Make Request</h1>
        <form onSubmit={handleSubmit}>
          <div className={formdiv}>
            <InputContainer heading="Name">
              <Input labelnm="fname" placeholder="Uncle" autocomplete="given-name" />
              <Input labelnm="lname" placeholder="Sam" autocomplete="family-name" />
            </InputContainer>
            <InputContainer heading="Address & Neighborhood">
              <Input
                labelnm="street"
                placeholder="1600 Pennsylvania"
                autocomplete="street-address"
              />
              <Input labelnm="city" placeholder="Washington" autocomplete="address-level2" />
              <Select className="w-full" onChange={setHood} request labelnm="hood">
                <option className="w-full">------Please Select------</option>
                {neighborhoods.map(hood => {
                  return (
                    <option value={hood} key={hood}>
                      {hood}
                    </option>
                  );
                })}
              </Select>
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
          <div className={MemberDetailsOfficerChangeDivCN}>
            <InputContainer heading="Join our mailing list?">
              <div className="flex">
                {" "}
                <label htmlFor="mailinglist-yes" className="px-2">
                  <p className={mailinglist ? "text-blue-500" : ""}>Yes</p>
                </label>
                <input
                  type="radio"
                  className="mx-1"
                  value="true"
                  checked={mailinglist === true}
                  onChange={mailinglistTrue}
                />
              </div>

              <div className="flex">
                <label htmlFor="mailinglist-no" className="px-2">
                  <p className={mailinglist ? "" : "text-blue-500"}>No</p>
                </label>
                <input
                  className="mx-1"
                  type="radio"
                  value="false"
                  checked={mailinglist === false}
                  onChange={mailinglistFalse}
                />
              </div>
            </InputContainer>{" "}
            <InputContainer heading="Request">
              <Select className="w-full" onChange={setRequest} request>
                <option className="w-full">------Please Select------</option>

                {requestitems.map(request => (
                  <option value={request} key={request}>
                    {request}
                  </option>
                ))}
              </Select>
            </InputContainer>
            <InputContainer heading="Notes (optional)">
              <textarea placeholder="Anything extra you'd like us to know." />
            </InputContainer>
          </div>
          <button className={submitbuttoncn} type="submit">
            Submit Request
          </button>
        </form>
      </main>
    </>
  );
}

export default MakeRequest;
