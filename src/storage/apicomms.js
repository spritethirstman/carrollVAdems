import { useState } from "react";
import useForm from "./FormContext.jsx";
import { useNavigate } from "react-router-dom";

export async function sendMember(member) {
  const response = await fetch("http://localhost:5000/api/addmember", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(adminData.member)
  });
  window.alert("Member successfully added!");
  if (!response.ok) {
    throw new Error("Failed to save member.");
  }

  return response.json();
}
export async function editMember(member) {
  const response = await fetch("http://localhost:5000/api/editmember", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(member)
  });
  if (!response.ok) {
    throw new Error("Failed to edit member.");
  }
  return response.json();
}
export async function deleteMember(memberid) {
  const response = await fetch("http://localhost:5000/api/deletemember", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({ memberid })
  });
  if (!response.ok) {
    throw new Error("Failed to delete member.");
  }
  return response.json();
}
export async function makeRequest(request) {
  const response = await fetch("http://localhost:5000/api/makerequest", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(request)
  });

  if (!response.ok) {
    throw new Error("Failed to save member.");
  }

  return response.json();
}
export async function updateRequest(request) {
  const response = await fetch("http://localhost:5000/api/updaterequest", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(request)
  });

  if (!response.ok) {
    throw new Error("Failed to save member.");
  }

  return response.json();
}
export async function deleteRequest(requestid) {
  const response = await fetch("http://localhost:5000/api/deleterequest", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ requestid })
  });

  if (!response.ok) {
    throw new Error("Failed to save member.");
  }

  return response.json();
}
export async function plusRequestHistory(request) {
  const response = await fetch("http://localhost:5000/api/plusrequesthistory", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(request)
  });

  if (!response.ok) {
    throw new Error("Failed to add to request history.");
  }

  return response.json();
}
