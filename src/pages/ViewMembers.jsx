import { useEffect, useState } from "react";

import { SingleMember } from "../components/SingleMember";
import { Header } from "../components/Header.jsx";

import {
  ViewMembersHeadlineh6CN,
  ViewMembersHeadlineFirstSpanCN,
  ViewMembersHeadlineLastSpanCN,
  ViewMembersHeadlineStreetSpanCN,
  ViewMembersHeadlineCitySpanCN,
  ViewMembersHeadlineZipSpanCN,
  ViewMembersHeadlinePhoneSpanCN,
  ViewMembersHeadlineEmailSpanCN,
  ViewMembersHeadlineOTitleSpanCN
} from "../storage/Strings.js";
import "./styles.css";
import "tailwindcss";

export function ViewMembers() {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    async function getMembers() {
      try {
        const response = await fetch("http://localhost:5000/api/members");

        if (!response.ok) {
          throw new Error("Failed to fetch members");
        }
        const data = await response.json();
        setMembers(data);
        console.log(data);
      } catch (error) {
        console.error(error);
      }
    }

    getMembers();
  }, []);

  return (
    <>
      <Header />
      <h6 className={ViewMembersHeadlineh6CN}>Officers are blue.</h6>
      <div className="ViewMembersPageCN">
        <span className={ViewMembersHeadlineLastSpanCN}>Last</span>
        <span className={ViewMembersHeadlineFirstSpanCN}>First</span>
        <span className={ViewMembersHeadlineStreetSpanCN}>Street</span>
        <span className={ViewMembersHeadlineCitySpanCN}>City</span>
        <span className={ViewMembersHeadlineZipSpanCN}>ZIP</span>
        <span className={ViewMembersHeadlinePhoneSpanCN}>Phone</span>
        <span className={ViewMembersHeadlineEmailSpanCN}>Email</span>
        <span className={ViewMembersHeadlineOTitleSpanCN}>Off. Title</span>
        <ul>
          {members.map(member => (
            <SingleMember members={members} key={member.memberid} member={member} />
          ))}
        </ul>
      </div>
    </>
  );
}
