import { Techtips } from "./Techtips";
import { NavLink } from "react-router-dom";
import { HeaderCN, navlinkcn, headernavcn } from "../storage/Strings";

export function Header() {
  return (
    <>
      <header className={HeaderCN}>
        <nav>
          <ul className={headernavcn}>
            <li>
              <NavLink to="/" className={navlinkcn}>
                View Members
              </NavLink>
            </li>

            <li>
              <NavLink to="/addmember" className={navlinkcn}>
                Add Member
              </NavLink>
            </li>
            <li>
              <NavLink to="/requests" className={navlinkcn}>
                Requests
              </NavLink>
            </li>
            <li>
              <NavLink to="/settings" className={navlinkcn}>
                Settings
              </NavLink>
            </li>
          </ul>
        </nav>
        <Techtips />
      </header>
    </>
  );
}
