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
  ViewMembersHeadlineh6CN,
  ViewMembersSearchBoxCN
} from "../storage/Strings.js";

export function ViewMembers() {
  const [members, setMembers] = useState([]);
  const [status, setStatus] = useState({
    message: "Loading...",
    loading: true,
    error: false,
    searchTerm: ""
  });

  const { message, loading, error, searchTerm } = status;

  function onSearchChange(e) {
    setStatus(prev => ({
      ...prev,
      searchTerm: e.target.value
    }));
  }
  const searchResults = members.filter(member => {
    const fullName = `${member.fname} ${member.lname}`;
    const normalizedName = fullName.toLowerCase();
    const normalizedSearch = searchTerm.toLowerCase().trim();

    return normalizedName.includes(normalizedSearch);
  });

  useEffect(() => {
    async function getMembers() {
      try {
        const response = await fetch(window.demsAdmin.apiUrl + "members", {
          method: "GET",
          headers: {
            "X-WP-Nonce": window.demsAdmin.nonce
          }
        });
        if (response) {
          setStatus(prev => ({
            ...prev,
            loading: false,
            message: "Officers are blue."
          }));
        }

        if (!response.ok) {
          throw new Error("Failed to fetch members");
        }
        const data = await response.json();

        setMembers(data);
      } catch (error) {
        console.log("useEffect get members error");
        setStatus(prev => ({
          error: true,
          message: "Database error.",
          loading: false
        }));
      }
    }

    getMembers();
  }, []);

  return (
    <>
      <Header />
      <h6 className={ViewMembersHeadlineh6CN}>
        {!loading && (
          <>
            <input
              className={ViewMembersSearchBoxCN}
              placeholder="Search Members"
              value={searchTerm}
              onChange={e => onSearchChange(e)}
            />
          </>
        )}
        {message}
      </h6>
      <div className="flex justify-center">
        {" "}
        <div className={ViewMembersPageCN}>
          <span className={FnameSpan}>First</span>
          <span className={LnameSpan}>Last</span>
          <span className={StreetSpan}>Street</span>
          <span className={CitySpan}>City</span>
          <span className={ZipSpan}>ZIP</span>
          <span className={PhoneSpan}>Phone</span>
          <span className={EmailSpan}>Email</span>
          <ul>
            {searchResults.map(member => (
              <SingleMember members={members} key={member.memberid} member={member} />
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
