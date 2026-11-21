import { useState } from "react";
import useForm from "./FormContext.jsx";

export async function sendMember(formData) {
  const response = await fetch("http://localhost:5000/api/addmember", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(formData)
  });

  if (!response.ok) {
    throw new Error("Failed to save member.");
  }

  return response.json();
}
