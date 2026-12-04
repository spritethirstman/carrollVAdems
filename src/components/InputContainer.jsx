import { categorycn, categoryinputs, pcategorycn } from "../storage/Strings";
import useForm from "../storage/FormContext";

export function InputContainer({ heading, children }) {
  const { adminData } = useForm();
  const { member } = adminData;
  const { otitle } = member;

  let specialCN = "";
  if (
    heading === "Join our mailing list?" ||
    heading === "Officer" ||
    heading === "On mailing list?"
  ) {
    specialCN = " flex justify-between p-1.75";
    if (heading === "Officer" || heading === "Join our mailing list?") {
      specialCN += " w-50";
    }
  }

  return (
    <>
      <div className={categorycn}>
        <p className={pcategorycn}>{heading}</p>
        <div className={categoryinputs + specialCN}>{children}</div>
      </div>
    </>
  );
}
