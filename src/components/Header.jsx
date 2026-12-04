import { Techtips } from "./Techtips";
import { NavLink } from "react-router-dom";
import { HeaderCN, navlinkcn, headernavcn } from "../storage/Strings";
import useForm from "../storage/FormContext";

export function Header() {
  return (
    <>
      <header className={HeaderCN}>
        <nav>
          <ul className={headernavcn}>
            <li>
              <NavLink to="/addmember" className={navlinkcn} onClick={() => useForm().resetmember}>
                Add Member
              </NavLink>
            </li>
            <li>
              <NavLink to="/viewmembers" className={navlinkcn}>
                Members
              </NavLink>
            </li>
            <li>
              <NavLink to="/inventory" className={navlinkcn}>
                Inventory
              </NavLink>
            </li>
            <li>
              <NavLink to="/viewrequests" className={navlinkcn}>
                View Requests
              </NavLink>
            </li>

            <li>
              <NavLink to="/makerequest" className={navlinkcn}>
                Make Request
              </NavLink>
            </li>
          </ul>
        </nav>
        <Techtips />
      </header>
    </>
  );
}
