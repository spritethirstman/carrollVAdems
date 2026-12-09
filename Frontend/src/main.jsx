import { Routes, Route, HashRouter } from "react-router-dom";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { FormProvider } from "./storage/FormContext.jsx";
import AddMember from "./pages/AddMember.jsx";
import { ViewMembers } from "./pages/ViewMembers.jsx";
import { ViewRequests } from "./pages/ViewRequests.jsx";
import { MemberDetails } from "./pages/MemberDetails.jsx";
import MakeRequest from "./pages/MakeRequest.jsx";
import { RequestDetails } from "./pages/RequestDetails.jsx";
import { Inventory } from "./pages/Inventory.jsx";
import { Welcome } from "./pages/Welcome.jsx";

import "tailwindcss";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FormProvider>
      <HashRouter>
        <Routes>
          <Route path="/viewmembers" element={<ViewMembers />} />
          <Route path="/addmember" element={<AddMember />} />
          <Route path="/" element={<ViewRequests />} />
          <Route path="/makerequest" element={<MakeRequest />} />
          <Route path="/memberdetails/:id" element={<MemberDetails />} />
          <Route path="/requestdetails/:id" element={<RequestDetails />} />
          <Route path="/inventory" element={<Inventory />} />
        </Routes>
      </HashRouter>
    </FormProvider>
  </StrictMode>
);
