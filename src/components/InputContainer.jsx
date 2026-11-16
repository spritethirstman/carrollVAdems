import { categorycn, categoryinputs, pcategorycn } from "../storage/Strings";

export function InputContainer({ heading, children }) {
  return (
    <>
      <div className={categorycn}>
        <p className={pcategorycn}>{heading}</p>
        <div className={categoryinputs}>{children}</div>
      </div>
    </>
  );
}
