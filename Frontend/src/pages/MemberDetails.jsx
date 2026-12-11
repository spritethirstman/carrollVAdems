import { useLocation, useNavigate } from "react-router-dom";

import useForm from "../storage/FormContext.jsx";

import Input from "../components/Input.jsx";
import { InputContainer } from "../components/InputContainer.jsx";

import {
  addmemberheadline,
  addmembercn,
  formdiv,
  submitbuttoncn,
  MemberDetailsOfficerChangeDivCN,
  MemberDetailsDeleteButtonCN
} from "../storage/Strings.js";
import { deleteMember, editMember } from "../storage/apicomms.js";

import { Header } from "../components/Header.jsx";
import { useEffect, useState } from "react";

export function MemberDetails() {
  const [ogMember, setOgMember] = useState({});
  const { adminData, setAdminData, resetMember } = useForm();
  const { member, details } = adminData;
  const { officer, memberid } = member;
  const { editing, deletion, detailsPage } = details;

  const hasChanges = ogMember !== null && JSON.stringify(ogMember) !== JSON.stringify(member);

  const navigate = useNavigate();

  function handleEdit(e) {
    e.preventDefault();
    setAdminData(prev => ({
      ...prev,
      details: { detailsPage: false, editing: true, deletion: false }
    }));
  }

  async function confirmEdits(e) {
    e.preventDefault();
    try {
      const result = await editMember(member);
      setAdminData(prev => ({
        ...prev,
        details: { detailsPage: true, editing: false, deletion: false }
      }));
      navigate("/");
      resetMember();
      window.alert("Edits successful!");
    } catch (err) {
      throw new console.error("Error: ", err);
    }
  }

  async function handleDelete(e) {
    e.preventDefault();
    setAdminData(prev => ({
      ...prev,
      details: { detailsPage: true, editing: false, deletion: true }
    }));
    const almost = confirm("Really Delete?!");
    if (almost) {
      const response = await deleteMember(memberid);
      resetMember();
      navigate("/");
    } else {
      setAdminData(prev => ({
        ...prev,
        details: { detailsPage: true, editing: false, deletion: false }
      }));
    }
  }

  function officerTrue(params) {
    setAdminData(prev => ({
      ...prev,
      member: {
        ...prev.member,
        officer: true
      }
    }));
  }
  function officerFalse(params) {
    setAdminData(prev => ({
      ...prev,
      member: {
        ...prev.member,
        officer: false
      }
    }));
  }

  useEffect(() => {
    const staticMember = {
      ...member
    };
    setAdminData(prev => ({
      ...prev,
      details: { ...prev.details, detailsPage: true, editing: false, deletion: false }
    }));
    setOgMember(staticMember);
  }, []);

  return (
    <>
      <Header />
      <main className={addmembercn}>
        <h1 className={addmemberheadline}>Member Details</h1>
        <form>
          <div className={formdiv}>
            <InputContainer heading="Name">
              <Input labelnm="fname" />
              <Input labelnm="lname" />
            </InputContainer>
            <InputContainer heading="Address">
              <Input labelnm="street" />
              <Input labelnm="city" />
              <Input labelnm="zip" />
            </InputContainer>
            <InputContainer heading="Contact">
              <Input type="tel" labelnm="phone" />
              <Input type="email" labelnm="email" />
            </InputContainer>
          </div>
          <div className={MemberDetailsOfficerChangeDivCN}>
            <InputContainer heading="Officer">
              <div className="flex">
                {" "}
                <label htmlFor="officer-yes" className="px-2">
                  <p className={officer && "text-blue-500"}>Yes</p>
                </label>
                <input
                  type="radio"
                  disabled={detailsPage}
                  value="true"
                  checked={officer}
                  onChange={officerTrue}
                />
              </div>

              <div className="flex">
                <label htmlFor="officer-no" className="px-2">
                  <p className={!officer && "text-red-500"}>No</p>
                </label>
                <input
                  className="mx-1"
                  type="radio"
                  labelnm="officer"
                  disabled={detailsPage}
                  value="false"
                  checked={!officer}
                  onChange={officerFalse}
                />
              </div>
            </InputContainer>{" "}
            <InputContainer heading="Title">
              <Input labelnm="otitle" />
            </InputContainer>
          </div>

          <button
            className={
              editing || hasChanges ? submitbuttoncn + " bg-blue-500 text-white" : submitbuttoncn
            }
            onClick={handleEdit}
          >
            {editing || hasChanges ? "Editing..." : "Edit Member"}
          </button>

          <button className={MemberDetailsDeleteButtonCN} onClick={handleDelete}>
            Delete Member
          </button>
          {hasChanges && (
            <button
              className={
                editing || hasChanges ? submitbuttoncn + " bg-blue-500 text-white" : submitbuttoncn
              }
              onClick={confirmEdits}
            >
              Confirm Changes
            </button>
          )}

          <p>{deletion ? "Really Delete?!" : ""}</p>
          <p></p>
        </form>
      </main>
    </>
  );
}

export default MemberDetails;
