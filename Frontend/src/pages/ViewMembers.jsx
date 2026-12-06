import { useEffect, useState } from "react";

import { SingleMember } from "../components/SingleMember";
import { Header } from "../components/Header.jsx";

import {
  LnameSpan,
  FnameSpan,
  StreetSpan,
  CitySpan,
  ZipSpan,
  PhoneSpan,
  EmailSpan,
  ViewMembersPageCN,
  ViewMembersHeadlineh6CN
} from "../storage/Strings.js";
import "./styles.css";
import "tailwindcss";

export function ViewMembers() {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    async function getMembers() {
      try {
        const response = await fetch(window.demsAdmin.apiUrl + "members", {
          method: "GET",
          headers: {
            "X-WP-Nonce": window.demsAdmin.nonce
          }
        });

        if (!response.ok) {
          throw new Error("Failed to fetch members");
        }
        const data = await response.json();

        setMembers(data);
      } catch (error) {
        console.log("useEffect get members error");
      }
    }

    getMembers();
  }, []);

  return (
    <>
      <Header />
      <h6 className={ViewMembersHeadlineh6CN}>Officers are blue.</h6>
      <div className="flex justify-center">
        {" "}
        <div className={ViewMembersPageCN}>
          <span className={LnameSpan}>Last</span>
          <span className={FnameSpan}>First</span>
          <span className={StreetSpan}>Street</span>
          <span className={CitySpan}>City</span>
          <span className={ZipSpan}>ZIP</span>
          <span className={PhoneSpan}>Phone</span>
          <span className={EmailSpan}>Email</span>
          <ul>
            {members.map(member => (
              <SingleMember members={members} key={member.memberid} member={member} />
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
