import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import useForm from "../storage/FormContext.jsx";

import Input from "../components/Input.jsx";
import { InputContainer } from "../components/InputContainer.jsx";
import Select from "../components/Select.jsx";

import { updateRequest, plusRequestHistory, deleteRequest } from "../storage/apicomms.js";

import {
  addmemberheadline,
  addmembercn,
  formdiv,
  MemberDetailsOfficerChangeDivCN,
  RequestDetailsAdminControls,
  RequestDetailsSectionTitle,
  RequestDetailsAdminInputs
} from "../storage/Strings.js";

import { neighborhoods, requestitems } from "../storage/Arrays.js";

import { Header } from "../components/Header.jsx";

export function RequestDetails() {
  const [ogRequest, setOgRequest] = useState({});
  const [status, setStatus] = useState({
    loading: false,
    error: false,
    message: ""
  });
  const { loading, error, message } = status;
  const { adminData, setAdminData, resetMember, handleAppChange } = useForm();
  const { request, details, member } = adminData;
  const { officer } = member;
  const { detailsPage } = details;
  const {
    mailinglist,
    usernotes,
    adminnotes,
    queued,
    queuedby,
    filled,
    filledby,
    canceled,
    canceledby
  } = request;

  const navigate = useNavigate();
  const hasChanges = ogRequest !== null && JSON.stringify(request) !== JSON.stringify(ogRequest);

  async function handleEdit(e) {
    e.preventDefault();
    try {
      const result = await updateRequest(request);
      navigate("/");
    } catch (error) {
      console.log("handleEdit requestdetails.jsx catch");
    }
  }

  function queueRequest(e) {
    const queuedRequest = {
      ...request,
      queued: true,
      queuedby: window.demsAdmin.currentUser
    };
    setAdminData(prev => ({
      ...prev,
      request: queuedRequest
    }));
    updateRequest(queuedRequest);
  }

  async function markFilled(params) {
    const filledRequest = {
      ...request,
      filled: true,
      filledby: window.demsAdmin.currentUser
    };
    try {
      setAdminData(prev => ({
        ...prev,
        request: filledRequest
      }));
      await updateRequest(filledRequest);
      await plusRequestHistory(filledRequest);
      await deleteRequest(filledRequest.requestid);
    } catch (e) {
      console.log("markFilled, requestdetails.jsx");
    }
  }

  async function cancelRequest(e) {
    const canceledRequest = {
      ...request,
      canceled: true,
      canceledby: window.demsAdmin.currentUser
    };

    if (adminnotes === "") {
      window.alert(
        "Admin notes cannot be blank.\n\nPlease include your cancellation reason there."
      );
      return;
    }
    const almost = confirm(
      "Please be sure to include a reason in Admin Notes.\n\nStill cancel request?"
    );
    if (!almost) return;

    try {
      setStatus(prev => ({
        ...prev,
        loading: true,
        message: "Loading..."
      }));
      await updateRequest(canceledRequest);
      await plusRequestHistory(canceledRequest);
      await deleteRequest(canceledRequest.requestid);
      navigate("/");
    } catch (error) {
      console.error("Failed to cancel request:", error);
      setStatus(prev => ({
        ...prev,
        loading: false,
        error: true,
        message: "Database error."
      }));
    }

    setAdminData(prev => ({
      ...prev,
      request: canceledRequest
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

  console.log("officer: ", officer, typeof officer);

  useEffect(() => {
    const updatedRequest = {
      ...request,
      adminnotes: request.adminnotes ?? ""
    };
    setAdminData(prev => ({
      ...prev,
      details: { detailsPage: true, editing: false, deletion: false },
      request: {
        ...prev.request,
        adminnotes: prev.request.adminnotes === null ? "" : prev.request.adminnotes
      }
    }));
    setOgRequest(updatedRequest);
  }, []);

  return (
    <>
      <Header />
      <main className={addmembercn}>
        <h1 className={addmemberheadline + (error && " text-red-500")}>
          {error && message}
          {loading && message}
          {!loading && !error && "Request Details"}
        </h1>
        <form onSubmit={handleEdit}>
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
              <Select
                className="w-full"
                onChange={setHood}
                substate="request"
                labelnm="hood"
                request
                title={false}
              >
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
            <InputContainer heading="On mailing list?">
              <div className="flex">
                {" "}
                <label htmlFor="mailinglist-yes" className="px-2">
                  <p className={mailinglist ? "text-blue-500" : ""}>Yes</p>
                </label>
                <input type="radio" className="mx-1" value="true" checked={mailinglist} disabled />
              </div>

              <div className="flex">
                <label htmlFor="mailinglist-no" className="px-2">
                  <p className={mailinglist ? "" : "text-red-500"}>No</p>
                </label>
                <input
                  className="mx-1"
                  type="radio"
                  value="false"
                  checked={!mailinglist}
                  disabled
                />
              </div>
            </InputContainer>{" "}
            <InputContainer heading="Request">
              <Input labelnm="requested" />
            </InputContainer>
            <InputContainer heading="User notes">
              <textarea
                placeholder={!usernotes && "Field left empty."}
                value={usernotes ?? ""}
                disabled
              />
            </InputContainer>
          </div>
          <div className={RequestDetailsAdminControls}>
            <p className={RequestDetailsSectionTitle}>Admin Controls</p>
            <div className={RequestDetailsAdminInputs}>
              {!canceled && (
                <InputContainer heading="Queue Status">
                  {queued ? (
                    <p>Claimed by {queuedby}</p>
                  ) : (
                    <p>
                      Unclaimed
                      <button
                        type="button"
                        onClick={queueRequest}
                        className="border m-1 p-1 rounded-sm"
                      >
                        Claim request
                      </button>
                    </p>
                  )}
                </InputContainer>
              )}
              {queued && !canceled && (
                <InputContainer heading="Request Completion">
                  {filled ? ( // if filled, shows who filled by, else shows awaiting fulfillment
                    <p>Filled by {filledby}</p>
                  ) : (
                    <>
                      <p>Awaiting fulfillment </p>
                      <button type="button" onClick={markFilled} className="border rounded-sm p-1">
                        Mark filled
                      </button>
                    </>
                  )}
                </InputContainer>
              )}
              {canceled && (
                <InputContainer>
                  <p>Canceled by {canceledby}</p>
                </InputContainer>
              )}
              <InputContainer heading="Admin notes">
                <textarea
                  placeholder={!adminnotes && "No notes yet."}
                  value={adminnotes ?? ""}
                  name="adminnotes"
                  onChange={e => handleAppChange(e, "request")}
                />
              </InputContainer>
            </div>
          </div>

          {!canceled && !filled && (
            <button
              className="bg-red-500 border rounded-sm p-1 text-white"
              onClick={cancelRequest}
              type="button"
            >
              Cancel Request
            </button>
          )}
          {hasChanges && !canceled && !filled && (
            <button
              className="border rounded-sm text-blue-500 p-1"
              type="submit"
              onClick={updateRequest}
            >
              Finalize Changes
            </button>
          )}
        </form>
      </main>
    </>
  );
}

export default RequestDetails;
