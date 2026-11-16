import { neighborhoods } from "../storage/Arrays.js";
import { labelcn, selectcn } from "../storage/Strings.js";
import { useState } from "react";
import { CapFirstLetter } from "../storage/helpers.js";

export default function Select({ labelnm, children }) {
  const [isActive, setIsActive] = useState(false);

  return (
    <>
      <label className={labelcn} htmlFor={labelnm}>
        {CapFirstLetter(labelnm)}
      </label>
      <select
        className={selectcn}
        size={isActive ? 10 : 1}
        onFocus={() => setIsActive(true)}
        onChange={() => setIsActive(false)}
        onBlur={() => setIsActive(false)}
      >
        {children}
      </select>
    </>
  );
}
