import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import useForm from "../storage/FormContext.jsx";

import Input from "../components/Input.jsx";
import { InputContainer } from "../components/InputContainer.jsx";
import Select from "../components/Select.jsx";

import { makeRequest } from "../storage/apicomms.js";

import {
  MakeRequestMainCN,
  MakeRequestHeadlineCN,
  MakeRequestFormRowCN,
  MakeRequestSecondRowCN,
  MakeRequestCategoryCN,
  MakeRequestCategoryHeadingCN,
  MakeRequestCategoryInputs,
  MakeRequestMailingListCN,
  MakeRequestRadioRowCN,
  MakeRequestSelectCN,
  MakeRequestTextareaCN,
  MakeRequestSubmitButtonCN
} from "../storage/Strings.js";
import { neighborhoods, requestitems } from "../storage/Arrays.js";

import { Header } from "../components/Header.jsx";

export function MakeRequest() {
  const { adminData, setAdminData, resetRequest } = useForm();
  const { member, request } = adminData;
  const { mailinglist } = request;

  const containerProps = {
    containerCN: MakeRequestCategoryCN,
    headingCN: MakeRequestCategoryHeadingCN,
    inputsCN: MakeRequestCategoryInputs
  };

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const result = await makeRequest(request);
      navigate("/");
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
      // estimated traffic flow
      <Header />
      <main className={MakeRequestMainCN}>
        <h1 className={MakeRequestHeadlineCN}>Make Request</h1>

        <form onSubmit={handleSubmit}>
          <div className={MakeRequestFormRowCN}>
            <InputContainer heading="Name" {...containerProps}>
              <Input labelnm="fname" placeholder="Uncle" autocomplete="given-name" />

              <Input labelnm="lname" placeholder="Sam" autocomplete="family-name" />
            </InputContainer>

            <InputContainer heading="Address" {...containerProps}>
              <Input
                labelnm="street"
                placeholder="1600 Pennsylvania"
                autocomplete="street-address"
              />

              <Input labelnm="city" placeholder="Washington" autocomplete="address-level2" />

              <Select className={MakeRequestSelectCN} onChange={setHood} request labelnm="hood">
                <option>Please Select</option>

                {neighborhoods.map(hood => (
                  <option value={hood} key={hood}>
                    {hood}
                  </option>
                ))}
              </Select>

              <Input labelnm="zip" placeholder="20500" type="text" inputmode="numeric" />
            </InputContainer>

            <InputContainer heading="Contact" {...containerProps}>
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

          <div className={MakeRequestSecondRowCN}>
            <InputContainer
              heading="Join our mailing list?"
              {...containerProps}
              inputsCN={MakeRequestMailingListCN}
            >
              <div className={MakeRequestRadioRowCN}>
                <label htmlFor="mailinglist-yes" className={mailinglist ? "text-blue-500" : ""}>
                  Yes
                </label>

                <input
                  id="mailinglist-yes"
                  name="mailinglist"
                  type="radio"
                  value="true"
                  checked={mailinglist}
                  onChange={mailinglistTrue}
                />
              </div>

              <div className={MakeRequestRadioRowCN}>
                <label htmlFor="mailinglist-no" className={!mailinglist ? "text-blue-500" : ""}>
                  No
                </label>

                <input
                  id="mailinglist-no"
                  name="mailinglist"
                  type="radio"
                  value="false"
                  checked={!mailinglist}
                  onChange={mailinglistFalse}
                />
              </div>
            </InputContainer>

            <InputContainer heading="Request" {...containerProps}>
              <Select
                className={MakeRequestSelectCN}
                onChange={setRequest}
                request
                labelnm="requested"
              >
                <option>Please Select</option>

                {requestitems.map(request => (
                  <option value={request} key={request}>
                    {request}
                  </option>
                ))}
              </Select>
            </InputContainer>

            <InputContainer heading="Notes (optional)" {...containerProps}>
              <textarea
                className={MakeRequestTextareaCN}
                placeholder="Anything extra you'd like us to know."
              />
            </InputContainer>
          </div>

          <button className={MakeRequestSubmitButtonCN} type="submit">
            Submit Request
          </button>
        </form>
      </main>
    </>
  );
}

export default MakeRequest;
