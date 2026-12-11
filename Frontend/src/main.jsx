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

import "./pages/fonts.css";
import appStyles from "./pages/styles.css?inline";

const host = document.getElementById("root");

const shadow = host.attachShadow({ mode: "open" });

const stylesheet = document.createElement("style");
stylesheet.textContent = appStyles;
shadow.appendChild(stylesheet);

const app = document.createElement("div");
app.id = "react-app";

shadow.appendChild(app);

createRoot(app).render(
  <StrictMode>
    <FormProvider>
      <HashRouter>
        <Routes>
          {/* <Route path="/viewmembers" element={<ViewMembers />} /> */}
          <Route path="/addmember" element={<AddMember />} />
          <Route path="/memberdetails/:id" element={<MemberDetails />} />
          <Route path="/" element={<ViewMembers />} />
          {/* <Route path="/" element={<ViewRequests />} />
          <Route path="/makerequest" element={<MakeRequest />} />
          <Route path="/requestdetails/:id" element={<RequestDetails />} />
          <Route path="/inventory" element={<Inventory />} /> */}
        </Routes>
      </HashRouter>
    </FormProvider>
  </StrictMode>
);
