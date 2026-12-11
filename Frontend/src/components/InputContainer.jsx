import { categorycn, categoryinputs, pcategorycn } from "../storage/Strings";

export function InputContainer({
  heading,
  children,
  containerCN = categorycn,
  headingCN = pcategorycn,
  inputsCN = categoryinputs
}) {
  return (
    <div className={containerCN}>
      <p className={headingCN}>{heading}</p>
      <div className={inputsCN}>{children}</div>
    </div>
  );
}
