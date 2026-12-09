import { useState } from "react";
import useForm from "./FormContext.jsx";
import { useNavigate } from "react-router-dom";

export async function sendMember(member) {
  const response = await fetch(window.demsAdmin.apiUrl + "members", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-WP-Nonce": window.demsAdmin.nonce
    },
    body: JSON.stringify(member)
  });

  if (!response.ok) {
    throw new Error("Failed to save member.");
  }

  const result = await response.json();

  window.alert("Member successfully added!");

  return result;
}
export async function editMember(member) {
  const response = await fetch(window.demsAdmin.apiUrl + "members", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "X-WP-Nonce": window.demsAdmin.nonce
    },
    body: JSON.stringify(member)
  });
  if (!response.ok) {
    throw new Error("Failed to edit member.");
  }
  return response.json();
}
export async function deleteMember(memberid) {
  const response = await fetch(window.demsAdmin.apiUrl + "members", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      "X-WP-Nonce": window.demsAdmin.nonce
    },

    body: JSON.stringify({ memberid })
  });
  if (!response.ok) {
    throw new Error("Failed to delete member.");
  }
  return response.json();
}
export async function makeRequest(request) {
  const response = await fetch(window.demsAdmin.apiUrl + "requests", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-WP-Nonce": window.demsAdmin.nonce
    },
    body: JSON.stringify(request)
  });

  if (!response.ok) {
    throw new Error("Failed to save member.");
  }

  return response.json();
}
export async function updateRequest(request) {
  const response = await fetch(window.demsAdmin.apiUrl + "requests", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "X-WP-Nonce": window.demsAdmin.nonce
    },
    body: JSON.stringify(request)
  });

  if (!response.ok) {
    throw new Error("Failed to save member.");
  }

  return response.json();
}
export async function deleteRequest(requestid) {
  const response = await fetch(window.demsAdmin.apiUrl + "requests", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      "X-WP-Nonce": window.demsAdmin.nonce
    },
    body: JSON.stringify({ requestid })
  });

  if (!response.ok) {
    throw new Error("Failed to save member.");
  }

  return response.json();
}
export async function plusRequestHistory(request) {
  const response = await fetch(window.demsAdmin.apiUrl + "history", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-WP-Nonce": window.demsAdmin.nonce
    },
    body: JSON.stringify({ request })
  });

  if (!response.ok) {
    throw new Error("Failed to add to request history.");
  }

  return response.json();
}
