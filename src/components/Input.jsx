import { inputcn } from "../storage/Strings.js";
import useForm from "../storage/FormContext.jsx";
import { CapFirstLetter } from "../storage/helpers.js";

function Input({ labelnm, type, placeholder, autocomplete }) {
  const { formData, handleMemberFormChange } = useForm();

  return (
    <>
      <label htmlFor={labelnm}>{CapFirstLetter(labelnm)}</label>
      <input
        className={inputcn}
        type={type}
        name={labelnm}
        id={labelnm}
        onChange={handleMemberFormChange}
        // uncontrolled input
        value={formData[labelnm]}
        autoComplete={autocomplete}
        placeholder={placeholder}
      />
    </>
  );
}

export default Input;
