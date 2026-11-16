import { Routes, Route, BrowserRouter } from "react-router-dom";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { FormProvider } from "./storage/FormContext.jsx";
import AddMember from "./pages/AddMember.jsx";
import { ViewMembers } from "./pages/ViewMembers.jsx";
import { Requests } from "./pages/Requests.jsx";
import { MemberDetails } from "./pages/MemberDetails.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FormProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ViewMembers />} />
          <Route path="/addmember" element={<AddMember />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="/:id" element={<MemberDetails />} />
        </Routes>
      </BrowserRouter>
    </FormProvider>
  </StrictMode>
);
