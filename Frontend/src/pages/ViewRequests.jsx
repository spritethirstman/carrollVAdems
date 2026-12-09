import { useEffect, useState } from "react";

import { SingleRequest } from "../components/SingleRequest";
import { Header } from "../components/Header.jsx";

import {
  ViewRequestsFullNameSpan,
  HoodSpan,
  RequestedSpan,
  QueuedSpan,
  CreatedSpan,
  PhoneSpan,
  ViewMembersPageCN
} from "../storage/Strings.js";
import "./styles.css";

export function ViewRequests() {
  const [requests, setRequests] = useState({
    requests: [],
    loading: true
  });
  const { loading } = requests;

  useEffect(() => {
    async function getRequests() {
      try {
        const response = await fetch(window.demsAdmin.apiUrl + "requests", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "X-WP-Nonce": window.demsAdmin.nonce
          },
          body: JSON.stringify()
        });

        if (!response.ok) {
          throw new Error("Failed to fetch requests");
        }
        const data = await response.json();

        setRequests(prev => ({
          prev,
          requests: data
        }));
      } catch (error) {
        console.log("useEffect getRequests error");
      }
    }

    getRequests();
  }, []);

  return (
    <>
      <Header />
      <h1 className="text-4xl text-center mb-2">{loading ? "Loading..." : "Open Requests"}</h1>
      <div className="flex justify-center">
        {" "}
        <div className={ViewMembersPageCN}>
          <span className={ViewRequestsFullNameSpan}>Name</span>
          <span className={RequestedSpan}>Requested</span>
          <span className={HoodSpan}>'Hood</span>
          <span className={PhoneSpan}>Phone</span>
          <span className={QueuedSpan}>Queued</span>
          <span className={CreatedSpan}>Created</span>

          <ul>
            {requests.requests.map(request => {
              return (
                <SingleRequest requests={requests} key={request.requestid} request={request} />
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
